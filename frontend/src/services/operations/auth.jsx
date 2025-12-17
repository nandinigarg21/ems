import { apiConnector } from "../../utils/apiConnector";    
import { setUser } from "../../redux/slices/userSlice";
import { endPoints } from "../api";
import { setToken } from "../../redux/slices/userSlice";

export const signup = (formData, navigate) => {
    return async (dispatch) => {
        try{
            const response = await apiConnector("POST", endPoints.signup, formData);
            if(response.data.success){
                dispatch(setUser(response.data.user));
                dispatch(setToken(response.data.token));

                localStorage.setItem("user", JSON.stringify(response.data.user));
                localStorage.setItem("token", JSON.stringify(response.data.token));

                navigate("/dashboard");
                alert("signup successful")
            }

        }catch(error){
            console.error("signup error:", error)
            throw error;

        }
    }
}

export const login = (formData, navigate) => {
    return async(dispatch) =>{
        try{
            const response = await apiConnector("POST", endPoints.login, formData);
                if(response.data.success){
                    dispatch(setUser(response.data.user));
                dispatch(setToken(response.data.token));

                localStorage.setItem("user", JSON.stringify(response.data.user));
                localStorage.setItem("token", JSON.stringify(response.data.token));

                navigate("/dashboard");
                alert("login successful")
                }
            

        }catch(error){
            console.error("login error:", error)
            throw error;

        }
    }
}

export const logout = () => {
    return (dispatch) => {
        dispatch(setUser(
            null
        ));
        dispatch(setToken(
            null
        ))
        localStorage.removeItem("token");
    localStorage.removeItem("user");
    alert("Logged out successfully");
    }
}
