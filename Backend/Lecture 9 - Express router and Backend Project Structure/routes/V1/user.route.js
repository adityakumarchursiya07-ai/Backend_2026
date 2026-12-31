import express , {Router} from "express"
import { getUsrer } from "../../controller/user.controler.js"
getUsrer

const router = Router()

router.get("/", getUsrer
)

export default router