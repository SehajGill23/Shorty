import type {Request, Response} from "express"
import {model} from "../models/url.js"
import {nanoid} from "nanoid"


const generateNewShortURL = async (req: Request, res: Response) => {
    const body = req.body;
    const user = req.user // this is the user object we attach, with the req body in middleware/auth.ts
    
    //we use this in the post req's body as the name url, that is in the form data
    if(!body.url) {
        return res.status(400).json({error: "URL is required!"})
    }
    const shortId = nanoid(8)

    if (!user) {
        return res.redirect("/login");
    }

    await model.create( {
        shortId: shortId,
        redirectUlr: body.url,
        visitHistory: [],
        createdBy: user._id // we attach the user object's uniqye id the url's they create, so each user has their own data
    })

    // Fetch the records again so the analytics table is also available
    // when the form is submitted.
    const mongoDataModel = await model.find({
        createdBy: user._id
    })

    return res.render("home" , {
        id: shortId,
        db: mongoDataModel,
        user
    })
}


const getAnalytics = async (req: Request, res: Response) => {
    const paramShortId = req.params.id

    if (typeof paramShortId !== "string") {
        return res.status(400).json({ error: "Invalid short URL" });
    }

    const isIdAvalible = await model.findOne({ shortId: paramShortId })

    if(!isIdAvalible) {
        return res.status(404).json({error: "Id not found!"})
    }
    console.log(isIdAvalible.visitHistory.length)
    
    const updateClicks = await model.findOneAndUpdate({shortId: paramShortId}, {numberOfClicks: isIdAvalible.visitHistory.length},   { returnDocument: "after" })

    return res.json({"Number of Clicks": updateClicks?.numberOfClicks, "Analytics" : updateClicks?.visitHistory })
}

// this is how we export all of them together, instead of making each function as an export function
export {
    generateNewShortURL,
    getAnalytics
} 
