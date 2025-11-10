import { useEffect, useState } from "react";
import API from "../utils/api";
import ItemForm from "./ItemForm";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [items, setItems] = useState([]);
  const [currentItem, setCurrentItem] = useState(null);
  const navigate = useNavigate();

  const fetchItems = async () => {
    const { data } = await API.get("/items");
    setItems(data);
  };

  const deleteItem = async (id) => {
    await API.delete(`/items/${id}`);
    fetchItems();
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => { fetchItems(); }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <button onClick={logout}>Logout</button>
      <h2>Dashboard</h2>

      <ItemForm
        currentItem={currentItem}
        setCurrentItem={setCurrentItem}
        refreshItems={fetchItems}
      />

      <div style={{ marginTop: "1rem", width: "300px" }}>
        <h3>Your Items</h3>
        {items.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "6px",
              marginBottom: "10px",
              padding: "8px",
            }}
          >
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            <button onClick={() => setCurrentItem(item)}>Edit</button>
            <button onClick={() => deleteItem(item._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
