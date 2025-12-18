import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    return res.json();
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    items: [],          
    status: "idle",
    error: null,
  },
  reducers: {
    deletePost: (state, action) => {
      state.items = state.items.filter(p => p.id !== action.payload);
    },
    updatePost: (state, action) => {
      const { id, title, body } = action.payload;
      const existingPost = state.items.find(p => p.id === id);
      if (existingPost) {
        existingPost.title = title;
        existingPost.body = body;
      }
    },
    addPost: (state, action) => {
          
      state.items.unshift(action.payload);
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchPosts.pending, state => {
        state.status = "loading";
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, state => {
        state.status = "failed";
      });
  },
});

  
export const { deletePost, updatePost, addPost } = postsSlice.actions;

  
export default postsSlice.reducer;
