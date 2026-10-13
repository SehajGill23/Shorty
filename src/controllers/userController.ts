import type {Request, Response} from "express"
import { model } from "../models/user.js"
import {v4 as uuidv4} from "uuid"
import {getUser, setUser} from "../service/auth.js"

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

        //create a session id
        const sessionId: string = uuidv4()
        setUser(sessionId, findInDb)

        //send ui id in cookies
        res.cookie("uuid", sessionId)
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