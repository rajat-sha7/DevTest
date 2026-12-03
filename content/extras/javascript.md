=== j1
--- mistakes
- **Confusing JavaScript with Java.** They're unrelated languages with different type systems and runtimes.
- **Saying it only runs in browsers.** It also runs on servers through Node.js, Deno and Bun.
- **Calling it purely interpreted.** Modern engines compile hot code just in time.
--- followups
j39, j43, j4, j136
--- tip
Mention single-threaded with an event loop, dynamic typing and first-class functions.

=== j2
--- mistakes
- **Thinking const makes objects immutable.** It only blocks reassignment; contents can still change.
- **Using var in new code.** It's function-scoped and hoisted, which causes loop bugs.
- **Redeclaring with let in the same scope.** It throws a SyntaxError.
--- followups
j3, j147, j12, j149
--- tip
Show the classic `for` loop with `setTimeout` and how `let` fixes it.

=== j3
--- mistakes
- **Saying let and const aren't hoisted.** They are, but sit in the temporal dead zone until declared.
- **Calling function expressions before definition.** Only declarations are fully hoisted.
- **Relying on hoisting for readability.** Declare things before using them.
--- followups
j147, j2, j41, j7
--- tip
Contrast `var` (undefined), `let`/`const` (ReferenceError) and function declarations (usable).

=== j4
--- mistakes
- **Forgetting BigInt and Symbol.** There are seven primitive types plus objects.
- **Calling arrays a separate type.** Arrays are objects.
- **Thinking primitives are passed by reference.** They're copied by value.
--- followups
j5, j17, j106, j107
--- tip
List primitives versus objects and how they're copied.

=== j5
--- mistakes
- **Trusting typeof null.** It returns "object", a long-standing quirk.
- **Using typeof for arrays.** Use `Array.isArray`.
- **Forgetting functions return "function".** Even though they're objects.
--- followups
j4, j17, j16, j34
--- tip
Mention the null and array cases.

=== j6
--- mistakes
- **Using == with mixed types.** Coercion rules surprise people.
- **Comparing NaN with ===.** It's never equal to itself; use `Number.isNaN`.
- **Comparing objects by value with ===.** It compares references.
--- followups
j34, j35, j16, j17
--- tip
Default to `===` and explain the one common exception (`x == null`).

=== j7
--- mistakes
- **Forgetting functions are objects.** They can have properties and be passed around.
- **Mixing up parameters and arguments.** Parameters are names; arguments are values passed in.
- **Returning nothing by accident.** Without `return`, a function returns undefined.
--- followups
j8, j9, j114, j10
--- tip
Mention declarations, expressions and arrow functions.

=== j8
--- mistakes
- **Using arrow functions as methods that need this.** They don't have their own `this`.
- **Using them as constructors.** They can't be called with `new`.
- **Expecting an arguments object.** Arrow functions don't have one; use rest parameters.
--- followups
j15, j56, j7, j22
--- tip
Explain lexical `this` with an example.

=== j9
--- mistakes
- **Deep nesting.** Use promises or async/await instead.
- **Calling a callback more than once.** Guard against double calls.
- **Ignoring the error-first convention in Node.** Check the error argument first.
--- followups
j119, j71, j114, j43
--- tip
Give sync and async callback examples.

=== j10
--- mistakes
- **Loops with var capturing one shared variable.** All callbacks see the final value.
- **Holding large objects in closures longer than needed.** It keeps memory alive.
- **Thinking closures copy values.** They keep references to variables.
--- followups
j11, j115, j47, j103
--- tip
Use a counter factory as the example.

=== j11
--- mistakes
- **Accidental globals.** Assigning undeclared variables creates globals outside strict mode.
- **Shadowing without noticing.** Inner variables hide outer ones.
- **Confusing scope with this.** Scope is lexical; `this` depends on the call.
--- followups
j12, j13, j14, j10
--- tip
Name global, function and block scope.

=== j12
--- mistakes
- **Expecting var to be block-scoped.** It ignores blocks.
- **Using variables outside their block.** let and const end with the block.
- **Forgetting switch cases share one block.** Wrap cases in braces.
--- followups
j2, j11, j147, j10
--- tip
Show an if block with let and var.

=== j13
--- mistakes
- **Putting many values in the global scope.** Use modules.
- **Relying on window properties.** Modules don't add to `window`.
- **Name collisions between scripts.** Globals clash.
--- followups
j11, j136, j124, j33
--- tip
Mention globalThis.

=== j14
--- mistakes
- **Shadowing outer variables by accident.** Use distinct names.
- **Expecting locals to persist between calls.** They're recreated each call unless captured.
- **Mutating outer variables from inside.** It makes code hard to follow.
--- followups
j11, j12, j10, j41
--- tip
Explain the scope chain lookup.

=== j15
--- mistakes
- **Losing this when passing methods as callbacks.** Bind them or use arrow functions.
- **Expecting arrow functions to take this from the caller.** They use the surrounding scope.
- **Forgetting strict mode changes the default.** Plain calls get `undefined`.
--- followups
j56, j57, j8, j58
--- tip
List the four binding rules.

=== j16
--- mistakes
- **Using global isNaN on strings.** `isNaN("abc")` is true; use `Number.isNaN`.
- **Comparing with NaN.** `x === NaN` is always false.
- **Not checking parse results.** `parseInt("abc")` returns NaN silently.
--- followups
j6, j5, j34, j4
--- tip
Mention NaN !== NaN.

=== j17
--- mistakes
- **Treating them the same everywhere.** JSON drops undefined but keeps null.
- **typeof null confusion.** It returns "object".
- **Defaults and null.** Default parameters don't apply to null.
--- followups
j38, j6, j5, j37
--- tip
Explain intent: undefined is "not set", null is "set to nothing".

=== j18
--- mistakes
- **Building HTML with user input.** It opens XSS holes.
- **Using concatenation for multi-line strings.** Templates handle it.
- **Forgetting tagged templates exist.** They power libraries like styled-components.
--- followups
j131, j19, j21, j4
--- tip
Mention tagged templates.

=== j19
--- mistakes
- **Destructuring undefined.** It throws; add defaults.
- **Renaming syntax confusion.** `{ a: b }` renames a to b.
- **Deep destructuring that hides missing data.** Keep it shallow.
--- followups
j20, j21, j22, j37
--- tip
Show object and array forms.

=== j20
--- mistakes
- **Expecting defaults for null.** Defaults only apply to undefined.
- **Mutable defaults shared between calls.** Default expressions run each call, so this is safe, unlike Python.
- **Defaults depending on later parameters.** They can only use earlier ones.
--- followups
j19, j38, j17, j22
--- tip
Show defaults with destructuring.

=== j21
--- mistakes
- **Thinking spread deep-copies.** It's shallow.
- **Spreading huge arrays into function calls.** It can overflow the stack.
- **Order mistakes in object spread.** Later properties win.
--- followups
j59, j60, j22, j40
--- tip
Show copying arrays and objects.

=== j22
--- mistakes
- **Putting rest params in the middle.** They must be last.
- **Confusing rest with spread.** Rest collects; spread expands.
- **Using arguments instead.** Rest parameters are real arrays.
--- followups
j21, j19, j8, j7
--- tip
Contrast with spread.

=== j23
--- mistakes
- **Mutating arrays shared across code.** Copy before changing.
- **Using delete on arrays.** It leaves holes.
- **Checking emptiness with if (arr).** Empty arrays are truthy; check length.
--- followups
j25, j26, j62, j67
--- tip
Name mutating and non-mutating methods.

=== j24
--- mistakes
- **Using objects as maps with any key.** Use Map for dynamic keys.
- **Expecting key order for numbers.** Integer keys are sorted first.
- **Comparing objects with ===.** It compares references.
--- followups
j51, j59, j149, j104
--- tip
Compare objects and Map.

=== j25
--- mistakes
- **Using for...in on arrays.** It iterates keys, including inherited ones.
- **Breaking out of forEach.** You can't; use for...of.
- **Modifying arrays while looping.** It skips or repeats items.
--- followups
j26, j29, j152, j30
--- tip
Compare for, for...of and forEach.

=== j26
--- mistakes
- **Using map without returning.** You get undefined values.
- **Using map for side effects.** Use forEach.
- **Passing parseInt directly.** `["1","2"].map(parseInt)` gives odd results because of the index argument.
--- followups
j30, j27, j28, j169
--- tip
Say map returns a new array of the same length.

=== j27
--- mistakes
- **Using filter to find one item.** Use find.
- **Returning non-boolean values carelessly.** Truthy values count as true.
- **Chaining many passes on big arrays.** Combine when performance matters.
--- followups
j61, j26, j28, j170
--- tip
Show chaining with map.

=== j28
--- mistakes
- **No initial value.** It throws on empty arrays.
- **Using reduce for everything.** Simpler methods are clearer.
- **Mutating the accumulator in shared objects.** Start with a fresh value.
--- followups
j26, j27, j171, j179
--- tip
Use summing and grouping examples.

=== j29
--- mistakes
- **Using await inside forEach.** It doesn't wait.
- **Expecting a return value.** forEach returns undefined.
- **Trying to break early.** Use for...of or some.
--- followups
j30, j25, j73, j26
--- tip
Use for...of for async loops.

=== j30
--- mistakes
- **Using map for side effects.** It creates an unused array.
- **Chaining after forEach.** It returns undefined.
- **Choosing by habit.** Choose by whether you need a new array.
--- followups
j26, j29, j25, j111
--- tip
Answer by return value.

=== j31
--- mistakes
- **Comments or trailing commas.** JSON doesn't allow them.
- **Single quotes.** JSON needs double quotes.
- **Thinking JSON is a JavaScript object.** It's a string format.
--- followups
j32, j17, j60, j92
--- tip
Name the supported types.

=== j32
--- mistakes
- **Deep cloning with JSON.** It drops dates, undefined and functions.
- **Parsing without try/catch.** Invalid JSON throws.
- **Circular structures.** stringify throws on them.
--- followups
j31, j60, j166, j17
--- tip
Mention structuredClone.

=== j33
--- mistakes
- **Thinking modules need "use strict".** Modules and classes are strict automatically.
- **Adding it mid-file.** It must be at the top.
- **Expecting old code to keep working.** Strict mode turns silent errors into exceptions.
--- followups
j15, j11, j136, j149
--- tip
List what it changes.

=== j34
--- mistakes
- **Relying on implicit coercion.** Convert explicitly.
- **"5" + 1 surprises.** Plus with a string concatenates.
- **Comparisons with mixed types.** Use ===.
--- followups
j6, j35, j16, j39
--- tip
Give `"5" + 1` and `"5" - 1`.

=== j35
--- mistakes
- **Forgetting 0 and "" are falsy.** Valid values get treated as missing.
- **Assuming empty arrays are falsy.** They're truthy.
- **Using truthiness for numbers that can be 0.** Check explicitly.
--- followups
j36, j38, j34, j6
--- tip
List the falsy values.

=== j36
--- mistakes
- **Using || for defaults when 0 is valid.** Use ??.
- **Side effects in short-circuit expressions.** They're hard to read.
- **Forgetting the return value.** It returns an operand, not always a boolean.
--- followups
j38, j139, j35, j37
--- tip
Show both operators.

=== j37
--- mistakes
- **Hiding real bugs.** Use it only where null is expected.
- **Assigning with it.** `a?.b = 1` isn't allowed.
- **Overusing it on required data.** Fail loudly instead.
--- followups
j38, j138, j17, j19
--- tip
Show method calls too.

=== j38
--- mistakes
- **Mixing ?? and || without parentheses.** It's a syntax error.
- **Using it when "" should fall back.** ?? keeps empty strings.
- **Old environments.** Transpile if you support them.
--- followups
j139, j36, j37, j17
--- tip
Contrast with ||.

=== j39
--- mistakes
- **Assuming variables keep a type.** They can change.
- **No runtime checks on input.** Validate data from outside.
- **Thinking TypeScript checks at runtime.** Types disappear after compiling.
--- followups
j4, j34, j5, j1
--- tip
Mention TypeScript.

=== j40
--- mistakes
- **Thinking const gives immutability.** It doesn't freeze contents.
- **Shallow copies for nested updates.** Copy each level.
- **Mutating function arguments.** Callers see the change.
--- followups
j113, j149, j60, j2
--- tip
Explain why React relies on it.

=== j41
--- mistakes
- **Mixing up execution context and scope.** Scope is part of the context.
- **Forgetting the creation phase.** That's when hoisting happens.
- **Thinking this is set by where code is written.** It's set by how functions are called, except arrows.
--- followups
j42, j3, j15, j11
--- tip
Name creation and execution phases.

=== j42
--- mistakes
- **Deep recursion without a base case.** It overflows the stack.
- **Assuming async callbacks stay on the stack.** They run later from queues.
- **Reading stack traces bottom-up.** The top frame is the current call.
--- followups
j43, j41, j50, j101
--- tip
Walk through nested calls.

=== j43
--- mistakes
- **Thinking setTimeout 0 runs immediately.** It waits for the stack and microtasks.
- **Long synchronous work.** It blocks rendering and input.
- **Thinking JS runs tasks in parallel.** The main thread runs one at a time.
--- followups
j44, j101, j118, j42
--- tip
Walk through a small output puzzle.

=== j44
--- mistakes
- **Ordering promises after timers.** Microtasks run first.
- **Endless microtasks.** They block rendering.
- **Forgetting queueMicrotask.** It schedules a microtask directly.
--- followups
j43, j118, j117, j101
--- tip
Name examples of each.

=== j45
--- mistakes
- **Creating a new debounced function on every call.** The timer resets each time.
- **Losing this and arguments.** Forward them.
- **No cancel method.** Clean up on unmount.
--- followups
j167, j46, j129, j10
--- tip
Use search input as the example.

=== j46
--- mistakes
- **Throttling where debounce fits.** Choose by use case.
- **Losing the final call.** Add trailing execution.
- **Throttling with long delays for UI feedback.** It feels laggy.
--- followups
j168, j45, j129, j10
--- tip
Use scroll as the example.

=== j47
--- mistakes
- **Confusing it with partial application.** Currying makes one-argument functions.
- **Currying everything.** It can hurt readability.
- **Ignoring arity.** Variadic functions are hard to curry.
--- followups
j110, j187, j48, j10
--- tip
Show add(1)(2)(3).

=== j48
--- mistakes
- **Composing in the wrong order.** compose runs right to left.
- **Functions with mismatched inputs.** Each output must fit the next input.
- **Debugging long chains.** Add tap functions.
--- followups
j188, j114, j47, j111
--- tip
Compare compose and pipe.

=== j49
--- mistakes
- **Missing semicolons before it.** It can join with the previous line.
- **Using it in modern modules.** Modules already have their own scope.
- **Forgetting async IIFEs.** They're useful for top-level await in scripts.
--- followups
j124, j10, j13, j136
--- tip
Mention modules replaced most uses.

=== j50
--- mistakes
- **No base case.** It recurses forever.
- **Deep recursion on large inputs.** Stack overflow.
- **Repeated work.** Memoise overlapping subproblems.
--- followups
j42, j176, j175, j165
--- tip
Mention memoisation for repeated work.

=== j51
--- mistakes
- **Modifying built-in prototypes.** It breaks other code.
- **Confusing __proto__ and prototype.** One is the link; the other is used for new instances.
- **Adding methods inside constructors.** Each instance gets a copy.
--- followups
j52, j53, j55, j54
--- tip
Distinguish `__proto__` and `prototype`.

=== j52
--- mistakes
- **Long chains.** Lookups slow down.
- **Shadowing inherited properties by accident.** Assignments create own properties.
- **for...in including inherited keys.** Use Object.keys.
--- followups
j51, j54, j55, j53
--- tip
Draw the chain for an array.

=== j53
--- mistakes
- **Thinking classes add a new inheritance model.** They're syntax over prototypes.
- **Forgetting class bodies are strict.** Some sloppy code fails.
- **Expecting hoisting for classes.** They're in the TDZ.
--- followups
j51, j54, j140, j55
--- tip
Show the same code both ways.

=== j54
--- mistakes
- **Forgetting super() in constructors.** `this` isn't available before it.
- **Deep hierarchies.** Prefer composition.
- **Overriding methods without calling super when needed.** Parent logic is lost.
--- followups
j53, j52, j51, j55
--- tip
Mention composition over deep inheritance.

=== j55
--- mistakes
- **Forgetting Object.create(null) has no prototype methods.** `toString` is missing.
- **Using it instead of classes for everything.** Readability suffers.
- **Not setting the constructor property.** It points to the wrong function.
--- followups
j51, j52, j54, j24
--- tip
Show creating with a prototype.

=== j56
--- mistakes
- **Binding inside render loops.** It creates new functions each time.
- **Binding arrow functions.** It has no effect on `this`.
- **Binding twice.** The first binding wins.
--- followups
j57, j58, j195, j15
--- tip
Compare bind, call and apply.

=== j57
--- mistakes
- **Confusing argument formats with apply.** call takes a list; apply takes an array.
- **Using call with arrow functions.** `this` can't change.
- **Borrowing methods that rely on internal state.** They may break.
--- followups
j58, j56, j196, j15
--- tip
Show borrowing a method.

=== j58
--- mistakes
- **Using apply where spread is clearer.** Spread is modern.
- **Huge arrays.** They may exceed argument limits.
- **Passing null as this in strict mode.** It stays null.
--- followups
j57, j56, j197, j148
--- tip
Mention spread as the modern option.

=== j59
--- mistakes
- **Expecting nested objects to be copied.** They're shared.
- **Mutating nested data after copying.** The original changes too.
- **Thinking slice deep-copies.** It's shallow.
--- followups
j60, j21, j166, j40
--- tip
Show a nested mutation bug.

=== j60
--- mistakes
- **Using JSON for deep copy.** It drops types and fails on cycles.
- **Writing a recursive clone without cycle handling.** It loops forever.
- **Ignoring structuredClone.** It's built in.
--- followups
j59, j166, j32, j191
--- tip
Mention structuredClone.

=== j61
--- mistakes
- **Expecting find to return an array.** It returns one item or undefined.
- **Using filter()[0].** It loops through everything.
- **Forgetting findIndex.** Use it when you need the position.
--- followups
j27, j64, j65, j69
--- tip
Compare return values.

=== j62
--- mistakes
- **Forgetting splice mutates.** Use slice or toSpliced to keep the original.
- **Mixing up the arguments.** splice takes start and delete count.
- **Negative index confusion.** slice supports negatives from the end.
--- followups
j23, j63, j40, j113
--- tip
Show both signatures.

=== j63
--- mistakes
- **Using unshift on large arrays in loops.** It shifts every item each time.
- **Expecting the new array back.** Both return the new length.
- **Mutating shared arrays.** Copy first.
--- followups
j62, j23, j68, j67
--- tip
Mention return values.

=== j64
--- mistakes
- **Using indexOf to check for NaN.** includes finds NaN.
- **Expecting deep comparison.** includes uses strict equality.
- **Searching strings vs arrays.** Both have includes with different meanings.
--- followups
j65, j61, j16, j70
--- tip
Contrast with indexOf.

=== j65
--- mistakes
- **Treating 0 as not found.** Check for -1.
- **Searching objects by value.** It compares references.
- **Using it for existence checks.** includes is clearer.
--- followups
j64, j61, j27, j62
--- tip
Show the comparison.

=== j66
--- mistakes
- **Forgetting the default depth is 1.** Pass Infinity for full flattening.
- **Expecting it to remove empty strings.** It only removes holes.
- **Old browser support.** Polyfill if needed.
--- followups
j165, j26, j194, j28
--- tip
Mention Infinity.

=== j67
--- mistakes
- **Sorting numbers without a compare function.** They sort as strings.
- **Forgetting it mutates.** Use toSorted.
- **Inconsistent comparators.** Return negative, zero or positive consistently.
--- followups
j68, j178, j62, j40
--- tip
Show a numeric comparator.

=== j68
--- mistakes
- **Forgetting it mutates.** Use toReversed.
- **Reversing strings with it directly.** Strings need converting first.
- **Reversing shared arrays.** Copy first.
--- followups
j67, j161, j62, j40
--- tip
Mention immutable alternatives.

=== j69
--- mistakes
- **Forgetting it returns true for empty arrays.** That's vacuous truth.
- **Side effects in the callback.** Keep it a pure check.
- **Using it when some is meant.** Read the question carefully.
--- followups
j70, j61, j27, j64
--- tip
Mention short-circuiting.

=== j70
--- mistakes
- **Using filter().length for existence.** some stops at the first match.
- **Forgetting it returns false for empty arrays.** No element can pass the test.
- **Async callbacks.** some doesn't await promises, so every promise counts as truthy.
--- followups
j69, j64, j61, j27
--- tip
Mention short-circuiting.

=== j71
--- mistakes
- **Not returning promises in then chains.** Values become undefined.
- **Forgetting catch.** Rejections go unhandled.
- **Creating promises that never settle.** Always resolve or reject.
--- followups
j72, j73, j116, j120
--- tip
Explain states and chaining.

=== j72
--- mistakes
- **Thinking settled promises change.** They're final.
- **Calling resolve twice.** Only the first counts.
- **Confusing settled with resolved.** Resolved can still end in rejection when following another promise.
--- followups
j71, j77, j116, j73
--- tip
Name the three states.

=== j73
--- mistakes
- **Sequential awaits for independent work.** Use Promise.all.
- **Forgetting async functions return promises.** Callers must await.
- **await in non-async functions.** It's a syntax error outside modules.
--- followups
j74, j75, j71, j29
--- tip
Show both versions.

=== j74
--- mistakes
- **Missing try/catch or .catch.** Unhandled rejections.
- **Catching and ignoring errors.** Log or handle them.
- **try blocks that are too large.** Catch where you can respond.
--- followups
j73, j77, j189, j71
--- tip
Show try/catch/finally.

=== j75
--- mistakes
- **Expecting partial results on failure.** It rejects on the first failure.
- **Starting promises sequentially.** Create them first, then pass them.
- **Unlimited concurrency.** Hundreds of requests at once can overload servers.
--- followups
j77, j76, j73, j72
--- tip
Contrast with allSettled.

=== j76
--- mistakes
- **Using it for timeouts without cancelling the request.** The work continues.
- **Empty arrays.** The promise never settles.
- **Confusing it with any.** race settles on the first result, success or failure.
--- followups
j75, j77, j189, j95
--- tip
Show a timeout race.

=== j77
--- mistakes
- **Forgetting to check status per result.** Each has fulfilled or rejected.
- **Using all when partial success is fine.** allSettled fits better.
- **Ignoring rejection reasons.** Log them.
--- followups
j75, j76, j72, j74
--- tip
Show reading results.

=== j78
--- mistakes
- **Expecting rejection on 404.** Check `response.ok`.
- **Forgetting await on response.json().** It's a promise.
- **No timeout.** Use AbortController.
--- followups
j79, j80, j74, j99
--- tip
Show checking ok.

=== j79
--- mistakes
- **Adding it when fetch is enough.** It adds bundle size.
- **Ignoring interceptors' order.** It affects auth headers.
- **Assuming the same error behaviour as fetch.** Axios rejects on HTTP errors.
--- followups
j78, j80, j143, j189
--- tip
Name interceptors as a reason.

=== j80
--- mistakes
- **No error, loading or timeout handling.** Users get stuck.
- **Hard-coded URLs.** Use configuration.
- **Leaking secrets in client requests.** Proxy through a server.
--- followups
j78, j74, j189, j99
--- tip
Describe a full request flow.

=== j81
--- mistakes
- **Confusing HTML source with the DOM.** The DOM is the live tree after parsing and scripts.
- **Querying before the DOM is ready.** Use defer or DOMContentLoaded.
- **Thinking the DOM is part of JavaScript.** It's a browser API.
--- followups
j82, j88, j83, hc50
--- tip
Describe it as a tree.

=== j82
--- mistakes
- **Many small DOM writes causing layout thrash.** Batch reads and writes.
- **innerHTML with user data.** XSS risk.
- **Not removing listeners from removed nodes.** They may leak.
--- followups
j81, j87, j89, j130
--- tip
Mention batching reads and writes.

=== j83
--- mistakes
- **Stopping propagation everywhere.** It breaks delegation and analytics.
- **Forgetting some events don't bubble.** Focus and blur don't.
- **Confusing target and currentTarget.** target is where it started.
--- followups
j84, j85, j86, j82
--- tip
Use nested elements as the example.

=== j84
--- mistakes
- **Forgetting the capture option.** It defaults to bubbling.
- **Expecting capture to stop bubbling.** It doesn't.
- **Using capture without a reason.** Most handlers don't need it.
--- followups
j83, j85, j86, j81
--- tip
Explain the three phases.

=== j85
--- mistakes
- **Using target instead of closest().** Clicks on children break.
- **Delegating too high.** Every click runs the handler.
- **Non-bubbling events.** Delegation won't catch them.
--- followups
j83, j86, j84, j82
--- tip
Use a list of buttons as the example.

=== j86
--- mistakes
- **Removing with a different function reference.** The listener stays.
- **Not using passive for scroll listeners.** Scrolling can stutter.
- **Forgetting once.** Use it for one-time handlers.
--- followups
j85, j83, j103, j84
--- tip
Mention options like once and passive.

=== j87
--- mistakes
- **Using innerHTML with user input.** XSS risk.
- **Using innerText for performance-critical code.** It triggers layout.
- **Expecting textContent to parse HTML.** It inserts plain text.
--- followups
j131, j82, j133, j81
--- tip
Default to textContent.

=== j88
--- mistakes
- **Assuming querySelectorAll is live.** It's a static list.
- **Not checking for null.** querySelector returns null when nothing matches.
- **Invalid selectors.** They throw.
--- followups
j81, j82, j89, j90
--- tip
Compare with getElementById.

=== j89
--- mistakes
- **Overwriting className.** It removes other classes.
- **Using toggle without the force argument when state is known.** Pass a boolean.
- **Adding classes with spaces.** Each class must be a separate argument.
--- followups
j88, j82, j90, j81
--- tip
Show toggle.

=== j90
--- mistakes
- **Storing large data in attributes.** It bloats the DOM.
- **Forgetting camelCase mapping.** `data-user-id` becomes `dataset.userId`.
- **Expecting non-string values.** Everything is a string.
--- followups
hc37, j89, j88, j82
--- tip
Show camelCase mapping.

=== j91
--- mistakes
- **Storing tokens in localStorage.** XSS can read it.
- **Expecting sessionStorage to share between tabs.** It's per tab.
- **Storing objects without JSON.** They become "[object Object]".
--- followups
j92, j134, j131, j132
--- tip
Compare lifetime and scope.

=== j92
--- mistakes
- **Missing HttpOnly, Secure and SameSite.** Cookies become easier to steal or misuse.
- **Large cookies.** They're sent on every request.
- **Reading httpOnly cookies from JS.** It's not possible by design.
--- followups
j91, j132, j134, j100
--- tip
Name the security flags.

=== j93
--- mistakes
- **Thinking they're part of the language.** The environment provides them.
- **Assuming they exist in Node.** Many are browser-only.
- **Ignoring permissions.** Some need user permission.
--- followups
j43, j78, j81, j94
--- tip
Give examples.

=== j94
--- mistakes
- **Overlapping setInterval calls for slow work.** Use recursive setTimeout.
- **Expecting exact timing.** Delays are minimums.
- **Not clearing intervals.** They run forever.
--- followups
j95, j43, j44, j46
--- tip
Mention minimum delays.

=== j95
--- mistakes
- **Forgetting to clear timers on cleanup.** They fire after unmount.
- **Clearing the wrong ID.** Store IDs carefully.
- **Mixing clearTimeout and clearInterval.** They share IDs in browsers, but use the matching one for clarity.
--- followups
j94, j45, j103, j86
--- tip
Show debounce using it.

=== j96
--- mistakes
- **Not handling popstate.** Back and forward break.
- **pushState without updating the UI.** The URL and screen disagree.
- **Forgetting the server.** Deep links must work on reload.
--- followups
j97, j98, j93, n23
--- tip
Explain pushState for SPAs.

=== j97
--- mistakes
- **Assigning location for in-app navigation.** It reloads the page.
- **Building URLs with string concatenation.** Use the URL API.
- **Trusting query values.** Validate them.
--- followups
j96, j98, j93, j99
--- tip
Name useful properties.

=== j98
--- mistakes
- **Sniffing the user agent.** Detect features instead.
- **Assuming online means connected.** `navigator.onLine` isn't reliable.
- **Using deprecated properties.** Many navigator fields are frozen or removed.
--- followups
j97, j93, j158, j96
--- tip
Mention feature detection.

=== j99
--- mistakes
- **Fixing CORS on the frontend.** It's server-controlled.
- **Allowing all origins with credentials.** Browsers reject it.
- **Forgetting preflight.** Handle OPTIONS.
--- followups
j100, j132, j78, j92
--- tip
Explain preflight.

=== j100
--- mistakes
- **Confusing it with CORS.** CORS relaxes the policy.
- **Thinking subdomains share an origin.** They don't.
- **Forgetting it doesn't stop requests.** It blocks reading responses.
--- followups
j99, j132, j131, j92
--- tip
Define an origin.

=== j101
--- mistakes
- **Ignoring rendering between tasks.** Browsers can paint between tasks.
- **Long tasks.** They delay input and paint.
- **Microtask floods.** They starve rendering.
--- followups
j43, j44, j118, j117
--- tip
Describe one loop iteration.

=== j102
--- mistakes
- **Thinking it frees reachable objects.** Anything referenced stays.
- **Calling GC manually.** You can't in normal code.
- **Ignoring global references.** Globals live forever.
--- followups
j103, j104, j157, j105
--- tip
Explain reachability.

=== j103
--- mistakes
- **Forgotten listeners and timers.** They keep objects alive.
- **Growing caches.** Add limits.
- **Detached DOM nodes held in variables.** Release them.
--- followups
j157, j102, j104, j10
--- tip
List common causes.

=== j104
--- mistakes
- **Expecting to iterate it.** WeakMap isn't iterable.
- **Using primitive keys.** Keys must be objects.
- **Expecting size.** It has none.
--- followups
j105, j102, j103, j24
--- tip
Give a private data example.

=== j105
--- mistakes
- **Storing primitives.** Only objects are allowed.
- **Expecting iteration.** It isn't iterable.
- **Using it for counts.** It only tracks membership.
--- followups
j104, j102, j103, j106
--- tip
Give a "visited" set example.

=== j106
--- mistakes
- **Expecting symbols in JSON or for...in.** They're skipped.
- **Thinking Symbol("a") === Symbol("a").** Each is unique.
- **Using new Symbol().** Symbols aren't constructors.
--- followups
j4, j152, j109, j108
--- tip
Mention well-known symbols.

=== j107
--- mistakes
- **Mixing BigInt and Number.** It throws.
- **Expecting decimals.** BigInt is integers only.
- **JSON serialisation.** BigInt can't be stringified by default.
--- followups
j4, j16, j34, j5
--- tip
Mention money and IDs.

=== j108
--- mistakes
- **Using it in hot paths.** Proxies are slower.
- **Forgetting invariants.** Traps must respect non-configurable properties.
- **Proxying for simple getters.** Plain objects are clearer.
--- followups
j109, j146, j113, j24
--- tip
Show a get trap.

=== j109
--- mistakes
- **Not returning Reflect results in traps.** Default behaviour breaks.
- **Thinking it's only for proxies.** It's a cleaner API for object operations.
- **Using it where plain syntax is clearer.** `obj.key` reads better than `Reflect.get(obj, "key")` in normal code.
--- followups
j108, j146, j51, j15
--- tip
Explain pairing with Proxy.

=== j110
--- mistakes
- **Not using fn.length.** You can't know when to call.
- **Default parameters.** They don't count in length.
- **Losing this.** Preserve context if needed.
--- followups
j187, j47, j10, j48
--- tip
Write a generic curry.

=== j111
--- mistakes
- **Hidden dependencies on outside state.** Results change unexpectedly.
- **Mutating arguments.** It's a side effect.
- **Using Date or random inside.** Outputs become unpredictable.
--- followups
j112, j40, j115, j114
--- tip
Give the two rules.

=== j112
--- mistakes
- **Side effects inside map or reducers.** They make code unpredictable.
- **Mixing effects and logic.** Separate them for testing.
- **Hidden effects in getters.** Surprising for callers.
--- followups
j111, j40, j113, j26
--- tip
Give examples.

=== j113
--- mistakes
- **Mutating nested objects.** The original changes.
- **Copying everything deeply.** It's slow; copy only what changes.
- **Ignoring library help.** Immer simplifies updates.
--- followups
j40, j59, j149, j21
--- tip
Show spread updates.

=== j114
--- mistakes
- **Overusing long chains.** They're hard to read.
- **Creating functions in hot loops.** It adds work.
- **Forgetting functions can return functions.** That's part of the definition.
--- followups
j26, j48, j47, j9
--- tip
Name map, filter and reduce.

=== j115
--- mistakes
- **Unbounded caches.** Memory grows.
- **Memoising impure functions.** Results go stale.
- **Object arguments as keys.** References differ each call.
--- followups
j10, j174, j111, j104
--- tip
Show a memoise function.

=== j116
--- mistakes
- **Thinking then runs synchronously.** It's queued as a microtask.
- **Ignoring thenables.** Promises adopt any object with then.
- **Resolving with itself.** It causes a TypeError.
--- followups
j172, j118, j71, j72
--- tip
Describe callbacks queued as microtasks.

=== j117
--- mistakes
- **Unbounded concurrency.** It overloads servers.
- **No error handling.** One failure stops the queue.
- **Order assumptions.** Async results may finish out of order.
--- followups
j198, j44, j118, j75
--- tip
Explain limiting work.

=== j118
--- mistakes
- **Infinite microtask loops.** They block rendering.
- **Assuming timers run before promises.** They don't.
- **Heavy work in microtasks.** It delays painting.
--- followups
j44, j43, j101, j116
--- tip
Name queueMicrotask.

=== j119
--- mistakes
- **Ignoring errors in nested callbacks.** They get lost.
- **Not naming functions.** Named functions flatten nesting.
- **Mixing styles.** Pick promises or callbacks consistently.
--- followups
j9, j71, j120, j73
--- tip
Show the async/await version.

=== j120
--- mistakes
- **Forgetting to return inside then.** Values are lost.
- **Nesting then calls.** Chain them instead.
- **One catch hiding where errors happened.** Add context.
--- followups
j71, j73, j119, j74
--- tip
Show values flowing.

=== j121
--- mistakes
- **Hidden global state.** It makes testing hard.
- **Not realising modules are singletons.** A module export is already shared.
- **Lazy initialisation races.** Guard async setup.
--- followups
j124, j122, j136, j123
--- tip
Note modules are singletons.

=== j122
--- mistakes
- **Overusing factories for simple objects.** Object literals are fine.
- **Returning different shapes.** Keep outputs consistent.
- **Forgetting closures for privacy.** Factories can hide state.
--- followups
j121, j123, j53, j55
--- tip
Show a factory function.

=== j123
--- mistakes
- **Forgetting to unsubscribe.** It leaks memory.
- **Notifying synchronously in loops.** It can cause re-entrancy bugs.
- **Errors in one observer stopping others.** Catch per observer.
--- followups
j125, j173, j103, j121
--- tip
Give an example.

=== j124
--- mistakes
- **Using IIFE modules in modern code.** ES modules replace them.
- **Exposing too much.** Keep internals private.
- **Circular dependencies.** They cause undefined imports.
--- followups
j136, j49, j121, j10
--- tip
Compare with ES modules.

=== j125
--- mistakes
- **No unsubscribe.** Leaks.
- **Unclear event names.** Use namespaced names.
- **Debugging hidden flows.** Pub-sub hides who calls whom.
--- followups
j123, j173, j121, j103
--- tip
Contrast with observer.

=== j126
--- mistakes
- **Splitting tiny modules.** Extra requests cost more.
- **Not splitting routes.** They're the best split points.
- **Ignoring preloading.** Prefetch likely next chunks.
--- followups
j127, j137, j128, r96
--- tip
Mention dynamic import.

=== j127
--- mistakes
- **Lazy loading critical content.** It delays the first view.
- **No placeholders.** Layout shifts.
- **Lazy loading everything.** It adds requests.
--- followups
j126, j137, hc40, r95
--- tip
Give an image example.

=== j128
--- mistakes
- **Side-effect imports.** They block removal.
- **CommonJS modules.** They prevent tree shaking.
- **Barrel files.** They can pull in unused code.
--- followups
j136, j126, r100, j130
--- tip
Mention ES modules.

=== j129
--- mistakes
- **Using the same delay for every case.** Tune to the interaction.
- **Mixing them up.** Debounce waits for quiet; throttle limits rate.
- **Not cleaning up.** Pending calls run after unmount.
--- followups
j45, j46, j167, j168
--- tip
Give one use case per technique.

=== j130
--- mistakes
- **Optimising without profiling.** Find the real bottleneck.
- **Ignoring bundle size.** Less code often helps most.
- **Layout thrashing.** Batch DOM reads and writes.
--- followups
j126, j45, j82, j115
--- tip
List techniques by impact.

=== j131
--- mistakes
- **Trusting input in innerHTML.** It runs injected scripts.
- **Only escaping on input.** Escape on output too.
- **No Content Security Policy.** CSP limits damage.
--- followups
j133, j87, j132, j92
--- tip
Name stored, reflected and DOM XSS.

=== j132
--- mistakes
- **No SameSite or CSRF tokens.** Cross-site requests use the user's cookies.
- **Using GET for changes.** Links can trigger them.
- **Thinking CORS prevents CSRF.** It doesn't stop form posts.
--- followups
j92, j131, j100, j134
--- tip
Explain the attack.

=== j133
--- mistakes
- **Writing your own sanitiser.** Use DOMPurify.
- **Sanitising then modifying.** Changes can reintroduce risk.
- **Allowing too many tags.** Use an allowlist.
--- followups
j131, j87, r153, j132
--- tip
Mention DOMPurify.

=== j134
--- mistakes
- **Storing secrets in the payload.** It's readable by anyone.
- **Long-lived tokens.** Use short expiry.
- **Not verifying the signature.** Always verify on the server.
--- followups
j135, j92, j91, j132
--- tip
Explain signing and expiry.

=== j135
--- mistakes
- **Mixing them up.** Authentication is who you are; authorisation is what you can do.
- **Checking only authentication.** Logged-in users still need permission checks.
- **Client-side authorisation only.** Enforce on the server.
--- followups
j134, j92, j132, n120
--- tip
Give examples.

=== j136
--- mistakes
- **Mixing CommonJS and ESM carelessly.** Interop issues follow.
- **Default exports everywhere.** Named exports are easier to refactor.
- **Circular imports.** They lead to undefined values.
--- followups
j137, j128, j124, j126
--- tip
Show named and default exports.

=== j137
--- mistakes
- **Dynamic paths bundlers can't analyse.** Use static strings.
- **No error handling.** Chunk loads can fail.
- **Forgetting it returns a promise.** Await it.
--- followups
j126, j136, j127, r98
--- tip
Show await import().

=== j138
--- mistakes
- **Overusing it to hide bugs.** Required data should fail loudly.
- **Using it on the left of assignments.** Not allowed.
- **Calling optional methods without ?.().** Use `obj.method?.()`.
--- followups
j37, j38, j139, j17
--- tip
Show calls and indexing.

=== j139
--- mistakes
- **Using || with valid 0 or "".** Use ??.
- **Mixing both without parentheses.** Syntax error.
- **Assuming ?? handles NaN.** It only checks null and undefined.
--- followups
j38, j36, j35, j17
--- tip
Show the difference.

=== j140
--- mistakes
- **Confusing # fields with TypeScript private.** TS private is compile-time only.
- **Accessing private fields from outside.** It's a syntax error.
- **Forgetting subclasses can't access them.** They're class-scoped.
--- followups
j53, j104, j54, j51
--- tip
Explain true privacy.

=== j141
--- mistakes
- **Testing implementation details.** Refactors break tests.
- **Slow unit tests.** Keep them fast.
- **No edge cases.** Test empty and error inputs.
--- followups
j142, j143, j145, j144
--- tip
Describe a good unit test.

=== j142
--- mistakes
- **Leaking state between tests.** Reset mocks.
- **Overusing snapshots.** They hide intent.
- **Not using fake timers when needed.** Timers slow tests.
--- followups
j141, j143, j144, r157
--- tip
Mention Vitest.

=== j143
--- mistakes
- **Over-mocking.** Tests prove nothing.
- **Not resetting mocks.** Tests interfere.
- **Mocking the module under test.** Mock its dependencies.
--- followups
j141, j142, j145, r160
--- tip
Explain what to mock.

=== j144
--- mistakes
- **Updating snapshots without review.** Bugs get approved.
- **Huge snapshots.** Nobody reads them.
- **Snapshots of unstable output.** Dates and IDs break them.
--- followups
j142, j141, r157, j145
--- tip
Say when they help.

=== j145
--- mistakes
- **Only unit tests.** Wiring bugs slip through.
- **Hitting real external services.** Tests become flaky.
- **Unclear scope.** Decide what parts are real.
--- followups
j141, j143, r159, j142
--- tip
Contrast with unit tests.

=== j146
--- mistakes
- **Not returning true from set.** Strict mode throws.
- **Validating only some paths.** Nested objects aren't covered.
- **Performance cost.** Proxies are slower.
--- followups
j108, j109, j24, j149
--- tip
Show a validation trap.

=== j147
--- mistakes
- **Using variables before declaration.** ReferenceError.
- **typeof in the TDZ.** It throws too.
- **Default parameters referring to later params.** They're in the TDZ.
--- followups
j3, j2, j12, j41
--- tip
Show the ReferenceError.

=== j148
--- mistakes
- **Using it where spread is clearer.** Spread is modern.
- **Huge arrays.** Argument limits.
- **Forgetting the first argument is this.** Pass null when unused.
--- followups
j58, j57, j56, j22
--- tip
Show Math.max with an array.

=== j149
--- mistakes
- **Expecting deep freeze.** Nested objects stay mutable.
- **Silent failures in sloppy mode.** Writes fail quietly.
- **Freezing large objects unnecessarily.** It adds work.
--- followups
j150, j160, j40, j113
--- tip
Contrast with seal.

=== j150
--- mistakes
- **Expecting values to be locked.** Existing values can still change.
- **Confusing seal and freeze.** Seal blocks adding and deleting only.
- **Expecting deep effect.** It's shallow.
--- followups
j149, j160, j24, j40
--- tip
Compare freeze, seal and preventExtensions.

=== j151
--- mistakes
- **Forgetting it runs lazily.** Nothing runs until next().
- **Calling it like a normal function.** It returns an iterator.
- **Infinite generators without limits.** Consumers must stop.
--- followups
j152, j153, j106, j117
--- tip
Show yield and next().

=== j152
--- mistakes
- **Returning the wrong shape.** next() must return value and done.
- **Forgetting Symbol.iterator.** Objects aren't iterable without it.
- **Reusing exhausted iterators.** Create new ones.
--- followups
j151, j106, j25, j153
--- tip
Implement a range iterator.

=== j153
--- mistakes
- **Using for...of instead of for await.** It doesn't wait.
- **No error handling.** Wrap loops in try/catch.
- **Not closing the stream.** Use return or break to stop.
--- followups
j151, j152, j73, j117
--- tip
Give a paginated API example.

=== j154
--- mistakes
- **Sharing objects without copying.** Messages are cloned.
- **Large messages.** Transfer buffers instead.
- **DOM access in workers.** Not available.
--- followups
j155, j156, j43, j130
--- tip
Name heavy work examples.

=== j155
--- mistakes
- **Ignoring cross-origin isolation headers.** It's disabled without them.
- **Race conditions.** Use Atomics.
- **Using it without need.** Message passing is simpler.
--- followups
j156, j154, j107, j43
--- tip
Explain shared memory.

=== j156
--- mistakes
- **Assuming normal writes are atomic across threads.** They aren't.
- **Busy waiting.** Use Atomics.wait carefully.
- **Using it on the main thread.** Atomics.wait isn't allowed there.
--- followups
j155, j154, j43, j117
--- tip
Name Atomics.

=== j157
--- mistakes
- **Comparing one snapshot.** Compare several over time.
- **Testing in dev mode only.** Dev tools can retain objects.
- **Ignoring detached DOM nodes.** They're common leaks.
--- followups
j103, j102, j104, r175
--- tip
Describe heap snapshots.

=== j158
--- mistakes
- **Polyfilling everything.** Target your browsers.
- **Polyfilling syntax.** Syntax needs transpiling.
- **Conflicting polyfills.** Check what's already loaded.
--- followups
j159, j98, j169, j136
--- tip
Contrast with transpiling.

=== j159
--- mistakes
- **Thinking it adds missing APIs.** That's polyfills.
- **Over-transpiling for modern browsers.** It bloats code.
- **No source maps.** Debugging gets hard.
--- followups
j158, j136, j39, j128
--- tip
Name Babel, SWC, TypeScript.

=== j160
--- mistakes
- **Assuming freeze is deep.** Write deepFreeze for nested data.
- **Freezing in hot paths.** It costs time.
- **Cycles in deepFreeze.** Track visited objects.
--- followups
j149, j150, j166, j50
--- tip
Write deepFreeze.

=== j161
--- mistakes
- **Breaking emoji with split("").** Use `Array.from` or the spread operator.
- **Using loops when built-ins work.** Interviewers may ask for both.
- **Forgetting complexity.** Discuss O(n).
--- followups
j162, j68, j25, j50
--- tip
Mention Array.from for Unicode.

=== j162
--- mistakes
- **Ignoring case and punctuation.** Normalise first.
- **Creating extra copies.** Two pointers use less memory.
- **Not handling empty strings.** Decide the expected result.
--- followups
j161, j50, j25, j64
--- tip
Mention two-pointer approach.

=== j163
--- mistakes
- **O(n²) nested loops.** Use a Set.
- **Returning duplicates more than once.** Track reported values.
- **Mutating the input.** Work on a copy.
--- followups
j164, j180, j185, j104
--- tip
Discuss complexity.

=== j164
--- mistakes
- **Using filter with indexOf on large arrays.** It's O(n²).
- **Losing order.** Set keeps insertion order.
- **Objects aren't deduped by value.** Use a key.
--- followups
j163, j185, j186, j21
--- tip
Show the Set one-liner.

=== j165
--- mistakes
- **Ignoring depth.** Support a depth argument.
- **Stack overflow on deep nesting.** Use an iterative approach.
- **Using toString hacks.** They break on non-numbers.
--- followups
j66, j50, j194, j28
--- tip
Write recursive and iterative versions.

=== j166
--- mistakes
- **Not handling cycles.** Use a WeakMap of visited objects.
- **Missing special types.** Dates, Maps and Sets need handling.
- **Copying prototypes incorrectly.** Decide whether to keep them.
--- followups
j60, j59, j191, j104
--- tip
Use a WeakMap for cycles.

=== j167
--- mistakes
- **Losing this and arguments.** Forward both.
- **Not clearing the previous timer.** Calls stack up.
- **No cancel option.** Add one for cleanup.
--- followups
j45, j168, j129, j10
--- tip
Write it in under 10 lines.

=== j168
--- mistakes
- **Dropping the trailing call.** The last event is lost.
- **Using Date.now inconsistently.** Mixing timers and timestamps causes drift.
- **Not forwarding this.** Methods break.
--- followups
j46, j167, j129, j10
--- tip
Discuss leading and trailing calls.

=== j169
--- mistakes
- **Skipping holes and thisArg.** The spec handles both.
- **Mutating the original array.** map returns a new one.
- **Not passing index and array.** Callbacks need them.
--- followups
j26, j170, j171, j158
--- tip
Use Array.prototype carefully.

=== j170
--- mistakes
- **Not passing index and array.** Callbacks expect them.
- **Pushing the wrong value.** Push the element when the callback returns truthy, not the callback's result.
- **Ignoring thisArg.** The spec passes it as `this` to the callback.
--- followups
j27, j169, j171, j158
--- tip
Mirror the spec.

=== j171
--- mistakes
- **Ignoring a missing initial value.** Use the first element.
- **Empty array without initial value.** Throw a TypeError.
- **Not passing index.** The callback receives it.
--- followups
j28, j169, j170, j158
--- tip
Handle the empty-array error.

=== j172
--- mistakes
- **Running callbacks synchronously.** They must be async.
- **Allowing multiple resolutions.** Only the first counts.
- **No chaining.** then must return a new promise.
--- followups
j116, j71, j72, j118
--- tip
Use queueMicrotask.

=== j173
--- mistakes
- **No off or once.** Listeners pile up.
- **Mutating the listener list while emitting.** Copy it first.
- **Errors stopping other listeners.** Catch per listener.
--- followups
j123, j125, j103, j86
--- tip
Use a Map of sets.

=== j174
--- mistakes
- **O(n) operations.** Use a Map for O(1).
- **Not updating recency on get.** It's not LRU then.
- **Ignoring capacity edge cases.** Handle capacity 0.
--- followups
j115, j104, j24, j190
--- tip
Explain Map ordering.

=== j175
--- mistakes
- **Exponential recursion.** Memoise or iterate.
- **Off-by-one starts.** Agree whether the sequence starts at 0 or 1.
- **Overflow for large n.** Use BigInt.
--- followups
j50, j115, j176, j151
--- tip
Show memoised and iterative versions.

=== j176
--- mistakes
- **Ignoring large numbers.** Use BigInt.
- **Negative inputs.** Handle or reject them.
- **Deep recursion.** Iterate instead.
--- followups
j50, j107, j175, j42
--- tip
Write both versions.

=== j177
--- mistakes
- **Using it on unsorted input.** Results are wrong.
- **Midpoint overflow habits.** Use `lo + Math.floor((hi - lo) / 2)`.
- **Off-by-one loop conditions.** Test edge cases.
--- followups
j178, j50, j67, j184
--- tip
Explain O(log n).

=== j178
--- mistakes
- **No early exit.** Stop when no swaps happen.
- **Sorting in production with it.** Use the built-in sort.
- **Mutating input unexpectedly.** Say whether you sort in place.
--- followups
j67, j177, j183, j181
--- tip
Mention it's O(n²).

=== j179
--- mistakes
- **Not using Object.groupBy where available.** It's built in now.
- **Prototype keys.** Use Map or null-prototype objects.
- **Mutating original items.** Group references, not copies, unless asked.
--- followups
j28, j180, j192, j24
--- tip
Show reduce and groupBy.

=== j180
--- mistakes
- **Using objects with unsafe keys.** Use Map.
- **Counting with includes in loops.** It's slow.
- **Forgetting order.** Decide if output order matters.
--- followups
j179, j163, j28, j24
--- tip
Show a Map count.

=== j181
--- mistakes
- **Concatenating then sorting.** It's O(n log n).
- **Forgetting leftovers.** Append remaining items.
- **Mutating inputs.** Build a new array.
--- followups
j178, j177, j67, j185
--- tip
Use two pointers.

=== j182
--- mistakes
- **Off-by-one errors.** Test sizes that don't divide evenly.
- **Size zero.** Handle or reject it.
- **Mutating with splice.** slice keeps the input intact.
--- followups
j62, j165, j25, j179
--- tip
Use slice in a loop.

=== j183
--- mistakes
- **Using sort with Math.random.** It's biased.
- **Off-by-one in the loop.** Loop from the end.
- **Mutating shared arrays.** Copy if needed.
--- followups
j67, j178, j184, j25
--- tip
Explain Fisher-Yates.

=== j184
--- mistakes
- **Spreading huge arrays into Math.max.** It can overflow.
- **Empty arrays.** Decide what to return.
- **Two passes.** One loop is enough.
--- followups
j28, j177, j178, j58
--- tip
Use one loop.

=== j185
--- mistakes
- **Nested loops.** Use a Set.
- **Duplicates in the result.** Dedupe.
- **Comparing objects by reference.** Define a key.
--- followups
j186, j164, j163, j64
--- tip
Use a Set.

=== j186
--- mistakes
- **Duplicates in the result.** Use a Set.
- **Losing order.** Decide what order to keep.
- **Objects by reference.** Use keys.
--- followups
j185, j164, j21, j163
--- tip
Use a Set.

=== j187
--- mistakes
- **Ignoring arity.** Use fn.length.
- **Losing this.** Forward context.
- **Default params.** They aren't counted in length.
--- followups
j110, j47, j188, j10
--- tip
Use fn.length.

=== j188
--- mistakes
- **Wrong order.** compose runs right to left.
- **Empty function lists.** Return identity.
- **Async functions.** Handle promises if needed.
--- followups
j48, j187, j28, j114
--- tip
Use reduceRight.

=== j189
--- mistakes
- **Retrying non-retryable errors.** 400s won't fix themselves.
- **No backoff.** Immediate retries overload servers.
- **Unlimited retries.** Cap them.
--- followups
j199, j74, j76, ai44
--- tip
Add backoff.

=== j190
--- mistakes
- **Memory growing forever.** Clean old entries.
- **Fixed windows causing bursts.** Sliding windows are smoother.
- **Per-instance limits in distributed systems.** Use shared storage.
--- followups
j46, j174, j198, n99
--- tip
Describe token bucket.

=== j191
--- mistakes
- **Not handling arrays and key order.** Compare carefully.
- **Ignoring types.** `1` and `"1"` differ.
- **Cycles.** Track visited pairs.
--- followups
j166, j60, j6, j50
--- tip
Handle types first.

=== j192
--- mistakes
- **Writing a loop when fromEntries works.** Use the built-in.
- **Duplicate keys.** Later ones win.
- **Non-string keys.** They become strings.
--- followups
j193, j179, j24, j28
--- tip
Use Object.fromEntries.

=== j193
--- mistakes
- **Using for...in without hasOwn checks.** Inherited keys appear.
- **Forgetting Object.entries.** It's the built-in.
- **Expecting Map support.** Use `[...map]` for Maps.
--- followups
j192, j25, j24, j194
--- tip
Use Object.entries.

=== j194
--- mistakes
- **Treating arrays as objects.** Decide how to name indexes.
- **Losing empty objects.** Decide whether to keep them.
- **Key collisions.** Dots in keys cause ambiguity.
--- followups
j165, j50, j193, j166
--- tip
Use dotted keys.

=== j195
--- mistakes
- **Ignoring new.** Bound functions can be constructors.
- **Not supporting partial arguments.** Combine both argument lists.
- **Losing the prototype.** Keep it for constructor use.
--- followups
j56, j196, j197, j15
--- tip
Handle partial arguments.

=== j196
--- mistakes
- **Not cleaning up the temp property.** It leaks onto the object.
- **Using a string key.** It can clash; use a Symbol.
- **null this.** Default to globalThis in sloppy mode.
--- followups
j57, j195, j197, j106
--- tip
Use a Symbol key.

=== j197
--- mistakes
- **Not handling missing args.** Treat null or undefined as no arguments.
- **Duplicating call logic.** Reuse your call implementation.
- **Not returning the result.** apply must return what the function returns.
--- followups
j58, j196, j195, j148
--- tip
Reuse your call.

=== j198
--- mistakes
- **No concurrency limit.** It defeats the purpose.
- **No error handling.** One failure stalls the queue.
- **Order assumptions.** Return results in input order if required.
--- followups
j117, j75, j190, j73
--- tip
Track running count.

=== j199
--- mistakes
- **Immediate retries.** Use exponential backoff.
- **Retrying forever.** Cap attempts.
- **Swallowing the final error.** Throw it after the last attempt.
--- followups
j189, j74, j76, ai44
--- tip
Add exponential backoff.

=== j200
--- mistakes
- **Mutating state directly.** Subscribers aren't notified.
- **Not unsubscribing.** Leaks.
- **Notifying when nothing changed.** It causes needless renders.
--- followups
j123, j40, r14, r59
--- tip
Explain subscribe and setState.
