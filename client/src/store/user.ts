import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AppDispatch } from "./store";
import axios from "axios";
import type { data } from "../auth/Form";
import { config } from "../shared/config";

interface user {
    name: string,
    email: string,
    id: number
    role: string
}

interface userState {
    user: user | null,
    token: string
}

const initialState: userState = {
    user: JSON.parse(localStorage.getItem('API_Monitor') || "null"),
    token: localStorage.getItem("API_token") || ""
}

const userSlice = createSlice({
    name: "userSlice",
    initialState,
    reducers: {
        setToken(state, action: PayloadAction<string>) {
            state.token = action.payload
        },
        setUser(state, action: PayloadAction<user | null>) {
            state.user = action.payload
        }
    }
})

export const { setToken, setUser } = userSlice.actions
export default userSlice.reducer

export function login(data: data) {
    return async function loginThunk(dispatch: AppDispatch) {
        try {
            const response = await axios.post(`${config}/user/login`, data, {
                withCredentials: true
            })
            if (response.status === 200) {
                localStorage.setItem("API_Monitor", JSON.stringify(response.data.user))
                dispatch(setToken(response.data.token))

                console.log(response.data);


                return true
            }
        } catch (error) {
            console.log(error);
        }
    }
}

export function logOut() {
    return async function logOutThunk(dispatch: AppDispatch) {
        try {
            await axios.post(
                `${config}/user/logout`,
                {},
                {
                    withCredentials: true
                }
            );

            dispatch(setUser(null));
            dispatch(setToken(''));

            localStorage.removeItem('API_Monitor');

        } catch (error) {
            console.log(error);
        }
    };
}