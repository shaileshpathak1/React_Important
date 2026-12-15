import {useState} from 'react'

function Todo(){
 
const[todos,setTodos]=useState([])
 
const[todo,setTodo]=useState('')
const[editid,setEdit]=useState(null)

const addtodo=()=>{
    if(!todo){
        alert("Please enter task")
    }
    else{
        setTodos((prev)=>[
            ...prev,
            {
             id: Date.now()+Math.random(),
              todo:todo,
              completed:false
            }
        ])

        setTodo('')
    }
}

const deletetodo=(id)=>{
      const filterdata=todos.filter((item)=>item.id!=id)
      console.log(filterdata)
      setTodos(filterdata);
     
}
const edittodo=(id)=>{
        const filterid=todos.filter((item)=>item.id===id)
        console.log(filterid)
        setTodo(filterid[0].todo)
        setEdit(filterid[0].id)
        
}

const updatetask=()=>{
    setTodos((prev)=>prev.map((item)=>item.id===editid ? { ...item,todo:todo}:item))
    setTodo('')
    setEdit(null)
}

return(
<div>
 <h1>My Todo Application</h1>
 <div>
    
    
</div>

<div>
<input

 type="text"
 value={todo}
 onChange={(e)=>setTodo(e.target.value)}

/>

<button onClick={editid!==null? updatetask:addtodo}>{editid!==null? "Update Task":"+Add Task"}</button>

<div>

 {todos.map((item)=>(
    <div>
    <li key={item.id}>{item.todo}</li>
    <button onClick={()=>edittodo(item.id)}>Edit</button>
    <button onClick={()=>deletetodo(item.id)}>Delete</button>
     </div>
 ))}
</div>


</div>





</div>
  


)


}
export default Todo;