import { useState } from "react";

function Password(){
const[password,setPassword]=useState('')
const[show,setShow]=useState(null)
 
const showpass=(e)=>{
    setShow(1)

}
const hide=()=>{
    setShow(null)
}

    return(

    <div>
        <h1>Helo</h1>

        <input 
        type={show===1?"text":"password"}
        value={password}
        name="password"
        onChange={(e)=>setPassword(e.target.value)}
        
        />

        <button onClick={show===null?showpass:hide}>{show===null? "show":"hide"}</button>
    </div>
    
)
}

export default Password;