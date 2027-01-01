import mongoose from 'mongoose';
import configENV from './env.js';
const connectDB = async() => {
    try{
        await mongoose.connect(configENV.mongodbUri);
        console.log('Connected to MongoDB');


    }catch(error){
        console.log('Error connecting to MongoDB', error);
        process.exit(1);
    }
}

export default connectDB;
