import express, {Application } from 'express';
import globalErrorHandler from "./utils/globalErrorHandler"
//import user routes
import usersRoutes from './routes/users';
//import todo routes
import TodoRoutes from './routes/todo';
// dotenv import to load environment variables
import { config } from 'dotenv';    
import cors from "cors";
import morgan from "morgan";
import path from "path";

//DB connection import 
import { DBConnection } from "./DB"

//invoke config to load environment variables
config();       
//default port if not specified in .env
const PORT = process.env.PORT || 5000; 
//validate environment variables
import { validate_env } from './middleware/validate_env';

//initialize express app
const app: Application = express();

//middleware  
app.use(cors());
app.use(express.json()); 
app.use(validate_env);

//use morgan for logging
app.use(morgan('dev'));

 // Global error handler
 app.use(globalErrorHandler);

//  DB connection
 DBConnection()

//user routes
app.use('/api/users', usersRoutes);

//todo routes
app.use('/api/todo', TodoRoutes);

// Serve static files from uploads directory using absolute path
app.use(express.static(path.join(process.cwd(), "uploads")));

//listen on the specified port
app.listen(PORT, () => {
  console.log(`Server is up and running  `);
});