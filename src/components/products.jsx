import React, {useState} from "react";
import { TextField, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";


export default function MyProducts({productDetails,  setProductDetails}){

  let navigate=useNavigate()

  const [search, setSearch] = useState("");

  const filteredProducts = productDetails.filter((p) =>
    p.productName.toLowerCase().includes(search.toLowerCase())
  );

  function deleteProduct(id){
    setProductDetails(productDetails.filter((product)=>product.id!==id))
  }

  return(
    <>
    <h1 style={{textAlign:"center"}}>List of Products</h1>
    <br/><br/>
    <TextField id="outlined-basic" label="Search Product" variant="outlined"  value={search} onChange={(e) => setSearch(e.target.value)} />
    <br/><br/>
    <Button variant="contained" onClick={() => navigate("/add-product")}>Add Product</Button>
    <br/><br/>
      <table style={{border:"1px solid black"}}>
        <thead>
          <tr >
            <td >Product_Id</td>
            <td >Product_Name</td>
            <td >Category</td>
            <td >Actions</td>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.productName}</td>
              <td>{product.category}</td>
              <td>
                <Button variant="contained" onClick={() => navigate(`/update-product/${product.id}`)}>Update</Button>
                <Button variant="contained" onClick={() => deleteProduct(product.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}