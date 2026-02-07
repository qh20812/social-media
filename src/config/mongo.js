const mongoose = require('mongoose');
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/social_media_app';

const connectToMongo = async () =>{
    try{
        await mongoose.connect(mongoURI);
        console.log("Connect to MongoDB successfully")
    }
    catch(err){
        throw new Error('Failed to connect to MongoDB: ' + err.message);
    }
}

module.exports = connectToMongo;