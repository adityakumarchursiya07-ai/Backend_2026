import express , {Router} from "express"
import { userController } from "../../controller/index.js";
// import * as userController from "../../controller/user.controler.js"


const userRoute = Router()


userRoute.get("/:id", userController.getUser);
userRoute.get("/", userController.getUsers);
userRoute.post("/", userController.createUser);
userRoute.patch("/:id", userController.updateUser);
userRoute.delete("/:id", userController.deleteUser);
userRoute.put("/block/:id", userController.blockUser);


export default userRoute