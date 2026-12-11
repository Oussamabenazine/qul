import { HAFS_UNITS } from "./hafs-curriculum";
import type { QuizQuestion, QuizOption } from "./quiz-questions";
import { getTopicId } from "../lib/learning-progress";

type TopicSource = {
  unitId: string;
  topicId: string;
  topicEn: string;
  topicAr: string;
  formulaAr: string;
  exampleAr: string;
  descEn: string;
  descAr: string;
};

const topicSources: TopicSource[] = HAFS_UNITS.flatMap((unit) =>
  unit.subRules.map((rule, index) => ({
    unitId: unit.id,
    topicId: getTopicId(unit.id, index),
    topicEn: rule.titleEn,
    topicAr: rule.titleAr,
    formulaAr: rule.formulaAr ?? rule.exampleAr,
    exampleAr: rule.exampleAr,
    descEn: rule.descEn,
    descAr: rule.descAr,
  })),
);

function optionsFor(
  correct: { en: string; ar: string },
  distractors: Array<{ en: string; ar: string }>,
  correctPosition: number,
): QuizOption[] {
  const choices = [correct, ...distractors]
    .filter((choice, index, list) => list.findIndex((candidate) => candidate.en === choice.en && candidate.ar === choice.ar) === index)
    .slice(0, 3);
  const filler = { en: "Review the lesson topic", ar: "راجع موضوع الدرس" };
  while (choices.length < 3) choices.push(filler);
  const correctChoice = choices.shift()!;
  choices.splice(Math.max(0, Math.min(correctPosition, 2)), 0, correctChoice);
  return choices.map((choice, index) => ({
    id: `option-${index + 1}`,
    en: choice.en,
    ar: choice.ar,
  }));
}

function distractorsFor(
  source: TopicSource,
  field: "formulaAr" | "exampleAr" | "description",
): Array<{ en: string; ar: string }> {
  const candidates = topicSources.filter((candidate) => candidate.topicId !== source.topicId);
  const seen = new Set<string>();
  const result: Array<{ en: string; ar: string }> = [];

  for (const candidate of candidates) {
    const value = field === "formulaAr"
      ? candidate.formulaAr
      : field === "exampleAr"
        ? candidate.exampleAr
        : candidate.descEn;
    const arabic = field === "description" ? candidate.descAr : value;
    const key = `${value}|${arabic}`;
    if (!value || seen.has(key)) continue;
    seen.add(key);
    result.push({
      en: field === "description" ? candidate.descEn : value,
      ar: field === "description" ? candidate.descAr : arabic,
    });
    if (result.length === 2) break;
  }
  return result;
}

export const TOPIC_QUIZ_QUESTIONS: QuizQuestion[] = topicSources.flatMap((source) => {
  const correctPosition = topicSources.indexOf(source) % 3;
  const prompts = [
    {
      suffix: "formula",
      promptEn: `Which cue belongs with “${source.topicEn}”?`,
      promptAr: `أيّ صيغة ترتبط بموضوع «${source.topicAr}»؟`,
      answer: { en: source.formulaAr, ar: source.formulaAr },
      field: "formulaAr" as const,
      explanationEn: source.descEn,
      explanationAr: source.descAr,
    },
    {
      suffix: "example",
      promptEn: `Which example is used for “${source.topicEn}”?`,
      promptAr: `أيّ مثال يُستخدم لموضوع «${source.topicAr}»؟`,
      answer: { en: source.exampleAr, ar: source.exampleAr },
      field: "exampleAr" as const,
      explanationEn: source.descEn,
      explanationAr: source.descAr,
    },
    {
      suffix: "meaning",
      promptEn: `Which statement best describes “${source.topicEn}”?`,
      promptAr: `أيّ عبارة تصف «${source.topicAr}» على نحو أدق؟`,
      answer: { en: source.descEn, ar: source.descAr },
      field: "description" as const,
      explanationEn: source.descEn,
      explanationAr: source.descAr,
    },
  ];

  return prompts.map((prompt, index) => {
    const options = optionsFor(
      prompt.answer,
      distractorsFor(source, prompt.field),
      (correctPosition + index) % 3,
    );
    const correctIndex = options.findIndex(
      (option) => option.en === prompt.answer.en && option.ar === prompt.answer.ar,
    );

    return {
      id: `${source.topicId}-${prompt.suffix}`,
      unitId: source.unitId,
      topicId: source.topicId,
      topicEn: source.topicEn,
      topicAr: source.topicAr,
      promptEn: prompt.promptEn,
      promptAr: prompt.promptAr,
      options,
      correctId: options[correctIndex]?.id ?? options[0].id,
      explanationEn: prompt.explanationEn,
      explanationAr: prompt.explanationAr,
      arabicSample: source.exampleAr,
    };
  });
});
