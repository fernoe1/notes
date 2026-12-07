# Fetching Data

API layer:
- if you're fetching data from the client, you want to have an API layer that runs on the server to avoid exposing your db secrets to the client

Using Server Components to fetch data:
- supports JavaScript Promises, providing a solution for asynch tasks like data fetching
- can use async/await without needing useEffect, useState
- since Server Components run on the server, you can keep expensive data fetches and logic on the server, only sending results to the client
- you can query db directly

Request waterfalls:
- sequence of network requests that depend on the completion of previous requests
- only use if the up next request depends on the request before
- use `Promise.all()` or `Promise.allSettled()` functions to initiate all promises at the same time