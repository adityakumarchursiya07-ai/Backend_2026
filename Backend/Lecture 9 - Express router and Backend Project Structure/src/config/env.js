
import dotenv from "dotenv"

dotenv.config()

const reuiredVariabel = ["DB_URL"]

for (let variabel of reuiredVariabel) {
    if (!process.env[variabel]) {
        throw new Error(`env missing, ${variabel}`)
    }
}

const env = {
    PORT: Number(process.env.PORT) || 5050,
    DB_URL: process.env.DB_URL
}

console.log("hii from env.js");


export default env