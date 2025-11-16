import { useSelector } from "react-redux"
import AddForm from "./AddForm"
import { useDispatch } from "react-redux"
import { deleteTodo , markAsDoneTodo } from "../features/todo/todoSlice"
export default function Todo(){
    
    const todos=useSelector((state)=>state.todos)
    

    const dispatch=useDispatch();

    const handleDelete=(id)=>{
        
        dispatch(deleteTodo(id));    

    }

    const handleMarkDone=(id)=>{
        dispatch(markAsDoneTodo(id));
    }
    return(
        <>
        <AddForm/>
        <h2>Todo List</h2>
        <ul>
            {todos.map((todo)=>(
                
                <li key={todo.id} className={todo.isDone? "done":""}>{todo.task}
                <button onClick={()=>handleDelete(todo.id)}>Delete</button>
                <button onClick={()=>handleMarkDone(todo.id)}>Mark As Done</button>
                </li>

            ))
            }
        </ul>
        </>
    )
}