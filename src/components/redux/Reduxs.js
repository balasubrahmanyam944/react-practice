// import {createSlice} from '@reduxjs/toolkit'

// const initialState={
//   counter:0
// };

// const counter = createSlice({
//   name:"counter",
//   initialState,
//   reducers:{
//     increment:(state)=>{
//       state.counter +=1;
//     },
//     decrement:(state)=>{
//       if (state.counter>0){
//         state.counter -=1;
//       }
//     },
//     reset:(state)=>{
//       state.counter = 0;
//     },
//     incrementByAmount:(state,action)=>{
//       state.counter += action.payload;
//     }
//   }
// })

// export const {increment,decrement,reset,incrementByAmount} = counter.actions;
// export default counter.reducer;

// // Reduxs.js
// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// // Async thunk (fake API)
// export const fetchPosts = createAsyncThunk("posts/fetchPosts",  async (postId, thunkAPI) => {
//     const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`);
//     if (!res.ok) {
//       throw new Error("Failed to fetch post");
//     }
//     return res.json();
//   }
// );

// const postsSlice = createSlice({
//   name: "posts",
//   initialState: {
//     posts: [],
//     loading: false,
//     error: null,
//   },
//   reducers: {}, // no normal reducers for now
//   extraReducers: (builder) => {
//     builder
//       .addCase(fetchPosts.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(fetchPosts.fulfilled, (state, action) => {
//         state.loading = false;
//         state.posts = action.payload;
//       })
//       .addCase(fetchPosts.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.error.message;
//       });
//   },
// });

// export default postsSlice.reducer;



import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// ✅ Create Post Thunk
export const createPost = createAsyncThunk(
  "posts/createPost",
  async (newPost, thunkAPI) => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
      body: JSON.stringify(newPost),
    });

    if (!res.ok) {
      throw new Error("Failed to create post");
    }

    return res.json();
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    posts: [],
    singlePost: null,
    loading: false,
    error: null,
    successMessage: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ✅ Create Post
      .addCase(createPost.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.loading = false;
        state.posts.push(action.payload); // Add new post to state
        state.successMessage = "Post created successfully!";
      })
      .addCase(createPost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default postsSlice.reducer;
