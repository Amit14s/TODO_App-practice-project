import Todo from "../Todo/todo"
import TodoContext from "../../ContextAPI/Contextapi";
import { useContext } from "react"
function TodoList(){
    const {todolist,setTodolist} =useContext(TodoContext);
    return(
        <div>
         {todolist.map((t)=><Todo  key={t.id} todo={t}/>)}
        </div>
    )
}
export default TodoList