import userRoute from "./user.route.js"
import ProductRoute from "./product.route.js"
import paymentRoute from "./payment.route.js"

import express , {Router} from "express"


const apiV1 = Router()


apiV1.use("/users" , userRoute)
apiV1.use("/product" , ProductRoute)
apiV1.use("/payments", paymentRoute)

export default apiV1