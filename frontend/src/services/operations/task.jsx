import { apiConnector } from "../../utils/apiConnector";
import { endPoints } from "../api";
import { setTask, updateTask } from "../../redux/slices/taskSlice";
import { setEmployees } from "../../redux/slices/userSlice";

export const createTask = (formData) => {
    return async (dispatch) => {
        try{
            const response = await apiConnector("POST", endPoints.createTask, formData);
            if(response.data.success){
                dispatch(setTask(response.data.task));
                
                alert("create task successful")
            }

        }catch(error){
            console.error("create task error:", error)
            throw error;

        }
    }
};

export const getAllEmployees = () => {
    return async(dispatch) => {
        try{
            const response = await apiConnector("GET","/user/getAllEmployees");
            console.log(response)
            dispatch(setEmployees(response.data.employees));
    
          }catch(error){
            console.log(error)
    
          }
    }
};

export const updateTasks = (status, id) => {
  return async (dispatch) => {
    try {
        console.log(id,status);
      const response = await apiConnector("PUT", endPoints.updateTask(id), { status,taskId:id,});
      
      

      if (response?.data?.success) {
        // Update Redux store
        dispatch(updateTask(response.data.task));

        
      } 
    } catch (error) {
      console.error("Update task error:", error);
      toast.error("Something went wrong while updating the task.");
    }
  };
};
