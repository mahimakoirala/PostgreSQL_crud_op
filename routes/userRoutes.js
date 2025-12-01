import express from "express"
import { getUsers, createUser, updateUser, deleteUser } from "../controller/userController.js";

const route = express.Router();

//routes
route.get("/",getUsers);
route.post("/", createUser);
route.put("/:crud_id", updateUser);
route.delete("/:crud_id", deleteUser);

export default route;