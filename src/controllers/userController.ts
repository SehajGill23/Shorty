import type { Request, Response } from "express"
import { model } from "../models/user.js"
import { model as urlModel } from "../models/url.js"
import { v4 as uuidv4 } from "uuid"
import { getUser, setUser } from "../service/auth.js"
import { hashPassword, verifyPassword } from "../service/password.js"
import { hash } from "node:crypto"

const renderAdminPage = async (req: Request, res: Response) => {
    const user = req.user

    if (!user || !user._id) {
        return res.redirect("/login")
    }

    try {
        const mongoDataModel = await urlModel.find({})
        return res.render("admin", { db: mongoDataModel })

    } catch (err) {
        res.render("admin")
    }

}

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

    const password: string = await hashPassword(body.password)

    await model.create({
        name: body.name,
        email: body.email,
        password: password,
    });

    return res.redirect("/login")
}

//handle login
const handleUserLogin = async (req: Request, res: Response) => {
    const body = req.body
    const email = body.email
    const password = body.password

    // Only accept plain strings. Without this, a body like { email: { $ne: "" } }
    // would be passed to MongoDB as a query operator (NoSQL injection).
    if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
        return res.status(400).render("login", {
            error: "Invalid Username or Password!"
        });
    }

    try {
        const user = await model.findOne({ email })

        if (!user) {
            return res.render("login", {
                error: "Invalid Username or Password!"
            });
        }

        const isPasswordCorrect: boolean = await verifyPassword(password, user.password)

        if (!isPasswordCorrect) {
            return res.render("login", {
                error: "Invalid Username or Password!"
            });
        }

        //create a session id
        // const sessionId: string = uuidv4() -> nopt doing it as now we are using jwt (stateless)

        const token = setUser(user)

        //send ui id in cookies
        res.cookie("token", token, {
            httpOnly: true,
            secure: false, // false on localhost, true with HTTPS in production
            sameSite: "lax",
            maxAge: 60 * 60 * 1000,
        })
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
    renderAdminPage
}