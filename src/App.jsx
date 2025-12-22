import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider } from './contexts';
import { TodoForm, TodoItem } from './components';

function App() {
  const [todos,setTodos] = useState(()=>{
    const todos = JSON.parse(localStorage.getItem("todos"));
    return todos && todos.length > 0 ? todos : []
  });
  const createTodo = (todo) =>{
    setTodos((prev)=>[{id:Date.now(), ...todo}, ...prev]);
    console.log("todos,todos", todos);
  }
  const deleteTodo = (deleteId) =>{
    setTodos((prevTodos)=> prevTodos.filter((todo)=>todo.id !== deleteId))
  }
  const updateTodo = (id, newTodo) => {
    setTodos((prevTodos)=> prevTodos.map(todoItem =>todoItem.id === id ? { ...todoItem, todo: newTodo } : todoItem));
  };
  const toggleComplete = (id) =>{
    setTodos((prevTodos)=> prevTodos.map((todoItem)=>todoItem.id === id ? {...todoItem, completed: !todoItem.completed} : todoItem));
  }
  useEffect(()=>{
        localStorage.setItem("todos",JSON.stringify(todos));
  },[todos])
  
   return (
    <TodoProvider value={{todos,createTodo,updateTodo,deleteTodo,toggleComplete}}>
    <div className="bg-[#172842] min-h-screen py-8">
      <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
        <h1 className="text-2xl font-bold text-center mb-8 mt-2">Manage Your Todos</h1>
        <div className="mb-4">
          <TodoForm/>
        </div>
        <div className="flex flex-wrap gap-y-3">
          {todos.map((todoItem)=>(
          <div key={todoItem.id} className='w-full'>
            <TodoItem todo={todoItem}/>
          </div>
          ))}   
        </div>
      </div>
    </div>
    </TodoProvider>
  )
}

export default App
