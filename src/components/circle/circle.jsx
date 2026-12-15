import { useState } from "react";

function Circle() {

  const [circles, setCircles] = useState([]);

  const addCircle = () => {
    
    
      setCircles((prev)=>[
        ...prev,
        {id:Date.now()+Math.random(),color:"white"}

      ])

    
  };

const changecolor=(id)=>{

  setCircles((prev)=>prev.map((item)=>item.id===id ?
  {
   ...item,
   color:item.color==="white"? "grey":"white"
  } :item
))

}
 const deletecircle=(id)=>{
         setCircles((prev)=>prev.filter((item)=>item.id!==id))

 }
    const style={
 
           circle:{
            height:"50px",
            width:"50px",
            borderRadius:"50%",
            border:"2px solid black",
            backgroundColor:"white"
           },
          container:{
             display:"flex",
             gap:"20px",
             
           }
    }

const resetbutton=()=>{
    setCircles((prev)=>prev.map((item)=>({...item,color:"white"})))
}

const whitecircle=circles.filter((item)=>item.color==="white").length
const greycircle=circles.filter((item)=>item.color==="grey").length
  return (
    <div>
      <button onClick={addCircle}>
        Add Circle
      </button>
<button onClick={resetbutton}>
        Reset
      </button>

      <h1>White circle:{whitecircle}</h1>
      <h1>Total circle:{circles.length}</h1>
     <h1>Grey circle:{greycircle}</h1>
      <div>
        {circles.map((item)=>(
            <div style={style.container}>
             <li key={item.id} style={{...style.circle,backgroundColor:item.color}} onClick={()=>changecolor(item.id)}></li> 
              <button onClick={()=>deletecircle(item.id)}>Delete</button> 
            
            </div>
        ))}
      



      </div>
    </div>
  );
}

export default Circle;