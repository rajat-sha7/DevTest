=== r1
--- mistakes
- **Calling React a framework.** It's a UI library; routing, data fetching and builds come from other tools or frameworks like Next.js.
- **Saying React updates the DOM on every change.** It re-renders components, then applies only the DOM changes that are needed.
- **Describing only the Virtual DOM.** Interviewers care more about components, declarative UI and one-way data flow.
--- followups
r2, r7, r3, r145
--- tip
Define it in one line, then mention components, declarative UI and one-way data flow.

=== r2
--- mistakes
- **Listing popularity as the main reason.** Lead with technical reasons: components, declarative rendering and a large ecosystem.
- **Ignoring trade-offs.** React alone leaves routing, data fetching and builds for you to choose.
- **Claiming it's always fastest.** Performance depends on how you structure state and rendering.
--- followups
r1, r39, r145, r89
--- tip
Give one concrete benefit you've seen, such as reusing components across pages.

=== r3
--- mistakes
- **Making components too large.** Split them when they handle several unrelated jobs.
- **Calling components as plain functions.** Render them as `<Card />` so React can manage their state and hooks.
- **Lowercase component names.** JSX treats lowercase tags as HTML elements, so components must start with a capital letter.
--- followups
r4, r12, r39, r40
--- tip
Describe a component as a function from props and state to UI.

=== r4
--- mistakes
- **Saying class components are deprecated.** They still work, but new code uses function components and hooks.
- **Forgetting error boundaries.** They still need a class component or a library.
- **Thinking function components have no lifecycle.** Effects cover mounting, updating and cleanup.
--- followups
r41, r20, r165, r42
--- tip
Explain why the community moved to functions: simpler code and logic reuse through hooks.

=== r5
--- mistakes
- **Using class and for.** JSX uses `className` and `htmlFor`.
- **Returning sibling elements without a wrapper.** Wrap them in a Fragment.
- **Putting statements inside braces.** Only expressions work, so use ternaries, `&&` or move logic above the return.
--- followups
r6, r23, r31, r152
--- tip
Say JSX is syntax that compiles to function calls, not HTML.

=== r6
--- mistakes
- **Thinking browsers run JSX.** A compiler turns it into `jsx()` function calls first.
- **Still importing React in every file.** The new JSX transform doesn't need it.
- **Assuming JSX escapes nothing.** Text in braces is escaped, which is why JSX resists XSS by default.
--- followups
r5, r7, r9, r38
--- tip
Write out what `<h1 className="x">Hi</h1>` compiles to.

=== r7
--- mistakes
- **Saying the Virtual DOM is always faster than the DOM.** Its value is a simple model and minimal updates, not raw speed.
- **Confusing it with the Shadow DOM.** Shadow DOM is a browser feature for encapsulating styles and markup.
- **Thinking React compares the real DOM.** It compares the previous and next element trees.
--- followups
r8, r9, r10, r89
--- tip
Explain the cycle: render to a tree, compare with the previous tree, apply the differences.

=== r8
--- mistakes
- **Thinking React rebuilds the whole page.** It applies only the differences found during reconciliation.
- **Mixing up render and commit.** Rendering computes the UI; committing writes to the DOM.
- **Mutating the DOM directly alongside React.** React's view of the DOM goes out of sync.
--- followups
r9, r7, r68, r84
--- tip
Name the two phases: render (compute) and commit (apply to the DOM).

=== r9
--- mistakes
- **Changing element types needlessly.** Swapping a `div` for a `section` remounts the subtree and resets its state.
- **Unstable keys in lists.** React recreates items instead of reusing them.
- **Expecting deep comparison of props.** React re-renders by default; reconciliation decides what DOM work is needed.
--- followups
r10, r11, r7, r172
--- tip
Mention the two rules React uses: different types replace the tree, keys match list items.

=== r10
--- mistakes
- **Using array indexes as keys for changing lists.** State can attach to the wrong item after a reorder or delete.
- **Random keys like Math.random().** Every render remounts every item and loses state.
- **Expecting key to be available as a prop.** React uses it internally; pass a separate prop if the child needs it.
--- followups
r11, r172, r9, r32
--- tip
Give the bug example: typing in an input, deleting an earlier row, and the text jumping.

=== r11
--- mistakes
- **Thinking keys must be globally unique.** They only need to be unique among siblings, and stable.
- **Treating keys as a performance tweak only.** Wrong keys cause real bugs like inputs showing the wrong text.
- **Generating keys during render.** New keys each render defeat their purpose.
--- followups
r10, r172, r9, r196
--- tip
Use a database ID as the default key.

=== r12
--- mistakes
- **Mutating props.** Props are read-only; change data in the owner and pass new props.
- **Passing new objects every render to memoised children.** It breaks memoisation.
- **Too many props.** Long prop lists often mean the component should be split or use composition.
--- followups
r13, r14, r19, r33
--- tip
Compare props to function arguments.

=== r13
--- mistakes
- **Copying props into state.** The copy goes stale when the prop changes.
- **Storing values that can be derived.** Compute them during render instead.
- **Thinking children can update props.** They notify the parent through callbacks.
--- followups
r12, r14, r18, r19
--- tip
Answer with ownership: the parent owns props, the component owns state.

=== r14
--- mistakes
- **Keeping too much in state.** Only store what changes and can't be derived.
- **Mutating state objects.** Create new objects so React sees the change.
- **Using state for values that don't affect the UI.** A ref is a better fit.
--- followups
r15, r16, r43, r13
--- tip
Mention state is a snapshot per render.

=== r15
--- mistakes
- **Mutating arrays with push.** Use spread, `map` or `filter` to make new arrays.
- **Using the current value for sequential updates.** Use the updater function.
- **Updating nested objects shallowly.** Copy every level you change.
--- followups
r81, r82, r16, rh1
--- tip
Show the updater form `setCount(c => c + 1)`.

=== r16
--- mistakes
- **Reading state right after setting it.** The variable keeps its value until the next render.
- **Expecting each set call to render separately.** React batches them.
- **Using setTimeout to "wait" for state.** Use the next render or an effect instead.
--- followups
r68, r86, r173, r81
--- tip
Explain batching and that state is a snapshot.

=== r17
--- mistakes
- **Expecting setState to replace the object in classes.** Class `setState` merges; hook setters replace.
- **Reading this.state right after setState.** Use the callback or `componentDidUpdate`.
- **Mutating this.state directly.** React won't re-render.
--- followups
r15, r16, r4, rh1
--- tip
Contrast class `setState` merging with hook setters.

=== r18
--- mistakes
- **Lifting state too high.** Keep it at the closest common parent, or unrelated parts re-render.
- **Duplicating state in siblings.** Two copies drift apart; keep one source.
- **Passing setters too deep.** Pass specific callbacks with clear names.
--- followups
r19, r107, r13, r106
--- tip
Use two inputs that must stay in sync as the example.

=== r19
--- mistakes
- **Using context for two levels of props.** Passing props a little way is fine.
- **Ignoring composition.** Passing components as children often removes drilling.
- **Putting everything in global state to avoid it.** That makes data flow harder to follow.
--- followups
r107, rh3, r39, r18
--- tip
Mention composition (passing components as children) as a fix before context.

=== r20
--- mistakes
- **Mapping every lifecycle method to an effect one-to-one.** Effects synchronise with external systems instead.
- **Forgetting unmount cleanup.** Subscriptions and timers keep running.
- **Thinking function components lack a lifecycle.** They mount, update and unmount like classes.
--- followups
r21, r46, r45, r4
--- tip
Name mount, update and unmount, then link them to effects.

=== r21
--- mistakes
- **Fetching in componentWillMount.** It's legacy and unsafe; use `componentDidMount`.
- **Setting state in render.** It causes infinite loops.
- **Forgetting componentWillUnmount cleanup.** Leaks follow.
--- followups
r20, r46, r4, r165
--- tip
Mention which methods are still used and which are legacy.

=== r22
--- mistakes
- **Side effects in render.** Render must be pure; move effects to lifecycle methods or hooks.
- **Expensive calculations in render without memoising.** They run on every update.
- **Returning undefined.** Return `null` to render nothing.
--- followups
r74, r8, r24, r73
--- tip
Say render only describes UI.

=== r23
--- mistakes
- **Adding wrapper divs.** They can break CSS layouts like grid, flex or tables.
- **Forgetting keys on fragments in lists.** Use `<Fragment key>`, since the short syntax can't take a key.
- **Thinking fragments appear in the DOM.** They don't, so you can't style them.
--- followups
r5, r32, r10, r3
--- tip
Show the short syntax and when you need the long form.

=== r24
--- mistakes
- **Thinking it runs in production.** Its checks are development-only.
- **Removing it because effects run twice.** The double run reveals missing cleanup.
- **Assuming it only affects the wrapped component.** It covers the whole subtree.
--- followups
r87, r48, r73, r22
--- tip
Explain double rendering surfaces impure code.

=== r25
--- mistakes
- **Setting value without onChange.** The input becomes read-only.
- **Switching between controlled and uncontrolled.** Initialise with an empty string, not `undefined`.
- **Heavy work on every keystroke.** Debounce side effects like searching.
--- followups
r26, r131, r27, r170
--- tip
Contrast with uncontrolled inputs in one sentence.

=== r26
--- mistakes
- **Using value instead of defaultValue.** Uncontrolled inputs use `defaultValue`.
- **Reading values through state anyway.** Read them from a ref or `FormData` on submit.
- **Expecting React to reset it.** Change its `key` or reset the form to clear it.
--- followups
r25, r131, r50, r134
--- tip
Mention refs or form data to read the value.

=== r27
--- mistakes
- **Forgetting preventDefault in onSubmit.** The page reloads.
- **Re-rendering big forms on every keystroke.** Consider uncontrolled inputs or a form library.
- **Validating only on the client.** Always validate again on the server.
--- followups
r25, r132, r134, rh12
--- tip
Mention React 19 form actions.

=== r28
--- mistakes
- **Calling the handler instead of passing it.** `onClick={handle()}` runs during render.
- **Using lowercase event names.** React uses camelCase like `onClick`.
- **Returning false to prevent defaults.** Call `e.preventDefault()`.
--- followups
r29, r82, r178, r83
--- tip
Show passing arguments with an arrow function.

=== r29
--- mistakes
- **Assuming events are pooled.** Pooling was removed in React 17.
- **Expecting native events everywhere.** Use `e.nativeEvent` when you need the browser event.
- **Assuming listeners attach to each element.** React attaches them at the root.
--- followups
r28, r5, r8, r27
--- tip
Explain the cross-browser wrapper idea.

=== r30
--- mistakes
- **Mixing styles without a convention.** Pick one approach per codebase.
- **Default-exporting anonymous components.** DevTools then shows no name.
- **Forgetting React.lazy needs a default export.** Re-export the component as default.
--- followups
r98, r96, r101, r3
--- tip
Note `React.lazy` needs a default export.

=== r31
--- mistakes
- **Using && with numbers.** `{count && <X />}` renders `0` when count is zero.
- **Deeply nested ternaries.** Extract a variable or a small component.
- **Hiding with CSS when it should unmount.** Hidden components still run their effects.
--- followups
r32, r5, r139, r23
--- tip
Show ternary, `&&` and early return.

=== r32
--- mistakes
- **Missing keys.** React warns and updates inefficiently.
- **Rendering thousands of rows at once.** Use virtualisation.
- **Sorting the original array in render.** `sort()` mutates; copy first.
--- followups
r10, r196, r184, r185
--- tip
Mention `map` and stable keys.

=== r33
--- mistakes
- **Treating children as always an array.** It can be one element, text or nothing; use `Children` helpers if needed.
- **Mutating children.** Use `cloneElement` sparingly, or prefer composition.
- **Forgetting children can be functions.** Render props pass a function as children.
--- followups
r39, r168, r19, r23
--- tip
Use a Card or Layout component as the example.

=== r34
--- mistakes
- **Using defaultProps on function components.** Use default parameter values instead.
- **Defaults that create new objects each render.** They can break memoisation.
- **Expecting defaults for null.** Defaults only apply to `undefined`.
--- followups
r12, r35, r40, r3
--- tip
Show default values in destructuring.

=== r35
--- mistakes
- **Relying on PropTypes in new code.** React 19 removed their runtime checks; use TypeScript.
- **Using them as validation for user input.** They're a development aid only.
- **Skipping types for shared components.** Clear prop types document the API.
--- followups
r34, r12, r156, r40
--- tip
Contrast runtime checks with compile-time types.

=== r36
--- mistakes
- **Never using the Profiler tab.** It shows why components render and how long they take.
- **Debugging production with stripped names.** Enable profiling builds when you need it.
- **Ignoring the component stack in warnings.** It points straight at the source.
--- followups
r162, r163, r161, r164
--- tip
Mention inspecting props, state and hooks.

=== r37
--- mistakes
- **Starting new projects with it.** CRA is deprecated; use Vite or a framework.
- **Ejecting to change config.** Migrating to Vite is usually simpler.
- **Assuming it supports server rendering.** It's client-only.
--- followups
r38, r145, r96, r99
--- tip
Explain why the ecosystem moved on.

=== r38
--- mistakes
- **Putting secrets in VITE_ variables.** They're bundled into public code.
- **Expecting process.env.** Vite uses `import.meta.env`.
- **Assuming dev and build behave the same.** Dev uses native ES modules; production uses a bundler.
--- followups
r37, r96, r99, r100
--- tip
Mention fast dev server and native ES modules.

=== r39
--- mistakes
- **Using inheritance for reuse.** React favours composition.
- **Too many boolean props.** Slots via children are often clearer.
- **Deep wrapper nesting.** Keep composition shallow and readable.
--- followups
r33, r168, r40, r166
--- tip
Show a layout that takes children and slots.

=== r40
--- mistakes
- **Too many props and flags.** Over-configurable components get hard to use; prefer composition.
- **Business logic inside shared UI components.** Keep them presentational.
- **No accessible defaults.** Reusable components should handle labels and keyboard use.
--- followups
r39, r33, r168, r104
--- tip
Describe a small API with sensible defaults.

=== r41
--- mistakes
- **Calling hooks conditionally.** React relies on call order.
- **Calling hooks outside components or custom hooks.** They only work during rendering.
- **Treating hooks as lifecycle replacements one-to-one.** They're a different model.
--- followups
r58, r42, r57, rh1
--- tip
Name a few built-in hooks and what each is for.

=== r42
--- mistakes
- **Saying hooks are only shorter syntax.** The main gain is reusing stateful logic.
- **Thinking classes are gone.** They still work.
- **Forgetting the problems hooks solved.** Wrapper hell, confusing `this` and split lifecycle logic.
--- followups
r41, r57, r166, r167
--- tip
Name the problems they solved: wrapper hell, confusing `this`, split lifecycle logic.

=== r43
--- mistakes
- **Reading state right after setting it.** The value updates on the next render.
- **Mutating objects in state.** Create new objects.
- **Copying props into state.** It goes stale when props change.
--- followups
rh1, r80, r81, r44
--- tip
Show the updater function.

=== r44
--- mistakes
- **One giant object for unrelated values.** Split state by what changes together.
- **Forgetting to spread when updating object state.** Hook setters replace the whole value.
- **Too many related values.** When they always change together, a reducer may be clearer.
--- followups
r43, r60, rh4, r14
--- tip
Explain when to group values.

=== r45
--- mistakes
- **Using effects for derived data.** Compute it during render.
- **Missing dependencies.** The effect uses stale values.
- **No cleanup.** Subscriptions and timers leak.
--- followups
rh2, r47, r48, r70
--- tip
Say effects synchronise with external systems.

=== r46
--- mistakes
- **Forcing lifecycle thinking.** Think about what to keep in sync, not when the component mounts.
- **One effect doing many jobs.** Split effects by concern.
- **Running mount-only code twice in Strict Mode and calling it a bug.** It shows missing cleanup.
--- followups
r20, r45, r48, r47
--- tip
Map mount, update and unmount to effect patterns.

=== r47
--- mistakes
- **Leaving it empty while reading props.** The effect uses stale values.
- **Objects and functions as dependencies.** New every render, so the effect always runs.
- **Disabling the lint rule.** Fix the dependencies instead.
--- followups
r70, r71, r83, r45
--- tip
Explain the three forms: none, empty and listed.

=== r48
--- mistakes
- **Forgetting to clear timers or listeners.** They keep running after unmount.
- **Async cleanup functions.** Cleanup must be synchronous.
- **Not knowing cleanup also runs before the next effect.** It runs whenever dependencies change.
--- followups
r72, r175, r180, r45
--- tip
Mention cleanup runs before the next effect too.

=== r49
--- mistakes
- **No provider.** The default value is used silently.
- **Fast-changing values in one context.** Every consumer re-renders.
- **Inline value objects.** Memoise the provider value.
--- followups
rh3, r107, r108, r19
--- tip
Mention the re-render cost.

=== r50
--- mistakes
- **Expecting re-renders from ref changes.** Refs don't trigger renders.
- **Reading ref.current during render.** It makes rendering unpredictable.
- **Accessing DOM refs too early.** They're null until after mount.
--- followups
rh7, r51, r64, r63
--- tip
Name both uses: DOM access and mutable values.

=== r51
--- mistakes
- **Using refs for displayed values.** The UI won't update.
- **Using state for timers and IDs.** It causes needless renders; use refs.
- **Thinking refs reset each render.** They persist like state.
--- followups
r50, rh7, r43, r84
--- tip
State: both persist, only state re-renders.

=== r52
--- mistakes
- **Memoising cheap work.** The overhead costs more than it saves.
- **Wrong dependencies.** Results go stale or never cache.
- **Relying on it for correctness.** React may recompute at any time.
--- followups
rh6, r54, r55, r94
--- tip
Name expensive work and stable references as reasons.

=== r53
--- mistakes
- **Using it without a memoised child or effect.** It gains nothing.
- **Missing dependencies.** The callback reads stale values.
- **Thinking it makes the function faster.** It only keeps the same reference.
--- followups
rh5, r54, r56, r55
--- tip
Give the memo child example.

=== r54
--- mistakes
- **Thinking they're unrelated.** `useCallback(fn, deps)` is `useMemo(() => fn, deps)`.
- **Using useMemo to store a function by calling it.** That memoises the result, not the function.
- **Using both by default.** Add them where profiling shows a need.
--- followups
r52, r53, r94, r83
--- tip
Show the equivalence.

=== r55
--- mistakes
- **Memoising everything by default.** It adds complexity and memory.
- **Not measuring first.** Use the Profiler to find slow renders.
- **Ignoring the React Compiler.** It can memoise automatically.
--- followups
r94, r93, r162, r79
--- tip
Say you'd profile first, and mention the React Compiler.

=== r56
--- mistakes
- **Passing new objects or functions as props.** Memo never hits.
- **Wrapping cheap components.** The comparison can cost more than the render.
- **Forgetting context changes bypass memo.** Consumers still re-render.
--- followups
r53, r93, r83, r92
--- tip
Explain shallow prop comparison.

=== r57
--- mistakes
- **Not starting the name with use.** The linter and React rely on it.
- **Thinking hooks share state.** Each call has its own state.
- **Returning JSX.** Hooks should return data and functions; components return JSX.
--- followups
r77, r78, r169, r194
--- tip
Show a small custom hook you've written.

=== r58
--- mistakes
- **Hooks inside conditions or loops.** Order changes between renders.
- **Early returns before hooks.** Later hooks are skipped on some renders.
- **Calling hooks in regular functions.** Only components and custom hooks can call them.
--- followups
r75, r76, r41, r57
--- tip
Explain React relies on call order.

=== r59
--- mistakes
- **Mutating state in the reducer.** Return new objects.
- **Side effects in the reducer.** Reducers must be pure.
- **No default case.** Unknown actions return undefined.
--- followups
rh4, r60, r112, r113
--- tip
Mention reducers are pure.

=== r60
--- mistakes
- **Using a reducer for one boolean.** useState is simpler.
- **Huge reducers handling unrelated state.** Split them.
- **Dispatching in render.** It loops.
--- followups
rh4, r59, r44, r120
--- tip
Frame the choice by update complexity.

=== r61
--- mistakes
- **Using it by default.** It blocks paint and slows the UI.
- **Running it on the server.** It doesn't run during SSR.
- **Heavy work inside it.** Move slow work to useEffect.
--- followups
rh8, r62, r45, r50
--- tip
Give the measure-then-position example.

=== r62
--- mistakes
- **Choosing layout effects for data fetching.** Fetching doesn't need to block paint.
- **Not knowing the timing.** Layout effects run before paint; normal effects after.
- **Using it to fix flicker caused by derived state.** Compute values during render instead.
--- followups
rh8, r61, r45, r74
--- tip
Explain timing relative to paint.

=== r63
--- mistakes
- **Using it for data flow.** Pass props instead.
- **Exposing the whole DOM node.** Expose only needed methods.
- **Missing the dependency array.** The handle is recreated each render.
--- followups
rh9, r64, r50, r51
--- tip
Give a focus or scroll example.

=== r64
--- mistakes
- **Using forwardRef in React 19 when it's not needed.** `ref` is now a regular prop for function components.
- **Forgetting displayName.** Wrapped components show as "ForwardRef" in DevTools.
- **Forwarding refs to elements that can't take them.** Make sure the ref reaches a DOM node or an imperative handle.
--- followups
r63, r50, rh9, r40
--- tip
Mention the React 19 change.

=== r65
--- mistakes
- **Using it for list keys.** Keys should come from data.
- **Using it for CSS selectors without escaping.** IDs contain colons.
- **Generating IDs with Math.random.** Server and client values differ and break hydration.
--- followups
r10, r144, r25, r40
--- tip
Use labels and aria attributes as the example.

=== r66
--- mistakes
- **Wrapping input state in a transition.** Inputs must update immediately.
- **Expecting it to speed up rendering.** It keeps the UI responsive while rendering continues.
- **Using it for network requests alone.** It manages rendering priority, not fetching.
--- followups
r67, r90, r89, rh14
--- tip
Use a slow filtered list as the example.

=== r67
--- mistakes
- **Using it instead of debouncing network requests.** It doesn't reduce requests.
- **Deferring values that are cheap to render.** It adds complexity for no gain.
- **Forgetting to memoise the slow child.** Without memo, the slow part still renders with the urgent update.
--- followups
r66, r178, r90, r89
--- tip
Compare with useTransition.

=== r68
--- mistakes
- **Expecting each set call to render.** React batches updates.
- **Relying on old behaviour in timeouts.** Since React 18 those are batched too.
- **Using flushSync casually.** It forces synchronous renders and hurts performance.
--- followups
r86, r16, r81, r84
--- tip
Explain why batching improves performance.

=== r69
--- mistakes
- **Silencing the dependency linter.** It hides stale closures.
- **Reading state inside long-lived callbacks.** Use the updater function or a ref.
- **Not recognising the symptom.** A timer that always logs the first value is the classic sign.
--- followups
r47, r81, rh5, j10
--- tip
Show a timer reading old state and the fix.

=== r70
--- mistakes
- **Setting state that's a dependency without a condition.** It loops.
- **Objects as dependencies.** New each render.
- **Fetching then storing data that changes the dependency.** Break the cycle.
--- followups
r171, r47, r83, rh2
--- tip
List the three common causes.

=== r71
--- mistakes
- **Disabling the warning.** Fix the code instead.
- **Adding dependencies that change every render.** Memoise or move them inside the effect.
- **Thinking the rule is optional.** It catches real stale-data bugs.
--- followups
r47, r69, r70, rh5
--- tip
Explain why the rule exists.

=== r72
--- mistakes
- **Async cleanup functions.** Cleanup must be synchronous.
- **Not aborting fetches.** Responses update unmounted components.
- **Forgetting cleanup in custom hooks.** Consumers inherit the leak.
--- followups
r48, r175, r180, r176
--- tip
Name what needs cleanup.

=== r73
--- mistakes
- **Side effects during render.** They run unpredictably.
- **Calling effects "anything async".** Side effects are interactions with outside systems.
- **Mixing effects into event handlers incorrectly.** User-triggered work belongs in handlers, not effects.
--- followups
r45, r22, r24, r72
--- tip
Give examples of side effects.

=== r74
--- mistakes
- **Thinking render updates the DOM.** Commit does.
- **Expecting render to run once.** React may render more than once before committing.
- **Side effects inside render.** They repeat unpredictably.
--- followups
r8, r84, r85, r22
--- tip
Name trigger, render and commit.

=== r75
--- mistakes
- **Early returns before hooks.** They change the order.
- **Hooks in loops.** The count changes between renders.
- **Thinking names identify hooks.** React tracks them by position.
--- followups
r58, r76, r41, r57
--- tip
Explain hooks are stored by position.

=== r76
--- mistakes
- **Wrapping hooks in if statements.** Put the condition inside the hook.
- **Conditionally calling custom hooks.** Same rule applies.
- **Assuming it works if tests pass.** It breaks when the condition changes.
--- followups
r75, r58, r45, r57
--- tip
Show the fixed version.

=== r77
--- mistakes
- **Returning JSX from a hook.** Hooks return values and functions.
- **Not cleaning up effects in the hook.** Every component using it leaks.
- **Hard-coding values.** Accept parameters so the hook is reusable.
--- followups
r57, r194, r195, r169
--- tip
Walk through a useFetch or useToggle.

=== r78
--- mistakes
- **Expecting hooks to share state.** Each call is independent; use context or a store to share.
- **Overgeneralising hooks.** Keep each focused on one job.
- **Unstable return values.** Memoise returned functions when consumers depend on them.
--- followups
r57, r77, r107, r169
--- tip
Contrast with context.

=== r79
--- mistakes
- **Optimising without measuring.** Profile first.
- **Memoising everything.** It adds overhead.
- **Expensive initial state.** Use lazy initialisation.
--- followups
r55, r93, r162, r94
--- tip
Describe your profiling workflow.

=== r80
--- mistakes
- **Passing a call instead of a function.** `useState(compute())` runs every render.
- **Using it for cheap values.** It adds noise.
- **Expecting it to rerun.** The initialiser runs once.
--- followups
r43, rh1, r81, r52
--- tip
Show both forms.

=== r81
--- mistakes
- **Using the current value in loops.** Each call reads the same snapshot.
- **Side effects in updater functions.** They may run twice in Strict Mode.
- **Not returning a value.** The state becomes undefined.
--- followups
r82, r15, r69, r16
--- tip
Show the counter example.

=== r82
--- mistakes
- **Thinking it's only for counters.** Use it whenever the next state depends on the previous.
- **Mutating the previous value.** Return a new value.
- **Mixing direct and functional updates.** Be consistent in one handler.
--- followups
r81, r15, r69, r68
--- tip
Explain when the next state depends on the previous.

=== r83
--- mistakes
- **Assuming equal-looking objects are the same.** React compares references.
- **Creating new objects in props by default.** Memoised children re-render.
- **Deep comparisons everywhere.** They're slow; fix the references instead.
--- followups
r56, r54, r47, j6
--- tip
Explain reference comparison.

=== r84
--- mistakes
- **Thinking re-render means DOM update.** React may change nothing in the DOM.
- **Treating all re-renders as bad.** Most are cheap.
- **Not knowing what triggers them.** State, parent renders and context changes.
--- followups
r85, r92, r74, r163
--- tip
Separate render from commit.

=== r85
--- mistakes
- **Thinking prop changes alone trigger renders.** A parent rendering does, regardless of props.
- **Forgetting context.** Context changes re-render consumers.
- **Setting state to the same value.** React may skip the render.
--- followups
r84, r92, r93, r56
--- tip
List the triggers.

=== r86
--- mistakes
- **Expecting old behaviour in timeouts.** Since React 18 they're batched too.
- **Relying on intermediate renders.** They no longer happen.
- **Using flushSync to fight batching.** Only when truly needed.
--- followups
r68, r89, r16, r90
--- tip
Mention automatic batching.

=== r87
--- mistakes
- **Removing Strict Mode to hide bugs.** The double render shows impure code.
- **Thinking it happens in production.** It's development-only.
- **Logging side effects in render and calling it a bug.** Render should be pure.
--- followups
r24, r48, r73, r22
--- tip
Say it reveals impure code.

=== r88
--- mistakes
- **Reading external stores directly during render.** Use `useSyncExternalStore`.
- **Assuming it can't happen.** Concurrent rendering makes it possible.
- **Building custom subscriptions without care.** Use the official hook.
--- followups
r89, r118, r106, r66
--- tip
Explain tearing in concurrent rendering.

=== r89
--- mistakes
- **Thinking it's multi-threaded.** It's interruptible on one thread.
- **Assuming every update is concurrent.** Only transitions and deferred values opt in.
- **Ignoring third-party store compatibility.** Some need updates for concurrent features.
--- followups
r66, r90, r97, r88
--- tip
Name the features it enables.

=== r90
--- mistakes
- **Using transitions for urgent updates.** Typing must feel instant.
- **Expecting faster network requests.** Transitions change rendering priority only.
- **No pending indicator.** Show `isPending` so users know work is happening.
--- followups
r66, r67, r89, rh14
--- tip
Give urgent and non-urgent examples.

=== r91
--- mistakes
- **Starting with memoisation.** Fix state placement and architecture first.
- **Not measuring.** Use the Profiler and real-user metrics.
- **Ignoring bundle size.** Less JavaScript often helps more than render tweaks.
--- followups
r92, r93, r162, r96
--- tip
List techniques by impact.

=== r92
--- mistakes
- **State placed too high.** Unrelated children re-render.
- **New objects as props.** Memoised children re-render anyway.
- **Large contexts.** Every consumer re-renders on change.
--- followups
r93, r85, r56, r163
--- tip
Name common causes.

=== r93
--- mistakes
- **Memo without stable props.** It never hits.
- **Not moving state down.** Keeping state local is the cheapest fix.
- **Ignoring children composition.** Passing children can avoid re-renders.
--- followups
r92, r56, r94, r79
--- tip
Mention moving state down.

=== r94
--- mistakes
- **Memoising everything.** It adds overhead.
- **Wrong dependencies.** Results go stale.
- **Forgetting the compiler.** The React Compiler automates much of this.
--- followups
r52, r53, r56, r55
--- tip
Name the three tools.

=== r95
--- mistakes
- **Lazy loading above-the-fold content.** It delays what users see first.
- **No fallback.** Users see blank space.
- **Too many small chunks.** Each adds a request.
--- followups
r96, r98, r97, r125
--- tip
Give route-level splitting as the example.

=== r96
--- mistakes
- **Splitting tiny components.** The extra request costs more.
- **Not splitting by route.** Routes are the natural split points.
- **Ignoring shared dependencies.** Large libraries in shared chunks load everywhere.
--- followups
r95, r98, r99, r100
--- tip
Mention dynamic `import()`.

=== r97
--- mistakes
- **No error boundary.** Rejected loads crash the tree.
- **One boundary for the whole app.** Use smaller boundaries for independent sections.
- **Layout shift from fallbacks.** Size them like the final content.
--- followups
r98, rh11, r150, r89
--- tip
Explain fallbacks.

=== r98
--- mistakes
- **Named exports without wrapping.** It needs a default export.
- **Calling lazy inside components.** It must be at module level.
- **No Suspense.** Lazy components must render inside one.
--- followups
r97, r96, r95, r125
--- tip
Show lazy with Suspense.

=== r99
--- mistakes
- **Not measuring.** Use a bundle analyser.
- **Importing whole libraries.** Import only what you use.
- **Shipping large polyfills to modern browsers.** Target your real browsers.
--- followups
r100, r96, r37, r38
--- tip
Mention analysers.

=== r100
--- mistakes
- **CommonJS imports.** They block tree shaking.
- **Side effects in modules.** Bundlers keep them.
- **Barrel files re-exporting everything.** They can pull in unused code.
--- followups
r99, r96, r38, n134
--- tip
Explain ES modules.

=== r101
--- mistakes
- **Deep nesting by file type only.** Group by feature.
- **No clear shared folder.** Shared code gets duplicated.
- **Over-planning structure early.** Let it grow with the app.
--- followups
r105, r104, r102, r103
--- tip
Describe a feature-based structure.

=== r102
--- mistakes
- **Strict splits everywhere.** Hooks often remove the need for containers.
- **Data fetching in leaf components.** It makes them hard to reuse.
- **Calling presentational components "dumb".** They still own UI state like hover.
--- followups
r103, r39, r57, r101
--- tip
Explain the idea and the hooks-era view.

=== r103
--- mistakes
- **Creating wrappers just for the pattern.** Use it where it simplifies code.
- **Prop drilling from containers.** Composition can help.
- **Ignoring custom hooks.** They're the modern way to separate logic.
--- followups
r102, r57, r39, r169
--- tip
Mention custom hooks as the modern alternative.

=== r104
--- mistakes
- **Over-applying the levels.** Not every component fits neatly.
- **Atoms with business logic.** Keep them presentational.
- **No shared tokens.** Atomic design works best with design tokens.
--- followups
r101, r40, r39, r105
--- tip
Name the levels briefly.

=== r105
--- mistakes
- **Premature abstraction.** Generalise after real repetition.
- **Unclear ownership.** Each module should have a clear responsibility.
- **Global state for everything.** It couples features.
--- followups
r101, r120, r104, r159
--- tip
Talk about boundaries and ownership.

=== r106
--- mistakes
- **Putting server data in global state.** A data-fetching library handles caching better.
- **Global state for local UI.** Keep modals and inputs local.
- **No clear update paths.** Centralise how global state changes.
--- followups
r107, r109, r118, r120
--- tip
Separate UI, server and URL state.

=== r107
--- mistakes
- **One context for everything.** Split by update frequency.
- **Inline provider values.** Memoise them.
- **Using context for frequently changing data.** Every consumer re-renders.
--- followups
rh3, r108, r49, r19
--- tip
Mention splitting contexts.

=== r108
--- mistakes
- **Treating them as equivalent.** Context passes values; Redux manages state with tooling.
- **Choosing Redux for small apps.** Context or local state may be enough.
- **Forgetting modern alternatives.** Zustand and data libraries cover many cases.
--- followups
r107, r109, r118, r120
--- tip
Give a use case for each.

=== r109
--- mistakes
- **Using Redux for every app.** It adds structure you may not need.
- **Mutating state outside reducers.** It breaks predictability.
- **Storing server cache in Redux by hand.** RTK Query or another data library does it better.
--- followups
r110, r111, r112, r108
--- tip
Explain the one-way flow.

=== r110
--- mistakes
- **Writing old-style boilerplate.** Use `createSlice` and `configureStore`.
- **Mutating outside Immer reducers.** Immer only works inside slice reducers.
- **Ignoring RTK Query.** It handles data fetching and caching.
--- followups
r109, r116, r112, r140
--- tip
Mention createSlice and RTK Query.

=== r111
--- mistakes
- **Multiple stores.** Redux expects one store.
- **Non-serialisable values in the store.** They break devtools and persistence.
- **Storing derived data.** Use selectors.
--- followups
r109, r112, r113, r114
--- tip
Explain the single source of truth.

=== r112
--- mistakes
- **Side effects in reducers.** They must be pure.
- **Mutating state outside Immer.** Return new objects.
- **Huge reducers.** Split by feature.
--- followups
r59, r113, r114, r111
--- tip
Stress purity.

=== r113
--- mistakes
- **Vague action names.** Name them after events, like `cart/itemAdded`.
- **Passing too much data.** Include only what the reducer needs.
- **Using actions as setters.** Describe what happened, not how to change state.
--- followups
r112, r114, r111, r115
--- tip
Show an action object.

=== r114
--- mistakes
- **Dispatching inside reducers.** Reducers must be pure.
- **Dispatching in render.** It loops.
- **Many sequential dispatches for one event.** One action can update several slices.
--- followups
r113, r112, r115, r116
--- tip
Explain the flow.

=== r115
--- mistakes
- **Heavy logic in middleware.** It runs on every action.
- **Order mistakes.** Middleware order matters.
- **Swallowing actions accidentally.** Always call `next(action)` unless you mean to stop it.
--- followups
r116, r117, r114, r109
--- tip
Give logging as an example.

=== r116
--- mistakes
- **Business logic spread across thunks.** Keep it organised.
- **No error handling.** Dispatch failure actions.
- **Ignoring createAsyncThunk.** It handles pending and error states for you.
--- followups
r115, r117, r110, r174
--- tip
Show async dispatch.

=== r117
--- mistakes
- **Using sagas for simple async work.** Thunks are simpler.
- **Not understanding generators.** Sagas depend on them.
- **Hard-to-test flows.** Keep sagas small.
--- followups
r116, r115, r109, j151
--- tip
Mention generators.

=== r118
--- mistakes
- **Selecting the whole store.** Select slices to avoid re-renders.
- **Mutating state directly.** Use `set`.
- **Putting server cache in it.** Use a data library.
--- followups
r109, r120, r106, r88
--- tip
Explain why it's lightweight.

=== r119
--- mistakes
- **Choosing it for new projects without checking status.** Recoil is no longer maintained.
- **Overusing atoms.** Group related state.
- **Ignoring alternatives.** Jotai offers a similar model and is maintained.
--- followups
r118, r120, r106, r107
--- tip
Mention atoms and alternatives like Jotai.

=== r120
--- mistakes
- **One tool for every kind of state.** UI, server, URL and form state have different needs.
- **Adding a library too early.** Start with local state.
- **Server data in client stores.** Use a data-fetching library.
--- followups
r106, r108, r118, r140
--- tip
Map state types to tools.

=== r121
--- mistakes
- **Using anchor tags for internal links.** They reload the app; use `Link`.
- **Not handling 404 routes.** Add a catch-all.
- **Loading every route up front.** Lazy load routes.
--- followups
r122, r123, r124, r129
--- tip
Mention data routers.

=== r122
--- mistakes
- **Not validating params.** Treat them as user input.
- **Assuming params are numbers.** They're strings.
- **No not-found state.** Handle missing records.
--- followups
r127, r130, r121, r123
--- tip
Show a `:id` route.

=== r123
--- mistakes
- **Forgetting Outlet.** Child routes won't render.
- **Deep nesting.** Keep URL structures simple.
- **Duplicating layouts.** Use layout routes.
--- followups
r121, r122, r125, r124
--- tip
Describe layout routes.

=== r124
--- mistakes
- **Only hiding routes on the client.** Protect APIs too.
- **Flash of protected content.** Check auth before rendering.
- **Losing the intended URL.** Redirect back after login.
--- followups
r155, r199, r198, r121
--- tip
Show a wrapper route.

=== r125
--- mistakes
- **No fallback.** Users see nothing while loading.
- **Lazy loading tiny routes.** Not worth it.
- **No error handling for failed chunks.** Show a retry.
--- followups
r95, r98, r97, r121
--- tip
Show lazy routes.

=== r126
--- mistakes
- **Using window.location for in-app navigation.** It reloads the app.
- **Navigating during render.** Use effects or handlers.
- **Buttons instead of links for navigation.** Links are accessible and crawlable.
--- followups
r129, r121, r128, r130
--- tip
Name Link and useNavigate.

=== r127
--- mistakes
- **Treating params as numbers.** Parse them.
- **Not validating params.** They come from the URL.
- **Confusing params with query strings.** They're different parts of the URL.
--- followups
r130, r122, r128, r121
--- tip
Mention parsing.

=== r128
--- mistakes
- **Storing shareable filters only in state.** Put them in the URL.
- **Manual string parsing.** Use `URLSearchParams`.
- **Not encoding values.** Special characters break URLs.
--- followups
r127, r126, r185, r183
--- tip
Mention `useSearchParams`.

=== r129
--- mistakes
- **Navigating during render.** Call it in handlers or effects.
- **Using it for normal links.** Use `Link`.
- **Forgetting replace for redirects.** Avoid breaking the back button.
--- followups
r126, r130, r124, r198
--- tip
Show navigate after submit.

=== r130
--- mistakes
- **Not handling missing params.** Show a not-found state.
- **Trusting params blindly.** Validate them.
- **Using it outside the router.** It needs router context.
--- followups
r127, r122, r129, r121
--- tip
Show reading an id.

=== r131
--- mistakes
- **Controlled inputs in huge forms without care.** Each keystroke re-renders the form.
- **Mixing modes in one input.** Pick one.
- **Uncontrolled inputs that need live validation.** Controlled fits better there.
--- followups
r25, r26, r134, r135
--- tip
Compare control versus performance.

=== r132
--- mistakes
- **Validating only on the client.** Validate on the server too.
- **Error messages without associations.** Link them with `aria-describedby`.
- **Validating every keystroke aggressively.** Validate on blur or submit.
--- followups
r186, r134, r133, r27
--- tip
Mention schema validation.

=== r133
--- mistakes
- **Choosing it without comparing.** React Hook Form is often lighter.
- **Re-rendering the whole form on each change.** Watch performance in large forms.
- **Duplicating schema logic.** Use a schema library.
--- followups
r134, r132, r131, r27
--- tip
Compare with React Hook Form.

=== r134
--- mistakes
- **Mixing controlled components without Controller.** Use `Controller` for UI libraries.
- **Not registering fields.** Values go missing.
- **Ignoring schema validation.** Use resolvers for consistent rules.
--- followups
r133, r132, r131, r135
--- tip
Mention uncontrolled inputs.

=== r135
--- mistakes
- **Re-rendering the whole form per keystroke.** Isolate fields.
- **Validating synchronously on every change.** Debounce expensive checks.
- **Huge single components.** Split the form.
--- followups
r134, r131, r93, r178
--- tip
Name isolation and uncontrolled inputs.

=== r136
--- mistakes
- **No error or loading states.** Users see blank screens.
- **Race conditions.** Ignore stale responses.
- **Fetching in many places.** Centralise with a data library.
--- followups
r176, r139, r138, r140
--- tip
Mention data libraries.

=== r137
--- mistakes
- **Assuming fetch rejects on 404.** It only rejects on network errors.
- **Adding Axios for one request.** Fetch is built in.
- **No timeouts.** Use AbortController with fetch.
--- followups
r136, r138, j78, r160
--- tip
Compare features.

=== r138
--- mistakes
- **Showing raw errors.** Show friendly messages.
- **Not logging errors.** Report them to monitoring.
- **No retry for transient failures.** Let users try again.
--- followups
r165, r139, r137, r174
--- tip
Describe user-friendly messages.

=== r139
--- mistakes
- **Spinners everywhere.** Skeletons feel faster.
- **Layout shift when data arrives.** Reserve space.
- **Loading states that never end on error.** Always handle failures.
--- followups
r136, r97, r192, r31
--- tip
Mention Suspense.

=== r140
--- mistakes
- **No invalidation plan.** Stale data stays forever.
- **Caching per-user data globally.** Keep it scoped.
- **Building caching by hand.** Use a data library.
--- followups
r177, r136, r110, r120
--- tip
Explain stale-while-revalidate.

=== r141
--- mistakes
- **Thinking SSR removes client JavaScript.** Hydration still needs it.
- **SSR for every page.** Static pages are cheaper.
- **Ignoring time to first byte.** Slow servers delay everything.
--- followups
r142, r143, r144, n3
--- tip
Compare first load and SEO.

=== r142
--- mistakes
- **CSR for SEO-critical pages.** Content appears late for crawlers.
- **Huge initial bundles.** Users wait before seeing anything.
- **No loading states.** Pages look broken.
--- followups
r141, r143, r144, r145
--- tip
Explain trade-offs.

=== r143
--- mistakes
- **SSG for per-user data.** Everyone sees the same page.
- **Rebuilding everything for small changes.** Use ISR.
- **Long build times.** Prebuild only popular pages.
--- followups
r141, r142, n40, n36
--- tip
Mention ISR.

=== r144
--- mistakes
- **Mismatched server and client output.** It causes hydration errors.
- **Reading browser APIs during render.** Use effects.
- **Hydrating huge pages.** Keep client components small.
--- followups
n80, r141, n79, r65
--- tip
Explain hydration errors.

=== r145
--- mistakes
- **Calling it a different library.** It's a React framework.
- **Ignoring the App Router.** It's the current default.
- **Assuming it only does SSR.** It supports several rendering modes.
--- followups
r146, n1, r147, r141
--- tip
Name main features.

=== r146
--- mistakes
- **Using it for simple static sites without need.** A simpler tool may do.
- **Ignoring hosting needs.** Server features need a runtime.
- **Not using its features.** Plain React patterns miss its benefits.
--- followups
r145, n2, n3, r141
--- tip
Tie benefits to needs.

=== r147
--- mistakes
- **Using state in Server Components.** It isn't supported.
- **Passing functions to Client Components.** Only Server Actions can cross.
- **Thinking they replace SSR.** They work together.
--- followups
r148, n61, n62, n72
--- tip
Explain less client JS.

=== r148
--- mistakes
- **Making whole pages client.** Keep the boundary small.
- **Thinking they don't render on the server.** They do for the first HTML.
- **Importing server-only code.** It leaks or fails.
--- followups
r147, n63, n62, n67
--- tip
Push "use client" down.

=== r149
--- mistakes
- **Edge for database-heavy pages.** Distance to the database cancels the benefit.
- **Using Node APIs at the edge.** Many aren't available.
- **Assuming it's always faster.** Measure.
--- followups
n179, n97, r150, r141
--- tip
Explain latency trade-offs.

=== r150
--- mistakes
- **One big boundary.** Slow parts block fast ones.
- **Streaming critical SEO content late.** Keep it in the first chunk.
- **Proxies buffering responses.** Check hosting settings.
--- followups
r97, n58, n57, r141
--- tip
Describe progressive HTML.

=== r151
--- mistakes
- **Using dangerouslySetInnerHTML with user input.** It allows script injection.
- **Trusting URLs in href.** `javascript:` URLs can run code.
- **Assuming React prevents all XSS.** Escape hatches bypass protection.
--- followups
r152, r153, r155, j131
--- tip
Name the escape hatches.

=== r152
--- mistakes
- **Trusting href and src values.** Validate URLs.
- **Rendering HTML strings without sanitising.** Use DOMPurify.
- **Spreading user objects into props.** Attackers can inject attributes.
--- followups
r151, r153, r5, j131
--- tip
Explain automatic escaping.

=== r153
--- mistakes
- **Writing your own sanitiser.** Use a tested library like DOMPurify.
- **Sanitising only on input.** Sanitise when rendering too.
- **Allowing too many tags.** Use an allowlist.
--- followups
r151, r152, j133, r155
--- tip
Mention allowlists.

=== r154
--- mistakes
- **Fixing CORS in React code.** It's a server setting.
- **Disabling security in the browser.** That only hides the problem.
- **Using proxies without understanding them.** Dev proxies don't exist in production.
--- followups
n93, r155, r137, j99
--- tip
Explain the browser's role.

=== r155
--- mistakes
- **Tokens in localStorage.** XSS can steal them.
- **Client-only route guards.** Protect APIs.
- **No token refresh flow.** Sessions break unexpectedly.
--- followups
r198, r124, r199, n111
--- tip
Prefer httpOnly cookies.

=== r156
--- mistakes
- **Testing implementation details.** Tests break on refactors.
- **No tests for critical flows.** Add end-to-end tests.
- **Slow test suites.** Keep unit tests fast.
--- followups
r157, r158, r159, r160
--- tip
Describe a testing strategy.

=== r157
--- mistakes
- **Snapshot tests for everything.** They break often and catch little.
- **Leaking state between tests.** Reset mocks.
- **Ignoring Vitest for Vite projects.** It's faster to set up.
--- followups
r158, r156, r160, r159
--- tip
Mention Vitest as an alternative.

=== r158
--- mistakes
- **Querying by class name.** Query by role and label.
- **Using fireEvent instead of userEvent.** userEvent is more realistic.
- **Not awaiting async UI.** Use `findBy` queries.
--- followups
r157, r156, r159, r160
--- tip
Name user-centric queries.

=== r159
--- mistakes
- **Only unit tests.** Integration tests catch wiring bugs.
- **Mocking everything in integration tests.** Keep real parts together.
- **Unclear boundaries.** Decide what each test layer covers.
--- followups
r156, r158, r160, n183
--- tip
Give examples of each.

=== r160
--- mistakes
- **Mocking fetch by hand per test.** Use MSW.
- **Not testing error responses.** Mock failures too.
- **Leaking handlers between tests.** Reset them.
--- followups
r159, r157, r158, r176
--- tip
Mention network-level mocking.

=== r161
--- mistakes
- **Only console.log.** Use DevTools and breakpoints.
- **Ignoring warnings.** They point to bugs.
- **Debugging production builds without source maps.** Enable them.
--- followups
r162, r163, r36, r164
--- tip
Describe tools you use.

=== r162
--- mistakes
- **Profiling dev builds for exact numbers.** Use a profiling build.
- **Not recording interactions.** Profile real user actions.
- **Ignoring commit timings.** Look for slow commits.
--- followups
r163, r164, r36, r93
--- tip
Explain flame charts.

=== r163
--- mistakes
- **Guessing instead of profiling.** Use "why did this render".
- **Ignoring parent renders.** They're the usual cause.
- **Blaming React for slow renders.** Often it's expensive work in render.
--- followups
r162, r85, r92, r93
--- tip
Mention "why did this render".

=== r164
--- mistakes
- **Optimising before measuring.** Find the bottleneck first.
- **Lab data only.** Check real-user metrics.
- **Ignoring network and bundle size.** Rendering isn't the only cost.
--- followups
r162, r163, r91, r99
--- tip
Describe your steps.

=== r165
--- mistakes
- **Expecting them to catch event handler errors.** Use try/catch there.
- **No reset option.** Let users retry.
- **One boundary for the whole app.** Use several.
--- followups
r193, r138, r97, r4
--- tip
List what they don't catch.

=== r166
--- mistakes
- **Wrapper hell.** Many HOCs make trees hard to read.
- **Prop collisions.** HOCs can overwrite props.
- **Using HOCs where hooks are simpler.** Hooks replaced most uses.
--- followups
r167, r57, r42, r39
--- tip
Mention hooks replaced most HOCs.

=== r167
--- mistakes
- **Deep nesting.** Render props nest quickly.
- **New functions each render.** They can break memoisation.
- **Using them where hooks fit.** Hooks are simpler today.
--- followups
r166, r57, r168, r39
--- tip
Compare with hooks.

=== r168
--- mistakes
- **Fragile child checks.** Use context instead of inspecting children.
- **No keyboard support.** Compound components often build widgets like tabs.
- **Exposing internals.** Keep the API small.
--- followups
r188, r189, r39, r107
--- tip
Give Tabs as the example.

=== r169
--- mistakes
- **Hooks that do too much.** Keep them focused.
- **Returning unstable values.** Memoise functions consumers depend on.
- **No cleanup.** Effects inside hooks must clean up.
--- followups
r57, r77, r194, r195
--- tip
Show one focused hook.

=== r170
--- mistakes
- **Supporting both modes poorly.** Decide controlled or uncontrolled per prop.
- **No onChange when value is passed.** Inputs become read-only.
- **Syncing props into state.** It causes bugs; derive instead.
--- followups
r25, r131, r168, r40
--- tip
Explain value plus onChange.

=== r171
--- mistakes
- **Setting state in render.** It loops.
- **Effects that update their own dependencies.** Break the cycle.
- **Inline objects as dependencies.** They change each render.
--- followups
r70, r84, r85, r47
--- tip
List causes.

=== r172
--- mistakes
- **Index keys on reorderable lists.** State moves to the wrong item.
- **Duplicate keys.** React warns and items mix up.
- **Keys on the wrong element.** Put them on the outermost element in the map.
--- followups
r10, r11, r9, r196
--- tip
Show the bug.

=== r173
--- mistakes
- **Reading state immediately.** It's a snapshot.
- **Mutating state.** React doesn't see the change.
- **Expecting synchronous updates.** They're batched.
--- followups
r16, r81, r68, r15
--- tip
Explain snapshots.

=== r174
--- mistakes
- **Setting state after unmount.** Abort or ignore late results.
- **Unhandled promise rejections.** Catch errors.
- **Race conditions.** Ignore stale responses.
--- followups
r176, r175, r177, r72
--- tip
Mention AbortController.

=== r175
--- mistakes
- **Forgetting cleanup.** Timers and listeners keep references.
- **Closures holding large data.** Release references.
- **Not using heap snapshots.** They show what's retained.
--- followups
r48, r72, r180, j103
--- tip
List sources.

=== r176
--- mistakes
- **Ignoring stale responses.** Use a flag or AbortController.
- **Fetching on every keystroke.** Debounce.
- **No cancellation.** Abort old requests.
--- followups
r174, r183, r48, r140
--- tip
Show an ignore flag.

=== r177
--- mistakes
- **No refetch on focus or mutation.** Data goes stale.
- **Caching forever.** Set expiry.
- **Duplicated sources of truth.** Keep one cache.
--- followups
r140, r176, r69, r120
--- tip
Mention invalidation.

=== r178
--- mistakes
- **Recreating the debounced function every render.** Memoise it.
- **No cleanup.** Pending calls run after unmount.
- **Debouncing state updates for inputs.** Debounce the side effect, not the input value.
--- followups
r183, r179, j129, r67
--- tip
Show useMemo or a hook.

=== r179
--- mistakes
- **Throttling where debounce fits.** Choose based on the use case.
- **No trailing call.** The final position may be lost.
- **Throttling with state.** Use refs for timers.
--- followups
r178, j129, r184, r93
--- tip
Give scroll as the example.

=== r180
--- mistakes
- **Missing cleanup on subscriptions.** They leak.
- **Async cleanup.** Not supported.
- **Cleanup that depends on stale values.** Capture what you need.
--- followups
r48, r72, r175, r174
--- tip
Name what to clean up.

=== r181
--- mistakes
- **Not using the updater form.** Fast clicks lose updates.
- **Over-engineering.** Keep it simple.
- **No reset or bounds.** Add them if asked.
--- followups
r81, r43, r15, r68
--- tip
Keep it small and clean.

=== r182
--- mistakes
- **Mutating the todos array.** Use immutable updates.
- **Index keys.** Deleting items breaks state.
- **No empty state.** Show a message.
--- followups
r15, r10, r59, r195
--- tip
Show add, toggle and delete immutably.

=== r183
--- mistakes
- **Race conditions.** Ignore stale results.
- **Fetching on every keystroke.** Debounce.
- **No loading or empty states.** Handle them.
--- followups
r178, r176, r67, r128
--- tip
Mention cancelling old requests.

=== r184
--- mistakes
- **Scroll listeners without throttling.** Use IntersectionObserver.
- **Loading duplicates.** Track pages.
- **No end state.** Stop when there's no more data.
--- followups
r185, r179, r196, j46
--- tip
Mention a sentinel element.

=== r185
--- mistakes
- **Page state not in the URL.** Users can't share pages.
- **Offset pagination on changing data.** Cursors are more stable.
- **No loading state.** Show progress.
--- followups
r184, r128, r136, r140
--- tip
Compare offset and cursor pagination.

=== r186
--- mistakes
- **Validating only on submit.** Give earlier feedback.
- **Inaccessible errors.** Link messages to fields.
- **Client-only validation.** Validate on the server too.
--- followups
r132, r134, r27, r25
--- tip
Mention accessible errors.

=== r187
--- mistakes
- **No focus trap or Escape key.** Keyboard users get stuck.
- **Not restoring focus.** Return focus to the trigger.
- **Scrolling the page behind.** Lock body scroll.
--- followups
r188, r189, r190, hc49
--- tip
Mention portals and the dialog element.

=== r188
--- mistakes
- **No keyboard support.** Arrow keys should move between tabs.
- **Missing ARIA roles.** Use tablist, tab and tabpanel.
- **Rendering all panels heavily.** Lazy render hidden panels if expensive.
--- followups
r168, r189, r187, r190
--- tip
Mention ARIA roles.

=== r189
--- mistakes
- **Buttons without aria-expanded.** Screen readers can't tell the state.
- **Div click handlers.** Use buttons.
- **Ignoring the details element.** It's accessible by default.
--- followups
r188, r168, r190, r187
--- tip
Mention the details element.

=== r190
--- mistakes
- **No outside-click or Escape handling.** Menus stay open.
- **No focus management.** Keyboard users lose their place.
- **Clipping by overflow.** Use portals.
--- followups
r187, r188, r189, r168
--- tip
Mention focus management.

=== r191
--- mistakes
- **Flash of the wrong theme.** Set it before paint.
- **Ignoring system preference.** Use `prefers-color-scheme`.
- **Not persisting the choice.** Save it.
--- followups
r195, n153, r107, hc94
--- tip
Use system preference plus override.

=== r192
--- mistakes
- **No error state.** Users wait forever.
- **No cancellation.** Late responses update unmounted components.
- **Layout shift.** Reserve space.
--- followups
r136, r139, r176, r194
--- tip
Show all three states.

=== r193
--- mistakes
- **Using it for async errors.** Boundaries catch render errors.
- **No reset.** Let users retry.
- **Not logging.** Report errors.
--- followups
r165, r138, r97, r4
--- tip
Show a class implementation.

=== r194
--- mistakes
- **No abort on unmount.** Late responses cause warnings.
- **Unstable URL dependency.** It refetches endlessly.
- **No error handling.** Return the error.
--- followups
r57, r176, r174, r140
--- tip
Return data, error and loading.

=== r195
--- mistakes
- **Reading storage during server render.** `localStorage` doesn't exist on the server.
- **Not handling JSON errors.** Corrupt values crash the app.
- **Not syncing across tabs.** Listen to the storage event.
--- followups
r57, r191, r80, j91
--- tip
Handle JSON errors.

=== r196
--- mistakes
- **Rendering thousands of rows.** Virtualise.
- **Index keys.** Use stable IDs.
- **Re-rendering every row on change.** Memoise rows.
--- followups
r32, r10, r56, r184
--- tip
Mention windowing.

=== r197
--- mistakes
- **Ignoring keyboard users.** Provide alternatives.
- **Reinventing it.** Libraries like dnd-kit handle edge cases.
- **No touch support.** Test on mobile.
--- followups
r196, r10, r188, r15
--- tip
Mention a library like dnd-kit.

=== r198
--- mistakes
- **Client-only checks.** Protect the server.
- **Tokens in localStorage.** Use httpOnly cookies.
- **No expiry handling.** Refresh or log out cleanly.
--- followups
r155, r124, r199, n111
--- tip
Describe the full flow.

=== r199
--- mistakes
- **Trusting the client for roles.** Check on the server.
- **Hard-coded role checks.** Centralise permissions.
- **Flash of forbidden UI.** Check before rendering.
--- followups
r124, r198, r155, n120
--- tip
Check roles on the server too.

=== r200
--- mistakes
- **Fetching everything in one component.** Split panels with their own loading states.
- **No error handling per panel.** One failure shouldn't blank the dashboard.
- **Ignoring performance with many charts.** Lazy load heavy charts.
--- followups
r192, r136, r97, r196
--- tip
Describe the component layout first.
