import jwt from 'jsonwebtoken';
import { NextFunction, Request,Response } from 'express';
export interface AuthRequest extends Request{
   user?:any
}
export const auth= async(req:AuthRequest,res:Response,next:NextFunction) :Promise<void>=>{
    const token=req.headers["authorization"]?.split(' ')[1];
    if(!token){
        res.status(400).json({message:"Invalid or expire  token "});
        return ;
    }
    try {
        const decode=jwt.verify(token,process.env.JWT_SECRET!)
        req.user=decode;
        next()
    } catch (error) {
        res.status(403).json({ message: "Invalid or expired token" });
    }
}






