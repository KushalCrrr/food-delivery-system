const db = require('../config/db');

// Order Table Create Helper
const createOrderTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT,
      total DECIMAL(10,2) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      status VARCHAR(20) DEFAULT 'pending',
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `;
  db.query(query, (err) => {
    if (err) console.error('Error creating orders table:', err);
  });
};
createOrderTable();

// OrderItems Table
const createOrderItemTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT,
      food_id INT,
      quantity INT DEFAULT 1,
      FOREIGN KEY (order_id) REFERENCES orders(id),
      FOREIGN KEY (food_id) REFERENCES food(id)
    )
  `;
  db.query(query, (err) => {
    if (err) console.error('Error creating order_items table:', err);
  });
};
createOrderItemTable();

module.exports = {
  createOrder: (user_id, items, total, callback) => {
    db.query(
      'INSERT INTO orders (user_id, total) VALUES (?, ?)',
      [user_id, total],
      (err, result) => {
        if (err) return callback(err);
        const order_id = result.insertId;
        const values = items.map(item => [order_id, item.food_id, item.quantity]);
        db.query(
          'INSERT INTO order_items (order_id, food_id, quantity) VALUES ?',
          [values],
          (err2, res2) => {
            callback(err2, order_id);
          }
        );
      }
    );
  },
  getOrdersByUser: (user_id, callback) => {
    db.query(
      'SELECT * FROM orders WHERE user_id = ?',
      [user_id],
      (err, orders) => {
        if (err) return callback(err);
        // Get order items for each order
        const orderIds = orders.map(o => o.id);
        if (orderIds.length === 0) return callback(null, []);
        db.query(
          'SELECT * FROM order_items WHERE order_id IN (?)',
          [orderIds],
          (err2, items) => {
            if (err2) return callback(err2);
            orders.forEach(order => {
              order.items = items.filter(i => i.order_id === order.id);
            });
            callback(null, orders);
          }
        );
      }
    );
  }
};