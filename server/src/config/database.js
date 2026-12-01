const { default: mongoose } = require("mongoose");
const { MONGO_URI } = require("../api/env");


const connectDB = async()=>{
  try {
    mongoose.connect(MONGO_URI);
    console.log("Database is connected");
  } catch (error) {
    throw new Error(error)
  }
}

module.exports  = connectDB;