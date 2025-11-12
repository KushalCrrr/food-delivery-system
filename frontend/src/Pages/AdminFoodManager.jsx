import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api/food";
const TOKEN = localStorage.getItem("token"); // put token in localStorage after login

const AdminFoodManager = () => {
  const [foods, setFoods] = useState([]);
  const [form, setForm] = useState({ name: "", description: "", price: "", imageUrl: "", category: "" });

  useEffect(() => {
    axios.get(API, { headers: { Authorization: `Bearer ${TOKEN}` } }).then(res => setFoods(res.data));
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async e => {
    e.preventDefault();
    const res = await axios.post(
      "http://localhost:5000/api/admin/food", // Use your admin endpoint!
      form,
      { headers: { Authorization: `Bearer ${TOKEN}` } }
    );
    alert(res.data.message);
    setFoods([...foods, res.data.food]);
  };

  const handleDelete = async id => {
    await axios.delete(`http://localhost:5000/api/admin/food/${id}`, { headers: { Authorization: `Bearer ${TOKEN}` } });
    setFoods(foods.filter(f => f.id !== id));
  };

  // Edit code omitted for brevity, but similar to add

  return (
    <div>
      <h2>Manage Food Items</h2>
      <form onSubmit={handleAdd}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
        <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
        <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} required />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} required />
        <button type="submit">Add Food</button>
      </form>
      <ul>
        {foods.map(food => (
          <li key={food.id}>
            {food.name} - {food.price}
            <button onClick={() => handleDelete(food.id)}>Delete</button>
            {/* Add Edit button if needed */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminFoodManager;