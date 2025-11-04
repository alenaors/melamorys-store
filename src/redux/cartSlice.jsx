import { createSlice } from '@reduxjs/toolkit';
import CartItem from '../components/Cart/CartItem';

export const slice = createSlice({
    name: 'cart',
    initialState: {
        cartItems: []
    },
    reducers: {
        addItemToCart: (state, action) => {
            
            const product = action.payload.item;
            const quantityToAdd = action.payload.quantity;
            const existingCartEntry = state.cartItems.find(
                entry => entry.itemID === product.id
              );
            
              if (existingCartEntry) {
                existingCartEntry.quantity += quantityToAdd;
                existingCartEntry.totalPrice = existingCartEntry.quantity * existingCartEntry.price;
              } else {
                const timeId = new Date().getTime();
                state.cartItems.push({
                  id: timeId,
                  itemID: product.id,
                  name: product.name,
                  price: product.price,
                  quantity: quantityToAdd,
                  totalPrice: quantityToAdd * product.price
                });
              }
            },
        removeItemFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter(
                cartEntry => cartEntry.id !== action.payload.cartItemId
            );
        },
        increaseQuantity: (state, action) => {
            const cartEntry = state.cartItems.find(
                cartEntry => cartEntry.id === action.payload.cartItemId
            );
            if (cartEntry) {
                cartEntry.quantity += 1;
                cartEntry.totalPrice = cartEntry.quantity * cartEntry.price;
            }
        },
        decreaseQuantity: (state, action) => {
            const cartEntry = state.cartItems.find(
                cartEntry => cartEntry.id === action.payload.cartItemId
            );
            if (cartEntry && cartEntry.quantity > 1) {
                cartEntry.quantity -= 1;
                cartEntry.totalPrice = cartEntry.quantity * cartEntry.price;
            }
        }
    }
    
})
export const getTotalQuantity = state => 
    state.cart.cartItems.reduce((total, cartItem) => total + cartItem.quantity, 0);
export const getTotalPrice = state => {
    return state.cart.cartItems.reduce((total, cartItems)=> {
        return cartItems.totalPrice+total},0)
    }

export const getCartItems= state => state.cart.cartItems;
export const { addItemToCart, removeItemFromCart, increaseQuantity, decreaseQuantity } = slice.actions;
export default slice.reducer;