import mongoose from "mongoose";


const urlSchema = new mongoose.Schema({
    shortId: {
        type: String,
        unique: true,
        required: true
    },
    redirectUlr : {
        type: String, 
        required: true
    },
    numberOfClicks: {
        type: Number,
        default: 0
    },
    visitHistory: [{timeStamp: {type: Number}}]
}, 

{timestamps: true}
)


const dbModel = mongoose.model("url", urlSchema) //url is the name of the collection inside db, in mongodb it will be changed to urls, where s is appended to the name.

export const model = dbModel