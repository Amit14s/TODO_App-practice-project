import { useState } from "react";

function AddTodo({ setTodolist} ){
     let todolist="";
    return(
       
        <div>
            <input
             type="text" 
             placeholder="ADD TODO"
             onBlur={(e)=>{
               todolist=e.target.value;
             }}
            />
            <button onClick={() => setTodolist(prev=>[...prev,{id:Date.now(),text:todolist}])}>Add</button>
        </div>
    )
}
export default AddTodo