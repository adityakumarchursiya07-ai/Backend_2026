import express , {Router} from "express"

const router = Router()

router.get("/", (req, res) => {
    res.json({
        data: {
            name: "iphone promax 1000 ",
            price: "90939939939"
          
        }

    })
})

export default router