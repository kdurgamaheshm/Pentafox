import React from 'react'

const TodoList = () => {
    function TodoList({todos,removeTodo}){
        return(
            <ul>
                {todos.map(todo=>(
                    <li key={todo.id}>
                        <input  defaultValue={todo.text}/>
                        <button onClick={()=>
                            removeTodo(todo.id)}>Delete</button>
                        
                    </li>
                ))}
            </ul>
        )
    }
  return (
    <div>TodoList</div>
  )
}

export default TodoList