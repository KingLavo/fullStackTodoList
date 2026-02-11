import { Request, Response } from "express-serve-static-core";
import userModel  from "../models/userModel"; 
import { updateUserRequest } from "../typesAliase/types";
import {  isEmail, isStrongPassword } from "validator";
import { genJwtToken } from "../utils/genJwtToken"
import bcrypt from "bcrypt";  
//user response data interface
import { userData } from "../typesAliase/types";

//POST METHOD, TO LOGIN A  USER
//@POST http://localhost:8008/api/users/login   
//PUBLIC ROUTE
 export const loginUser = async ( req:Request, res:Response)=>{ 
    //get data from request body
    const { email, password } = req.body;
    //validate field
    if(!email || !password){
       return res.status(501).json({message:"All fields are required"});
    }

    try {
        // Check if user exists
        const user = await userModel.findOne({email});

        if(!user){
             return res.status(501).json({ message:"Invalid email or password"});
        } 
        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if(!isMatch){
            return res.status(501).json({ message:"Invalid email or password"});
        } 
        // Generate JWT token
        const token = genJwtToken( user._id as string );

        // Respond with token and user info
        const userData: userData = {  
            email: user.email,
            profileImg: user.profileImg
        };
         
        res.status(200).json({ token, userData });

    }catch(error:Error | any){ 
        res.status(400).json({ error: error.message });
    }
 }

//POST METHODE:TO CRATE A USER
//@POST http://localhost:5000/api/user
//Public route to creat a user
export const createUser = async (req:Request<{}, any, updateUserRequest>, res:Response) => {  
    
        const { name, email, password} = req.body; 

        const profileImg = req.file 
         
            //validate field
         if(!name || !profileImg || !email || !password  ){
           return  res.status(501).json({message:"All fields are required"});
        } 
        
        if(profileImg === undefined ){
           return  res.status(501).json({message:"Please add a profile image"});
        }

        // Validate email format
        if( !isEmail(email)) {
            return  res.status(501).json({ message:"Invalid email format"});    
        } 

        // Validate password strength
        if(!isStrongPassword(password)){
            return res.status(501).json({
                 message: "password not strong enough, must be 8 char Long"
            });     
        }

       
        // Check if user already exists
        const existingUser = await userModel.findOne({ email });

         if (existingUser) {
            return res.status(501).json({ message:"Email/User already in use"});
        } 

        // Hash the password you can use bcrypt         
        const salt = await bcrypt.genSalt();

        const hashedPassword = await bcrypt.hash(password, salt);
        //create user
        const UserCreated = {
            name,
            profileImg:`http://localhost:8008/${req.file?.filename}`,
            email, 
            password: hashedPassword
        } 

        try {
            //Call the signUp method from userModel
            const newUser = await userModel.create( UserCreated ); 

            //genarate jwt token
            const token = genJwtToken( newUser._id as string); 

            // Respond with token and user info
            const userData: userData = {  
                email: newUser.email,
                profileImg: newUser.profileImg
            };
            
            res.status(201).json({ token, userData});
        } catch (error: Error | any) { 
            res.status(400).json({ error: error.message });
        } 
}

 