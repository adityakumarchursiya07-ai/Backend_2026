import express from "express"
import router from "./routes/index.js"
import env from "./config/env.js"



const app = express()
const PORT =env.PORT
app.get( (req, res) => {
    res.send("heloo")
})

 
//routes mount
app.use("/api",router)

app.listen(PORT, () => {
    console.log("server is started on :", PORT);
})  

export default app