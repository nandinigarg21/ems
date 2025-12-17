import {createSlice} from '@reduxjs/toolkit'

const initialState = {
      user: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null ,
    token: localStorage.getItem("token") ? JSON.parse(localStorage.getItem("token")) : null,
    employees: []
};

const userSlice = createSlice({
    name:'user',
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
            
        },
        setToken: (state, action) => {
            state.token = action.payload;
        },
        setEmployees: (state, action)=>{
            state.employees = action.payload;
        }
        
    }
});
export const {setUser, setToken, setEmployees} = userSlice.actions;
export default userSlice.reducer;