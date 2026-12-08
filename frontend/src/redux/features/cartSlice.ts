
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MenuItem } from "../../types/MenuItem";

export interface Extra {
  name: string;
  price: number;
}

export interface CartCustomization {
  side: string | null;
  sidePrice: number;
  drink: string | null;
  drinkPrice: number;
  extras: Extra[];
  removedIngredients: string[];
}

export interface CartItem {
  cartId: string;
  menuItem: MenuItem;
  quantity: number;
  customization: CartCustomization;
}

interface CartState {
  items: CartItem[];
}

const emptyCustomization: CartCustomization = {
  side: null,
  sidePrice: 0,
  drink: null,
  drinkPrice: 0,
  extras: [],
  removedIngredients: [],
};

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Add a normal menu item from the home screen.
    addToCart: (state, action: PayloadAction<MenuItem>) => {
      const existingItem = state.items.find(
        (item) =>
          item.cartId === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          cartId: action.payload.id,
          menuItem: action.payload,
          quantity: 1,
          customization: { ...emptyCustomization },
        });
      }
    },

    // Add a customised meal from the food details screen.
    addCustomizedToCart: (
      state,
      action: PayloadAction<CartItem>
    ) => {
      state.items.push(action.payload);
    },

    increaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find(
        (cartItem) => cartItem.cartId === action.payload
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find(
        (cartItem) => cartItem.cartId === action.payload
      );

      if (item) {
        item.quantity -= 1;

        if (item.quantity <= 0) {
          state.items = state.items.filter(
            (cartItem) => cartItem.cartId !== action.payload
          );
        }
      }
    },

    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(
        (item) => item.cartId !== action.payload
      );
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  addCustomizedToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
