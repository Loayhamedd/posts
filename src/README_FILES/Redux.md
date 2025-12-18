# Redux Toolkit Explanation

## Store
- Located in `src/store/index.js`.
- Created using `configureStore()` to combine all reducers.
- Provides a global state for the app.

## postsSlice
- Located in `src/store/postsSlice.js`.
- State structure:
  - `items` → array of posts
  - `status` → idle / loading / succeeded / failed
  - `error` → stores error messages
- Reducers:
  - `addPost` → adds a new post to the store
  - `updatePost` → updates a post by id
  - `deletePost` → removes a post by id

## AsyncThunk
- `fetchPosts`
- Used to fetch posts from an API.
- Handles three states automatically:
  - `pending` → request is in progress
  - `fulfilled` → request succeeded
  - `rejected` → request failed
