// import {useSelector, useDispatch} from 'react-redux'
// import {increment, decrement, reset,incrementByAmount} from './Reduxs'
// import {useState} from 'react'

// export default function ReduxC(){
//     const count = useSelector((state)=>state.counter.counter);
//     const [amount, setAmount] = useState("");
//     const dispatch = useDispatch();
//     const handleIncrement = ()=>{
//         dispatch(increment());
//     }
//     const handleDecrement = ()=>{
//         dispatch(decrement());
//     }
//     const handleReset=()=>{
//         dispatch(reset());
//     }
//      const handleAddAmount=()=>{
//         const value = Number(amount); // convert to number
//         if (!isNaN(value)) {
//             dispatch(incrementByAmount(value));
//             setAmount(""); // reset input
//         }
//     }
//     console.log(amount)
//     return(
//         <>
//         <div>
//         <button onClick={handleIncrement}>+</button>
//         {count}
//         <button onClick={handleDecrement}>-</button>
//         <button onClick={handleReset}>Reset</button>
//         </div>
//         <div>
//             <input type="number" onChange={(e)=>setAmount(e.target.value)} value={amount}></input>
//             <button onClick={handleAddAmount}>Add Amount</button>
//         </div>
//         </>
//     )
// }


// import { useSelector, useDispatch } from "react-redux";
// import { fetchPosts } from "./Reduxs";
// import { useEffect , useState} from "react";

// export default function Posts() {
//       const [postId, setPostId] = useState("");
//   const { posts, loading, error } = useSelector((state) => state.posts);
//   const dispatch = useDispatch();

// //   useEffect(() => {
// //     dispatch(fetchPosts()); // fetch when component loads
// //   }, [dispatch]);

//    const handleFetchById = () => {
//     if (postId) {
//       dispatch(fetchPosts(postId));
//     }
//   };

//   if (loading) return <h2>Loading...</h2>;
//   if (error) return <h2>Error: {error}</h2>;

//   return (
//     <div>
//          <input
//         type="number"
//         placeholder="Enter post ID"
//         value={postId}
//         onChange={(e) => setPostId(e.target.value)}
//       />
//       <button onClick={handleFetchById}>Fetch Post</button>
//       {loading && <p>Loading...</p>}
//        {error && <p style={{ color: "red" }}>{error}</p>}
//       {/* <h1>Posts</h1> */}
//       {posts && (
//         <div key={posts.id}>
//           <h3>{posts.title}</h3>
//           <p>{posts.body}</p>
//           <hr />
//         </div>
//       )}
//     </div>
//   );
// }


import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { createPost } from "./Reduxs";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const { loading, error, successMessage } = useSelector((state) => state.posts);
  const dispatch = useDispatch();

  const handleCreatePost = () => {
    if (title && body) {
      dispatch(createPost({ title, body, userId: 1 }));
      setTitle("");
      setBody("");
    }
  };

  return (
    <div>
      <h2>Create New Post</h2>
      <input
        type="text"
        placeholder="Enter title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />
      <textarea
        placeholder="Enter body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <br />
      <button onClick={handleCreatePost} disabled={loading}>
        {loading ? "Creating..." : "Create Post"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
    </div>
  );
}

