import { createSlice } from "@reduxjs/toolkit";

interface user{
    username : string
}

interface userState{
    user : user[]
}

const initialState: userState = {
    user : []
}

const userSlice = createSlice({
    name : "userSlice",
    initialState , 
    reducers : {

    }
})

export default userSlice.reducer