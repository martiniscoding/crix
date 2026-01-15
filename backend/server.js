import express from "express"
import { errorMiddleware } from "./utils/errorHandler.js"
import { authRouter } from "./routes/auth.router.js"
import { drizzle } from 'drizzle-orm/neon-http';
import dotenv from "dotenv"
dotenv.config()
const app = express()
app.use(express.json())

export const db = drizzle(process.env.DATABASE_URL);

app.use("/api/auth",authRouter)
app.use(errorMiddleware)

app.listen(8080, ()=>{
    console.log(`server started at 8080 port`)
})