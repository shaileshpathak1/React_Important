import axios from "axios";

const api=axios.create({
   "Content-Type":"application/json"
})

export default api;