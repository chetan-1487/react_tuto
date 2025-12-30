import { useNavigate, useParams } from "react-router-dom";
import { TextField, Button } from "@mui/material";
import { useState, useEffect } from "react";

export default function UpdateProduct({ productDetails, setProductDetails }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const product = productDetails.find((p) => p.id === id);

  const [formData, setFormData] = useState({
    productName: "",
    category: "",
  });

  useEffect(() => {
    if (product) {
      setFormData({
        productName: product.productName,
        category: product.category,
      });
    }
  }, [product]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit() {
    const updatedProducts = productDetails.map((p) =>
      p.id === id ? { ...p, ...formData } : p
    );

    setProductDetails(updatedProducts);
    navigate("/products");
  }

  if (!product) return <h2>Product not found</h2>;

  return (
    <>
      <h1>Update Product</h1>

      <TextField
        label="Product ID"
        value={id}
        disabled
      />

      <br /><br />

      <TextField
        label="Product Name"
        name="productName"
        value={formData.productName}
        onChange={handleChange}
      />

      <br /><br />

      <TextField
        label="Category"
        name="category"
        value={formData.category}
        onChange={handleChange}
      />

      <br /><br />

      <Button variant="contained" onClick={handleSubmit}>
        Update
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
