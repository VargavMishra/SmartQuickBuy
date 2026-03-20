const aggregator = require('../services/aggregator');
const Cache = require('../models/cacheModel');

const handleSearch = async (req, res) => {
  const q = (req.query.q || '').trim();
  const city = req.query.city || 'Bangalore';
  const sort = req.query.sort || 'price';

  if (!q) return res.status(400).json({ error: 'Missing query parameter q' });

  try {
    // check cache
    const cached = await Cache.findOne({ query: q.toLowerCase(), city: city.toLowerCase() });
    if (cached) {
      return res.json({ source: 'cache', results: cached.results });
    }

    const results = await aggregator.fetchAll(q, city, sort);

    // save to cache
    await Cache.create({ query: q.toLowerCase(), city: city.toLowerCase(), results });

    res.json({ source: 'live', results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { handleSearch };
