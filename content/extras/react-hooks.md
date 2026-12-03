=== rh1
--- mistakes
- **Reading state right after setting it.** `setCount(count + 1); console.log(count)` logs the old value. The setter schedules a re-render; the variable in the current render never changes.
- **Calling the setter several times with the current value.** Three `setCount(count + 1)` calls in one handler add 1, not 3, because each reads the same snapshot. Use the updater form `setCount(c => c + 1)` when the next value depends on the previous one.
- **Mutating objects or arrays in place.** `user.name = "Ada"; setUser(user)` passes the same reference, so React bails out and nothing re-renders. Create a new object: `setUser({ ...user, name: "Ada" })`.
- **Running expensive work in the initial value.** `useState(buildIndex(items))` runs `buildIndex` on every render and throws the result away after the first. Pass a function instead: `useState(() => buildIndex(items))`.
- **Copying props into state.** `useState(props.value)` only reads the prop once, so later prop changes are ignored. Derive the value during render, or reset the component with a `key`.
--- followups
r80, r44, rh4, r84, r69
--- tip
Explain that state is a snapshot per render, then show the updater function; that one idea answers most useState follow-ups.

=== rh2
--- mistakes
- **Leaving out dependencies.** An effect that reads `userId` but lists `[]` keeps using the first `userId` forever. List every reactive value the effect reads and let the linter enforce it.
- **Using an effect to derive data.** Computing `fullName` from `first` and `last` in an effect causes an extra render with stale data. Calculate it during render instead.
- **Forgetting cleanup.** Subscriptions, intervals and event listeners keep running after unmount unless the effect returns a cleanup function.
- **Fetching without handling races.** If `query` changes quickly, an older response can arrive last and overwrite newer data. Ignore stale results with a flag in cleanup or an `AbortController`.
- **Passing objects or functions created during render as dependencies.** A new object every render makes the effect run every render, which can loop when the effect also sets state.
--- followups
r47, r48, r70, rh8, r46
--- tip
Say "effects synchronise with external systems" early. Interviewers listen for whether you know when not to use an effect.

=== rh3
--- mistakes
- **Putting fast-changing values in one big context.** Every consumer re-renders when the value changes, even if it only reads one field. Split contexts by how often they change.
- **Creating the value object inline.** `value={{ user, setUser }}` is a new object every render, so all consumers re-render whenever the provider renders. Memoise it with `useMemo`.
- **Forgetting the provider.** `useContext` then silently returns the default value. A custom hook that throws when the context is missing catches this early.
- **Using context as a state manager for everything.** Context passes values down; it doesn't give you selectors, caching or devtools. Server data usually belongs in a data-fetching library.
--- followups
r107, r108, r120, r93, rh4
--- tip
Mention that context fixes prop drilling, not performance, and describe how you'd split a context to cut re-renders.

=== rh4
--- mistakes
- **Mutating state inside the reducer.** `state.items.push(item); return state` returns the same reference, so React skips the update. Always return a new object.
- **Side effects in the reducer.** Reducers must be pure: no fetches, timers or random IDs. React may call them twice in Strict Mode to surface this.
- **No default case.** An unknown action type returns `undefined` and wipes the state. Throw or return the current state for unknown actions.
- **Reaching for useReducer for one boolean.** For a single independent value, `useState` is clearer. useReducer pays off when several values change together or the next state depends on complex rules.
--- followups
r60, r59, rh1, rh3, r120
--- tip
Frame the choice by transitions: when updates follow named events ("added", "removed", "reset"), a reducer documents them in one place.

=== rh5
--- mistakes
- **Wrapping every function in useCallback.** Without a memoised child or an effect that depends on the function, it adds work and gains nothing.
- **Memoising the callback but not the child.** A stable function only prevents re-renders if the child is wrapped in `React.memo` (or the function is an effect dependency).
- **Stale values from missing dependencies.** `useCallback(() => save(form), [])` keeps the first `form` forever. List the values it reads, or use an updater function.
- **Assuming it makes the function cheaper.** useCallback doesn't speed the function up; it only keeps the same reference between renders.
--- followups
r54, rh6, r56, r55, r69
--- tip
Give the "memo child + stable callback" pair as the concrete case, and say you'd profile before adding it.

=== rh6
--- mistakes
- **Memoising cheap calculations.** Filtering 20 items costs less than the bookkeeping. Measure first; memoise work that is actually slow or that must keep a stable reference.
- **Wrong or missing dependencies.** Leaving a value out returns a stale result; including an object recreated every render means the memo never hits.
- **Relying on it for correctness.** React may drop cached values, so code must still work if the calculation runs again. Use state or a ref for values that must persist.
- **Using it to run side effects.** useMemo runs during render; fetching or subscribing there belongs in an effect.
--- followups
r52, r54, rh5, r94, r79
--- tip
Name both reasons to use it, an expensive calculation and a stable reference for a memoised child or effect, and mention the React Compiler now handles much of this automatically.

=== rh7
--- mistakes
- **Expecting a ref change to re-render.** Updating `ref.current` doesn't trigger a render, so the UI won't show the new value. Use state for anything displayed.
- **Reading or writing refs during render.** It makes rendering impure and can show inconsistent values. Touch refs in effects and event handlers.
- **Accessing a DOM ref before it is attached.** `ref.current` is `null` during the first render. Read it in an effect or handler.
- **Using refs to avoid fixing dependencies.** Hiding values in refs to quiet the dependency linter often brings back stale-data bugs.
--- followups
r51, r50, rh9, r69, rh8
--- tip
Contrast refs with state in one sentence: both persist across renders, but only state changes cause a render.

=== rh8
--- mistakes
- **Using useLayoutEffect by default.** It blocks the browser from painting, so slow work there makes the UI feel sluggish. Use it only to measure layout or prevent a visible flicker.
- **Running it on the server.** It doesn't run during server rendering, and older React versions warn. Guard it or move the logic to `useEffect` when the code also renders on the server.
- **Heavy synchronous work inside it.** Anything slower than a few milliseconds should move to `useEffect` or a transition.
--- followups
r62, rh2, rh7, r61, r84
--- tip
Use the tooltip example: measure the element, then position it before the first paint so it never jumps.

=== rh9
--- mistakes
- **Exposing the whole DOM node.** The point is a small, deliberate API (`focus`, `scrollToTop`). Exposing the node invites callers to depend on internals.
- **Using it for data flow.** Parents calling child methods to set data is an anti-pattern; pass props instead and keep imperative handles for focus, scroll and animations.
- **Forgetting the dependency array.** Without it, the handle is recreated every render; with missing values, its methods use stale data.
- **Old forwardRef patterns in React 19.** In React 19 a function component can take `ref` as a regular prop; `forwardRef` is no longer required.
--- followups
rh7, r50, r51, rh3, r57
--- tip
Stress that you'd reach for it rarely and show a focused example like an input that exposes only `focus()` and `clear()`.

=== rh10
--- mistakes
- **Calling it outside a custom hook.** It only shows a label for custom hooks in React DevTools; in a component it does nothing useful.
- **Formatting expensive values eagerly.** Pass a formatter as the second argument so the work only runs when DevTools inspects the hook.
- **Adding it everywhere.** It is for shared hooks in libraries or large codebases, not one-off app hooks.
--- followups
r57, r77, r169, r188, rh11
--- tip
Answer briefly and move on: it's a DevTools label for custom hooks, with an optional lazy formatter.

=== rh11
--- mistakes
- **Creating the promise during render.** `use(fetch(url))` creates a new promise each render, so the component suspends forever. Create promises in a Server Component, a loader or a cache, then pass them down.
- **No Suspense or error boundary.** A suspending component needs a `Suspense` boundary above it, and a rejected promise needs an error boundary.
- **Treating it like a normal hook.** Unlike other hooks, `use` can be called inside conditions and loops, but it still has to be called during render in a component or hook.
- **Using it for all client data fetching.** It reads a promise; it doesn't cache, deduplicate or revalidate. A data library still handles those.
--- followups
r97, n57, n58, rh12, rh3
--- tip
Show the Server Component passes a promise and the Client Component unwraps it with `use` inside Suspense.

=== rh12
--- mistakes
- **Wrong action signature.** The action receives the previous state first and the form data second: `(prevState, formData)`. Swapping them breaks the form.
- **Not returning the next state.** Whatever the action returns becomes the new state; returning nothing clears error messages.
- **Throwing for validation errors.** Expected errors (invalid email) should be returned as state; thrown errors go to the nearest error boundary.
- **Ignoring the pending flag.** It returns `[state, formAction, isPending]`; use `isPending` to disable the submit button and avoid double submits.
--- followups
rh13, rh14, n161, n60, r134
--- tip
Walk through a form that returns `{ error }` from a Server Action and shows it, with `isPending` on the button.

=== rh13
--- mistakes
- **Calling it in the same component as the form.** It reads the status of the parent `<form>`, so it must be used in a component rendered inside that form.
- **Expecting it to work with onSubmit handlers.** It tracks forms submitted through an `action`, not custom `onSubmit` logic.
- **Using it for the result.** It reports `pending`, `data`, `method` and `action`, not the response; use `useActionState` for returned state.
--- followups
rh12, rh14, n161, n60, r134
--- tip
Show a reusable `SubmitButton` component that reads `pending` and disables itself.

=== rh14
--- mistakes
- **Updating optimistic state outside a transition or action.** It must be set inside an action or `startTransition`, or React warns and the value snaps back.
- **No plan for failures.** When the request fails, the optimistic value disappears; show an error so the user knows why it reverted.
- **Treating it as the source of truth.** Optimistic state is temporary. The confirmed server state should replace it once the action finishes.
--- followups
n161, rh12, r66, r90, rh13
--- tip
Use a like button or chat message as the example, and say what the user sees if the request fails.
