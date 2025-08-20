import express from "express"
import {
    AllUsers,
    deleteUser,
    updateUser,
    userById,
    userCreate
} from "../controllers/usersController.js";

const userRouter = express.Router();

userRouter.post("/user/create", userCreate);
userRouter.get("/user/read", AllUsers);
userRouter.get("/user/read/:id", userById);
userRouter.put("/user/update/:id", updateUser);
userRouter.delete("/user/delete/:id", deleteUser);

export default userRouter;