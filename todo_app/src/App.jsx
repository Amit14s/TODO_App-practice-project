import { useState } from 'react'
import './App.css'
import TodoList from './components/TodoList/TodoList'
import AddTodo from './components/AddTodo/AddTodo'
import TodoContext from './ContextAPI/Contextapi'
function App() {
  const [todolist,setTodolist] = useState([
    {id:1,text:'todo 1'},
    {id:2,text:'todo 2'},
])

  return (
    <TodoContext.Provider value={{todolist,setTodolist}}>
      <AddTodo setTodolist ={setTodolist}/>
      <TodoList />
       
    </TodoContext.Provider>
  )
}

export default App
