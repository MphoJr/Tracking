import React from "react";

function ItemList({ items, updateItem, deleteItem }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item._id} style={{ marginBottom: "10px" }}>
          <strong>{item.name}</strong> - {item.status} @ {item.location}
          <button onClick={() => updateItem(item._id, { status: "Delivered" })}>
            Mark Delivered
          </button>
          <button onClick={() => deleteItem(item._id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default ItemList;
