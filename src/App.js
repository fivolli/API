import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products));
  }, []);

  const addProduct = (e) => {
    e.preventDefault();

    fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"},
      body: JSON.stringify({
        title: title,
        price: price,
        thumbnail: "https://www.marimedia.ru/media/upload/0aab62b4cbed784459680008078099fc.jpg"
      })
    })
      .then(res => res.json())
      .then(data => {
        setProducts([...products, data]);
        setTitle("");
        setPrice("");
      });
  };

  const deleteProduct = (id) => {
    fetch(`https://dummyjson.com/products/${id}`, {
      method: "DELETE"
    })
      .then(res => res.json())
      .then(() => {
        setProducts(products.filter(p => p.id !== id));
      });
  };

  return (
    <div className="app">
      <h1>Products</h1>
  
      <form onSubmit={addProduct}>
        <input
          type="text"
          placeholder="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
  
        <input
          type="number"
          placeholder="price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
  
        <button>Add</button>
      </form>
  
      <div className="products">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.thumbnail} />
            <h3>{p.title}</h3>
            <p>{p.price}$</p>
            <button
              className="delete"
              onClick={() => deleteProduct(p.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;