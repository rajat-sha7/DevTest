=== r1
--- mistakes
- **Calling React a framework.** It's a UI library; routing, data fetching and builds come from other tools or frameworks like Next.js.
- **Saying React updates the DOM directly on every change.** It re-renders components and then applies only the needed DOM changes.
--- followups
r2, r7, r3, r145
--- tip
Define it in one line, then mention components, declarative UI and one-way data flow.

=== r2
--- mistakes
- **Listing popularity as the main reason.** Lead with technical reasons: components, declarative rendering and a large ecosystem.
- **Ignoring trade-offs.** React alone needs extra choices for routing, data and builds.
--- followups
r1, r39, r145, r89
--- tip
Give one concrete benefit you've seen, such as reusing components across pages.

=== r3
--- mistakes
- **Making components too large.** Split them when they handle several unrelated jobs.
- **Calling components as functions.** Render them as `<Card />` so React can manage their state and hooks.
--- followups
r4, r12, r39, r40
--- tip
Describe a component as a function from props and state to UI.

=== r4
--- mistakes
- **Saying class components are deprecated.** They still work, but new code uses function components and hooks.
- **Forgetting error boundaries.** They still need a class component (or a library).
--- followups
r41, r20, r165, r42
--- tip
Explain why the community moved to functions: simpler code and logic reuse through hooks.

=== r5
--- mistakes
- **Using class and for.** JSX uses `className` and `htmlFor`.
- **Returning several siblings without a wrapper.** Use a Fragment.
- **Putting statements inside braces.** Only expressions work, so use ternaries or `&&`.
--- followups
r6, r23, r31, r152
--- tip
Say JSX is syntax that compiles to function calls, not HTML.

=== r6
--- mistakes
- **Thinking browsers run JSX.** A compiler turns it into `jsx()` calls first.
- **Forgetting the old React import rule changed.** The new JSX transform doesn't need `import React` in every file.
--- followups
r5, r7, r9, r38
--- tip
Write out what `<h1 className="x">Hi</h1>` compiles to.

=== r7
--- mistakes
- **Saying the Virtual DOM is always faster than the DOM.** Its value is predictable updates and a simple programming model, not raw speed.
- **Confusing it with the Shadow DOM.** Shadow DOM is a browser feature for style encapsulation.
--- followups
r8, r9, r10, r89
--- tip
Explain the cycle: render to a tree, compare with the previous tree, apply the differences.

=== r8
--- mistakes
- **Thinking React rebuilds the whole page.** It applies only the differences found during reconciliation.
--- followups
r9, r7, r68, r84
--- tip
Name the two phases: render (compute) and commit (apply to the DOM).

=== r9
--- mistakes
- **Changing element types needlessly.** Swapping a `div` for a `section` remounts the subtree and resets state.
- **Unstable keys in lists.** They make React recreate items.
--- followups
r10, r11, r7, r172
--- tip
Mention the two rules React uses: different types replace the tree, keys match list items.

=== r10
--- mistakes
- **Using array indexes as keys for changing lists.** State can attach to the wrong item after reorder or delete.
- **Random keys like Math.random().** Every render remounts every item.
--- followups
r11, r172, r9, r32
--- tip
Give the bug example: typing in an input, deleting an earlier row, and the text jumping.

=== r11
--- mistakes
- **Keys only unique globally.** They need to be unique among siblings, and stable.
--- followups
r10, r172, r9, r196
--- tip
Use a database ID as the default key.

=== r12
--- mistakes
- **Mutating props.** Props are read-only.
- **Passing new objects every render to memoised children.** It breaks memoisation.
--- followups
r13, r14, r19, r33
--- tip
Compare props to function arguments.

=== r13
--- mistakes
- **Copying props into state.** It goes stale when the prop changes.
- **Storing values that can be derived.** Compute them during render.
--- followups
r12, r14, r18, r19
--- tip
Answer with ownership: the parent owns props, the component owns state.

=== r14
--- mistakes
- **Keeping too much in state.** Only store what changes and can't be derived.
- **Mutating state objects.** Create new objects to trigger updates.
--- followups
r15, r16, r43, r13
--- tip
Mention state is a snapshot per render.

=== r15
--- mistakes
- **Mutating arrays with push.** Use spread or `map`/`filter` to make new arrays.
- **Using the current value for sequential updates.** Use the updater function.
--- followups
r81, r82, r16, rh1
--- tip
Show the updater form `setCount(c => c + 1)`.

=== r16
--- mistakes
- **Reading state right after setting it.** The value updates on the next render.
--- followups
r68, r86, r173, r81
--- tip
Explain batching and that state is a snapshot.

=== r17
--- mistakes
- **Expecting setState to replace the object.** In classes it merges; in hooks the setter replaces.
--- followups
r15, r16, r4, rh1
--- tip
Contrast class `setState` merging with hook setters.

=== r18
--- mistakes
- **Lifting state too high.** Keep it at the closest common parent.
--- followups
r19, r107, r13, r106
--- tip
Use two inputs that must stay in sync as the example.

=== r19
--- mistakes
- **Reaching for context for two levels of props.** Passing props a little is fine.
--- followups
r107, rh3, r39, r18
--- tip
Mention composition (passing components as children) as a fix before context.

=== r20
--- mistakes
- **Mapping every lifecycle method to useEffect one to one.** Effects synchronise with external systems instead.
--- followups
r21, r46, r45, r4
--- tip
Name mount, update and unmount, then link them to effects.

=== r21
--- mistakes
- **Fetching in componentWillMount.** That method is deprecated; use componentDidMount.
--- followups
r20, r46, r4, r165
--- tip
Mention which methods are still used and which are legacy.

=== r22
--- mistakes
- **Side effects in render.** Render must be pure.
--- followups
r74, r8, r24, r73
--- tip
Say render only describes UI.

=== r23
--- mistakes
- **Adding wrapper divs.** They can break CSS layouts like grid or tables.
- **Forgetting keys on fragments in lists.** Use `<Fragment key>`.
--- followups
r5, r32, r10, r3
--- tip
Show the short syntax and when you need the long form.

=== r24
--- mistakes
- **Thinking it runs in production.** It only adds checks in development.
--- followups
r87, r48, r73, r22
--- tip
Explain double rendering surfaces impure code.

=== r25
--- mistakes
- **Setting value without onChange.** The input becomes read-only.
- **Switching between controlled and uncontrolled.** Initialise with an empty string, not undefined.
--- followups
r26, r131, r27, r170
--- tip
Contrast with uncontrolled inputs in one sentence.

=== r26
--- mistakes
- **Using value instead of defaultValue.** Uncontrolled inputs use `defaultValue`.
--- followups
r25, r131, r50, r134
--- tip
Mention refs or form data to read the value.

=== r27
--- mistakes
- **Forgetting preventDefault.** Otherwise the page reloads on submit.
- **Re-rendering big forms on every keystroke.** Consider uncontrolled inputs or a form library.
--- followups
r25, r132, r134, rh12
--- tip
Mention React 19 form actions.

=== r28
--- mistakes
- **Calling the handler instead of passing it.** `onClick={handle()}` runs on render.
--- followups
r29, r82, r178, r83
--- tip
Show passing arguments with an arrow function.

=== r29
--- mistakes
- **Assuming events are pooled.** Pooling was removed in React 17.
--- followups
r28, r5, r8, r27
--- tip
Explain the cross-browser wrapper idea.

=== r30
--- mistakes
- **Mixing styles without a convention.** Pick one per codebase.
--- followups
r98, r96, r101, r3
--- tip
Note `React.lazy` needs a default export.

=== r31
--- mistakes
- **Using && with numbers.** `{count && <X/>}` renders `0` when count is zero.
--- followups
r32, r5, r139, r23
--- tip
Show ternary, `&&` and early return.

=== r32
--- mistakes
- **Missing keys.**
- **Rendering huge lists at once.** Use virtualisation for thousands of rows.
--- followups
r10, r196, r184, r185
--- tip
Mention `map` and stable keys.

=== r33
--- mistakes
- **Treating children as always an array.** It can be one element, text or nothing.
--- followups
r39, r168, r19, r23
--- tip
Use a Card or Layout component as the example.

=== r34
--- mistakes
- **Using defaultProps on function components.** Use default parameter values instead.
--- followups
r12, r35, r40, r3
--- tip
Show default values in destructuring.

=== r35
--- mistakes
- **Relying on PropTypes in new code.** TypeScript is the usual choice; PropTypes checks were removed from React 19.
--- followups
r34, r12, r156, r40
--- tip
Contrast runtime checks with compile-time types.

=== r36
--- mistakes
- **Not using the profiler.** It shows why and how long components render.
--- followups
r162, r163, r161, r164
--- tip
Mention inspecting props, state and hooks.

=== r37
--- mistakes
- **Starting new projects with it.** CRA is deprecated; use Vite or a framework.
--- followups
r38, r145, r96, r99
--- tip
Explain why the ecosystem moved on.

=== r38
--- mistakes
- **Exposing secrets in env vars.** `VITE_` variables are public.
--- followups
r37, r96, r99, r100
--- tip
Mention fast dev server and native ES modules.

=== r39
--- mistakes
- **Using inheritance for reuse.** React favours composition.
--- followups
r33, r168, r40, r166
--- tip
Show a layout that takes children and slots.

=== r40
--- mistakes
- **Too many props and flags.** Over-configurable components get hard to use; prefer composition.
--- followups
r39, r33, r168, r104
--- tip
Describe a small API with sensible defaults.

=== r41
--- mistakes
- **Calling hooks conditionally.**
- **Calling hooks outside components or custom hooks.**
--- followups
r58, r42, r57, rh1
--- tip
Name a few built-in hooks and what each is for.

=== r42
--- mistakes
- **Saying hooks are only shorter syntax.** The main gain is reusing stateful logic.
--- followups
r41, r57, r166, r167
--- tip
Name the problems they solved: wrapper hell, confusing `this`, split lifecycle logic.

=== r43
--- mistakes
- **Reading state right after setting it.**
- **Mutating objects in state.**
--- followups
rh1, r80, r81, r44
--- tip
Show the updater function.

=== r44
--- mistakes
- **One giant object for unrelated values.** Split state by what changes together.
--- followups
r43, r60, rh4, r14
--- tip
Explain when to group values.

=== r45
--- mistakes
- **Using effects for derived data.**
- **Missing dependencies.**
--- followups
rh2, r47, r48, r70
--- tip
Say effects synchronise with external systems.

=== r46
--- mistakes
- **Forcing lifecycle thinking.** Think in terms of syncing, not mount and update.
--- followups
r20, r45, r48, r47
--- tip
Map mount, update and unmount to effect patterns.

=== r47
--- mistakes
- **Leaving it empty while reading props.** The effect uses stale values.
- **Objects as dependencies.** New each render, so the effect always runs.
--- followups
r70, r71, r83, r45
--- tip
Explain the three forms: none, empty and listed.

=== r48
--- mistakes
- **Forgetting to clear timers or listeners.**
--- followups
r72, r175, r180, r45
--- tip
Mention cleanup runs before the next effect too.

=== r49
--- mistakes
- **No provider.** The default value is used silently.
--- followups
rh3, r107, r108, r19
--- tip
Mention the re-render cost.

=== r50
--- mistakes
- **Expecting re-renders from ref changes.**
--- followups
rh7, r51, r64, r63
--- tip
Name both uses: DOM access and mutable values.

=== r51
--- mistakes
- **Using refs for displayed values.**
--- followups
r50, rh7, r43, r84
--- tip
State: both persist, only state re-renders.

=== r52
--- mistakes
- **Memoising cheap work.**
--- followups
rh6, r54, r55, r94
--- tip
Name expensive work and stable references as reasons.

=== r53
--- mistakes
- **Using it without a memoised child.**
--- followups
rh5, r54, r56, r55
--- tip
Give the memo child example.

=== r54
--- mistakes
- **Thinking they're unrelated.** `useCallback(fn, deps)` equals `useMemo(() => fn, deps)`.
--- followups
r52, r53, r94, r83
--- tip
Show the equivalence.

=== r55
--- mistakes
- **Memoising everything by default.**
--- followups
r94, r93, r162, r79
--- tip
Say you'd profile first, and mention the React Compiler.

=== r56
--- mistakes
- **Passing new objects or functions as props.** Memo never hits.
--- followups
r53, r93, r83, r92
--- tip
Explain shallow prop comparison.

=== r57
--- mistakes
- **Not starting the name with use.** The linter and React rely on it.
- **Thinking hooks share state.** Each call has its own state.
--- followups
r77, r78, r169, r194
--- tip
Show a small custom hook you've written.

=== r58
--- mistakes
- **Hooks inside conditions or loops.**
--- followups
r75, r76, r41, r57
--- tip
Explain React relies on call order.

=== r59
--- mistakes
- **Mutating state in the reducer.**
--- followups
rh4, r60, r112, r113
--- tip
Mention reducers are pure.

=== r60
--- mistakes
- **Using a reducer for one boolean.**
--- followups
rh4, r59, r44, r120
--- tip
Frame the choice by update complexity.

=== r61
--- mistakes
- **Using it by default.** It blocks paint.
--- followups
rh8, r62, r45, r50
--- tip
Give the measure-then-position example.

=== r62
--- mistakes
- **Heavy work in layout effects.**
--- followups
rh8, r61, r45, r74
--- tip
Explain timing relative to paint.

=== r63
--- mistakes
- **Using it for data flow.**
--- followups
rh9, r64, r50, r51
--- tip
Give a focus or scroll example.

=== r64
--- mistakes
- **Using forwardRef in React 19 when not needed.** `ref` is now a regular prop for function components.
--- followups
r63, r50, rh9, r40
--- tip
Mention the React 19 change.

=== r65
--- mistakes
- **Using it for list keys.** Keys should come from data.
--- followups
r10, r144, r25, r40
--- tip
Use labels and aria attributes as the example.

=== r66
--- mistakes
- **Wrapping input state in a transition.** Inputs must update immediately.
--- followups
r67, r90, r89, rh14
--- tip
Use a slow filtered list as the example.

=== r67
--- mistakes
- **Using it instead of debouncing network requests.** It doesn't reduce requests.
--- followups
r66, r178, r90, r89
--- tip
Compare with useTransition.

=== r68
--- mistakes
- **Expecting each set call to render.**
--- followups
r86, r16, r81, r84
--- tip
Explain why batching improves performance.

=== r69
--- mistakes
- **Silencing the linter.**
--- followups
r47, r81, rh5, j10
--- tip
Show a timer reading old state and the fix.

=== r70
--- mistakes
- **Setting state that's a dependency without a condition.**
--- followups
r171, r47, r83, rh2
--- tip
List the three common causes.

=== r71
--- mistakes
- **Disabling the warning.** Fix the code instead.
--- followups
r47, r69, r70, rh5
--- tip
Explain why the rule exists.

=== r72
--- mistakes
- **Async cleanup functions.** Cleanup must be synchronous.
--- followups
r48, r175, r180, r176
--- tip
Name what needs cleanup.

=== r73
--- mistakes
- **Side effects during render.**
--- followups
r45, r22, r24, r72
--- tip
Give examples of side effects.

=== r74
--- mistakes
- **Thinking render updates the DOM.** Commit does.
--- followups
r8, r84, r85, r22
--- tip
Name trigger, render and commit.

=== r75
--- mistakes
- **Early returns before hooks.**
--- followups
r58, r76, r41, r57
--- tip
Explain hooks are stored by position.

=== r76
--- mistakes
- **Wrapping hooks in if statements.** Put the condition inside the hook.
--- followups
r75, r58, r45, r57
--- tip
Show the fixed version.

=== r77
--- mistakes
- **Returning JSX from a hook.** Hooks return values and functions.
--- followups
r57, r194, r195, r169
--- tip
Walk through a useFetch or useToggle.

=== r78
--- mistakes
- **Expecting hooks to share state.**
--- followups
r57, r77, r107, r169
--- tip
Contrast with context.

=== r79
--- mistakes
- **Optimising without measuring.**
--- followups
r55, r93, r162, r94
--- tip
Describe your profiling workflow.

=== r80
--- mistakes
- **Passing a call instead of a function.**
--- followups
r43, rh1, r81, r52
--- tip
Show both forms.

=== r81
--- mistakes
- **Using the current value in loops.**
--- followups
r82, r15, r69, r16
--- tip
Show the counter example.

=== r82
--- mistakes
- **Thinking it's only for counters.**
--- followups
r81, r15, r69, r68
--- tip
Explain when the next state depends on the previous.

=== r83
--- mistakes
- **Assuming equal objects are the same.**
--- followups
r56, r54, r47, j6
--- tip
Explain reference comparison.

=== r84
--- mistakes
- **Thinking re-render means DOM update.**
--- followups
r85, r92, r74, r163
--- tip
Separate render from commit.

=== r85
--- mistakes
- **Thinking prop changes alone trigger renders.** A parent rendering does.
--- followups
r84, r92, r93, r56
--- tip
List the triggers.

=== r86
--- mistakes
- **Expecting old behaviour in timeouts.** Since React 18 updates in timeouts are batched.
--- followups
r68, r89, r16, r90
--- tip
Mention automatic batching.

=== r87
--- mistakes
- **Removing Strict Mode to hide bugs.**
--- followups
r24, r48, r73, r22
--- tip
Say it reveals impure code.

=== r88
--- mistakes
- **Reading external stores directly during render.** Use `useSyncExternalStore`.
--- followups
r89, r118, r106, r66
--- tip
Explain tearing in concurrent rendering.

=== r89
--- mistakes
- **Thinking it's multi-threaded.** It's interruptible, still on one thread.
--- followups
r66, r90, r97, r88
--- tip
Name the features it enables.

=== r90
--- mistakes
- **Using transitions for urgent updates.**
--- followups
r66, r67, r89, rh14
--- tip
Give urgent and non-urgent examples.

=== r91
--- mistakes
- **Starting with memo.** Fix architecture and state placement first.
--- followups
r92, r93, r162, r96
--- tip
List techniques by impact.

=== r92
--- mistakes
- **State too high in the tree.**
--- followups
r93, r85, r56, r163
--- tip
Name common causes.

=== r93
--- mistakes
- **Memo without stable props.**
--- followups
r92, r56, r94, r79
--- tip
Mention moving state down.

=== r94
--- mistakes
- **Memoising everything.**
--- followups
r52, r53, r56, r55
--- tip
Name the three tools.

=== r95
--- mistakes
- **Lazy loading above-the-fold content.**
--- followups
r96, r98, r97, r125
--- tip
Give route-level splitting as the example.

=== r96
--- mistakes
- **Splitting tiny components.**
--- followups
r95, r98, r99, r100
--- tip
Mention dynamic `import()`.

=== r97
--- mistakes
- **No error boundary.**
--- followups
r98, rh11, r150, r89
--- tip
Explain fallbacks.

=== r98
--- mistakes
- **Named exports without wrapping.** It needs a default export.
--- followups
r97, r96, r95, r125
--- tip
Show lazy with Suspense.

=== r99
--- mistakes
- **Not measuring.**
--- followups
r100, r96, r37, r38
--- tip
Mention analysers.

=== r100
--- mistakes
- **CommonJS imports.** They block tree shaking.
--- followups
r99, r96, r38, n134
--- tip
Explain ES modules.

=== r101
--- mistakes
- **Deep nesting by type only.** Group by feature.
--- followups
r105, r104, r102, r103
--- tip
Describe a feature-based structure.

=== r102
--- mistakes
- **Strict splits everywhere.** Hooks often replace containers.
--- followups
r103, r39, r57, r101
--- tip
Explain the idea and the hooks-era view.

=== r103
--- mistakes
- **Creating wrappers just for the pattern.**
--- followups
r102, r57, r39, r169
--- tip
Mention custom hooks as the modern alternative.

=== r104
--- mistakes
- **Over-applying the levels.**
--- followups
r101, r40, r39, r105
--- tip
Name the levels briefly.

=== r105
--- mistakes
- **Premature abstraction.**
--- followups
r101, r120, r104, r159
--- tip
Talk about boundaries and ownership.

=== r106
--- mistakes
- **Putting server data in global state.** Use a data library.
--- followups
r107, r109, r118, r120
--- tip
Separate UI, server and URL state.

=== r107
--- mistakes
- **One context for everything.**
--- followups
rh3, r108, r49, r19
--- tip
Mention splitting contexts.

=== r108
--- mistakes
- **Treating them as equivalent.** Context passes values; Redux manages state with tools.
--- followups
r107, r109, r118, r120
--- tip
Give a use case for each.

=== r109
--- mistakes
- **Using Redux for every app.**
--- followups
r110, r111, r112, r108
--- tip
Explain the one-way flow.

=== r110
--- mistakes
- **Hand-writing old Redux boilerplate.**
--- followups
r109, r116, r112, r140
--- tip
Mention createSlice and RTK Query.

=== r111
--- mistakes
- **Multiple stores.**
--- followups
r109, r112, r113, r114
--- tip
Explain the single source of truth.

=== r112
--- mistakes
- **Side effects in reducers.**
--- followups
r59, r113, r114, r111
--- tip
Stress purity.

=== r113
--- mistakes
- **Vague action names.** Name them after events.
--- followups
r112, r114, r111, r115
--- tip
Show an action object.

=== r114
--- mistakes
- **Dispatching inside reducers.**
--- followups
r113, r112, r115, r116
--- tip
Explain the flow.

=== r115
--- mistakes
- **Heavy logic in middleware.**
--- followups
r116, r117, r114, r109
--- tip
Give logging as an example.

=== r116
--- mistakes
- **Fat thunks with business logic everywhere.**
--- followups
r115, r117, r110, r174
--- tip
Show async dispatch.

=== r117
--- mistakes
- **Using sagas for simple async.**
--- followups
r116, r115, r109, j151
--- tip
Mention generators.

=== r118
--- mistakes
- **Selecting the whole store.** Select slices to avoid re-renders.
--- followups
r109, r120, r106, r88
--- tip
Explain why it's lightweight.

=== r119
--- mistakes
- **Choosing it for new projects without checking status.** Recoil is no longer maintained.
--- followups
r118, r120, r106, r107
--- tip
Mention atoms and alternatives like Jotai.

=== r120
--- mistakes
- **One tool for every kind of state.**
--- followups
r106, r108, r118, r140
--- tip
Map state types to tools.

=== r121
--- mistakes
- **Using anchor tags for internal links.** Use `Link`.
--- followups
r122, r123, r124, r129
--- tip
Mention data routers.

=== r122
--- mistakes
- **Not validating params.**
--- followups
r127, r130, r121, r123
--- tip
Show a `:id` route.

=== r123
--- mistakes
- **Forgetting Outlet.**
--- followups
r121, r122, r125, r124
--- tip
Describe layout routes.

=== r124
--- mistakes
- **Only hiding routes on the client.** Protect the API too.
--- followups
r155, r199, r198, r121
--- tip
Show a wrapper route.

=== r125
--- mistakes
- **No fallback.**
--- followups
r95, r98, r97, r121
--- tip
Show lazy routes.

=== r126
--- mistakes
- **Using window.location.** It reloads the app.
--- followups
r129, r121, r128, r130
--- tip
Name Link and useNavigate.

=== r127
--- mistakes
- **Treating params as numbers.** They're strings.
--- followups
r130, r122, r128, r121
--- tip
Mention parsing.

=== r128
--- mistakes
- **Storing filters only in state.** Put shareable filters in the URL.
--- followups
r127, r126, r185, r183
--- tip
Mention `useSearchParams`.

=== r129
--- mistakes
- **Navigating during render.**
--- followups
r126, r130, r124, r198
--- tip
Show navigate after submit.

=== r130
--- mistakes
- **Not handling missing params.**
--- followups
r127, r122, r129, r121
--- tip
Show reading an id.

=== r131
--- mistakes
- **Controlled inputs in huge forms without care.**
--- followups
r25, r26, r134, r135
--- tip
Compare control versus performance.

=== r132
--- mistakes
- **Validating only on the client.**
--- followups
r186, r134, r133, r27
--- tip
Mention schema validation.

=== r133
--- mistakes
- **Choosing it for new projects without comparing.**
--- followups
r134, r132, r131, r27
--- tip
Compare with React Hook Form.

=== r134
--- mistakes
- **Mixing controlled components without Controller.**
--- followups
r133, r132, r131, r135
--- tip
Mention uncontrolled inputs.

=== r135
--- mistakes
- **Re-rendering the whole form per keystroke.**
--- followups
r134, r131, r93, r178
--- tip
Name isolation and uncontrolled inputs.

=== r136
--- mistakes
- **No error or loading states.**
--- followups
r176, r139, r138, r140
--- tip
Mention data libraries.

=== r137
--- mistakes
- **Assuming fetch rejects on 404.** It only rejects on network errors.
--- followups
r136, r138, j78, r160
--- tip
Compare features.

=== r138
--- mistakes
- **Showing raw errors.**
--- followups
r165, r139, r137, r174
--- tip
Describe user-friendly messages.

=== r139
--- mistakes
- **Spinners for everything.** Use skeletons.
--- followups
r136, r97, r192, r31
--- tip
Mention Suspense.

=== r140
--- mistakes
- **No invalidation plan.**
--- followups
r177, r136, r110, r120
--- tip
Explain stale-while-revalidate.

=== r141
--- mistakes
- **Thinking SSR removes client JS.**
--- followups
r142, r143, r144, n3
--- tip
Compare first load and SEO.

=== r142
--- mistakes
- **CSR for SEO-critical pages.**
--- followups
r141, r143, r144, r145
--- tip
Explain trade-offs.

=== r143
--- mistakes
- **SSG for per-user data.**
--- followups
r141, r142, n40, n36
--- tip
Mention ISR.

=== r144
--- mistakes
- **Mismatched server and client output.**
--- followups
n80, r141, n79, r65
--- tip
Explain hydration errors.

=== r145
--- mistakes
- **Calling it a different library.** It's a React framework.
--- followups
r146, n1, r147, r141
--- tip
Name main features.

=== r146
--- mistakes
- **Using it for simple SPAs that don't need a server.**
--- followups
r145, n2, n3, r141
--- tip
Tie benefits to needs.

=== r147
--- mistakes
- **Using state in them.**
--- followups
r148, n61, n62, n72
--- tip
Explain less client JS.

=== r148
--- mistakes
- **Making whole pages client.**
--- followups
r147, n63, n62, n67
--- tip
Push "use client" down.

=== r149
--- mistakes
- **Edge for database-heavy pages.**
--- followups
n179, n97, r150, r141
--- tip
Explain latency trade-offs.

=== r150
--- mistakes
- **One big boundary.**
--- followups
r97, n58, n57, r141
--- tip
Describe progressive HTML.

=== r151
--- mistakes
- **Using dangerouslySetInnerHTML with user input.**
--- followups
r152, r153, r155, j131
--- tip
Name the escape hatches.

=== r152
--- mistakes
- **Trusting href values.** `javascript:` URLs can still run.
--- followups
r151, r153, r5, j131
--- tip
Explain automatic escaping.

=== r153
--- mistakes
- **Writing your own sanitiser.** Use DOMPurify.
--- followups
r151, r152, j133, r155
--- tip
Mention allowlists.

=== r154
--- mistakes
- **Fixing CORS in React code.** It's a server setting.
--- followups
n93, r155, r137, j99
--- tip
Explain the browser's role.

=== r155
--- mistakes
- **Tokens in localStorage.**
--- followups
r198, r124, r199, n111
--- tip
Prefer httpOnly cookies.

=== r156
--- mistakes
- **Testing implementation details.**
--- followups
r157, r158, r159, r160
--- tip
Describe a testing strategy.

=== r157
--- mistakes
- **Snapshot tests for everything.**
--- followups
r158, r156, r160, r159
--- tip
Mention Vitest as an alternative.

=== r158
--- mistakes
- **Querying by class name.** Query by role and label.
--- followups
r157, r156, r159, r160
--- tip
Name user-centric queries.

=== r159
--- mistakes
- **Only unit tests.**
--- followups
r156, r158, r160, n183
--- tip
Give examples of each.

=== r160
--- mistakes
- **Mocking fetch per test by hand.** Use MSW.
--- followups
r159, r157, r158, r176
--- tip
Mention network-level mocking.

=== r161
--- mistakes
- **Only console.log.**
--- followups
r162, r163, r36, r164
--- tip
Describe tools you use.

=== r162
--- mistakes
- **Profiling dev builds for numbers.** Use a profiling build.
--- followups
r163, r164, r36, r93
--- tip
Explain flame charts.

=== r163
--- mistakes
- **Guessing instead of profiling.**
--- followups
r162, r85, r92, r93
--- tip
Mention "why did this render".

=== r164
--- mistakes
- **Optimising before measuring.**
--- followups
r162, r163, r91, r99
--- tip
Describe your steps.

=== r165
--- mistakes
- **Expecting them to catch event handler errors.**
--- followups
r193, r138, r97, r4
--- tip
List what they don't catch.

=== r166
--- mistakes
- **Wrapper hell.**
--- followups
r167, r57, r42, r39
--- tip
Mention hooks replaced most HOCs.

=== r167
--- mistakes
- **Deep nesting.**
--- followups
r166, r57, r168, r39
--- tip
Compare with hooks.

=== r168
--- mistakes
- **Fragile child checks.** Use context.
--- followups
r188, r189, r39, r107
--- tip
Give Tabs as the example.

=== r169
--- mistakes
- **Hooks that do too much.**
--- followups
r57, r77, r194, r195
--- tip
Show one focused hook.

=== r170
--- mistakes
- **Supporting both modes poorly.**
--- followups
r25, r131, r168, r40
--- tip
Explain value plus onChange.

=== r171
--- mistakes
- **Setting state in render.**
--- followups
r70, r84, r85, r47
--- tip
List causes.

=== r172
--- mistakes
- **Index keys on reorderable lists.**
--- followups
r10, r11, r9, r196
--- tip
Show the bug.

=== r173
--- mistakes
- **Reading state immediately.**
--- followups
r16, r81, r68, r15
--- tip
Explain snapshots.

=== r174
--- mistakes
- **Setting state after unmount.**
--- followups
r176, r175, r177, r72
--- tip
Mention AbortController.

=== r175
--- mistakes
- **Forgetting cleanup.**
--- followups
r48, r72, r180, j103
--- tip
List sources.

=== r176
--- mistakes
- **Ignoring stale responses.**
--- followups
r174, r183, r48, r140
--- tip
Show an ignore flag.

=== r177
--- mistakes
- **No refetch on focus or mutation.**
--- followups
r140, r176, r69, r120
--- tip
Mention invalidation.

=== r178
--- mistakes
- **Recreating the debounced function every render.**
--- followups
r183, r179, j129, r67
--- tip
Show useMemo or a hook.

=== r179
--- mistakes
- **Throttling where debounce fits.**
--- followups
r178, j129, r184, r93
--- tip
Give scroll as the example.

=== r180
--- mistakes
- **Missing cleanup on subscriptions.**
--- followups
r48, r72, r175, r174
--- tip
Name what to clean up.

=== r181
--- mistakes
- **Not using the updater form.**
--- followups
r81, r43, r15, r68
--- tip
Keep it small and clean.

=== r182
--- mistakes
- **Mutating the todos array.**
--- followups
r15, r10, r59, r195
--- tip
Show add, toggle and delete immutably.

=== r183
--- mistakes
- **Race conditions.**
--- followups
r178, r176, r67, r128
--- tip
Mention cancelling old requests.

=== r184
--- mistakes
- **Scroll listeners without throttling.** Use IntersectionObserver.
--- followups
r185, r179, r196, j46
--- tip
Mention a sentinel element.

=== r185
--- mistakes
- **Page state not in the URL.**
--- followups
r184, r128, r136, r140
--- tip
Compare offset and cursor pagination.

=== r186
--- mistakes
- **Validating only on submit.**
--- followups
r132, r134, r27, r25
--- tip
Mention accessible errors.

=== r187
--- mistakes
- **No focus trap or Escape key.**
--- followups
r188, r189, r190, hc49
--- tip
Mention portals and the dialog element.

=== r188
--- mistakes
- **No keyboard support.**
--- followups
r168, r189, r187, r190
--- tip
Mention ARIA roles.

=== r189
--- mistakes
- **Buttons without aria-expanded.**
--- followups
r188, r168, r190, r187
--- tip
Mention the details element.

=== r190
--- mistakes
- **No outside-click or Escape handling.**
--- followups
r187, r188, r189, r168
--- tip
Mention focus management.

=== r191
--- mistakes
- **Flash of wrong theme.**
--- followups
r195, n153, r107, hc94
--- tip
Use system preference plus override.

=== r192
--- mistakes
- **No error state.**
--- followups
r136, r139, r176, r194
--- tip
Show all three states.

=== r193
--- mistakes
- **Using it for async errors.**
--- followups
r165, r138, r97, r4
--- tip
Show a class implementation.

=== r194
--- mistakes
- **No abort on unmount.**
--- followups
r57, r176, r174, r140
--- tip
Return data, error and loading.

=== r195
--- mistakes
- **Reading storage during render on the server.**
--- followups
r57, r191, r80, j91
--- tip
Handle JSON errors.

=== r196
--- mistakes
- **Rendering thousands of rows.** Virtualise.
--- followups
r32, r10, r56, r184
--- tip
Mention windowing.

=== r197
--- mistakes
- **Ignoring keyboard users.**
--- followups
r196, r10, r188, r15
--- tip
Mention a library like dnd-kit.

=== r198
--- mistakes
- **Client-only checks.**
--- followups
r155, r124, r199, n111
--- tip
Describe the full flow.

=== r199
--- mistakes
- **Trusting the client for roles.**
--- followups
r124, r198, r155, n120
--- tip
Check roles on the server too.

=== r200
--- mistakes
- **Fetching everything on one component.** Split into panels with their own loading.
--- followups
r192, r136, r97, r196
--- tip
Describe the component layout first.
