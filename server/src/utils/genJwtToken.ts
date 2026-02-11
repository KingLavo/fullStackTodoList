import { sign } from "jsonwebtoken" 
 
// Function to generate JWT token
export const genJwtToken = ( id: string) => { 
    return sign({ id }, process.env.JWT_SECRET as string, {expiresIn: "3d"});
}