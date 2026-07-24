import express, { type Express, type Request, type Response } from "express";
import miracleRoutes from "./routes/miracle.routes.ts";

const app: Express = express();

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Acutis is running");
});

app.use("/miracles", miracleRoutes);

export default app;
