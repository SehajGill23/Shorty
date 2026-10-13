import { Router } from "express";
import {renderHomePage} from "../controllers/homePageController.js"
import {renderSignUpPage, renderLoginPage} from "../controllers/userController.js"
import {restrictLoginUserOnly} from "../middlewares/auth.js"

// we don't use the new keyword here, as its a factory function and not a class itself, so we don't have to create an object of it using new keyword.
//A factory function is a regular JavaScript function that creates and returns a new object when you call it, without needing the new keyword.
const router = Router({ mergeParams: true });

router.get("/", renderHomePage)
router.get("/signup", renderSignUpPage)
router.get("/login", renderLoginPage)

export const homeRouter = router

