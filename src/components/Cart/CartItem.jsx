import { useDispatch } from "react-redux";
import dataStore from "../../data/dataStore.jsx";
import { removeItemFromCart, increaseQuantity, decreaseQuantity } from "../../redux/cartSlice.jsx";

const CartItem = ({cartItem}) => {
    
    
        const dispatch = useDispatch()
        const product = dataStore.find(prod => prod.id === cartItem.itemID);

        if (!product) return null; 
      
        const handleIncrease = () => {
          dispatch(increaseQuantity({ cartItemId: cartItem.id }));
        };
      
        const handleDecrease = () => {
          dispatch(decreaseQuantity({ cartItemId: cartItem.id }));
        };
      
        const handleRemove = () => {
          dispatch(removeItemFromCart({ cartItemId: cartItem.id }));
        };
      
        return (
          <div className="cartWrapper">
            <div className="cartItemLine">
            </div>
            <div className="cartItemCard">
              <img src={product.img} alt={product.name} className="itemImgCart" />
              <div className="cartItemInfo">
                <div className="cartInner">
                <p className="cartProduct">{product.name}</p>
                <div className="quantityControl quanWrapper">
                  <button type="button" onClick={handleDecrease} className="quanButton">-</button>
                  <span className="quan">{cartItem.quantity}</span>
                  <button type="button" onClick={handleIncrease} className="quanButton">+</button>
                </div>
                </div>
                <p>Price: ${cartItem.totalPrice}</p>
                <span onClick={handleRemove}>
                  <img className="icon" src="https://img.icons8.com/material-outlined/48/000000/trash--v1.png" alt="Remove" />
                </span>
              </div>
            </div>
            <div className="cartItemLine">
       </div>
            </div>
          );
        };

export default CartItem;