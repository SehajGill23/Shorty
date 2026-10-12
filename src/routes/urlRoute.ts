import { Router } from "express";
import {generateNewShortURL} from "../controllers/urlController.js"
import {getAnalytics} from "../controllers/urlController.js"

// we don't use the new keyword here, as its a factory function and not a class itself, so we don't have to create an object of it using new keyword.
//A factory function is a regular JavaScript function that creates and returns a new object when you call it, without needing the new keyword.
const router = Router({ mergeParams: true });

router.post("/", generateNewShortURL)
router.get("/analytics/:id", getAnalytics)

export const urlRouter = router

