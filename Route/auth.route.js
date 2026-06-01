import express from "express";
import { getHome } from "../Controller/auth.controller.js";

const authRoute = express.Router();

authroutes.get("/getHome", getHome);
export default authRoute;