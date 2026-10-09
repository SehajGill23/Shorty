import express from "express"

const app = express()
const PORT: number = 8001


app.listen(PORT, () => {
    console.log(`App is litening on Port ${PORT}`)
})