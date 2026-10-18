import type { Request, Response, NextFunction } from "express"
import { getUser } from "../service/auth.js"
import { model as userModel } from "../models/user.js";



const checkForAuthentication = async (req: Request, res: Response, next: NextFunction) => {
    const token = req.cookies?.token;
    if (!token) return res.redirect("/login");

    const payload = getUser(token);

    if (payload && typeof payload !== "string" && "id" in payload) {

        try {
            const user = await userModel.findById(payload.id);
            if (user) {
                req.user = user;
            }
        }
        catch (err) {
            res.end(err)
        }

    }
    next();
}


const restrictTo = (roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) return res.redirect("/login")
        if (!roles.includes(req.user.role)) return res.end('Unauthorized')
        next();
    }
}

export {
    // restrictLoginUserOnly, checkAuth,
    checkForAuthentication,
    restrictTo
}