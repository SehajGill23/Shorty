import { Router } from "express";
import {redirectUrlFromShortId} from "../controllers/shortIdController.js"

// we don't use the new keyword here, as its a factory function and not a class itself, so we don't have to create an object of it using new keyword.
//A factory function is a regular JavaScript function that creates and returns a new object when you call it, without needing the new keyword.

const router = Router({ mergeParams: true }) //its important to merge because, this change tells Express to pass those parameters into the child router
//Example: 
// const router = Router() — default
//req.params = {}

//const router =  Router({ mergeParams: true })
//req.params = { shortId: "abc123" }

router.get("/", redirectUrlFromShortId)

export const shortIdRouter = router

