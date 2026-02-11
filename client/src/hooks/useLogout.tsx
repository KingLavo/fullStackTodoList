import { useDispatch } from "react-redux"
import { logoutUser } from "../redux/features/userSlice"
import { setTodo } from "../redux/features/todoSlice"

const useLogout = () => {
    const dispatch = useDispatch()
    //logout user
    const logout = ()=>{
        //removed item
        localStorage.removeItem("todoUser")
        //dispatch a logout action
        dispatch(logoutUser())  
        dispatch(setTodo(null))
    }

    return {logout}
}

export default useLogout
