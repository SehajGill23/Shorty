import type {Request, Response} from "express"
import {model} from "../models/url.js"
import {nanoid} from "nanoid"


const generateNewShortURL = async (req: Request, res: Response) => {
    const body = req.body;
    const user = req.user // this is the user object we attach, with the req body in middleware/auth.ts
    
    //we use this in the post req's body as the name url, that is in the form data
    if(!body.url || typeof body.url !== "string") {
        return res.status(400).json({error: "URL is required!"})
    }

    // Only allow real web links. This blocks javascript:, data:, file: and
    // other schemes, as well as text that isn't a URL at all.
    let parsedUrl: URL
    try {
        parsedUrl = new URL(body.url.trim())
    } catch {
        return res.status(400).json({error: "Please enter a valid URL, e.g. https://example.com"})
    }
    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        return res.status(400).json({error: "Only http:// and https:// URLs are allowed!"})
    }

    const shortId = nanoid(8)

    if (!user) {
        return res.redirect("/login");
    }

    await model.create( {
        shortId: shortId,
        redirectUlr: parsedUrl.href,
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

    const user = req.user
    if (!user) {
        return res.redirect("/login")
    }

    // Normal users may only see analytics for links they created; admins can see all.
    // A link owned by someone else gets the same 404 as a missing one, so this
    // doesn't reveal which short IDs exist.
    const filter = user.role === "ADMIN"
        ? { shortId: paramShortId }
        : { shortId: paramShortId, createdBy: user._id }

    const entry = await model.findOne(filter)

    if(!entry) {
        return res.status(404).json({error: "Id not found!"})
    }

    // Read-only: the click count is worked out from visitHistory rather than
    // written back to the database on a GET request.
    return res.json({"Number of Clicks": entry.visitHistory.length, "Analytics" : entry.visitHistory })
}

// this is how we export all of them together, instead of making each function as an export function
export {
    generateNewShortURL,
    getAnalytics
} 
