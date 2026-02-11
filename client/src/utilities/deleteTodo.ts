import axios from "axios";
 //request to the backend to delete a todo by id
const requestTodoDeletion = async (id: string | number): Promise<void> => {
    try {
        const { status } = await axios.delete(`http://localhost:8008/api/todo/${id}`,
            {
                headers:{
                    "Authorization": `Bearer ${ JSON.parse( localStorage.getItem("todoUser") as string).token }`
                }
            }
        );
        if (status === 200) {
            return;
        }                
    } catch (error) {
        throw new Error("Failed to delete todo: " + error);
    }
};

export { requestTodoDeletion };
