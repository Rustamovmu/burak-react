import React from "react";
import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link, Route, Switch, useLocation } from "react-router-dom";
import  HomePage  from "./screens/homePage";
import  ProductsPage  from "./screens/productsPage";
import OrdersPage  from "./screens/ordersPage";
import  UserPage  from "./screens/userPage";
import  HomeNavbar  from "./components/headers/HomeNavbar";
import  OtherNavbar  from "./components/headers/OtherNavbar";
import  Footer  from "./components/footer";
import  HelpPage  from "./screens/helpPage";
import Test  from "./screens/Test";
// @ts-ignore: Allow side-effect CSS import without type declarations
import "../css/app.css";
// @ts-ignore: Allow side-effect CSS import without type declarations
import "../css/navbar.css";
// @ts-ignore:  
import "../css/footer.css"; 


function App() {
  const location = useLocation();
  console.log("lo", location);
  return (
    <>
      {location.pathname === "/" ? <HomeNavbar /> : <OtherNavbar />}
      <Switch>
        <Route path="/products">
          <ProductsPage />
        </Route>
        <Route path="/orders">
          <OrdersPage />
        </Route>
        <Route path="/member-page">
          <UserPage />
        </Route>
        <Route path="/help">
          <HelpPage />
        </Route>
        <Route path="/">
          <Test />
          {/* <HomePage /> */}
        </Route>
      </Switch>
      <Footer />
    </>
  );
}


export default App;





