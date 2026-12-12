import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TopicLearningCards } from "@/components/topic-learning-cards";
import { HAFS_UNITS } from "@/data/hafs-curriculum";
import { buildTopicLearningCards, TOPIC_CARD_REVIEW_STATUS } from "@/data/topic-learning-cards";
import { getTopicId } from "@/lib/learning-progress";

afterEach(cleanup);

const allTopicCards = HAFS_UNITS.flatMap((unit) =>
  unit.subRules.map((rule, index) => ({
    topicId: getTopicId(unit.id, index),
    rule,
    cards: buildTopicLearningCards(getTopicId(unit.id, index), rule),
  })),
);

describe("topic learning cards", () => {
  it("provides two focused cards for every curriculum topic without a standalone letter-pair demo", () => {
    expect(allTopicCards).toHaveLength(27);
    for (const topic of allTopicCards) {
      expect(topic.cards).toHaveLength(2);
      expect(topic.cards[0].revealEn).toBe(topic.rule.descEn);
      expect(topic.cards[0].revealAr).toBe(topic.rule.descAr);
      expect(topic.cards[1].exampleAr).toBe(topic.rule.exampleAr);
    }
    const allCopy = allTopicCards.flatMap(({ cards }) =>
      cards.flatMap((card) => [card.promptEn, card.promptAr, card.revealEn, card.revealAr, card.exampleAr, card.cueAr]),
    ).filter(Boolean).join(" ");
    expect(allCopy).not.toMatch(/ق\s*\/\s*ك/);
  });

  it("reveals one answer at a time and resets the reveal when the learner moves cards", () => {
    render(
      <TopicLearningCards
        lang="en"
        reviewPendingLabel={TOPIC_CARD_REVIEW_STATUS}
        cards={[
          { id: "idea", prompt: { en: "What is the idea?", ar: "ما الفكرة؟" }, reveal: { en: "A focused explanation.", ar: "شرح موجز." } },
          { id: "example", prompt: { en: "Which example?", ar: "ما المثال؟" }, reveal: { en: "Read the example below.", ar: "اقرأ المثال أدناه." }, exampleAr: "نُوحِيهَا", cueAr: "مدّ طبيعي" },
        ]}
      />,
    );

    expect(screen.getByTestId("topic-card-reveal-idea").hasAttribute("hidden")).toBe(true);
    fireEvent.click(screen.getByTestId("button-topic-card-reveal"));
    expect(screen.getByTestId("topic-card-reveal-idea").hasAttribute("hidden")).toBe(false);
    expect(screen.getByTestId("topic-card-reveal-idea").textContent).toContain("A focused explanation.");

    fireEvent.click(screen.getByTestId("button-topic-card-next"));
    expect(screen.getByTestId("topic-card-prompt-example").textContent).toBe("Which example?");
    expect(screen.getByTestId("topic-card-reveal-example").hasAttribute("hidden")).toBe(true);
    expect(screen.getByTestId("button-topic-card-next").hasAttribute("disabled")).toBe(true);
    fireEvent.click(screen.getByTestId("button-topic-card-reveal"));
    expect(screen.getByTestId("topic-card-example-example").textContent).toBe("نُوحِيهَا");
    expect(screen.getByTestId("topic-card-cue-example").textContent).toBe("مدّ طبيعي");
  });

  it("sets Arabic direction and provides Arabic navigation labels", () => {
    render(
      <TopicLearningCards
        lang="ar"
        reviewPendingLabel={TOPIC_CARD_REVIEW_STATUS}
        cards={[
          { id: "one", prompt: { en: "What is the idea?", ar: "ما الفكرة الأساسية؟" }, reveal: { en: "A short explanation.", ar: "شرح موجز." } },
          { id: "two", prompt: { en: "Which example?", ar: "ما المثال؟" }, reveal: { en: "See below.", ar: "انظر أدناه." }, exampleAr: "نُوحِيهَا" },
        ]}
      />,
    );

    expect(screen.getByTestId("topic-learning-cards").getAttribute("dir")).toBe("rtl");
    expect(screen.getByTestId("topic-card-prompt-one").getAttribute("lang")).toBe("ar");
    expect(screen.getByTestId("topic-learning-cards").textContent).toContain("١ من ٢");
    fireEvent.click(screen.getByTestId("button-topic-card-reveal"));
    expect(screen.getByTestId("button-topic-card-reveal").textContent).toContain("أخفِ الإجابة");
    fireEvent.click(screen.getByTestId("button-topic-card-next"));
    expect(screen.getByTestId("button-topic-card-previous").textContent).toContain("البطاقة السابقة");
  });
});
