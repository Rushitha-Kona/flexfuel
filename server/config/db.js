import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';

const MONGO_URI = process.env.MONGO_URI;

const connectToDB = async () =>
{
    try
    {
      await mongoose.connect(MONGO_URI);
      console.log("Data base connected");
   }catch(err)
   {
    console.log(err);
   }
}

export default connectToDB;