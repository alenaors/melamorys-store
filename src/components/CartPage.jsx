import { useSelector } from "react-redux";
import { getCartItems, getTotalPrice } from "../redux/cartSlice.jsx";
import CartItem from "./Cart/CartItem.jsx"


export default function CartPage() {
  const cartItems = useSelector(getCartItems)
  const totalPrice = useSelector(getTotalPrice)
    return <div className="cartContainer">
      <h2>Shopping Cart</h2>
      {cartItems.map(cartItem =>
        <CartItem key={cartItem.id} cartItem= {cartItem}/>
      )}
       
      <h2 className="totalPrice">TOTAL: ${totalPrice}</h2>
    </div>;
  }