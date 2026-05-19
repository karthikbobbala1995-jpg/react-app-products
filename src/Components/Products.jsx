import axios from 'axios';
import React, { useEffect, useState } from 'react'
import ProductList from './ProductsList';

const Products = () => {
    const [response,setResponse] = useState([]);
    useEffect(()=>{
        axios.get('https://fakestoreapi.com/products')
        .then((response)=>{
       setResponse(response?.data)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
  return (
    <div>
      <div>
        <ProductList products={response}/>
      </div>
    </div>
  )
}

export default Products
