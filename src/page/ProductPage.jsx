import React, { useState, useEffect } from 'react';
import ProductCard from '../Component/Productcard';
import { axiosInstance } from '../config/axiosInstance';

const ProductPage = () => {
  const [productsData, setProductsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cart, setCart] = useState([]);

  const getProductsData = async () => {
    try {
      const res = await axiosInstance.get('/products');
      console.log(res.data);

      setProductsData(res.data);
    } catch (error) {
      console.log('error in product api', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getProductsData();
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  if (isLoading) {
    return <h1 className="text-3xl font-bold">Loading products...</h1>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
      {productsData.map((val) => (
        <ProductCard key={val.id} product={val }  addToCart={addToCart} />
      ))}
    </div>
  );
};

export default ProductPage;