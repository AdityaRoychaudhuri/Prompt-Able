import mongoose from "mongoose";

let isConnected = false;


export const connection = async() => {
    mongoose.set('strictQuery', true)

    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "promptable",
        })

        isConnected = true;

        console.log("MongoDb is connected");
    } catch (error) {
        console.log(error);
    }
}