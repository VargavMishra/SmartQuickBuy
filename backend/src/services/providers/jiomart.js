const sample = (q, city) => {
  return [
    {
      name: `${q} - Pack (JioMart)`,
      price: 44.0,
      deliveryMins: 50,
      platform: 'JioMart',
      link: 'https://jiomart.example/buy'
    }
  ];
};

exports.getResults = async (q, city) => {
  await new Promise((r) => setTimeout(r, 45));
  return sample(q, city);
};
