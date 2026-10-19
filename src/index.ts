import express from "express"
import path from "path"
import { connectMongoDB } from "./connection.js"
import cookieParser from 'cookie-parser'

import { urlRouter } from "./routes/urlRoute.js"
import { shortIdRouter } from "./routes/shortIdRoute.js"
import { homeRouter } from "./routes/homeRoute.js"
import { userRouter } from "./routes/userRoute.js"
import { checkForAuthentication, restrictTo } from "./middlewares/auth.js"
import {globalLimiter} from "./middlewares/rateLimiter.js"

const app = express()
const PORT: number = 8001
const dbName: string = "short-url"
const mongoDBUrl: string = "mongodb://127.0.0.1:27017/" + dbName

connectMongoDB(mongoDBUrl)


//u have to write "view engine" as Express configuration keys are case-sensitive.
app.set("view engine", "ejs") // we are telling express that we are using ejs files for SSR(Server Side Rendering)
app.set('views', path.resolve("./src/views"))

//middlewares -> they have to be in order and before any routes in the file
app.use(express.json())
app.use(express.urlencoded({ extended: true })) // this is to encode form data from home.ejs
app.use(cookieParser()) //cookie parser middleware -required so that req can parse the cookie
app.use(checkForAuthentication);
app.use(globalLimiter); 

app.use("/user", userRouter) // not a page, but to handle auth

app.use("/", homeRouter)
app.use("/url", restrictTo(['NORMAL', 'ADMIN']), urlRouter) // now every request will pass through the restricLoginUserOnly custom middleware first and then on urlRouter
app.use("/:shortId", shortIdRouter)

app.listen(PORT, () => {
    console.log(`App is litening on Port ${PORT}`)
})
