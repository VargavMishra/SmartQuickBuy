const sample = (q, city) => {
  return [
    {
      name: `${q} - Fresh (Amazon Fresh)`,
      price: 50.0,
      deliveryMins: 35,
      platform: 'Amazon Fresh',
      link: 'https://amazon.example/buy'
    }
  ];
};

exports.getResults = async (q, city) => {
  await new Promise((r) => setTimeout(r, 60));
  return sample(q, city);
};
