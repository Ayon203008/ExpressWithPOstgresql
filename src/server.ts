import express, { NextFunction, Request, Response } from "express";
import { Pool } from "pg";
import config from "./config";
import initDB, { pool } from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/user/user.routes";
import { authRoutes } from "./modules/auth/auth.routes";

const app = express();
const port = config.port

// add middle ware to your project

app.use(express.json());
initDB();



app.get("/",logger, (req: Request, res: Response) => {
  res.send("Hello World!");
});

// get all users
app.use("/users",userRoutes)


// authintication system

app.use("/auth",authRoutes)





app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
