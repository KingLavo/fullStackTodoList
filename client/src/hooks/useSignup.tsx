 import { type userInfo} from "../utilities/Types"
 import axios, { isAxiosError } from "axios"
 import { useState  } from "react"
 import { useDispatch } from "react-redux"
 import { setUser } from "../redux/features/userSlice"



const useSignup = () => {

   const dispatch = useDispatch()
   const [ error, setError ] = useState<string | null>("")

   //sign up a user with the below details
   const handleSignup = async(user: userInfo )=>{
      
      setError(null)
      //user details
    const  name:string = user.name
    const profileImg = user.profileImg
    const  email:string = user.email
    const  password:string = user.password

      try{
         const { data, status } = await axios.post("http://localhost:8008/api/users/signup", {
               name,
               profileImg,
               email,
               password 
            },
            {headers: { "Content-Type": "multipart/form-data" }},
            ) 
            
            if(status === 201){
               localStorage.setItem("todoUser", JSON.stringify(data))
               dispatch( setUser(data))
               setError("")
            }
           
      }catch(err){
         if(isAxiosError(err)){  
            setError( err.response?.data.message )
         }else{
            setError("Internal server Error")
         }

      }
    
   }

   return { handleSignup, error }
}

export default useSignup
//  const response = await fetch("http://localhost:8008/api/users/signup",{
    //     method: 'POST',
    //     headers:{
    //       "Content-Type":"application/json",
    //     },
    //     body:JSON.stringify(UserSignup)
    //  }) 

    //  const json = await response.json()
    //  if(response.ok){
    //     setData( json)
    //  }