const foodModel = require('../models/foodModel');

exports.getFoods = (req, res) => {
  foodModel.getAll((err, foods) => {
    if (err) return res.status(500).json({ message: 'Error getting food items' });
    res.json(foods);
  });
};

exports.getFood = (req, res) => {
  foodModel.getById(req.params.id, (err, food) => {
    if (err || !food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  });
};

exports.createFood = (req, res) => {
  const { name, description, price, imageUrl, category } = req.body;
  if (!name || !price) return res.status(400).json({ message: 'Missing name/price' });
  foodModel.create({ name, description, price, imageUrl, category }, (err, result) => {
    if (err) return res.status(500).json({ message: 'Error adding food item' });
    res.json({ message: 'Food item created!' });
  });
};