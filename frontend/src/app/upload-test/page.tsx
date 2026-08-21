"use client";

import { useState } from "react";
import jsPDF from "jspdf";
import { useUser, RedirectToSignIn } from "@clerk/nextjs";

export default function UploadPage() {

  const { isSignedIn, isLoaded } = useUser();

  const [file, setFile] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const [result, setResult] =
    useState<any>(null);

  if (!isLoaded) return null;

  if (!isSignedIn) {
    return <RedirectToSignIn />;
  }

  // Analytics

  const transcriptWords =
    result?.transcript?.split(/\s+/).length || 0;

  const summaryPoints =
    result?.summary
      ?.split("\n")
      .filter((line: string) => line.trim().startsWith("*") || line.trim().startsWith("-") || line.trim().startsWith("•")).length || 0;

  const decisionCount =
    result?.decisions
      ?.split("\n")
      .filter((line: string) => line.trim().startsWith("*") || line.trim().startsWith("-") || line.trim().startsWith("•")).length || 0;
      

  const actionCount =
    (result?.actionItems?.match(/Action Item \d+/gi) || result?.actionItems?.match(/\*\*Task:\*\*/gi) || []).length;      


  const downloadPDF = () => {

    if (!result) return;

    const doc = new jsPDF();

    let y = 20;

    const addContent = (

        title: string,

    content: string

    ) => {

      doc.setFontSize(16);

      doc.text(title, 20, y);

      y += 10;

      doc.setFontSize(12);

      const lines = doc.splitTextToSize(

        content || "",

        170

      );

      for (let i = 0; i < lines.length; i++) {

        if (y > 280) {

          doc.addPage();

          y = 20;

        }

        doc.text(

          lines[i],

          20,

          y

        );

        y += 7;

      }

      y += 10;

    };

    doc.setFontSize(20);

    doc.text(

      "MeetScribe AI - Meeting Minutes",

      20,

      y

    );

    y += 20;

    addContent(

      "Summary",

      result.summary

    );

    addContent(

      "Decisions",

      result.decisions

    );

    addContent(

      "Action Items",

      result.actionItems

    );

    doc.save(

      "Meeting_Minutes.pdf"

    );

  };
  
  const handleUpload = async () => {

    if (!file) {

      alert("Please select a file");

      return;

    }

  setLoading(true);

  const formData = new FormData();

  formData.append("audio", file);

    try {

      const response = await fetch(

        "http://localhost:5000/meetings/upload",

        {

          method: "POST",

          body: formData,

        }

      );

      const data = await response.json();

      setResult(data);

    } catch {

      alert("Failed to connect to backend");

    }

    setLoading(false);

  };

  return (

    <div className="min-h-screen bg-gradient-to-r from-pink-500 to-indigo-600 p-10">

      <div className="max-w-7xl mx-auto">

        {/* Header */}

        <div className="mb-12">

          <h1 className="text-6xl font-bold text-white">

            🎙️MeetScribe AI

          </h1>

          <p className="text-white-500 text-xl font-bold mt-3">

            AI Powered Meeting Minutes Generator

          </p>

          <p className="text-white font-bold mt-2">

            Convert meetings into insights instantly

          </p>

        </div>

        {/* Upload Section */}

        <div className="bg-white shadow-md rounded-xl p-8 mb-10">

          <div className="flex flex-wrap gap-6 items-center">

            <div className="flex items-center gap-4">

              <label

                htmlFor="audio-upload"

                className="cursor-pointer bg-gray-100 border px-6 py-3 rounded-lg hover:bg-gray-200"

              >

                📁 Choose Audio File

              </label>

              <span className="text-gray-600">

                {file ? file.name : "No file selected"}

              </span>

              <input

                id="audio-upload"

                type="file"

                accept=".mp3,.wav,.m4a"

                className="hidden"

                onChange={(e) => {

                  if (e.target.files) {

                    setFile(e.target.files[0]);

                  }

                }}

              />

            </div>

            <button

              onClick={handleUpload}

              disabled={loading}

              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"

            >

              {

                loading

                ? "Processing..."

                : "Upload"

              }

            </button>

          </div>

        </div>

        {

          result && (

            <div className="space-y-10">

              {/* Analytics */}

              <div className="grid grid-cols-4 gap-6">

                <div className="bg-blue-100 rounded-xl p-6 shadow">

                  <h3 className="font-semibold text-xl">

                    Transcript

                  </h3>

                  <p className="text-4xl font-bold mt-3">

                    {transcriptWords}

                  </p>

                  <p className="text-gray-600">

                    Words

                  </p>

                </div>

                <div className="bg-green-100 rounded-xl p-6 shadow">

                  <h3 className="font-semibold text-xl">

                    Summary

                  </h3>

                  <p className="text-4xl font-bold mt-3">

                    {summaryPoints}

                  </p>

                  <p className="text-gray-600">

                    Points

                  </p>

                </div>

                <div className="bg-yellow-100 rounded-xl p-6 shadow">

                  <h3 className="font-semibold text-xl">

                    Decisions

                  </h3>

                  <p className="text-4xl font-bold mt-3">

                    {decisionCount}

                  </p>

                  <p className="text-gray-600">

                    Items

                  </p>

                </div>

                <div className="bg-pink-100 rounded-xl p-6 shadow">

                  <h3 className="font-semibold text-xl">

                    Actions

                  </h3>

                  <p className="text-4xl font-bold mt-3">

                    {actionCount}

                  </p>

                  <p className="text-gray-600">

                    Tasks

                  </p>

                </div>

              </div>

              {/* Dashboard */}

              <div className="grid md:grid-cols-2 gap-8">

                {/* Summary */}

                <div className="bg-white shadow-md rounded-xl p-6">

                  <h2 className="text-3xl font-bold mb-4">

                    Summary

                  </h2>

                  <div className="h-96 overflow-y-auto">

                    <p className="leading-8 whitespace-pre-wrap">

                      {result.summary}

                    </p>

                  </div>

                </div>

                {/* Decisions */}

                <div className="bg-white shadow-md rounded-xl p-6">

                  <h2 className="text-3xl font-bold mb-4">

                    Decisions

                  </h2>

                  <div className="h-96 overflow-y-auto">

                    <p className="leading-8 whitespace-pre-wrap">

                      {result.decisions}

                    </p>

                  </div>

                </div>

                {/* Action Items */}

                <div className="bg-white shadow-md rounded-xl p-6">

                  <h2 className="text-3xl font-bold mb-4">

                    Action Items

                  </h2>

                  <div className="h-96 overflow-y-auto">

                    <p className="leading-8 whitespace-pre-wrap">

                      {result.actionItems}

                    </p>

                  </div>

                </div>

                {/* Transcript */}

                <div className="bg-white shadow-md rounded-xl p-6">

                  <h2 className="text-3xl font-bold mb-4">

                    Transcript

                  </h2>

                  <div className="h-96 overflow-y-auto border rounded-lg p-4">

                    <p className="leading-8">

                      {result.transcript}

                    </p>

                  </div>

                </div>

              </div>

              <div className="flex justify-center">

                <button

                  onClick={downloadPDF}

                  className="bg-pink-800 text-white px-8 py-3 rounded-lg hover:bg-red-700"

                >

                  📥 Download Meeting Minutes

                </button>

              </div>

              {/* Footer */}


            </div>

          )

        }

      </div>

    </div>

  );

}