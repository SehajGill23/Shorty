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

    return res.redirect("/login")
}

//handle login
const handleUserLogin = async (req: Request, res: Response) => {
    const body = req.body
    const email = body.email
    const password = body.password

    try {
        const user = await model.findOne({email, password})
        if(!user) {
            return res.render("login", {
                error: "Inalid Username or Password!"
            })
        }

        //create a session id
        // const sessionId: string = uuidv4() -> nopt doing it as now we are using jwt (stateless)


        const token = setUser(user)

        //send ui id in cookies
        res.cookie("uuid", token)
        return res.redirect("/")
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