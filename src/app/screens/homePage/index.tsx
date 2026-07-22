import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularDishes from "./PopularDishes";
import NewDishes from "./NewDishes";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setNewDishes, setPopularDishes, setTopUsers } from "./slice";
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/product.enum";
// @ts-ignore: CSS module declarations are handled by the build setup.
import "../../../css/home.css"
import MemberService from "../../services/MemberService";
import { Member } from "../../../lib/types/member";

/** REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularDishes: (data: Product[]) => dispatch(setPopularDishes(data)),
  setNewDishes: (data: Product[]) => dispatch(setNewDishes(data)),
  setTopUsers: (data: Member[]) => dispatch(setTopUsers(data)),    
});


export default function HomePage() {
  const { setPopularDishes, setNewDishes, setTopUsers } = actionDispatch(useDispatch());
  // Selector: Store => Data
  console.log(process.env.REACT_APP_API_URL);

  useEffect(() => {
    // Backend server data fetching
    const product = new ProductService();
    product
        .getProducts({
          page: 1,
          limit:4,
          order: "productViews",
          productCollection: ProductCollection.DISH,
        })
        .then((data) => {
          setPopularDishes(data);
        })
        .catch((error) => {
          console.log("Error fetching popular dishes:", error);
        });

      product
        .getProducts({
          page: 1,
          limit:4,
          order: "createdAt",
          // productCollection: ProductCollection.DISH,
        })
        .then((data) => {
          setNewDishes(data);
        })
        .catch((error) => {
          console.log("Error fetching new dishes:", error);
        });
    const member = new MemberService();
      member
      .getTopUsers()
      .then((data) => {
        setTopUsers(data);
      })
      .catch((errr) => console.log("Error fetching top users:", errr));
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