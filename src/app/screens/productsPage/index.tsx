import { Route, Switch, useRouteMatch } from "react-router-dom";
import ChosenProduct from "./ChosenProduct";
import Products from "./Products";
import { CartItem } from "../../../lib/types/search";
// @ts-ignore: CSS side-effect import without type declaration
import "../../../css/products.css";

// interface ProductsPageProps {
//   onAdd: (item: CartItem) => void;
// }

export default function ProductsPage() {
  const products = useRouteMatch();
  console.log("products:", products);


  return (
    <div className={"products-page"}>
      <Switch>
        <Route path={`${products.path}/:productId`}>
          <ChosenProduct />
        </Route>
        <Route path={`${products.path}`}>
          <Products />
        </Route>
      </Switch>
    </div>
  );
}
