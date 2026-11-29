import data from '../data/pro-markkinatalous.json' with { type: 'json' };

export const proMarkkinatalous = {
  path: '/vaalikonevastaukset/pro-markkinatalous',
  election: 'Pro-markkinatalous-hakemus 2026-7',
  year: 2026,
  source: 'Pro-markkinatalous',
} as const;

const answerLabels = ['A', 'Lähempänä A:ta', 'A:n ja B:n puolivälissä', 'Lähempänä B:tä', 'B'];

export const proMarkkinatalousQuestions = data.map((question) => {
  const label = answerLabels[question.answer - 1];
  if (!label) throw new Error(`Pro-markkinatalous: virheellinen vastaus kysymykseen ${question.id}`);

  return Object.assign({ response: `${question.answer}/5 · ${label}` }, question);
});

export const proMarkkinatalousAnswerGroups = proMarkkinatalousQuestions.map(
  ({ id, topic, a, b, response, explanation }) => ({
    question: topic,
    statements: { a, b },
    responses: [
      {
        election: proMarkkinatalous.election,
        year: proMarkkinatalous.year,
        source: proMarkkinatalous.source,
        response,
        explanations: { fi: explanation },
        explanationAddedLater: true,
        sourcePage: `${proMarkkinatalous.path}#${id}` as const,
      },
    ],
  }),
);
