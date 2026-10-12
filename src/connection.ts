import mongoose from "mongoose";
const mongoDB = mongoose

export const connectMongoDB = async (url: string) => {
    
        return mongoDB
                .connect(url)
                .then(() => console.log("Database Connected Successfully..."))
                .catch(err => console.log("MongoDB error", err))
}
