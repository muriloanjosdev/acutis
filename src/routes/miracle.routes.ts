import { Router } from "express";
import * as miracleController from "../controllers/miracle.controller.ts";

const router = Router();

router.get("/", miracleController.getAll);
router.get("/:id", miracleController.getById);
router.post("/", miracleController.create);
router.put("/:id", miracleController.putById);
router.delete("/", miracleController.deleteAll);
router.delete("/:id", miracleController.deleteById);

export default router;
