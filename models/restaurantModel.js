const db = require('../config/db');

async function getNearbyRestaurants(userLat, userLon, maxDistance) {
  const sql = `
    SELECT 
      id, name, latitude, longitude, avg_rating, category,
      (
        6371 * acos(
          cos(radians(?)) * cos(radians(latitude)) *
          cos(radians(longitude) - radians(?)) +
          sin(radians(?)) * sin(radians(latitude))
        )
      ) AS distance_km
    FROM restaurants
    HAVING distance_km <= ?
    ORDER BY distance_km ASC
  `;

  const [rows] = await db.query(sql, [
    userLat, userLon, userLat, maxDistance
  ]);

  return rows;
}

function getUserPreferences() {
  return {
    Italia: 5,
    Seafood: 3,
    Jawa: 1
  };
}

module.exports = { getNearbyRestaurants, getUserPreferences };
