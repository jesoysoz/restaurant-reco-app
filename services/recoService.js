const restaurantModel = require('../models/restaurantModel');
const { normalizeDistanceScore, normalizeRatingScore } = require('../utils/normalizer');

const WEIGHTS = {
  distance: 0.5,
  rating: 0.3,
  preference: 0.2
};

async function getRecommendations(userId, userLat, userLon, maxDistance) {
  const restos = await restaurantModel.getNearbyRestaurants(userLat, userLon, maxDistance);
  const prefs = restaurantModel.getUserPreferences(userId);

  const scored = restos.map(r => {
    const prefScore = prefs[r.category] || 0;

    const S_d = normalizeDistanceScore(r.distance_km, maxDistance);
    const S_r = normalizeRatingScore(r.avg_rating);
    const S_p = normalizeRatingScore(prefScore);

    const finalScore =
      (WEIGHTS.distance * S_d) +
      (WEIGHTS.rating * S_r) +
      (WEIGHTS.preference * S_p);

    return {
      ...r,
      distance_km: r.distance_km.toFixed(2),
      finalScore: finalScore.toFixed(4)
    };
  });

  scored.sort((a, b) => b.finalScore - a.finalScore);
  return scored;
}

module.exports = { getRecommendations };
