const express=require("express")
const cors=require("cors")
const connectDB = require("./config/db.config")
const autherRouter = require("./routes/auther.routes")
const bookRouter = require("./routes/book.routes")
const errorMiddleware = require("./middleware/error.middleware")
require("dotenv").config()
const cookieParser=require("cookie-parser")
const authRouter = require("./routes/auth.routes")
const quoteRouter = require("./routes/quote.routes")


const app=express()
  // ConnectDB
connectDB()
app.use(express.json())
app.use(cors())
app.use(cookieParser())

          //ROUTER
app.use(autherRouter)
app.use(bookRouter)
app.use(authRouter)
app.use(quoteRouter)
app.use(quoteRouter)

// Middleware
app.use(errorMiddleware)

PORT=process.env.PORT || 3000

app.listen(PORT, ()=>{ 
  console.log("Server is runing at: "+PORT);          
})   