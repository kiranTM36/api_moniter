
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppDispatch } from "./store";
import axios from "axios";
import type { data } from "../auth/Form";
import { config } from "../shared/config";

interface user {
    name: string;
    email: string;
    id: number;
    role: string;
}

interface userState {
    user: user | null;
    token: string;
}

const token = localStorage.getItem('API_token')

const initialState: userState = {
    user: JSON.parse(localStorage.getItem("API_User") || "null"),
    token: localStorage.getItem("API_token") || ""
};

const userSlice = createSlice({
    name: "userSlice",
    initialState,
    reducers: {
        setToken(state, action: PayloadAction<string>) {
            state.token = action.payload;
        },

        setUser(state, action: PayloadAction<user | null>) {
            state.user = action.payload;
        }
    }
});

export const { setToken, setUser } = userSlice.actions;
export default userSlice.reducer;


// Normal Login
export function login(data: data) {
    return async function loginThunk(dispatch: AppDispatch) {
        try {
            const response = await axios.post(
                `${config}/user/login`,
                data,
                { 
                    headers : {
                        Authorization : `Bearer ${token}`
                    },
                    withCredentials : true
                 }
            );

            if (response.status === 200) {
                localStorage.setItem("API_token", response.data.token);
                console.log(response.data.user);
                
                localStorage.setItem("API_User", JSON.stringify(response.data.user));

                dispatch(setUser(response.data.user));
                dispatch(setToken(response.data.token));

                return true;
            }

            return false;
        } catch (error) {
            console.log(error);
            return false;
        }
    };
}


// Sign Up
export function signUp(data: data) {
    return async function signUpThunk() {
        try {
            const response = await axios.post(
                `${config}/user/register`,
                data
            );

            return response.status === 201;
        } catch (error) {
            console.log(error);
            return false;
        }
    };
}


// Google Login
interface googledata {
    email: string;
    name: string;
    email_verified: boolean;
    sub: string;
}

export function googleLogin(data: googledata) {
    return async function googleLoginThunk(dispatch: AppDispatch) {
        try {
            const response = await axios.post(
                `${config}/user/login/google`,
                data,
                { 
                    headers : {
                        Authorization : `Bearer ${token}`
                    },
                    withCredentials : true
                 }
            );

            if (response.status === 200) {
                localStorage.setItem("API_User", JSON.stringify(response.data.user));
                if (response.data.token) {
                    localStorage.setItem("API_token", response.data.token);
                    dispatch(setToken(response.data.token));
                }

                dispatch(setUser(response.data.user));

                return true;
            }

            return false;
        } catch (error) {
            console.log(error);
            return false;
        }
    };
}


// Logout
export function logOut() {
    return async function logOutThunk(dispatch: AppDispatch) {
        try {
            await axios.post(
                `${config}/user/logout`,
                {},
                { 
                    headers : {
                        Authorization : `Bearer ${token}`
                    },
                    withCredentials : true
                }
            );

            dispatch(setUser(null));
            dispatch(setToken(""));

            localStorage.removeItem("API_User");
            localStorage.removeItem("API_token");

            return true;
        } catch (error) {
            console.log(error);
            return false;
        }
    };
}
