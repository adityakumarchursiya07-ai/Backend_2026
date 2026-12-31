import express from "express"
import router from "./routes/index.js"



const app = express()
const PORT = 5051

app.get( (req, res) => {
    res.send("heloo")
})


//routes mount
app.use("/api",router)

app.listen(PORT, () => {
    console.log("server is started on :", PORT);
})