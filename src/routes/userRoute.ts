import { Router } from "express";
import {handleUserSignUp, handleUserLogin} from "../controllers/userController.js"
import { authLimiter } from "../middlewares/rateLimiter.js"

// we don't use the new keyword here, as its a factory function and not a class itself, so we don't have to create an object of it using new keyword.
//A factory function is a regular JavaScript function that creates and returns a new object when you call it, without needing the new keyword.
const router = Router({ mergeParams: true });

router.post("/signup", authLimiter, handleUserSignUp) // /user/signup is not a page, it handles inserting user data in the db
router.post("/login", authLimiter, handleUserLogin) // /user/login is not a page, it finds user data in the db

export const userRouter = router

