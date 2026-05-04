import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    todos: []   // clearer: this is a list of todo items
}

const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: (state, action) => {
            state.todos.push({
                id: Date.now(),
                text: action.payload,
                completed: false
            })
        },
        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(
                todo => todo.id !== action.payload
            )
        },
        toggleTodo: (state, action) => {
            state.todos = state.todos.map(todo =>
                todo.id === action.payload
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        }
    }
})

// export actions
export const { addTodo, deleteTodo, toggleTodo } = todoSlice.actions;

// export reducer
export default todoSlice.reducer;