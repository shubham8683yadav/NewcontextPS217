import {link, Navlink} from "react-router-dom";

export default function Navbar(){
    return(
        <>
         <link to="/">Student</link>
         <Navlink to='/Home'>Home</Navlink>
         <Navlink to='/About'>About</Navlink>
         <Navlink to='/Content'>Content</Navlink>
         <Navlink to='/Student'>Stu</Navlink>
         <Navbar to="/User/:fname/:lname">User</Navbar>

         <a href="/">HELLO</a>
      
        </>
    )
}