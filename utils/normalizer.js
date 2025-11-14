function normalizeDistanceScore(distance, maxDistance = 10) {
  const raw = Math.min(distance, maxDistance) / maxDistance;
  return 1 - raw;
}

function normalizeRatingScore(rating, maxRating = 5) {
  return rating / maxRating;
}

module.exports = { normalizeDistanceScore, normalizeRatingScore };
