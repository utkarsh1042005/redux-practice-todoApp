import { createSlice , nanoid } from '@reduxjs/toolkit'

const initialState = {
  todos:[{id:"abc",task:"demo-task",isDone:false}],
};

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {

        addTodo:(state,action)=>{
            const newtodo={
                id:nanoid(),
                task:action.payload,
                isDone:false
            }
            state.todos.push(newtodo);
        },

        deleteTodo:(state,action)=>{
            state.todos=state.todos.filter((todo)=> todo.id !== action.payload);
        },
        markAsDoneTodo: (state, action) => {
            const todo = state.todos.find(t => t.id === action.payload);
            if (todo) {
              todo.isDone = true;
            }
          }
  },
});

// Action creators are generated for each case reducer function
export const { addTodo,deleteTodo,markAsDoneTodo } = todoSlice.actions
export default todoSlice.reducer