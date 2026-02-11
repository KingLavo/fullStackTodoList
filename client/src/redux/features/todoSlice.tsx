import { createSlice } from "@reduxjs/toolkit" 
import { type Todo } from "../../utilities/Types"


const initialState = { 
    todos: [] as Todo[],
    completedTodo: [] as Todo[],
    activeTodos: [] as Todo[],  
}

const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        setTodo: (state, acton )=>{
            state.todos = acton.payload
        },
        removeTodo: (state, action )=>{
            state.todos = state.todos.filter( (todo:Todo) => todo._id !== action.payload )
        },
        filterIsCompleted: ( state )=>{
            state.completedTodo =  state.todos.filter( (todo:Todo) => todo.isCompleted)
        },
        filterActiveTodos: ( state )=>{
            state.activeTodos = state.todos.filter( (todo:Todo) => todo.isCompleted === false)
               },
        getAllTodos: (state)=>{
             state.todos = state.todos.map( (todo:Todo) =>{
                return todo
            })
        },
        // toggleCompleted: (state, action )=>{
        //     state.completedTodo = state.completedTodo.map((todo:Todo) =>{
        //         if(todo._id === action.payload){
        //             return {...todo, isCompleted: !todo.isCompleted}
        //         }
        //      return todo
        //     })
        // },
        // deleteCompleted:( state, action )=>{
        //     state.completedTodo = state.completedTodo.filter( (todo:Todo) => todo._id !== action.payload)
        // },
        clearCompletedTodo: ( state )=>{
            state.completedTodo = []
        },
        todosClearCompleted: (state)=>{
            state.todos = state.todos.filter((todo:Todo) => todo.isCompleted === false)
        }
        
    }
})

export const { setTodo, removeTodo } = todoSlice.actions
export default todoSlice.reducer
