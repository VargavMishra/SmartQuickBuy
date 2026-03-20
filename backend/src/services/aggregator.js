const blinkit = require('./providers/blinkit');
const zepto = require('./providers/zepto');
const amazon = require('./providers/amazonFresh');
const bigbasket = require('./providers/bigbasket');
const jiomart = require('./providers/jiomart');
const flipkart = require('./providers/flipkartMinutes');

const providers = [blinkit, zepto, amazon, bigbasket, jiomart, flipkart];

const fetchAll = async (query, city, sort) => {
  const calls = providers.map((p) => p.getResults(query, city));
  const resultsArrays = await Promise.all(calls);
  let combined = resultsArrays.flat();

  // unified format: { name, price, deliveryMins, platform, link }
  combined = combined.map((r) => ({
    name: r.name,
    price: r.price,
    deliveryMins: r.deliveryMins,
    platform: r.platform,
    link: r.link
  }));

  if (sort === 'price') {
    combined.sort((a, b) => a.price - b.price);
  } else if (sort === 'delivery') {
    combined.sort((a, b) => a.deliveryMins - b.deliveryMins);
  }

  return combined;
};

module.exports = { fetchAll };
