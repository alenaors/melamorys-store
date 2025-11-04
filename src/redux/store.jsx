import { configureStore } from '@reduxjs/toolkit'
import cozyItemsReducer from './itemsSlice' 
import cart from "./cartSlice"

export const store = configureStore({
    reducer: {
      cozyItems: cozyItemsReducer,
      cart
    },
  })