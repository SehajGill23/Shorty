import type {Request, Response} from "express"
import { model } from "../models/user.js"

//render sign up page
const renderSignUpPage = async (req: Request, res: Response) => {
    return res.render("signup");
}

//render login page
const renderLoginPage = async (req: Request, res: Response) => {
    return res.render("login");
}

// handle sign up 
const handleUserSignUp = async (req: Request, res: Response) => {
    const body = req.body

    await model.create({
        name : body.name, 
        email:  body.email,
        password : body.password,
    });

    return res.redirect("/home")
}

//handle login
const handleUserLogin = async (req: Request, res: Response) => {
    const body = req.body
    const email = body.email
    const password = body.password

    try {
        const findInDb = await model.findOne({email, password})
        if(!findInDb) {
            return res.render("login", {
                error: "Inalid Username or Password!"
            })
        }
        return res.redirect("/home")
    } catch (err) {
        return res.status(500).send("Internal Server Error!")
    }
}


export {
    handleUserSignUp,
    renderLoginPage,
    renderSignUpPage,
    handleUserLogin,
}