const db = require('../config/db');

// Food Table Create Helper
const createFoodTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS food (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      description TEXT,
      price DECIMAL(10,2) NOT NULL,
      imageUrl VARCHAR(255),
      category VARCHAR(50),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  db.query(query, (err) => {
    if (err) console.error('Error creating food table:', err);
  });
};
createFoodTable();

module.exports = {
  getAll: (callback) => {
    db.query('SELECT * FROM food', (err, results) => {
      callback(err, results);
    });
  },
  getById: (id, callback) => {
    db.query('SELECT * FROM food WHERE id = ?', [id], (err, results) => {
      callback(err, results[0]);
    });
  },
  create: (food, callback) => {
    db.query('INSERT INTO food SET ?', food, (err, results) => {
      callback(err, results);
    });
  }
};