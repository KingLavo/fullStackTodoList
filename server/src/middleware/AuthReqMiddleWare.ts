 import { verify, JwtPayload } from "jsonwebtoken";
 import userModel from "../models/userModel"
 import { Response, NextFunction } from "express" 
 import { RequestAuth } from "../typesAliase/types"


 export const AuthRequest = async ( req:RequestAuth, res:Response, next:NextFunction)=>{   
    
        try {
         const token = req.headers.authorization?.split(" ")[1]  

         if(!token){
             return res.status(401).json({ message: "Request Not authorized" });
         }
         
         const { id } = verify(token, process.env.JWT_SECRET as string) as JwtPayload;  

         const userId = await userModel.findOne({ _id:id }).select("_id"); 

         if(!userId){
             return  res.status(401).json({ message: "Unauthorized" });
         }

         req.user = userId

         next();
     } catch (error) {
         return res.status(401).json({ message: "Unauthorized Request..." });
    }
}

