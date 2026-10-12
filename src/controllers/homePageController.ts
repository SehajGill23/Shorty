import type {Request, Response} from "express"
import {model} from "../models/url.js"

const renderHomePage = async (req: Request, res: Response) => {
    return res.render("home")
}

export {
    renderHomePage
}