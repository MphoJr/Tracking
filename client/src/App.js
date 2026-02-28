import React, { useState, useEffect } from "react";
import axios from "axios";
import ItemList from "./Components/ItemList";
import ItemForm from "./Components/ItemForm";

function App() {
  const [items, setItems] = useState([]);

  // Fetch items from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/items")
      .then((res) => setItems(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Add new item
  const addItem = (item) => {
    axios
      .post("http://localhost:5000/items", item)
      .then((res) => setItems([...items, res.data]))
      .catch((err) => console.error(err));
  };

  // Update item
  const updateItem = (id, updatedItem) => {
    axios
      .put(`http://localhost:5000/items/${id}`, updatedItem)
      .then((res) => {
        setItems(items.map((item) => (item._id === id ? res.data : item)));
      })
      .catch((err) => console.error(err));
  };

  // Delete item
  const deleteItem = (id) => {
    axios
      .delete(`http://localhost:5000/items/${id}`)
      .then(() => setItems(items.filter((item) => item._id !== id)))
      .catch((err) => console.error(err));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📦 Tracking System</h1>
      <ItemForm addItem={addItem} />
      <ItemList items={items} updateItem={updateItem} deleteItem={deleteItem} />
    </div>
  );
}

export default App;
