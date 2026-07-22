import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularDishes from "./PopularDishes";
import NewDishes from "./NewDishes";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
// @ts-ignore: CSS module declarations are handled by the build setup.
import "../../../css/home.css"

import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setPopularDishes } from "./slice";
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/product.enum";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularDishes: (data: Product[]) => dispatch(setPopularDishes(data)),
});


export default function HomePage() {
  const { setPopularDishes } = actionDispatch(useDispatch());
  // Selector: Store => Data
  console.log(process.env.REACT_APP_API_URL);

  useEffect(() => {
    // Backend server data fetching
    const product = new ProductService();
    product
        .getProducts({
          page: 1,
          limit:4,
          order: "productViewa",
          productCollection: ProductCollection.DISH,
        })
        .then((data) => {
          setPopularDishes(data);
        })
        .catch((error) => {
          console.log("Error fetching popular dishes:", error);
        });
  }, []);

  return (
    <div className="homepage" >
      <Statistics />
      <PopularDishes />
      <NewDishes />
      <Advertisement />
      <ActiveUsers />
      <Events />
    </div>
  )
}