import express from "express"
import {urlRouter} from "../src/routes/urlRoute.js"
import {shortIdRouter}  from "../src/routes/shortIdRoute.js"
import {connectMongoDB} from "../src/connection.js"


const app = express()
const PORT: number = 8001
const dbName: string = "short-url"
const mongoDBUrl: string = "mongodb://127.0.0.1:27017/" + dbName

connectMongoDB(mongoDBUrl)

//middlewares -> they have to be in order and before any routes in the file
app.use(express.json())

app.use("/url", urlRouter)
app.use("/:shortId", shortIdRouter)


app.listen(PORT, () => {
    console.log(`App is litening on Port ${PORT}`)
})