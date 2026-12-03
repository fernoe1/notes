# Adding Interactivity with State

State:
- data inside state is retained between renders
- state change triggers re-render
- changes to local variables doesnt trigger re-render, and its not persisted between renders
- `useState()` hook provides both persisting state variable and state setter function that updates the state and triggers re-render
- isolated to specific UI in the screen
- fully private to the component declaring it
- state is matched by order under the hood
- don't introduce state variable when regular variables are enough

Hooks:
- special functions that start with use. They let you “hook into” React features

Event handlers:
- usually defined inside components that they handle events of
- have name that starts with `handleX` where `X` is an event it handles
- can be inline
- must be passed to handler not called(`handleClick` not `handleClick()`)
- events are propagated upwards(same event upwards)
- receive event object as only argument(usually called `e`)
- to stop propogation call `e.stopPropagation()`

Each event propogates in three phases:
- travels down, calling all `onClickCapture` handlers
- runs the clicked element’s `onClick` handler
- travels upwards, calling all `onClick` handlers