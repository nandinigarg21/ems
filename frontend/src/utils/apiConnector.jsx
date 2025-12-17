import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    }
});


export const apiConnector = (method, url, data, headers, params) => {
    return axiosInstance({
        method, 
        url,
        data: data || undefined,
        headers: headers || undefined,
        params: params || undefined,
    });
};