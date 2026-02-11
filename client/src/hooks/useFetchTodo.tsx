import { setTodo } from "../redux/features/todoSlice";
import axios, { isAxiosError } from "axios"; 
import { useDispatch, useSelector } from "react-redux";
import { type RootState }  from "../redux/store/index";
import { type Todo, type UserInfo } from "../utilities/Types"
import { useState } from "react"
// import { type UserInfo } from "../utilities/Types" 
import { settingHeaders } from "../utilities/settingHeaders";




// useFetch, to fetch all todos...
export const useFetchTodos = () => {

    const [ isLoading, setIsLoading ] = useState<boolean | null >( false )
    const [error, setError] = useState<string | null>("")

    const todos  = useSelector((state: RootState) => state.todoReducer.todos as Todo[] );    
    const userInfo  = useSelector((state: RootState) => state.userReducer.userInfo as UserInfo)    

    const dispatch = useDispatch(); 

    //function to fetch/GET all todos from backend
    const fetchTodos = async () => {   

        setIsLoading( true )
        try{ 
            const { status, data } = await axios.get("http://localhost:8008/api/todo", {
                headers: {
                    "Authorization": `Bearer ${JSON.parse( localStorage.getItem("todoUser") as string).token }`
                }
            }  );

            //update the redux store with fetched todos
            if(status === 200){
                dispatch(setTodo(data));
                setIsLoading(false)
            } 
        
        }catch(error){ 
            if(isAxiosError(error)){
              const message:string = error.response?.data.message 
              setError(message)
              setIsLoading(false)
            }else{
              setError("Failed to fetch todos");            
            } 
            setIsLoading(false)
        }
    };

    //toggle isCompleted status of a todo
    const toggleIsCompleted = async(id: string | number, isCompletedCurrentValue: boolean) => {
    //logic to toggle isCompleted status
    if(!todos) return;
    //update the specific todo's isCompleted status
    const updatedTodos = todos.map(todo => {
      if(todo._id === id){
        return { ...todo, isCompleted: !todo.isCompleted }
      }
      return todo;
    });

    //send the update to the backend
    await axios.put(`http://localhost:8008/api/todo/${id}`, {
        isCompleted: !isCompletedCurrentValue
    },
    settingHeaders( userInfo?.token as string)
  ); 

    //update the redux store with the updated todos
    dispatch(setTodo(updatedTodos));
  }

    return { fetchTodos, toggleIsCompleted, isLoading, error};
}