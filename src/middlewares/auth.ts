import type { Request, Response, NextFunction } from "express"
import { getUser } from "../service/auth.js"
import { model as userModel } from "../models/user.js";

const restrictLoginUserOnly = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const userUuid = req.cookies?.uuid;

    if (!userUuid) {
        return res.redirect("/login");
    }

    const user = getUser(userUuid);

    if (!user) {
        return res.redirect("/login");
    }

     if (userUuid) {
        const payload = getUser(userUuid);

        if (payload && typeof payload !== "string" && "id" in payload) {
            const user = await userModel.findById(payload.id);

            if (user) {
                req.user = user; // we attach the user object that we got from fetching the db, to the request object for future use
            }
        }
    }
    next();
};


const checkAuth = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const userUuid = req.cookies?.uuid;

    if (userUuid) {
        const payload = getUser(userUuid);

        if (payload && typeof payload !== "string" && "id" in payload) {
            const user = await userModel.findById(payload.id);

            if (user) {
                req.user = user;
            }
        }
    }

    next();
};

export {
    restrictLoginUserOnly, checkAuth
}