const mongoose = require("mongoose");
const { MONODBURL } = require("./serverconfig");
const connectDB = async () => {
    try {
        await mongoose.connect(MONODBURL);
        console.log("Connected to MongoDB successfully");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1); // Exit the process with an error code
    }
}
module.exports = connectDB;