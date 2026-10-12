
import type { Request, Response } from "express"
import { model } from "../models/url.js"


const redirectUrlFromShortId = async (req: Request, res: Response) => {
    const paramShortId = req.params.shortId
    console.log("id", paramShortId)

    if (typeof paramShortId !== "string" || paramShortId !== "string" ) {
        return res.status(400).json({ error: "Invalid short URL" });
    }
    try {
        const entry = await model.findOneAndUpdate(
            { shortId: paramShortId },
            { $push: { visitHistory: { timeStamp: Date.now() } } },
            { new: true } // when visistHistory gets, updated the entry variable does not, to make sure it does we add this
        );

        // { new: true }, with this now we can console log the updated entry
        console.log("Updated entry:", entry)

        if (!entry) {
            return res.status(404).json({ error: "Short URL not found" });
        }

        return res.redirect(entry.redirectUlr)

    } catch (err) {
        return res.status(404).json({ error: "URL not found" });
    }

}

export {
    redirectUrlFromShortId
} 
