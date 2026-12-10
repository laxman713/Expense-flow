import axios from "axios";

const deleteExpenseService = async(expenseId)=>{
    const token = sessionStorage.getItem("token");
    const response = await axios.delete(`/expenses/delete/${expenseId}`,{
        headers:{
            Authorization:`Bearer ${token}`
        }
    });
    
    return response.data;
}

export default deleteExpenseService;