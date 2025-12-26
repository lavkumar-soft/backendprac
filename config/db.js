const mongoose= require("mongoose");

const connectDB = async ()=>{
    try {
        mongoose.connect(`${process.env.DATABASE_URL}`);

        console.log("DB connect sucessfully");
    } catch (error) {
        console.log("DB connection failed",error)
    }

}

module.exports = connectDB;