const express = require("express");
const { PORT } = require("./config/serverconfig");
const cors = require("cors");
const { connect } = require("mongoose");
const connectDB = require("./config/dbconfig");
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.listen(PORT,async()=>{
   
    console.log(`Server is running on port http://localhost:${PORT}`);
    await connectDB();
})