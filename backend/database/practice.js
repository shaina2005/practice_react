import mongoose from "mongoose";

export const practice = mongoose.createConnection(
  "mongodb://localhost:27017/practice"
);

practice.on("connected", () => {
  console.log("Database connected named : ", practice.name);
});

practice.on("error",(err)=>{
    console.log("Error occured" , err.message);
    
})