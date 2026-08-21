import { Router } from "express";

import { uploadAudio } from "../controllers/meeting.controller";

import { upload } from "../middlewares/upload.middleware";

const router = Router();

router.post(
  "/upload",
  upload.single("audio"),
  uploadAudio
);

export default router;