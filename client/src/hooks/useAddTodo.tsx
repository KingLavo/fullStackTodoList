import axios, {  isAxiosError } from "axios";
import { setTodo } from "../redux/features/todoSlice";
import { useDispatch, useSelector } from "react-redux";
import { type RootState }  from "../redux/store/index";
import { type Todo, type UserInfo } from "../utilities/Types" 
import { useState } from "react"
import { settingHeaders } from "../utilities/settingHeaders";

 

export const useAddTodo = () => {

    const [error, setError] = useState<string | null>(""); 


    const dispatch = useDispatch();
    const todos  = useSelector((state: RootState) => state.todoReducer.todos as Todo[]);
    const userInfo  = useSelector((state: RootState) => state.userReducer.userInfo as UserInfo)   
      
    
    //todo addition function
    const addTodo = async (title: string) => {
        try{
            //send POST request to backend to add new todo
            const { status, data } = await axios.post("http://localhost:8008/api/todo",
                     { title }, 
                     settingHeaders( userInfo?.token as string )  
                    );

            //update the redux store with the new todo
            if(status === 201){
                dispatch(setTodo([data, ...todos])); 
                setError(null); 
            }
             
        }catch(err){ 
            if(isAxiosError(err)){
                setError(err.response?.data.message); 
            }else{
                setError("An unexpected error occurred");
            }             
        };
    }

    return { addTodo, error };
}