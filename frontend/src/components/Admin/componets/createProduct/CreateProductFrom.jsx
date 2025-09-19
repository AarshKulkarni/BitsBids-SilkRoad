import { Typography } from "@mui/material";
import {
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

import { Fragment } from "react";
import "./CreateProductForm.css";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useRef } from "react";



const CreateProductForm = () => {
  
  

  
  const dispatch = useDispatch();
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [sucMsg, setSucMsg] = useState("");
  const emailregex = /^https:\/\//;
  
  const allvalues=image && description && price && category && productName;
  
  const addProduct = (e) => {
    e.preventDefault()
    setError("");
    
    const user = JSON.parse(localStorage.getItem("user"));
      fetch("http://localhost:8080/products/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            sellerId: user.id,
            productName: productName,
           description: description,
           initialPrice: price,
           productType: category,
           image: image
          }),
          redirect: "follow",
        })
        .then((response) => response.json())
        .then((resp)=>{
          console.log(resp);
          setError("Product Placed");
        })
        
    
    }
  




  return (
    <Fragment>
      <Typography
        variant="h3"
        sx={{ textAlign: "center" }}
        className="py-10 text-center "
      >
        Add New Product
      </Typography>
      <form
        
        className="createProductContainer min-h-screen"
      >
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Image URL"
              name="imageUrl"
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
          </Grid>
          
        
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Title"
              name="title"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </Grid>
          
         
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Starting Price"
              name="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
            />
          </Grid>
          
         
          <Grid item xs={6} sm={4}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                name="topLavelCategory"
                onChange={(e) => setCategory(e.target.value)}
                label="Category"
                value={category}
              >
                <MenuItem value="Electronics">Electronics</MenuItem>
                <MenuItem value="Clothes">Clothes</MenuItem>
                <MenuItem value="Stationary">Stationary</MenuItem>
                <MenuItem value="Miscellaneous">Miscellaneous</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              id="outlined-multiline-static"
              label="Description"
              multiline
              value={description}
              name="description"
              rows={3}
              onChange={(e) => setDescription(e.target.value)}
            />
          </Grid>
          {error && <p className="text-red-500 text-lg italic">{error}</p>}
          <Grid item xs={12} >
            <Button
              disabled={!allvalues}
              variant="contained"
              sx={{ p: 1.8 }}
              className="py-20"
              size="large"
              type="submit"
              onClick={addProduct}
            >
              Add New Product
            </Button>
            {/* <Button
              variant="contained"
              sx={{ p: 1.8 }}
              className="py-20 ml-10"
              size="large"
              onClick={()=>handleAddProducts(dressPage1)}
            >
              Add Products By Loop
            </Button> */}
          </Grid>
        </Grid>
      </form>
    </Fragment>
  );
};

export default CreateProductForm;
