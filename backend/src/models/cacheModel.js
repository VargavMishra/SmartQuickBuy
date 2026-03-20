const mongoose = require('mongoose');

const CacheSchema = new mongoose.Schema({
  query: { type: String, required: true, index: true },
  city: { type: String, required: true, index: true },
  results: { type: Array, required: true },
  createdAt: { type: Date, default: Date.now, index: true }
});

// expire after 5 minutes
CacheSchema.index({ createdAt: 1 }, { expireAfterSeconds: 300 });

module.exports = mongoose.model('SearchCache', CacheSchema);
