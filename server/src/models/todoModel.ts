 import mongoose from "mongoose";
import { todoType } from "../typesAliase/types";

const TodoSchema = new mongoose.Schema<todoType>({
    title: {
        type: String,
        required: true
    },
    userId: { 
        type: String,
        required: true  
    },
    isCompleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })


const TodoModel = mongoose.model<todoType>("Todo", TodoSchema);
export default TodoModel;