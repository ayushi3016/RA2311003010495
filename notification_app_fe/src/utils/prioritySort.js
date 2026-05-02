// Placement is most important, then Result, then Event
// Think of it like: job offer > exam result > college fest
const TYPE_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1
};

// Takes a list of notifications and returns the top N most important ones
// Sorts by type weight first — if two are the same type, newer one comes first
export function getTopN(notifications, n) {
  return [...notifications] // copy the array so we don't mess up the original
    .sort((a, b) => {
      const weightDiff = (TYPE_WEIGHT[b.Type] || 0) - (TYPE_WEIGHT[a.Type] || 0);

      // If same type, show the most recent one first
      if (weightDiff !== 0) return weightDiff;
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, n); // keep only the top N
}