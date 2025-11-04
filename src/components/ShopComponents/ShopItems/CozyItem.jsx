import { useState } from "react";
import ChangeQuantity from "../../Cart/ChangeQuantity";
import { useDispatch } from "react-redux";
import { addItemToCart } from "../../../redux/cartSlice";


const CozyItem = ({item}) => {
    const [quantity, setQuantity] = useState(1);
    const dispatch = useDispatch()
    return(
        <div className="itemCard">
         
        <img src={`${item.img}`} alt={item.name} className="itemImg"/>
        <h2 className="itemHeader">{item.name}</h2>
        <p>$ {item.price}</p>
        <ChangeQuantity quantity = {quantity} setQuantity = {setQuantity}/>
        <button className="addBtn" onClick = {()=> 
            {dispatch(addItemToCart({item, quantity}))}
        }>Add to Cart</button>
        </div>
    )
}
export default CozyItem;