import { useState ,useEffect} from "react";

function Checkbox(){
    const [selected,setSelect]=useState([])



const data=["react","node","express","mongoddb"]

console.log(selected);

const selectall=(e)=>{
    if(e.target.checked){
    setSelect(data)
    }
    else{
        setSelect([])
    }
}

const handlecheck=(item)=>{
   if(selected.includes(item)){
    setSelect(selected.filter((value)=>value!=item))
   }
   else{
    setSelect([...selected,item])
   }
}
return(

    <div>
    <h1>Selected:{selected?.length}</h1>
      
         <div>
          <input
          type="checkbox"
          checked={selected.length===data.length}
          onChange={selectall}
          
          
          />

        <label>Select All</label>
      </div>

     {data.map((item,index)=>(
       <div>
    


        <div style={{display:"flex", gap: "8px"}}>
        <input 
        type="checkbox"
        checked={selected.includes(item)}
        onChange={()=>handlecheck(item)}
        
        />

       <span>{index+1}.{item}</span>
     </div>

     </div> 
     ))

    
}

    </div>

)




}
export default Checkbox;