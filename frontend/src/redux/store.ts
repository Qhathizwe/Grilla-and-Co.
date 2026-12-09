
import { configureStore } from "@reduxjs/toolkit";
import menuReducer from "./features/menuSlice";
import cartReducer from "./features/cartSlice";
import  authReducer  from "./features/authSlice";

export const store = configureStore({
  reducer: {
    menu: menuReducer,
    cart: cartReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
