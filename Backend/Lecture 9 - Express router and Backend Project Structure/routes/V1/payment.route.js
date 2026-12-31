import express , {Router} from "express"

const paymentRoute = Router()

paymentRoute.get("/products", (req, res) => {
    res.json({
        data: {
            name: "iphone promax 1000 ",
            price: "90939939939"
          
        }

    })
})

export default paymentRoute