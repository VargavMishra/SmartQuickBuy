const sample = (q, city) => {
  return [
    {
      name: `${q} - Fast (Flipkart Minutes)`,
      price: 47.0,
      deliveryMins: 15,
      platform: 'Flipkart Minutes',
      link: 'https://flipkart.example/buy'
    }
  ];
};

exports.getResults = async (q, city) => {
  await new Promise((r) => setTimeout(r, 35));
  return sample(q, city);
};
