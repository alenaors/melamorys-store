import { useEffect } from "react";
import { useDispatch } from "react-redux";


import AllCategories from "./ShopComponents/Filter/AllCategories";
import CozyItems from "./ShopComponents/ShopItems/CozyItems";
import { resetCategory } from "../redux/itemsSlice";

export default function ShopPage() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(resetCategory());
  }, [dispatch]);

  return (
    <div>
      <AllCategories />
      <CozyItems />
    </div>
  );
}
