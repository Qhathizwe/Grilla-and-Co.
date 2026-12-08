
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { MenuItem, MenuCategory } from "../../types/MenuItem";
import { menuData } from "../../constant/menuData";

interface MenuState {
  items: MenuItem[];
  selectedCategory: MenuCategory | "All";
  searchText: string;
}

const initialState: MenuState = {
  items: menuData,
  selectedCategory: "All",
  searchText: "",
};

const menuSlice = createSlice({
  name: "menu",
  initialState,
  reducers: {
    setCategory: (
      state,
      action: PayloadAction<MenuCategory | "All">
    ) => {
      state.selectedCategory = action.payload;
    },

    setSearchText: (state, action: PayloadAction<string>) => {
      state.searchText = action.payload;
    },
  },
});

export const { setCategory, setSearchText } = menuSlice.actions;

export default menuSlice.reducer;
