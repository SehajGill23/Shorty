import type {Request, Response} from "express"
import {model} from "../models/url.js"
import {nanoid} from "nanoid"


const generateNewShortURL = async (req: Request, res: Response) => {
    const body = req.body;

    if(!body.url) {
        res.status(400).json({error: "URL is required!"})
    }
    const shortId = nanoid(8)

    await model.create( {
        shortId: shortId,
        redirectUlr: body.url,
        visitHistory: []
    })

    return res.json({id: shortId})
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
    
    const updateClicks = await model.findOneAndUpdate({shortId: paramShortId}, {numberOfClicks: isIdAvalible.visitHistory.length})

    return res.json({"Number of Clicks": updateClicks?.numberOfClicks, "Analytics" : updateClicks?.visitHistory })
}

// this is how we export all of them together, instead of making each function as an export function
export {
    generateNewShortURL,
    getAnalytics
} 