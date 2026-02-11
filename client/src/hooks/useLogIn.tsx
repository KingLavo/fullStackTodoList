import axios , { isAxiosError } from "axios" 
import { useState } from "react"
import { setUser } from "../redux/features/userSlice"
import { useDispatch } from "react-redux"  
//user login hook with a login user, error
const useLogIn = () => {

   const [error, setError ] = useState<string>("")
   const dispatch = useDispatch() 

   //login 
   const loginUser = async( email:string, password:string)=>{
      try{
         const { data, status } = await axios.post("http://localhost:8008/api/users/login", { 
               email,
               password 
            }) 
            
            if(status === 200){
               localStorage.setItem("todoUser", JSON.stringify(data))
               dispatch(setUser(data))
               setError("") 
            }
           
      }catch(err){
         if(isAxiosError(err)){  
            setError( err.response?.data.message )
         }else{
            setError("Internal server Error")
         }

      }

   };

   

   
   return { loginUser, error }
}


export default useLogIn
