import { useState } from "react"
import useLogIn from "../hooks/useLogIn"
import { LiaEyeSolid } from "react-icons/lia";
import { LiaEyeSlashSolid } from "react-icons/lia";
import { FaRegUser } from "react-icons/fa";

// login component
const Login = () => {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const [passwordVisible, setPassWordVisible] = useState<boolean>(false);
  
  const {  loginUser, error  } = useLogIn()
  // handle submit function 
  const handleLogin = async(e: React.FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    e.stopPropagation() 
    await loginUser(email, password ) 
  }
 
 
  return (
    <div className="w-4/6 h-[75vh] mx-auto my-13">
      <h1 className=" flex items-center justify-center w-10 h-10 border-1 mx-auto rounded-full">
        <FaRegUser size="20" className="text-center"/>
      </h1>
      <form onSubmit={ handleLogin} autoComplete="off" className="mt-8">
        <div>
            <input
              type="text"
              value={email}
              placeholder="Enter Your email"
              onChange={ e => setEmail(e.target.value)}
              className=" h-full  focus:outline-none focus:ring-0 border-1 border-gray-400 w-full py-4 px-2.5 my-6 rounded-lg"  
            />
        </div>
          {/* user password to login */}
         <div className="flex items-center border-1 border-gray-400 py-4 px-2.5 my-6 rounded-lg">
            <input 
              type={ passwordVisible ? "text" : "password" }
              value={password}
              placeholder="Enter Your password"
              onChange={ e => setPassword(e.target.value)}
               className=" w-full h-full  focus:outline-none focus:ring-0 focus:border-transparent my" 
            />  
            { passwordVisible ?  
              <LiaEyeSolid className="cursor-pointer text-gray-500" onClick={ ()=>setPassWordVisible(!passwordVisible) } size={20} />   
              :  
              <LiaEyeSlashSolid className="cursor-pointer text-gray-500" onClick={ ()=>setPassWordVisible(!passwordVisible)  }  size={20} /> 
            }  
         </div>
         <button className="cursor-pointer border-1 border-gray-400 rounded-sm py-3 px-8 w-40 mb-8 mx-auto my-10 flex items-center justify-center">Login</button>
         { error && <p className="text-red-600">{error}</p>}
      </form>
    </div>
  )
}

export default Login


 {/* <LiaEyeSolid id="toggleIcon" className="cursor-pointer" size={20} onClick={ ()=> togglePasswordVisibility("passwordField", "toggleIcon") }  />  */}