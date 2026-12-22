import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'
import type { AppDispatch } from './store'
import { config } from '../shared/config'

interface apiData {
    name: string,
    url: string,
    method: string,
}

interface monitoredAPI{
    error_message : string
    is_success : boolean
    status_code : number
    url : string
    id : number,
    user_id :  number,
    name : string,
    method : string,
    is_active : boolean,
    created_at : Date,
    response_time : number
}

interface ApiResponse {
    success: boolean
    message: string
    data: {
        name: string
        url: string
        method: string
        statusCode: number
        isSuccess: boolean
        responseTime: string
        checkedAt: string
        error: string
        response: unknown
    }
}

interface moniterState {
    jsonData: ApiResponse | null,
    monitoredAPI : monitoredAPI[]
}

const initialState: moniterState = {
    jsonData: null,
    monitoredAPI : []
}

const apiSlice = createSlice({
    name: 'api',
    initialState,
    reducers: {
        setJson(state, action: PayloadAction<ApiResponse | null>) {
            state.jsonData = action.payload
        },
        setmonitoredAPI(state , action : PayloadAction<monitoredAPI[]>){
            state.monitoredAPI = action.payload
        }
    }
})

export const { setJson , setmonitoredAPI } = apiSlice.actions
export default apiSlice.reducer

export function sendApi(data: apiData , sendData : unknown) {
    return async function sendApiThunk(dispatch: AppDispatch) {
        try {
            const response = await axios.post(
                'http://localhost:9000/api/moniter/',
                {
                    ...data,
                    sendData
                },{
                    withCredentials : true
                }
            )

            if (response.status === 201) {
                console.log(response.data)
                dispatch(setJson(response.data))
            }

        } catch (error) {
            console.log(error)
        }
    }
}

export function getMonitoredAPI(){ //dispatch:AppDispatch
    return async function getMoniteredAPIThunk(dispatch:AppDispatch) {
        try {
            const response = await axios.get(`${config}/moniter` , {
                withCredentials : true
            })

            dispatch(setmonitoredAPI(response.data.data))
            
        } catch (error) {
            console.log(error);
            
        }
    }
}

export function getAPIByName(name: string){
    return async function getAPIByName(dispatch:AppDispatch) {
        try {
            const response = await axios.get(`${config}/moniter/${name}` , {
                withCredentials : true
            })

            if(response.status === 200){
                dispatch(setmonitoredAPI(response.data.data))
            }
        } catch (error) {
            console.log(error);   
        }
    }
}

// export function getMonitoredAPIById(id : number) {
//     return async function getMonitoredThunk(dispatch:AppDispatch) {
//         try {
//             const response
//         } catch (error) {
            
//         }
//     }
// }

export function getUserAPI(name : string){
    return async function getUserApiThunk (dispatch : AppDispatch){
        try {
            const response = await axios.get(`${config}/moniter/user/${name}` , {
                withCredentials : true
            })

            dispatch(setmonitoredAPI(response.data.result))
            
        } catch (error) {
            console.log(error);
        }
    }
}