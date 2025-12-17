import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    task:[]
      
};

const taskSlice = createSlice({
    name:'task',
    initialState,
    reducers: {
       setTask:(state,action)=>{
        state.task = action.payload
       },
      updateTask: (state, action) => {
            state.task = state.task.map((t) => 
                t.id === action.payload.id ? {...t, ...action.payload} : t
            );
        },
    }
});
export const {setTask, updateTask} = taskSlice.actions;
export default taskSlice.reducer;