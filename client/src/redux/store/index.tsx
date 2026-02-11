import { configureStore} from "@reduxjs/toolkit"
import todoReducer from "../features/todoSlice"
import userReducer from "../features/userSlice"



const store = configureStore({
    reducer:{
        todoReducer,
        userReducer
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
 

export default store