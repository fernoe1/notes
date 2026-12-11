# Improving Accessibility

Accessibility:
- designing and implementing web applications that everyone can use, including those with disabilities
- covers keyboard navigation, semantic HTML, images, colors, videos, etc
- learn more at [web.dev](https://web.dev/learn/accessibility/)

`eslint-plugin-jsx-ally`:
- plugin which helps catch accessibility issues early

Client-Side validation:
- validation through HTML attributes like `required` and `type="email"` for basic validation
- can be bypassed by malicious users

Server-Side validation:
- ensure your data is in the expected format before sending it to your database
- reduce the risk of malicious users bypassing client-side validation
- have one source of truth for what is considered *valid* data

`useActionState`:
- `const [ state, dispatchAction, isPending ] = useActionState( reducerAction, initialState, permalink? );`
- `reducerAction` is the function to be called when the Action is triggered, when called, it receives the previous state(initially the initialState you provided) as its first argument, followed by the `actionPayload` passed to `dispatchAction`
- `actionPayload` can be `FormData` or any other custom payload you create
- `initialState` is the value you want the state to be initially, it is ignored after `dispatchAction` is invoked for the first time
- optional `permalink` is used for progressive enhancement
- `state` is the current state, during the first render, it will match `initialState`, after `dispatchAction` is invoked, it will match the value returned by the `reducerAction`
- `dispatchAction` is a function you call inside actions
- `isPending` is a flag that tells you if any dispatched actions for this hook are pending
- learn more [at](https://react.dev/reference/react/useActionState) 

`aria-describedby="container-id"`:
- establishes a relationship between the `select` element and the error message container, indicating that the container with `id="container-id"` describes the `select` element, screen readers will read this description when the user interacts with the `select` box to notify them of errors

`id="container-id"`: 
- this id attribute uniquely identifies the HTML element that holds the error message for the `select` input, this is necessary for `aria-describedby` to establish the relationship

`aria-live="polite"`:
- screen reader should politely notify the user when the error inside the `div` is updated, when the content changes(e.g. when a user corrects an error), the screen reader will announce these changes, but only when the user is idle

`aria-atomic`:
- used on live regions to tell screen readers whether to announce the entire live region or only the specific parts that changed