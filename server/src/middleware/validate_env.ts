import { Request, Response, NextFunction } from 'express';

export const validate_env = (req:Request, res:Response, next:NextFunction)=> {
    
    const requiredEnvVars = ['PORT', 'DB_URI', 'JWT_SECRET'];
        
    const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
    console.log(missingVars)
    if (missingVars.length > 0) {
        return res.status(500).json({ message: `Missing environment variables: ${missingVars.join(', ')}`});
    }

    next();
}