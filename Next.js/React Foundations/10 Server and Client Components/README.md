# Server and Client Components

Environments:
- client, refers to the browser on a user’s device that sends a request to a server for your application code. It then turns the response it receives from the server into an interface the user can interact with
- server, refers to the computer in a data center that stores your application code, receives requests from a client, does some computation, and sends back an appropriate response
- each environment has its own pros and cons
- e.g. by moving data fetching and rendering on server side you can boost your client performance, but to make your UI interactive, you need to update the DOM on the client
- therefore, certain actions are better suited for certain environment over the other

Network Boundary:
- conceptual line that separates the environments
- e.g. you can create a `Nav` component that is rendered on the server and shared across pages, but if you want to show an active state for links, you can render the list of `Links` on the client
- behind the scenes, components are split into two module graphs
- server module graph which contains components rendered on the server
- and client module graph contains all the client components

RSC(React Server Component) Payload:
- contains all the rendered server components and holes where client components need to be socketed in and reference to their files
- react uses this information to consolidate both server and client components and update the DOM on the client

Use client components for:
- state and event handlers(onClick, useState)
- lifecycle logic(useEffect)
- browser-only APIs
- custom hooks

Use server components for:
- fetch data from databases or API close to source/server side
- use API keys, tokens, and other secrets without exposing them to the client
- reduce the amount of JS sent to the browser
- improve FCP and stream content progressively to the client

On the server:
- rendered into special data format called RSC
- RSC and client components are used to prerender HTML

On the client:
- HTML is used to show immediate non-interactive preview of UI
- RSC is used to reconcile the client and server components
- JavaScript is ued to hydrate client components to make the application interactive

On subsequent navigations:
- RSC payload is prefetched and cached for instant navigation
- client components are rendered entirely on the client, without server-rendered HTML

`'use client'`:
- once a file is marked with `'use client'`, all of its imports and components it directly renders are marked with `'use client'` as well
- this behaviour only applies to client components module graph components, if a server component is passed into client component as a children or other props, its not marked as client component
- to reduce the size of your client JavaScript bundle, add `'use client'` at the top of the files that define your interactive components
- you can pass data from server components to client components using props or stream data using use API
- wrap third party components inside client components so they work smoothly
- use `'client-only'` to create packages that must be used in the client components only

`'use server'`:
- by default every component in Next.js is server component
- can't use React context
- to use React context use client component and wrap it around server component, and now all client components inside that server component will be able to consume that context
- use `'server-only'` to create packages that must be used in the server components only