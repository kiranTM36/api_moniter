import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import axios from 'axios'
import type { AppDispatch } from './store'

interface apiData {
    name: string,
    url: string,
    method: string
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
    jsonData: ApiResponse | null
}

const initialState: moniterState = {
    jsonData: null
}

const apiSlice = createSlice({
    name: 'api',
    initialState,
    reducers: {
        setJson(state, action: PayloadAction<ApiResponse | null>) {
            state.jsonData = action.payload
        }
    }
})

export const { setJson } = apiSlice.actions
export default apiSlice.reducer

export function sendApi(data: apiData) {
    return async function sendApiThunk(dispatch: AppDispatch) {
        try {
            const response = await axios.post(
                'http://localhost:9000/api/moniter/',
                data,{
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