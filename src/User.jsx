import { useLocation, useParams } from "react-router-dom"

export default function User(){
    var{fname,lname}=useParams();
    var location=useLocation();
    return(
        <>
          <h1>This is from user page</h1>
          <h1> User name is :{fname} {lname}</h1>
          <h5>current url:{location.pathname}</h5>
        </>
    )
}