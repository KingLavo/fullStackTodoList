 import { useState } from "react"
 import { type userInfo  } from "../utilities/Types"
 import useSignup  from "../hooks/useSignup"   

// Signup page component
const Signup = () => {  

  const { handleSignup, error } = useSignup()
  //user details state
  const [user, setUser] = useState<userInfo>({name: "", profileImg: null, email: "", password: ""})

  //handle input changes
 const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const { name, value } = e.target;

    setUser((prevUser) => ({...prevUser,[name]: value,}));

    const file = e.target.files?.[0] || null;

    if (file) {
    setUser((prev) => ({ ...prev, profileImg: file }));
   }
  }

 //submite/create a user
  const handleSignupUser = async(e: React.FormEvent<HTMLFormElement>  ) => {
    e.preventDefault();
    e.stopPropagation(); 

    const userDetail:userInfo = {
      name:  user.name,
      profileImg: user.profileImg,
      email:  user.email,
      password:  user.password
    } 
    
    await handleSignup(userDetail)    
    setUser({name: "", profileImg: null, email: "", password: ""})
  }
   

  return (
    <div className="w-4/6 h-[75vh] mx-auto my-13">
      <h1 className="text-center">Signup Page</h1> 
       <form onSubmit={handleSignupUser} autoComplete="off" className="flex flex-col gap-4 w-[300px] mx-auto">
        <div className="form_control flex flex-col gap-2">
          <input 
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
            placeholder="Enter your name" 
            className="h-full focus:outline-none focus:ring-0 border-1 border-gray-400 w-full py-4 px-2.5 my-3 rounded-lg" 
          />
        </div>
        {/* user image */}
        <div className="form_control flex flex-col gap-2" >
          <input 
            type="file"  
            accept="image/*"
            onChange={handleChange} 
            className="h-full focus:outline-none focus:ring-0 border-1 border-gray-400 w-full py-4 px-2.5 my-3 rounded-lg"
          />
        </div>
        {/* user email */}
         <div className="form_control flex flex-col gap-2" >
            <input 
              type="text" 
              name="email"
              value={user.email}
              placeholder="Please Enter your email"
              onChange={handleChange} 
              className="h-full focus:outline-none focus:ring-0 border-1 border-gray-400 w-full py-4 px-2.5 my-3 rounded-lg"
            />
        </div>
        {/* user password */}
         <div className="form_control flex flex-col gap-2" >
            <input 
              type="text" 
              name="password"
              value={user.password}
              placeholder="Please Enter your password"
              onChange={handleChange} 
              className="h-full focus:outline-none focus:ring-0 border-1 border-gray-400 w-full py-4 px-2.5 my-3 rounded-lg"
            />
        </div>
        <button className="cursor-pointer border-1 border-gray-400 rounded-sm py-3 px-8 w-40 mb-8 mx-auto my-3 flex items-center justify-center">Sign Up</button>
        { error && <p className="text-red-600 font-bold text-lg">{error}</p>}
      </form> 
    </div>
  )
}

export default Signup
