const sample = (q, city) => {
  return [
    {
      name: `${q} - Bottle (Zepto)`,
      price: 48.5,
      deliveryMins: 20,
      platform: 'Zepto',
      link: 'https://zepto.example/buy'
    }
  ];
};

exports.getResults = async (q, city) => {
  await new Promise((r) => setTimeout(r, 40));
  return sample(q, city);
};
