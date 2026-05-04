// import React, { useState } from 'react'
// import { useSelector, useDispatch } from 'react-redux'
// import { adddtodo, deletetodo, toggle } from '../redux/action'

// function Todo() {
//     const [text, setText] = useState("");
//     const todos = useSelector(state => state.todos.todo);
//     const dispatch = useDispatch();

//     return (
//         <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
            
//             <h1 className="text-3xl font-bold mb-6">Todo App</h1>

//             {/* Input Section */}
//             <div className="flex gap-2 mb-6 w-full max-w-md">
//                 <input
//                     className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//                     value={text}
//                     onChange={(e) => setText(e.target.value)}
//                     placeholder="Enter a task..."
//                 />

//                 <button
//                     className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
//                     onClick={() => {
//                         const cleaned = text.trim();

//                         if (cleaned === "") {
//                             alert("Must add task");
//                             return;
//                         }

//                         dispatch(adddtodo(cleaned));
//                         setText("");
//                     }}
//                 >
//                     Add
//                 </button>
//             </div>

//             {/* Todo List */}
//             <div className="w-full max-w-md space-y-3">
//                 {todos.map(todo => (
//                     <div
//                         key={todo.id}
//                         className="flex justify-between items-center bg-white p-3 rounded-lg shadow"
//                     >
//                         <span
//                             onClick={() => dispatch(toggle(todo.id))}
//                             className={`cursor-pointer ${
//                                 todo.completed ? "line-through text-gray-400" : ""
//                             }`}
//                         >
//                             {todo.text}
//                         </span>

//                         <button
//                             className="text-red-500 hover:text-red-700"
//                             onClick={() => dispatch(deletetodo(todo.id))}
//                         >
//                             Delete
//                         </button>
//                     </div>
//                 ))}
//             </div>

//         </div>
//     )
// }


// export default Todo;



import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addTodo, deleteTodo, toggleTodo } from '../redux/redux'

function Todo() {
    const [text, setText] = useState("");
    const todos = useSelector(state => state.todos.todos);
    const dispatch = useDispatch();

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
            
            <h1 className="text-3xl font-bold mb-6">Todo App</h1>

            <div className="flex gap-2 mb-6 w-full max-w-md">
                <input
                    className="flex-1 p-2 border rounded-lg"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter a task..."
                />

                <button
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                    onClick={() => {
                        const cleaned = text.trim();

                        if (cleaned === "") {
                            alert("Must add task");
                            return;
                        }

                        dispatch(addTodo(cleaned));
                        setText("");
                    }}
                >
                    Add
                </button>
            </div>

            <div className="w-full max-w-md space-y-3">
                {todos.map(todo => (
                    <div
                        key={todo.id}
                        className="flex justify-between items-center bg-white p-3 rounded-lg shadow"
                    >
                        <span
                            onClick={() => dispatch(toggleTodo(todo.id))}
                            className={`cursor-pointer ${
                                todo.completed ? "line-through text-gray-400" : ""
                            }`}
                        >
                            {todo.text}
                        </span>

                        <button
                            className="text-red-500"
                            onClick={() => dispatch(deleteTodo(todo.id))}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Todo;