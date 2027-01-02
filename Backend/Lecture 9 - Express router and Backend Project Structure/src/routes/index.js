// 

import express , {Router} from "express"
import apiV1 from "./V1/index.js"

const router = Router()


router.use("/v1" , apiV1)
// router.use("/v2", apiV2)
// router.use("/v2", apiV2)

export default router