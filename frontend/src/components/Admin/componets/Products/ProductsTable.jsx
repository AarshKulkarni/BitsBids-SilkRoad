import {
  Avatar,
  Box,
  Button,
  Card,
  CardHeader,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import React, { useContext } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../utils/context";
import { fetchDataFromApi } from "../../utils/api";
import Product from "../../../Products/Product/Product";
import { createContext } from "react";



const ProductsTable = ({}) => {

  const location = useLocation();
  const navigate = useNavigate();
  const NewContext = createContext("")
  const {products, setProducts} = useContext(NewContext);
  const { id } = useParams();

  
  const [filterValue, setFilterValue] = useState({
    category: "",
    sort: "",
  });

  // query 
  const searchParams = new URLSearchParams(location.search);
  

  const [prod, setProd] = useState("");
  const auser = localStorage.getItem("user");
  const auserinfo = JSON.parse(auser);

  useEffect(()=> {
    fetchDataFromApi(`/products/listbyUserId?userId=${auserinfo.id}`)
            .then((res) => {setProd(res)})
            .catch((err) => console.error(err))
    }, [])

    
  const [error,setError] = useState("");

  const handleFilterChange = (e, sectionId) => {
    console.log(e.target.value, sectionId);
    setFilterValue((values) => ({ ...values, [sectionId]: e.target.value }));
    searchParams.set(sectionId, e.target.value);
    const query = searchParams.toString();
    navigate({ search: `?${query}` });
  };
  const freeze = (id) =>{
    fetch(`http://localhost:8080/products/unbid?prodId=${id}`,
    {
      method:"POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(
        {
          prodId: parseInt(id)
        }
      ),
      redirect: 'follow'

    }
    )
    .then(rawResponse => rawResponse.json())
    .then(res =>{
      console.log(res);
    })
    
  }

  return (
    <Box width={"100%"}>
      
      <Card className="mt-2">
        <CardHeader
          title="All Products"
          sx={{
            pt: 2,
            alignItems: "center",
            "& .MuiCardHeader-action": { mt: 0.6 },
          }}
        />
        <TableContainer>
                    {/*{prod.data?.map((item) => (
                        <div className="img1">
                          <img src={item?.image} alt="" />
                        </div>
                    ))}*/}

          <Table sx={{ minWidth: 800 }} aria-label="table in dashboard">
          <TableHead>
              <TableRow>
                <TableCell>Image</TableCell>
                <TableCell>Title</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Category</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Initial Price</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Updated Price</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Profit</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Freeze</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {prod?.data?.map((item) => (
                <TableRow
                  hover
                  key={item.productId}
                  sx={{ "&:last-of-type td, &:last-of-type th": { border: 0 } }}
                  //onClick={() => navigate("/product/" + item.productId)}
                >
                  <TableCell>
                    {" "}
                    <Avatar alt={item.titel} src={item.image} />{" "}
                  </TableCell>

                  <TableCell
                    sx={{ py: (theme) => `${theme.spacing(0.5)} !important` }}
                  >
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography
                        sx={{
                          fontWeight: 500,
                          fontSize: "0.875rem !important",
                        }}
                      >
                        {item.productName}
                      </Typography>
                      <Typography variant="caption">{item.brand}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ textAlign: "center" }}>{item.productType}</TableCell>
                  <TableCell sx={{ textAlign: "center" }}>&#x20B9;{item.initialPrice}</TableCell>
                  <TableCell sx={{ textAlign: "center" }}>&#x20B9;{item.updatedPrice}</TableCell>
                  <TableCell sx={{ textAlign: "center" }}><span className = "text-green-700">&#x20B9;{item.updatedPrice-item.initialPrice}</span></TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    <Button disabled={!item.isBidable}onClick={freeze.bind(this,item.productId)} variant="text">Freeze</Button>
                  </TableCell>
                </TableRow>
                      ))}
                      </TableBody>
                       
          </Table>
        </TableContainer>
      </Card>
      <Card className="mt-2 border">
        {/* <Pagination
          className="py-5 border w-auto"
          size="large"
          count={10}
          color="primary"
          onChange={handlePaginationChange}
        /> */}

      </Card>
    </Box>
  );
};

export default ProductsTable;
/*
 <TableHead>
              <TableRow>
                <TableCell>Image</TableCell>
                <TableCell>Title</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Category</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Price</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Quantity</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Update</TableCell>
                <TableCell sx={{ textAlign: "center" }}>Delete</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {prod?.data?.map((item) => (
                <TableRow
                  hover
                  key={item.productId}
                  sx={{ "&:last-of-type td, &:last-of-type th": { border: 0 } }}
                  
                >
                  <TableCell>
                    {" "}
                    <Avatar alt={item.titel} src={item.image} />{" "}
                  </TableCell>

                  <TableCell
                    sx={{ py: (theme) => `${theme.spacing(0.5)} !important` }}
                  >
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <Typography
                        sx={{
                          fontWeight: 500,
                          fontSize: "0.875rem !important",
                        }}
                      >
                        {item.productName}
                      </Typography>
                      <Typography variant="caption">{item.brand}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ textAlign: "center" }}>{item.productType}</TableCell>
                  <TableCell sx={{ textAlign: "center" }}>{item.initialPrice}</TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    <Button onClick={()=>navigate(`/admin/product/update/${item.id}`)} variant="text">Update</Button>
                  </TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    <Button variant="text">Delete</Button>
                  </TableCell>
                </TableRow>
                      ))}
                      </TableBody>*/