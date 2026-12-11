export async function loadPaymentOutcomes() {
  const response = await fetch(new URL("../../data/payment-outcomes.json", import.meta.url));
  if (!response.ok) {
    throw new Error(`Payment outcome configuration unavailable (${response.status}).`);
  }
  const configuration = await response.json();
  if (
    !Array.isArray(configuration.outcomes) ||
    configuration.outcomes.length === 0 ||
    configuration.outcomes.some(
      (outcome) =>
        !outcome.id ||
        !Number.isFinite(outcome.weight) ||
        outcome.weight <= 0 ||
        !outcome.titleKey ||
        !outcome.messageKey ||
        !outcome.status ||
        !outcome.nextAction,
    )
  ) {
    throw new Error("Payment outcome configuration is invalid.");
  }
  return configuration.outcomes;
}

export function selectWeightedOutcome(outcomes, randomValue = Math.random()) {
  const totalWeight = outcomes.reduce((total, outcome) => total + outcome.weight, 0);
  if (!Number.isFinite(randomValue) || randomValue < 0 || randomValue >= 1) {
    throw new RangeError("Random value must be in the range [0, 1).");
  }
  let threshold = randomValue * totalWeight;
  for (const outcome of outcomes) {
    threshold -= outcome.weight;
    if (threshold < 0) return outcome;
  }
  return outcomes[outcomes.length - 1];
}
