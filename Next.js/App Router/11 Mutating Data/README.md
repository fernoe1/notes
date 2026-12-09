# Mutating Data

Server Actions:
- allows you to run asynchronous code directly on the server
- you write asynchronous functions that execute on the server and can be invoked from your Client or Server Components
- no need to create API endpoints to mutate data
- deeply integrated with [caching](https://nextjs.org/docs/app/building-your-application/caching)
- behind the scenes, Server Actions crates a `POST` API endpoint, this is why you don't need to create API endpoints manually when using Server Actions

[`FormData`](https://developer.mozilla.org/en-US/docs/Web/API/FormData):
- interface that provides a way to construct a set of key/value pairs representing form fields and their values
- when working with forms that have many fields, consider using [entries()](https://developer.mozilla.org/en-US/docs/Web/API/FormData/entries) and [Object.fromEntries()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/fromEntries)

Progressive enhancement:
- allows forms to invoke server actions without waiting for JavaScript to load in
- if the user submits form that invokes server action before JavaScript loads, browser sends normal POST request and receives server's response through page navigation/refresh
- once JavaScript loads, it is handled without full page refresh smoothly

`'use server'`:
- directive that designates a function or file to be executed on the server side
- can be at the top of a file to indicate that all functions in the file are server-side
- or inline at the top of a function to mark the function as [Server Function](https://19.react.dev/reference/rsc/server-functions)
- a file with top-level `'use server'` can only export async functions at runtime

Validating and preparing the data:
- making sure the data is valid and is in correct format with correct types for your database
- [Zod](https://zod.dev/) is a TypeScript-first validation library that simplifies validation

Dynamic Route Segments:
- when you don't know a segment's value ahead of time, define a Dynamic Segment to create routes from dynamic data
- Next.js passes the captured values to your page via the path `params` prop
- created by wrapping a folder's name in square brackets(e.g. [id], [post], and [slug])

`revalidatePath`:
- revalidates Next.js cache at the called URL path

`redirect`: 
- redirects users to new page

Must read:
- learn about [security](https://nextjs.org/docs/app/guides/data-security#using-a-data-access-layer-for-mutations)