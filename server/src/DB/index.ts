import mongoose from "mongoose"

export const DBConnection = async ()=>{

    const DB_URI = process.env.DB_URI

    if(!DB_URI){
        console.error("mongo db url is not correct or not set")
        process.exit(1)
    }
     
    try {
       await mongoose.connect(DB_URI)
        console.log("db connection successfully")
    } catch (error) {
        console.error("DB connect failed", error)
        process.exit(1)
    }
}