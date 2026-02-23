// import Student from "./Student"

import {Routes, Route } from "react-router-dom";
import Contact from "./Contact";
import Home from "./Home";
import About from "./About";
import Error from "./Error";
import Navbar from "./Navbar";
import User from "./User";



function App()
{
  return(
  <>
    {/* <Student/> */}
    <Navbar/>
    
    <Routes>
    <Route path="/home" element={<Home />}></Route>
    <Route path="/About" Component={About}></Route>
    <Route path="/Contact" Component={()=><Contact/>}></Route>
    {/* <Route path="/" Component={Subject}></Route> */}
    <Route path="*" Component={Error}/>
    <Route path="/Student" element={<Student />}></Route>
     <Route path="/User/:fname/:lname" element={<User />}></Route>
    </Routes>
  </>
  )
}


export default App