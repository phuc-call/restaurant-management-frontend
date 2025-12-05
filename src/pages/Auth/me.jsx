import axios from "axios";
export const getProfile=async()=>{
    const token=localStorage.getItem("jwt-token");
    return axios.get("http://localhost:8080/api/auth/me",{
        headers:{
            Authorization:`Bearer ${token}`
        },
    });
}