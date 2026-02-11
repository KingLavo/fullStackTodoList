import { BrowserRouter, Route, Routes,Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Signup from './pages/Signup' 
import { useSelector, useDispatch  } from "react-redux"
import { type RootState } from "./redux/store" 
import { type UserInfo } from "./utilities/Types" 
import { useEffect } from "react"

import { setUser } from "./redux/features/userSlice"

function App() { 
  
  const userInfo  = useSelector((state: RootState) => state.userReducer.userInfo as UserInfo) 
  const dispatch = useDispatch()

  useEffect(()=>{
    const user:string = JSON.parse(localStorage.getItem("todoUser") as string)
    if(user){
      dispatch(setUser(user))
    }
  },[])   

  return (
    <div className="w-[90%] md:w-[40%] mx-auto">
      <BrowserRouter>
        <Navbar /> 
          <Routes>
            { userInfo ? <Route path="/" element={ <Home />}  /> : <Route path="/" element={ <Navigate to="/login" /> } /> }
            { !userInfo ? <Route path="/login" element={<Login />} /> :  <Route path="/login" element={ <Navigate to="/" /> } /> }
            { !userInfo ? <Route path="/signup" element={<Signup />}/> :  <Route path="/signup" element={ <Navigate to="/" /> } /> }
          </Routes> 
      </BrowserRouter>
    </div>
  )
}

export default App
