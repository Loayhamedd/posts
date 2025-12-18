# Backend Integration

## API
- Source: `https://jsonplaceholder.typicode.com/posts`
- Returns JSON array of posts.

## Integration
- `createAsyncThunk` is used to fetch posts asynchronously.
- The fetched data is stored in Redux store.
- Editing, deleting, or adding posts updates the store immediately.

## Notes
- All CRUD operations (Create, Read, Update, Delete) are performed locally in the store.
- There is no real backend for saving changes.
- Any updates reflect instantly in the UI.
