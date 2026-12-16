import { configureStore } from '@reduxjs/toolkit'
import userSlice from './user'
import moniterSlice from './apiMoniter'

export const store = configureStore({
    reducer : {
        user : userSlice,
        moniter : moniterSlice
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch