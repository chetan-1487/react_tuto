import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyProducts from "./components/products";
import AddProduct from "./components/Addproduct";
import { useState } from "react";
import UpdateProduct from "./components/updateProduct";

export default function App() {

    const [productDetails, setProductDetails] = useState([
      {
        id: "P1",
        productName: "Cars",
        category: "Children Toys"
      },
      {
        id: "P2",
        productName: "Cricket",
        category: "Sports"
      },
      {
        id: "P3",
        productName: "Football",
        category: "Sports"
      }
    ]);
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1 style={{textAlign:"center"}}>Welcome in Todo list</h1>}/>
        <Route
        path="/products"
        element={<MyProducts productDetails={productDetails} setProductDetails={setProductDetails} />}
      />
      <Route
        path="/add-product"
        element={<AddProduct setProductDetails={setProductDetails} />}
      />
      <Route path="/update-product/:id" element={<UpdateProduct productDetails={productDetails} setProductDetails={setProductDetails}/>}/>
      </Routes>
    </BrowserRouter>
  );
}