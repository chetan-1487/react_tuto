import React, { useState } from "react";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";



export default function AddProduct({setProductDetails}) {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    id: "",
    productName: "",
    category: ""
  });

  function handleSubmit() {
    setProductDetails(prev => [...prev, product]);
    navigate("/products");
  }


  return (
    <>
      <h1 style={{textAlign:"center"}}>Add Product</h1>

      <TextField
        label="Product ID"
        value={product.id}
        onChange={(e) => setProduct({ ...product, id: e.target.value })}
      />

      <br /><br />

      <TextField
        label="Product Name"
        value={product.productName}
        onChange={(e) =>
          setProduct({ ...product, productName: e.target.value })
        }
      />

      <br /><br />

      <TextField
        label="Category"
        value={product.category}
        onChange={(e) =>
          setProduct({ ...product, category: e.target.value })
        }
      />

      <br /><br />

      <Button variant="contained" onClick={handleSubmit}>
        Add
      </Button>

      <Button
        variant="outlined"
        style={{ marginLeft: 10 }}
        onClick={() => navigate("/products")}
      >
        Cancel
      </Button>
    </>
  );
}
