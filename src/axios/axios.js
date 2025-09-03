import axios from "axios";

const api = axios.create({
    baseURL: "",
    headers:{
        accept: "application/json",
        "Content-Type" : "application/json",
        
    },
});

const sheets = {
    toggleLED: (stateLED) => api.post("botaoled/data", stateLED),
};

export default sheets;