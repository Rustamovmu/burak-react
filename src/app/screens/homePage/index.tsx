import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularDishes from "./PopularDishes";
import NewDishes from "./NewDishes";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
// @ts-ignore: CSS module declarations are handled by the build setup.
import "../../../css/home.css"

export default function HomePage() {
  // Selector: Store => Data

  useEffect(() => {
    // Backend server data request => Data
    // Slice: Data => Store
    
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