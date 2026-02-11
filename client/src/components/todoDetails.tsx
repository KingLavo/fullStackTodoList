import { type TodoDetailsProps } from "../utilities/Types" 
import { useFetchTodos } from "../hooks/useFetchTodo"; 
import { useDispatch } from "react-redux";  
import { removeTodo  } from "../redux/features/todoSlice";
import { requestTodoDeletion } from "../utilities/deleteTodo";
import { RiDeleteBin6Fill } from "react-icons/ri";
import { formatDistanceToNow} from "date-fns"


const TodoDetails = ({ todo}:TodoDetailsProps) => {
  const { toggleIsCompleted } = useFetchTodos(); 
  const dispatch = useDispatch();
  
  //delete a todo handler
  const handleDeleteTodo = async(id: string | number) => {
    await requestTodoDeletion(id);
    dispatch(removeTodo(id));
  }

  return (  
    <div key={todo._id} className="flex items-center justify-between border-b-2 border-gray-400 h-20">
      <div className="flex items-center gap-4 "> 
        <input  type={"checkbox"} 
          defaultChecked={todo.isCompleted} 
          onClick={() => {toggleIsCompleted(todo._id, todo.isCompleted)}} 
          className={todo.isCompleted ? "outline-none border-0 border-white ": ""}
        /> 
        <h2 className={todo.isCompleted ? "line-through capitalize text-lg font-2xl":"capitalize text-lg font-2xl"}>{todo.title}</h2> 
        <p>{ formatDistanceToNow(new Date(todo.createdAt), { addSuffix: true})}</p>
      </div>
      <div className="grid place-content-center del ">
        { todo.isCompleted && <button className="bg-[#AE2C11] rounded-full cursor-pointer" onClick={()=>handleDeleteTodo(todo._id)}><RiDeleteBin6Fill className="text-2xl"/></button> }
      </div>
    </div>   
  )
}

export default TodoDetails
