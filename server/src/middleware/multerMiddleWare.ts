//import path module for multer
import path from 'path';
import { Request } from 'express';

//setting up file name
export const fileName =  (req:Request, file:any, cb:any) => {      
    cb(null,`${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`); // Set the file name
} 

//fileFilter || check
export const fileFilter = (req:Request, file:any, cb:any)=>{
    // file types to allowed
    const fileTypes = /jpeg|png|gif|jpg/;
    //check file extension
    const extname = fileTypes.test(path.extname(file.originalname).toLowerCase())
    // mimetype check
    const mimetype = fileTypes.test(file.mimetype)

    //check for valid file
    if( mimetype && extname){
        cb( null, true)
    }else{
        cb("File extension must be in png, jpeg, gif, jpg format", false)
    }

}
