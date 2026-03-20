const sample = (q, city) => {
  return [
    {
      name: `${q} - Pack (Blinkit)`,
      price: 45.0,
      deliveryMins: 25,
      platform: 'Blinkit',
      link: 'https://blinkit.example/buy'
    }
  ];
};

exports.getResults = async (q, city) => {
  // mock delay
  await new Promise((r) => setTimeout(r, 30));
  return sample(q, city);
};
