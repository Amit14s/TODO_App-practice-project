import { useContext, useState } from "react"
import TodoContext from "../../ContextAPI/Contextapi";
function Todo({todo}){
    const {setTodolist,todolist} = useContext(TodoContext)
    const [isedit,setIsedit]=useState(false);
    const [edittext,setEdittext]=useState(todo.text);
    return(
        <div>
           {(isedit)?<input type="text" value={edittext} onChange={(e)=>setEdittext(e.target.value)}/>:<span>{todo.text}</span>}
           <button onClick={()=>setTodolist(prev=>prev.filter(tod => tod.id !== todo.id))}>DELETE</button>

           <button
           onClick={()=>{
            setTodolist(prev=>prev.map((t)=>(t.id==todo.id)?{...t,text:edittext}:t))
            setIsedit(!isedit);
            
           }}
           >{(isedit)?'SAVE':'EDIT'}</button>
        </div>
    )
}
export default Todo 