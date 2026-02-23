import { useContext } from "react";
import {sc , sname} from "./Subject";

function student(){
    var score=useContext(sc);
    var name=useContext(sname);

    return(
        <>
        <h1> tudent name: {name}</h1>
        <h2> score: {score}</h2>
        </>
    )
}

export default student