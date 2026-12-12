import type { SubRule } from "@/data/hafs-curriculum";

export interface TopicLearningCardContent {
  id: string;
  promptEn: string;
  promptAr: string;
  revealEn: string;
  revealAr: string;
  exampleAr?: string;
  cueAr?: string;
}

export const TOPIC_CARD_REVIEW_STATUS = {
  en: "Learning draft · teacher review pending",
  ar: "مسودة تعليمية · بانتظار مراجعة معلّم التجويد",
} as const;

export function buildTopicLearningCards(topicId: string, rule: SubRule): TopicLearningCardContent[] {
  return [
    {
      id: `${topicId}-idea`,
      promptEn: "What is the main idea of this topic?",
      promptAr: "ما الفكرة الأساسية لهذا الموضوع؟",
      revealEn: rule.descEn,
      revealAr: rule.descAr,
    },
    {
      id: `${topicId}-example`,
      promptEn: "Which Arabic example accompanies this rule?",
      promptAr: "ما المثال العربي المصاحب لهذا الحكم؟",
      revealEn: "Review the Arabic cue and example shown below.",
      revealAr: "تأمّل العلامة العربية والمثال الموضّحين أدناه.",
      exampleAr: rule.exampleAr,
      cueAr: rule.formulaAr,
    },
  ];
}
