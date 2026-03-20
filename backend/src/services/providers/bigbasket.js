const sample = (q, city) => {
  return [
    {
      name: `${q} - Pack (BigBasket)`,
      price: 46.0,
      deliveryMins: 40,
      platform: 'BigBasket',
      link: 'https://bigbasket.example/buy'
    }
  ];
};

exports.getResults = async (q, city) => {
  await new Promise((r) => setTimeout(r, 50));
  return sample(q, city);
};
