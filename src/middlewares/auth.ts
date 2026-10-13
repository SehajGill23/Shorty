import type {Request, Response, NextFunction} from "express"
import {getUser} from "../service/auth.js"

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

    next();
};

export {
    restrictLoginUserOnly
}