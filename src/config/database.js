const mongoose = require("mongoose")

async function connectToDB() {
//console.log(process.env.MONGO_URI + "skksj");
    try{
        await mongoose.connect(process.env.MONGO_URI, {
            family: 4,
            serverSelectionTimeoutMS: 10000,
            connectTimeoutMS: 10000
        })

        console.log("Connected to Databbase");
        
        
    }
    catch(err){
        console.log(err);
        
    }
}

module.exports = connectToDB