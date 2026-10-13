import type {Request, Response} from "express"
import {model} from "../models/url.js"

const renderHomePage = async (req: Request, res: Response) => {
    const mongoDataModel = await model.find({})
    return res.render("home" ,{db: mongoDataModel})
}


export {
    renderHomePage
}