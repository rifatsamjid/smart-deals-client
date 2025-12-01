import React from "react";
import LatestProducts from "../LatestProducts/LatestProducts";

const latestProductsPromise = fetch(
  "https://smart-deals-server-22q2.onrender.com/latest-products"
).then((res) => res.json());
const Home = () => {
  return (
    <div>
      <h1>this is my home</h1>
      <LatestProducts
        latestProductsPromise={latestProductsPromise}
      ></LatestProducts>
    </div>
  );
};

export default Home;
