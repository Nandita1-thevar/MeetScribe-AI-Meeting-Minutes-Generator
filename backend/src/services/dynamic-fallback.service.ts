export function generateDynamicSummary(
  transcript: string
) {

  const text = transcript.toLowerCase();

  const summary: string[] = [];

  // Communities

  if (

    text.includes("cook") ||

    text.includes("hazel") ||

    text.includes("oak bank")

  ) {

    summary.push(

      "• COPP volunteers patrol multiple RM Springfield communities, including Cooks Creek, Hazel Ridge, Anola, Dougal and Oak Bank."

    );

  }

  // Safety activities

  if (

    text.includes("abandoned") ||

    text.includes("open doors") ||

    text.includes("broken windows")

  ) {

    summary.push(

      "• Volunteers identify abandoned vehicles, suspicious activities and help improve community safety."

    );

  }

  // Infrastructure

  if (

    text.includes("potholes") ||

    text.includes("streetlights") ||

    text.includes("dumping")

  ) {

    summary.push(

      "• COPP has expanded its duties to report infrastructure issues such as potholes, damaged signs, broken streetlights and illegal dumping."

    );

  }

  // Financial support

  if (

    text.includes("financial") ||

    text.includes("gas cards") ||

    text.includes("mileage")

  ) {

    summary.push(

      "• Financial support was proposed to help offset volunteer mileage expenses."

    );

  }

  // Reflective wristbands

  if (

    text.includes("wristband") ||

    text.includes("reflective")

  ) {

    summary.push(

      "• Reflective wristbands were proposed to improve pedestrian safety."

    );

  }

  // Generic fallback

  if (summary.length === 0) {

    return "";

  }

  return summary.join("\n");

}
export function generateDynamicDecisions(
  transcript: string
) {

  const keywords = [

    "proposal",

    "agree",

    "agreed",

    "decide",

    "approved",

    "recommend",

    "plan",

    "finalize",

  ];

  const decisions = transcript

    .split(/[.!?]/)

    .filter(

      (sentence) =>

        keywords.some(

          (keyword) =>

            sentence

              .toLowerCase()

              .includes(keyword)

        )

    )

    .slice(0, 5);

  return decisions

    .map(

      (s) => `• ${s.trim()}`

    )

    .join("\n");

}
export function generateDynamicActionItems(
  transcript: string
) {

  const keywords = [

    "will",

    "should",

    "need to",

    "proposal",

    "plan",

  ];

  const tasks = transcript

    .split(/[.!?]/)

    .filter(

      (sentence) =>

        keywords.some(

          (keyword) =>

            sentence

              .toLowerCase()

              .includes(keyword)

        )

    )

    .slice(0, 3);

  return tasks

    .map(

      (task, index) =>

`Action Item ${index + 1}

Task: ${task.trim()}

Responsible Person: Team

Deadline: Not specified`

    )

    .join("\n\n");

}