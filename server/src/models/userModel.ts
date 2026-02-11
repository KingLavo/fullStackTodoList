import mongoose from "mongoose";
import { createUserRequest } from "../typesAliase/types";
import bcrypt from "bcrypt"

export const userSchema = new mongoose.Schema<createUserRequest>({
    name: {
        type: String,
        required: true,
    }, 
    profileImg:{
        type: String,
        required: true,
    },     
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    }
},{ timestamps: true})

// userSchema.pre("save", async function(){
//     const salt = await bcrypt.genSalt(12)

//     this.password = await bcrypt.hash(this.password, salt)
// })  

// Exporting the User model    
const userModel = mongoose.model<createUserRequest>("User", userSchema);

export default userModel;
