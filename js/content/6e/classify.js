// Classify a bank of situations at the learner's pace, with a correction per card.
export function classification(prompt, cards, perRound, yes, no) {
  return {
    prompt,
    questionPrompt: prompt,
    bins: [{ id: 'yes', label: yes }, { id: 'no', label: no }],
    items: cards.map(({ good, ...card }) => ({ ...card, bin: good ? 'yes' : 'no' })),
    perRound,
  };
}
