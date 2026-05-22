import express from "express";

import {
  getBathrooms,
  createBathroom,
} from "../controllers/bathroomController.js";

const router = express.Router();

router.get("/", getBathrooms);

router.post("/", createBathroom);

export default router;