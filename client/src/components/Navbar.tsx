import { NavLink } from "react-router-dom"
import useLogout from "../hooks/useLogout"
import { useSelector } from "react-redux"
import { type RootState } from "../redux/store" 
import { type UserInfo } from "../utilities/Types" 
import { LuLogOut } from "react-icons/lu";


//navbar
const Navbar = () => {

  const { logout } = useLogout()
   
  const userInfo  = useSelector((state: RootState) => state.userReducer.userInfo as UserInfo)   
 
  return (
    <nav className="flex justify-between items-center p-2 "> 
      <NavLink to="/">
        <h1 className="text-xl">Todo...</h1>
      </NavLink> 
      { !userInfo && 
          (
            <div className="flex gap-5"> 
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/signup">Signup</NavLink>
            </div>
          )
      }
      { userInfo && 
        (
          <div className="flex justify-center align-center relative"> 
            { 
                userInfo.userData?.profileImg 
                  &&
                userInfo.userData?.email &&
                (
                    <img 
                      src={`${userInfo.userData?.profileImg}`} 
                      alt={userInfo.userData?.email}
                      className="w-12 h-12 mt-2 rounded-full" 
                    />
                )  
            }
            <div className="flex flex-col justify-center items-center">
              <button onClick={logout} className="flex items-center gap-2 rounded-lg
                hover:bg-[#f1f1f1] 
                
                transition delay-150 duration-300 ease-in-out  
                my-3 ml-1 cursor-pointer capitalize p-2.5">
                <LuLogOut  className="text-2xl"/>
                log out
              </button>
              {/* <span>{userInfo.userData?.email}</span> */}
            </div>
          </div>
        )
      }
    </nav>
  )
}

export default Navbar
