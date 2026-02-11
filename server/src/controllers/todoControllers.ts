import { Response } from "express";
import TodoModel from "../models/todoModel";
import mongoose from "mongoose";
import { RequestAuth } from "../typesAliase/types";


//GET METHOD, TO GET ALL TODOs
//@GET http://localhost:8008/api/todo
//PUBLIC ROUTE
export const getAllTodos = async (req:RequestAuth, res:Response) => { 

     const userId = req.user?._id 

     try{
        const todos = await TodoModel.find({ userId }).sort({ createdAt:-1})

         if(todos.length < 1){ 
            return res.status(401).json({ message: "No todo, please add a todo"})
         }

        return res.status(200).json(todos)  

     }catch(error){
        return res.status(401).json({ message: "Fail to fetch todos..."})
     }
     
}


//POST METHODE:TO CRATE A TODO
//@POST http://localhost:8008/api/todo
//Private route to creat a todo
export const createTodo = async (req:RequestAuth, res:Response) => {

    const { title } = req.body;   

    //validate field
    if(!title.trim()){
      return  res.status(501).json({message:"Please Enter a Todo...!"});
   }

   //check for numbers
   if(!isNaN(Number(title))){
     return res.status(501).json({ message: "Todo cannot be a number"});
   } 

   try{

    const userId = req.user?._id

    //create a todo
    const newTodo = await TodoModel.create({title, userId });
    res.status(201).json(newTodo);

   }catch(error: Error | any){
     return res.status(500).json({ message: error.message });
   }
}

//delete a todo
//@DELETE http://localhost:8008/api/todo/643dcbf4e3b1f72b8c4e4f9a
//PARAMS: id Private Route
export const deleteTodo = async (req:RequestAuth, res:Response) => {

    const { id } = req.params;

    // Validate ObjectId
    if( !mongoose.Types.ObjectId.isValid(id)){
       return res.status(400).json({ message: "No such todo found"})
    }

    //delete a todo
    const deletedTodo = await TodoModel.findOneAndDelete({_id:id})

    //check if todo exists
    if(!deletedTodo){
        return res.status(404).json({ message: "No such todo found"})
    }

    res.status(200).json({
        message:"Todo deleted successfully",
        deletedTodo
    });
}

//updated a todo
//@DELETE http://localhost:8008/api/todo/643dcbf4e3b1f72b8c4e4f9a
//PARAMS: id Private Route
export const updatedTodo = async (req:RequestAuth, res:Response) =>{
     
    const { id } = req.params
    const { isCompleted } = req.body
    // Validate ObjectId
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(400).json({ message: "No such Document/Todo"})
    }
    //validate isCompleted field
    if(typeof isCompleted !== "boolean"){
        return res.status(400).json({ message: "isCompleted must be TRUE/FALSE"})
    }

    const newUpdatedTodo = await TodoModel.findOneAndUpdate({ _id:id }, { isCompleted }, { new:true } )

    if(!newUpdatedTodo){
        return res.status(404).json({ message: "No such Document/Todo"})
    }

    return res.status(200).json( newUpdatedTodo );
}

