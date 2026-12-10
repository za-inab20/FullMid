import { configureStore } from "@reduxjs/toolkit";
import rentSlice from "./features/rentSlice.jsx"

const myRentStore = configureStore(
    {
        reducer: {
            rent: rentSlice
        }
    }
)

export default myRentStore