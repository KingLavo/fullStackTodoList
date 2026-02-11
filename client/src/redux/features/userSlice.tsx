import { createSlice } from "@reduxjs/toolkit"  
 import { type UserInfo  } from "../../utilities/Types"  


const initialState:{ userInfo: UserInfo | null} ={ 
     userInfo:null
} 

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.userInfo = action.payload
        },
        logoutUser: (state) => {
            state.userInfo = null
        }
    }
})
export const { setUser, logoutUser } = userSlice.actions
export default userSlice.reducer