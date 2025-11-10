import { useState, useEffect } from "react";
import API from "../utils/api";

export default function ItemForm({ currentItem, setCurrentItem, refreshItems }) {
  const [form, setForm] = useState({ title: "", description: "" });

  // Prefill data when editing
  useEffect(() => {
    if (currentItem) {
      setForm({
        title: currentItem.title,
        description: currentItem.description,
      });
    } else {
      setForm({ title: "", description: "" });
    }
  }, [currentItem]);

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submit (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (currentItem) {
        // Update existing item
        await API.put(`/items/${currentItem._id}`, form);
      } else {
        // Create new item
        await API.post("/items", form);
      }
      setForm({ title: "", description: "" });
      setCurrentItem(null);
      refreshItems();
    } catch (err) {
      console.error("Error submitting form:", err);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        padding: "1rem",
        border: "1px solid #ddd",
        borderRadius: "8px",
        width: "300px",
      }}
    >
      <h3>{currentItem ? "Edit Item" : "Add Item"}</h3>

      <input
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        rows="3"
        required
      />
      <button type="submit">
        {currentItem ? "Update" : "Add"} Item
      </button>
      {currentItem && (
        <button type="button" onClick={() => setCurrentItem(null)}>
          Cancel Edit
        </button>
      )}
    </form>
  );
}
