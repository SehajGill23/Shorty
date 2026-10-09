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
    visitHistory: [{timeStamp: {type: Number}}]
}, 

{timestamps: true}
)


const dbModel = mongoose.model("url", urlSchema)

export const model = dbModel