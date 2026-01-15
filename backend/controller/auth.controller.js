import { db } from "../server.js";
import { eq, lt, gte, ne } from 'drizzle-orm';
import { usersTable } from "../src/db/schema.js";
import { catchAsyncError } from "../utils/asyncHandler.js";
export const signUp = catchAsyncError(async (req,res)=>{
    const {email,password} = req.body
    if(!email || !password){
         throw new Error("Empty fields")
    }
    
const findUser = await db.select().from(usersTable).where(eq(usersTable.email, email));
if(findUser.length>0){
    throw new Error("email already exists bc")
}
    const createUser = await db.insert(usersTable).values({
        email:email,
        password:password
    })
    return res.status(200).json({
        user:createUser,
        message:"user created successfully"
    })
    
})
export const login = catchAsyncError(async (req,res)=>{
    const {email,password} = req.body
    if(!email || !password){
         throw new Error("Empty fields")
    }
    
const findUser = await db.select().from(usersTable).where(eq(usersTable.email, email));
if(!findUser.length>0){
    throw new Error("Please login first ")
}
    
    return res.status(200).json({
        user:findUser,
        message:"login success"
    })
    
})