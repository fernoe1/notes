# Handling Errors

`error.js`:
- allows you to handle unexpected runtime errors and display fallback UI
- serves as a catch-all for unexpected errors
- needs to be client component
- React DevTools allows you to toggle error boundaries to test error states
- if you want the errors to bubble up, throw when rendering the error component
- for component level error recovery, use `catchError`
- to handle errors in the root layout use `global-error.js`
- `retry()` re-fetches and re-renders the boundary's children, use for transient server errors
- `reset()` clears the error state and re-renders without re-fetching, it won't recover from a Server Component error

`notFound`:
- throws an error that renders the not-found UI

To learn more about error handling in Next.js:
- [error handling](https://nextjs.org/docs/app/building-your-application/routing/error-handling)
- [`error.js`](https://nextjs.org/docs/app/api-reference/file-conventions/error)
- [`notFound()`](https://nextjs.org/docs/app/api-reference/functions/not-found)
- [`not-found.js`](https://nextjs.org/docs/app/api-reference/file-conventions/not-found)