const ChangeQuantity = ({quantity, setQuantity}) => {
    const addQuantity = ()=> {
        const newQuantity = quantity+1;
        setQuantity(newQuantity)
       }
       const removeQuantity = ()=>{
        if (quantity <= 1) return;
        const newQuantity= quantity-1;
        setQuantity(newQuantity)
       }
    
        return( <div className="quanWrapper">
            <button  className="quanButton" onClick={addQuantity}>+</button>
           <span className="quan">{quantity}</span>
           <button className="quanButton" onClick={removeQuantity}>-</button>
        </div>)
}
export default ChangeQuantity;