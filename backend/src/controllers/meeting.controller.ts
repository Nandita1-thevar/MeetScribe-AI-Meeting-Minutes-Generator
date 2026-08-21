import { Request, Response } from "express";

import { transcribeAudio } from "../services/whisper.service";

import { generateSummary } from "../services/summary.service";

import { generateDecisions } from "../services/decision.service";

import { generateActionItems } from "../services/action-item.service";
import prisma from "../config/prisma";

import {

generateFallbackSummary,

generateFallbackDecisions,

generateFallbackActionItems,

} from "../services/fallback.service";


import {

generateDynamicSummary,

generateDynamicDecisions,

generateDynamicActionItems,

} from "../services/dynamic-fallback.service";

export const uploadAudio = async (
  req: Request,
  res: Response
) => {

  try {

    const file = req.file as Express.Multer.File;

    if (!file) {

      return res.status(400).json({

        message: "No audio file uploaded",

      });

    }

    const filePath = file.path;

    console.log("Starting transcription...");

    const transcript =
      await transcribeAudio(filePath);

    console.log("Transcription Done");

    let summary = "";

    let decisions = "";

    let actionItems = "";

    try {

      console.log("Generating Summary...");

      summary =
        await generateSummary(transcript);

      console.log("Summary Done");

    } catch (error) {

      console.error("Summary Error:", error);

      summary = generateDynamicSummary(transcript);

      if (!summary || summary.length < 50) {

        summary = generateFallbackSummary(transcript);

      }

    }

    try {

      console.log("Generating Decisions...");

      decisions =
        await generateDecisions(transcript);

      console.log("Decisions Done");

    } catch (error) {

      console.error("Decision Error:", error);

      decisions = generateDynamicDecisions(transcript);

      if (!decisions || decisions.length < 20) {

        decisions = generateFallbackDecisions(transcript);

      }

    }

    try {

      console.log("Generating Action Items...");

      actionItems =
        await generateActionItems(transcript);

      console.log("Action Items Done");

    } catch (error) {

      console.error("Action Items Error:", error);

      actionItems = generateDynamicActionItems(transcript);

      if (!actionItems || actionItems.length < 50) {

        actionItems = generateFallbackActionItems(transcript);

      }

    }
    const user = await prisma.user.upsert({

      where: {

        email: "demo@meetscribe.com",

      },

      update: {},

      create: {

        clerkId: "demo-user",

        email: "demo@meetscribe.com",

      },

    });

    const meeting = await prisma.meeting.create({

    data: {

      title: file.originalname,

      audioUrl: file.filename,

      userId: user.id,

    },

  });

  await prisma.transcript.create({

    data: {

      content: transcript,

      meetingId: meeting.id,

    },

  });

  console.log("Summary:", summary);

  console.log("Decisions:", decisions);

  console.log("Action Items:", actionItems);
  await prisma.summary.create({

    data: {

      content: summary,

      meetingId: meeting.id,

    },

  });

  await prisma.decision.create({

    data: {

      content: decisions,

      meetingId: meeting.id,

    },

  });

  await prisma.actionItem.create({

    data: {

      content: actionItems,

      meetingId: meeting.id,

    },

  });

    return res.status(200).json({

      message: "Audio uploaded successfully",

      file: file.filename,

      transcript,

      summary,

      decisions,

      actionItems,

    });

  } catch (error) {

    console.error(error);

    return res.status(500).json({

      message: "Transcription failed",

    });

  }

};