const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

exports.register = (req, res) => {
  const { username, password, name, email } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Missing username/password' });

  userModel.findByUsername(username, (err, user) => {
    if (user) return res.status(409).json({ message: 'Username already exists' });

    const hash = bcrypt.hashSync(password, 10);
    userModel.create({ username, password: hash, name, email }, (err2, result) => {
      if (err2) return res.status(500).json({ message: 'Registration failed' });
      res.json({ message: 'Registration successful' });
    });
  });
};

exports.login = (req, res) => {
  const { username, password } = req.body;
  userModel.findByUsername(username, (err, user) => {
    if (err || !user) return res.status(401).json({ message: 'Invalid credentials' });
    if (!bcrypt.compareSync(password, user.password))
      return res.status(401).json({ message: 'Invalid credentials' });

    const payload = { id: user.id, username: user.username };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({
      message: 'Login successful',
      token,
      user: { id: user.id, username: user.username, name: user.name, email: user.email }
    });
  });
};

exports.me = (req, res) => {
  userModel.findById(req.user.id, (err, user) => {
    if (err || !user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  });
};