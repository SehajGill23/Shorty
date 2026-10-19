import { Router } from "express";
import {renderHomePage} from "../controllers/homePageController.js"
import {renderSignUpPage, renderLoginPage, renderAdminPage} from "../controllers/userController.js"
import {  checkForAuthentication, restrictTo } from "../middlewares/auth.js"
import {  authLimiter } from "../middlewares/rateLimiter.js"

// we don't use the new keyword here, as its a factory function and not a class itself, so we don't have to create an object of it using new keyword.
//A factory function is a regular JavaScript function that creates and returns a new object when you call it, without needing the new keyword.
const router = Router({ mergeParams: true });

router.get("/", restrictTo(["NORMAL", "ADMIN"]), renderHomePage)
router.get("/signup", renderSignUpPage)
router.get("/login", authLimiter,  renderLoginPage)
router.get("/admin", restrictTo(['ADMIN']), renderAdminPage)

export const homeRouter = router

