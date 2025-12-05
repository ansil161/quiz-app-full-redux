import { configureStore } from "@reduxjs/toolkit";
import reducers from "./Slice";

let store=configureStore({
    reducer:{
        hi:reducers,
        

    }
})

export default store