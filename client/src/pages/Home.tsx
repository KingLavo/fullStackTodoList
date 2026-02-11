import { useEffect /*, useState*/} from "react";
import { useSelector/*, useDispatch*/ } from "react-redux";
import { useFetchTodos } from "../hooks/useFetchTodo";    
import { type RootState }  from "../redux/store/index";
import TodoDetails from "../components/todoDetails";
import AddTodo from "./AddTodo";
import { type Todo } from "../utilities/Types"; 
// import { setUser } from "../redux/features/userSlice"

 
const Home = () => {
  // const dispatch = useDispatch()
  //fetch todos from backend and toggle isCompleted status
  const { fetchTodos, isLoading, error } = useFetchTodos(); 
   //get todos from redux store
  const todos  = useSelector((state: RootState) => state.todoReducer.todos as Todo[]);   

  useEffect(() => {
    const user:string | null = JSON.parse(localStorage.getItem("todoUser") as string)   
    if(user){ 
      fetchTodos();  
    } 
    
    // window.AbortController()
  },[]);

  return ( 
    <div className="w-full h-[100vh] my-4 "> 
      <AddTodo/>
      {todos && todos.map((todo) => (
        <TodoDetails key={todo._id} todo={todo} />
      ))} 
      { isLoading && <div 
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
         rounded-full
        animate-spin
        w-10 h-10 border-1 flex items-center justify-center
        border-4 border-teal-600 
        border-t-[#0b275a] border-t-6
      "></div>}
       {/* <div className="
       absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
       rounded-full
        animate-spin
       w-10 h-10 border-1 flex items-center justify-center
       border-4 border-teal-600 
       border-t-[#0b275a] border-t-6
       
       "></div> */}
      {error && <p>{error}</p>}   
    </div> 
  )
}

export default Home
