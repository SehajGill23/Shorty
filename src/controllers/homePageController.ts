import type {Request, Response} from "express"
import {model} from "../models/url.js"

const renderHomePage = async (req: Request, res: Response) => {
    const user = req.user
    
    if(!user || !user._id ) {
       return res.redirect("/login")
    }

    try {
        const mongoDataModel = await model.find({createdBy: user._id})
        return res.render("home" , {db: mongoDataModel, user})

    } catch(err) {
        res.render("home", {user})
    }
   
}

export {
    renderHomePage
}
