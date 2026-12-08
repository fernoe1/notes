# Streaming

Streaming:
- break down a route into smaller chunks and progressively stream them from the server to the client as they become ready instead of sending them all at the same time
- can be used to prevent slow data requests from blocking your whole page
- each component can be considered a chunk

Two ways to implement streaming:
- at the page level, with the `loading.tsx` file(creates `<Suspense>` under the hood)
- at the component level, with `<Suspense>` for more granular control

`loading.tsx`:
- built ontop of React Suspense, allows you to create fallback UI
- static content remains interactive and is shown immediately
- navigating when page content is loading is called interruptable navigation

Loading skeletons:
- simplified version of the UI
- used as a placeholder/fallback to send immediately when the content is loading then replaced
- any UI you add in `loading.tsx` will be embedded as part of the static file

Route groups:
- can be used to separate `loading.tsx`'s without adding additional URL segments
- can also be used to separate application into sections(marketing, shop) or by teams for larger applications

Streaming a component:
- more granual and stream specific
- uses `<Suspense>` explicitly, `<Suspense>` allows you to defer parts of your application until some condition is met
- to avoid popping effect when suspending multiple similar components at the same time, wrap them into one wrapper

Deciding where to place your Suspense boundaries:
- how you want the user to experience the page as it streams
- what content you want to prioritize
- if the components rely on data fetching
- stream whole page, and it might lead to longer loading time if one component has a slow data fetch
- stream every component, and it may lead to UI popping
- you could create a staggered effect by streaming page sections, but you will need to create wrapper components