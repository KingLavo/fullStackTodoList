import mongoose from "mongoose"
import { Request } from "express";
 
export interface createUserRequest extends mongoose.Document {
    name: string;
    profileImg: string;
    email: string;
    password: string ;   
}

export interface updateUserRequest {
    name: string,
    email: string,
    password: string
}

export interface todoType extends mongoose.Document {
    title: string;
    userId: mongoose.Schema.Types.ObjectId;
    isCompleted: boolean;
}

export interface RequestAuth extends Request { 
    user?: mongoose.Document<any, any, any> | null;
}

export interface userData { 
    email: string
    profileImg: string,
}
 