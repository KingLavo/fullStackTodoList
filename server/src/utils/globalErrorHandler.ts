import { Request, Response, NextFunction} from "express"

const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ message: "Internal Server Error" });
    next();
}
export default globalErrorHandler;