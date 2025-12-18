# Pages Overview

## Home.jsx
- The main home page.
- Displays all posts using `<PostList />`.
- Fetches posts from the store when the component mounts (`useEffect`).

## PostsPage.jsx
- Shows all user posts.
- Features:
  - Edit posts using `EditPostModal`.
  - Delete posts using `ConfirmDeleteModal`.
  - Pagination to navigate through pages.
- Uses Redux store to access and manage post data.

## AddPostPage.jsx
- Page to add a new post.
- Contains a form:
  - Title
  - Content
- The form dispatches `addPost` action to Redux store to save the new post locally.
