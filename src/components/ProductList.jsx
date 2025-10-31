import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../redux/CartSlice";

const ProductList = () => {
  const dispatch = useDispatch();
  const [addedToCart, setAddedToCart] = useState({});
  
  // 🛒 Access Redux store to get cart count
  const totalItems = useSelector((state) => state.cart.items.length);

  const plantsArray = [
    {
      name: "Aloe Vera",
      image: "https://example.com/aloe.jpg",
      description: "A medicinal plant great for skincare.",
      cost: "$10",
    },
    {
      name: "Snake Plant",
      image: "https://example.com/snake.jpg",
      description: "A hardy plant that thrives indoors.",
      cost: "$15",
    },
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div>
      <h2>Available Plants</h2>
      <p>🛒 Items in Cart: {totalItems}</p>

      <div className="product-grid">
        {plantsArray.map((plant, index) => (
          <div key={index} className="product-card">
            <img src={plant.image} alt={plant.name} width="200" />
            <h3>{plant.name}</h3>
            <p>{plant.description}</p>
            <p><strong>{plant.cost}</strong></p>

            <button
              onClick={() => handleAddToCart(plant)}
              disabled={addedToCart[plant.name]}
            >
              {addedToCart[plant.name] ? "Added to Cart" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
