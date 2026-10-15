import type { Request, Response, NextFunction } from "express"
import { getUser } from "../service/auth.js"

const restrictLoginUserOnly = (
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

    req.user = user // we attach the user object that we got from hashset to the request object for future use
    next();
};


const checkAuth = (req: Request, res: Response, next: NextFunction ) => {
        const userUuid = req.cookies?.uuid;

        if (userUuid) {
            const user = getUser(userUuid);

            if (user) {
                req.user = user;
            }
        }

        next();
};


export {
    restrictLoginUserOnly, checkAuth
}