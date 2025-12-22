/* eslint-disable no-unused-vars */
import { createContext,useContext } from "react";

export const todoContext = createContext({
    todos:[
        {
            id:1,
            todo:"todo message",
            completed:true,
        }
    ],
    createTodo:(todo)=>{},
    updateTodo:(id,todo)=>{},
    deleteTodo:(id)=>{},
    toggleComplete:(id)=>{}
});

export const useTodo = () =>{
   return useContext(todoContext);
}

export const TodoProvider = todoContext.Provider;