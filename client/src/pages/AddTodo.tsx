import { useState } from "react"
import { useAddTodo } from "../hooks/useAddTodo";
import { IoMdAdd } from "react-icons/io";

const AddTodo = () => {

    const { addTodo, error } = useAddTodo();
    const [title, setTitle] = useState<string >("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        e.stopPropagation();
        await addTodo(title);
        setTitle(""); //clear the input field after adding
    }

  return (
    <div>
      <form onSubmit={handleSubmit} 
        className="flex justify-between rounded-lg border-2 border-gray-700 w-full mx-auto mb-8 p-3">
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="Enter todo title"
          className=" w-5/6 h-full  focus:outline-none focus:ring-0 focus:border-transparent"  
        />
        <button type="submit" className="text-2xl font-bold"><IoMdAdd/></button>
      </form>
      <p>{error}</p> 
    </div>
  )
}

export default AddTodo
