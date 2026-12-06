# Navigating Between Pages

Server rendering:
- RSC payload generated on the server and sent to the client on initial and subsequent navigations
- prerendering happens during build time or revalidation(cache revalidation)
- dynamic rendering happens at request time in response to a client request(generating exactly when user requests)

Prefetching:
- process of loading a route in the background before the user navigates to it
- makes navigations feel instant
- Next.js automatically prefetches routes linked with the `<Link />` component when they enter user's viewport
- if its static route its fully prefetched
- if its dynamic route, its skipped, or its partially prefetched if it has `loading.tsx` present
- learn more at [prefetching](https://nextjs.org/docs/app/guides/prefetching)

Streaming:
- allows the server to send parts of a dynamic route as soon as they're ready, rather than waiting for the entire route
- it means they can be partially prefetched, that is shared layouts and loading skeletons can be requested ahead of time
- to use streaming, create `loading.tsx` in route folder, that will be fallback UI that will be shown while the route is loading
- behind the scenes, Next.js will automatically wrap `page.tsx` contents in a `<Suspense>` boundary
- you can also use `<Suspense>` to create loading UI for nested components
- learn more at [streaming](https://nextjs.org/docs/app/guides/streaming)

Client-side transitions:
- traditionally, navigation to a server-rendered page triggers full page load, this clears state, resets scroll position, and blocks interactivity
- Next.js avoids this with client-side transitions using `<Link>` component
- it updates the content dynamically by keeping any shared layouts and UI, replacing the current page with the prefetched loading state or a new page if available

Learn more about these things at [Linking and Navigation](https://nextjs.org/docs/app/getting-started/linking-and-navigating)