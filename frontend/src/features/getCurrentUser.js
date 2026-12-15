import api from "../../utils/axios.js";

const getCurrentUser=async()=>{
    try{
        const {data}=await api.get("api/me")
        console.log(data);
    }catch(err){
        console.log(err);
    }
}
export default getCurrentUser