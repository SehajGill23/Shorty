import mongoose from "mongoose";


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email : {
        type: String, 
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String, 
        required: true,
        default: "NORMAL"
    }
}, 
{timestamps: true}
)


const dbModel = mongoose.model("user", userSchema) //url is the name of the collection inside db, in mongodb it will be changed to urls, where s is appended to the name.

export const model = dbModel