import { Router } from "express";

import meetingRoutes from "./meeting.routes";

const router = Router();

router.get("/", (req, res) => {
  res.json({
    message: "MeetScribe AI Backend Running",
  });
});

router.use("/meetings", meetingRoutes);

export default router;