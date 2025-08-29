// import {configureStore} from '@reduxjs/toolkit'
// import counter from './Reduxs'

// export const store = configureStore({
//     reducer:{
//         counter: counter,
//     },
// })

// store.js
import { configureStore } from "@reduxjs/toolkit";
import postsReducer from "./Reduxs";

export const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
});
