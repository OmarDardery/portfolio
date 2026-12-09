import intelAiGlobalImpact2026 from "../public/certificates/intel_ai_global_impact_festival_2026.webp";

export interface Award {
  title: string;
  issuer: string;
  year: string;
  category?: string;
  project: string;
  description: string;
  image: string;
}

export const awards: Award[] = [
  {
    title: "Country Award Winner — Egypt",
    issuer: "Intel® AI Global Impact Festival",
    year: "2026",
    category: "AI Changemakers (18 & above)",
    project:
      "Wearable Cognitive Memory Assistant: Offline Recall for Brain Injury Survivors",
    description:
      "Recognized for innovation and impact through AI with an offline, wearable memory aid for brain injury survivors.",
    image: intelAiGlobalImpact2026,
  },
];
