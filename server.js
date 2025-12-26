const express= require("express");
const app = express();
const dotenv= require("dotenv")
const connectDB = require("./config/db")
const bookRoute = require("./routes/bookRoute")




app.use(express.json());
dotenv.config()
connectDB()



app.use("/api",bookRoute)



app.listen(process.env.PORT,()=>{
    console.log(`server listing one port ${process.env.PORT}`)
})