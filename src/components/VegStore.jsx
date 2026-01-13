import React, { useEffect, useState } from "react";
import "./VegStore.css";

const VegStore = () => {
  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    quantity: 0,
    buyQuantity: 0,
  });
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const savedData = localStorage.getItem("formList");
    if (savedData) {
      setUsers(JSON.parse(savedData));
    }
    console.log(savedData);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedList = [...users, formData];
    localStorage.setItem("formList", JSON.stringify(updatedList));
    setUsers(updatedList);
    alert("Form data saved!");
    setFormData({ name: "", price: 0, quantity: 0 });
    console.log(users);
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDelete = (index) => {
    const updatedList = users.filter((_, i) => i !== index);
    setUsers(updatedList);
    localStorage.setItem("formList", JSON.stringify(updatedList));
  };
  const handleBuyChange = (index, value) => {
    const updatedList = users.map((item, i) =>
      i === index ? { ...item, buyQuantity: Number(value) } : item
    );
    setUsers(updatedList);
  };

  const handleBuy = (index) => {
    const updatedList = users.map((item, i) => {
      if (i === index) {
        const newQuantity = item.quantity - item.buyQuantity;
        return {
          ...item,
          quantity: newQuantity >= 0 ? newQuantity : 0,
          buyQuantity: 0,
        };
      }
      return item;
    });
    setUsers(updatedList);
    localStorage.setItem("formList", JSON.stringify(updatedList));
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2>VEG SHOP</h2>
        <label>
          Name:
          <input
            type="text"
            name="name"
            placeholder="ex-Potato"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label>
          Price:
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label>
          Quantity:
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <br /> <button type="submit">ADD TO SHOP</button>
      </form>
      <div className="items-list">
        <h3>Items in Shop</h3>
        {users.length > 0 ? (
          <ul style={{ listStyleType: "none", padding: 0 }}>
            {" "}
            {users.map((item, index) => (
              <li
                key={index}
                style={{
                  marginBottom: "15px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid #ccc",
                  paddingBottom: "8px",
                }}
              >
                {" "}
                {item.name} — ₹{item.price} — Qty: {item.quantity}KG 
                <input
                  type="number"
                  value={item.buyQuantity || 0}
                  onChange={(e) => handleBuyChange(index, e.target.value)}
                />{" "}
                <button onClick={() => handleBuy(index)}>Buy</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </li>
            ))}{" "}
          </ul>
        ) : (
          <p>No items yet.</p>
        )}
      </div>
    </>
  );
};

export default VegStore;
