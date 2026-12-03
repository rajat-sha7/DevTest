=== j1
--- mistakes
- **Confusing JavaScript with Java.** They are unrelated languages with different type systems and runtimes.
- **Saying it only runs in browsers.** It also runs on servers (Node.js, Deno, Bun) and in many other places.
--- followups
j39, j43, j4, j136
--- tip
Mention single-threaded with an event loop, dynamic typing and first-class functions.

=== j2
--- mistakes
- **Thinking const makes objects immutable.** It only stops reassignment; object contents can still change.
- **Using var in new code.** It's function-scoped and hoisted, which causes bugs in loops.
--- followups
j3, j147, j12, j149
--- tip
Show the classic `for` loop with `setTimeout` and how `let` fixes it.

=== j3
--- mistakes
- **Saying let and const aren't hoisted.** They are, but stay in the temporal dead zone until declared.
- **Calling function expressions before definition.** Only function declarations are fully hoisted.
--- followups
j147, j2, j41, j7
--- tip
Contrast `var` (undefined), `let`/`const` (ReferenceError) and function declarations (usable).

=== j4
--- mistakes
- **Forgetting BigInt and Symbol.** There are seven primitives plus objects.
- **Calling arrays a separate type.** Arrays are objects.
--- followups
j5, j17, j106, j107
--- tip
List primitives versus objects and how they're copied.

=== j5
--- mistakes
- **Trusting typeof null.** It returns "object", a long-standing bug.
- **Using typeof for arrays.** Use `Array.isArray`.
--- followups
j4, j17, j16, j34
--- tip
Mention the null and array cases.

=== j6
--- mistakes
- **Using == with mixed types.** Coercion rules are surprising.
- **Comparing NaN with ===.** NaN is never equal to itself; use `Number.isNaN`.
--- followups
j34, j35, j16, j17
--- tip
Default to `===` and explain the one common exception (`x == null`).

=== j7
--- mistakes
- **Forgetting functions are objects.** They can have properties and be passed around.
--- followups
j8, j9, j114, j10
--- tip
Mention declarations, expressions and arrow functions.

=== j8
--- mistakes
- **Using arrow functions as methods that need this.** They don't have their own `this`.
- **Using them as constructors.** They can't be called with `new`.
--- followups
j15, j56, j7, j22
--- tip
Explain lexical `this` with an example.

=== j9
--- mistakes
- **Deep nesting.** Use promises or async/await.
- **Calling a callback more than once by mistake.**
--- followups
j119, j71, j114, j43
--- tip
Give sync and async callback examples.

=== j10
--- mistakes
- **Loops with var capturing one shared variable.**
- **Holding large objects in closures longer than needed.** It can leak memory.
--- followups
j11, j115, j47, j103
--- tip
Use a counter factory as the example.

=== j11
--- mistakes
- **Accidental globals.** Assigning undeclared variables creates globals in sloppy mode.
--- followups
j12, j13, j14, j10
--- tip
Name global, function and block scope.

=== j12
--- mistakes
- **Expecting var to be block-scoped.**
--- followups
j2, j11, j147, j10
--- tip
Show an if block with let and var.

=== j13
--- mistakes
- **Putting many values in the global scope.** Use modules.
--- followups
j11, j136, j124, j33
--- tip
Mention globalThis.

=== j14
--- mistakes
- **Shadowing outer variables by accident.**
--- followups
j11, j12, j10, j41
--- tip
Explain the scope chain lookup.

=== j15
--- mistakes
- **Losing this when passing methods as callbacks.**
- **Expecting arrow functions to bind this from the caller.**
--- followups
j56, j57, j8, j58
--- tip
List the four binding rules.

=== j16
--- mistakes
- **Using isNaN on strings.** Global `isNaN("abc")` is true; use `Number.isNaN`.
--- followups
j6, j5, j34, j4
--- tip
Mention NaN !== NaN.

=== j17
--- mistakes
- **Treating them the same everywhere.** JSON drops undefined but keeps null.
--- followups
j38, j6, j5, j37
--- tip
Explain intent: undefined is "not set", null is "set to nothing".

=== j18
--- mistakes
- **Building HTML with user input.** It opens XSS holes.
--- followups
j131, j19, j21, j4
--- tip
Mention tagged templates.

=== j19
--- mistakes
- **Destructuring undefined.** Add defaults.
--- followups
j20, j21, j22, j37
--- tip
Show object and array forms.

=== j20
--- mistakes
- **Expecting defaults for null.** Defaults only apply to undefined.
--- followups
j19, j38, j17, j22
--- tip
Show defaults with destructuring.

=== j21
--- mistakes
- **Thinking spread deep-copies.** It's shallow.
--- followups
j59, j60, j22, j40
--- tip
Show copying arrays and objects.

=== j22
--- mistakes
- **Putting rest params in the middle.** They must be last.
--- followups
j21, j19, j8, j7
--- tip
Contrast with spread.

=== j23
--- mistakes
- **Mutating arrays shared across code.**
--- followups
j25, j26, j62, j67
--- tip
Name mutating and non-mutating methods.

=== j24
--- mistakes
- **Using objects as maps with any key.** Use Map for dynamic keys.
--- followups
j51, j59, j149, j104
--- tip
Compare objects and Map.

=== j25
--- mistakes
- **Using for...in on arrays.** It iterates keys, including inherited ones.
--- followups
j26, j29, j152, j30
--- tip
Compare for, for...of and forEach.

=== j26
--- mistakes
- **Using map without returning.** You get undefined values.
--- followups
j30, j27, j28, j169
--- tip
Say map returns a new array of the same length.

=== j27
--- mistakes
- **Using filter to find one item.** Use find.
--- followups
j61, j26, j28, j170
--- tip
Show chaining with map.

=== j28
--- mistakes
- **No initial value.** It throws on empty arrays.
--- followups
j26, j27, j171, j179
--- tip
Use summing and grouping examples.

=== j29
--- mistakes
- **Using await inside forEach.** It doesn't wait.
--- followups
j30, j25, j73, j26
--- tip
Use for...of for async loops.

=== j30
--- mistakes
- **Using map for side effects.**
--- followups
j26, j29, j25, j111
--- tip
Answer by return value.

=== j31
--- mistakes
- **Comments or trailing commas.** JSON doesn't allow them.
--- followups
j32, j17, j60, j92
--- tip
Name the supported types.

=== j32
--- mistakes
- **Deep cloning with JSON.** It drops dates, undefined and functions.
- **Parsing without try/catch.**
--- followups
j31, j60, j166, j17
--- tip
Mention structuredClone.

=== j33
--- mistakes
- **Thinking modules need it.** Modules and classes are strict automatically.
--- followups
j15, j11, j136, j149
--- tip
List what it changes.

=== j34
--- mistakes
- **Relying on implicit coercion.** Convert explicitly.
--- followups
j6, j35, j16, j39
--- tip
Give `"5" + 1` and `"5" - 1`.

=== j35
--- mistakes
- **Forgetting 0 and "" are falsy.**
--- followups
j36, j38, j34, j6
--- tip
List the falsy values.

=== j36
--- mistakes
- **Using || for defaults when 0 is valid.**
--- followups
j38, j139, j35, j37
--- tip
Show both operators.

=== j37
--- mistakes
- **Hiding real bugs.** Use it where null is expected.
--- followups
j38, j138, j17, j19
--- tip
Show method calls too.

=== j38
--- mistakes
- **Mixing ?? and || without parentheses.** It's a syntax error.
--- followups
j139, j36, j37, j17
--- tip
Contrast with ||.

=== j39
--- mistakes
- **Assuming variables keep a type.**
--- followups
j4, j34, j5, j1
--- tip
Mention TypeScript.

=== j40
--- mistakes
- **Thinking const gives immutability.**
--- followups
j113, j149, j60, j2
--- tip
Explain why React relies on it.

=== j41
--- mistakes
- **Mixing up execution context and scope.**
--- followups
j42, j3, j15, j11
--- tip
Name creation and execution phases.

=== j42
--- mistakes
- **Deep recursion without a base case.** Stack overflow.
--- followups
j43, j41, j50, j101
--- tip
Walk through nested calls.

=== j43
--- mistakes
- **Thinking setTimeout 0 runs immediately.**
--- followups
j44, j101, j118, j42
--- tip
Walk through a small output puzzle.

=== j44
--- mistakes
- **Ordering promises after timers.** Microtasks run first.
--- followups
j43, j118, j117, j101
--- tip
Name examples of each.

=== j45
--- mistakes
- **Creating a new debounced function on every call.**
--- followups
j167, j46, j129, j10
--- tip
Use search input as the example.

=== j46
--- mistakes
- **Throttling where debounce fits.**
--- followups
j168, j45, j129, j10
--- tip
Use scroll as the example.

=== j47
--- mistakes
- **Confusing it with partial application.**
--- followups
j110, j187, j48, j10
--- tip
Show add(1)(2)(3).

=== j48
--- mistakes
- **Composing in the wrong order.**
--- followups
j188, j114, j47, j111
--- tip
Compare compose and pipe.

=== j49
--- mistakes
- **Missing semicolons before it.** It can join with the previous line.
--- followups
j124, j10, j13, j136
--- tip
Mention modules replaced most uses.

=== j50
--- mistakes
- **No base case.**
--- followups
j42, j176, j175, j165
--- tip
Mention memoisation for repeated work.

=== j51
--- mistakes
- **Modifying built-in prototypes.**
--- followups
j52, j53, j55, j54
--- tip
Distinguish `__proto__` and `prototype`.

=== j52
--- mistakes
- **Long chains hurting lookups.**
--- followups
j51, j54, j55, j53
--- tip
Draw the chain for an array.

=== j53
--- mistakes
- **Thinking classes add a new inheritance model.** They're syntax over prototypes.
--- followups
j51, j54, j140, j55
--- tip
Show the same code both ways.

=== j54
--- mistakes
- **Forgetting super() in constructors.**
--- followups
j53, j52, j51, j55
--- tip
Mention composition over deep inheritance.

=== j55
--- mistakes
- **Forgetting Object.create(null) has no prototype methods.**
--- followups
j51, j52, j54, j24
--- tip
Show creating with a prototype.

=== j56
--- mistakes
- **Binding inside render loops.** It creates new functions each time.
--- followups
j57, j58, j195, j15
--- tip
Compare bind, call and apply.

=== j57
--- mistakes
- **Confusing argument formats with apply.**
--- followups
j58, j56, j196, j15
--- tip
Show borrowing a method.

=== j58
--- mistakes
- **Using apply where spread is clearer.**
--- followups
j57, j56, j197, j148
--- tip
Mention spread as the modern option.

=== j59
--- mistakes
- **Expecting nested objects to be copied.**
--- followups
j60, j21, j166, j40
--- tip
Show a nested mutation bug.

=== j60
--- mistakes
- **Using JSON for deep copy.**
--- followups
j59, j166, j32, j191
--- tip
Mention structuredClone.

=== j61
--- mistakes
- **Expecting find to return an array.**
--- followups
j27, j64, j65, j69
--- tip
Compare return values.

=== j62
--- mistakes
- **Forgetting splice mutates.**
--- followups
j23, j63, j40, j113
--- tip
Show both signatures.

=== j63
--- mistakes
- **Using unshift on large arrays in loops.** It's slower.
--- followups
j62, j23, j68, j67
--- tip
Mention return values.

=== j64
--- mistakes
- **Using indexOf for NaN.** includes finds NaN.
--- followups
j65, j61, j16, j70
--- tip
Contrast with indexOf.

=== j65
--- mistakes
- **Treating 0 as not found.** Check for -1.
--- followups
j64, j61, j27, j62
--- tip
Show the comparison.

=== j66
--- mistakes
- **Forgetting the default depth is 1.**
--- followups
j165, j26, j194, j28
--- tip
Mention Infinity.

=== j67
--- mistakes
- **Sorting numbers without a compare function.** They sort as strings.
- **Forgetting it mutates.** Use toSorted.
--- followups
j68, j178, j62, j40
--- tip
Show a numeric comparator.

=== j68
--- mistakes
- **Forgetting it mutates.** Use toReversed.
--- followups
j67, j161, j62, j40
--- tip
Mention immutable alternatives.

=== j69
--- mistakes
- **Forgetting it returns true for empty arrays.**
--- followups
j70, j61, j27, j64
--- tip
Mention short-circuiting.

=== j70
--- mistakes
- **Using filter().length for existence.**
--- followups
j69, j64, j61, j27
--- tip
Mention short-circuiting.

=== j71
--- mistakes
- **Not returning promises in then chains.**
--- followups
j72, j73, j116, j120
--- tip
Explain states and chaining.

=== j72
--- mistakes
- **Thinking settled promises change.** They're final.
--- followups
j71, j77, j116, j73
--- tip
Name the three states.

=== j73
--- mistakes
- **Sequential awaits for independent work.** Use Promise.all.
--- followups
j74, j75, j71, j29
--- tip
Show both versions.

=== j74
--- mistakes
- **Missing try/catch or .catch.** Unhandled rejections.
--- followups
j73, j77, j189, j71
--- tip
Show try/catch/finally.

=== j75
--- mistakes
- **Expecting partial results on failure.** It rejects on the first failure.
--- followups
j77, j76, j73, j72
--- tip
Contrast with allSettled.

=== j76
--- mistakes
- **Using it for timeouts without cancelling the request.**
--- followups
j75, j77, j189, j95
--- tip
Show a timeout race.

=== j77
--- mistakes
- **Forgetting to check status per result.**
--- followups
j75, j76, j72, j74
--- tip
Show reading results.

=== j78
--- mistakes
- **Expecting rejection on 404.** Check `response.ok`.
--- followups
j79, j80, j74, j99
--- tip
Show checking ok.

=== j79
--- mistakes
- **Adding it when fetch is enough.**
--- followups
j78, j80, j143, j189
--- tip
Name interceptors as a reason.

=== j80
--- mistakes
- **No error, loading or timeout handling.**
--- followups
j78, j74, j189, j99
--- tip
Describe a full request flow.

=== j81
--- mistakes
- **Confusing HTML source with the DOM.**
--- followups
j82, j88, j83, hc50
--- tip
Describe it as a tree.

=== j82
--- mistakes
- **Many small DOM writes causing layout thrash.**
--- followups
j81, j87, j89, j130
--- tip
Mention batching reads and writes.

=== j83
--- mistakes
- **Stopping propagation everywhere.**
--- followups
j84, j85, j86, j82
--- tip
Use nested elements as the example.

=== j84
--- mistakes
- **Forgetting the capture option.**
--- followups
j83, j85, j86, j81
--- tip
Explain the three phases.

=== j85
--- mistakes
- **Using target instead of closest().** Clicks on child elements break.
--- followups
j83, j86, j84, j82
--- tip
Use a list of buttons as the example.

=== j86
--- mistakes
- **Removing with a different function reference.**
--- followups
j85, j83, j103, j84
--- tip
Mention options like once and passive.

=== j87
--- mistakes
- **Using innerHTML with user input.** XSS risk.
--- followups
j131, j82, j133, j81
--- tip
Default to textContent.

=== j88
--- mistakes
- **Assuming querySelectorAll is live.** It's a static list.
--- followups
j81, j82, j89, j90
--- tip
Compare with getElementById.

=== j89
--- mistakes
- **Overwriting className.**
--- followups
j88, j82, j90, j81
--- tip
Show toggle.

=== j90
--- mistakes
- **Storing large data in attributes.**
--- followups
hc37, j89, j88, j82
--- tip
Show camelCase mapping.

=== j91
--- mistakes
- **Storing tokens in localStorage.** XSS can read it.
--- followups
j92, j134, j131, j132
--- tip
Compare lifetime and scope.

=== j92
--- mistakes
- **Missing HttpOnly, Secure and SameSite.**
--- followups
j91, j132, j134, j100
--- tip
Name the security flags.

=== j93
--- mistakes
- **Thinking they're part of the JS language.** The environment provides them.
--- followups
j43, j78, j81, j94
--- tip
Give examples.

=== j94
--- mistakes
- **Overlapping setInterval calls for slow work.** Use recursive setTimeout.
--- followups
j95, j43, j44, j46
--- tip
Mention minimum delays.

=== j95
--- mistakes
- **Forgetting to clear timers on cleanup.**
--- followups
j94, j45, j103, j86
--- tip
Show debounce using it.

=== j96
--- mistakes
- **Not handling popstate.**
--- followups
j97, j98, j93, n23
--- tip
Explain pushState for SPAs.

=== j97
--- mistakes
- **Assigning location for in-app navigation.** It reloads the page.
--- followups
j96, j98, j93, j99
--- tip
Name useful properties.

=== j98
--- mistakes
- **Sniffing the user agent.** Detect features instead.
--- followups
j97, j93, j158, j96
--- tip
Mention feature detection.

=== j99
--- mistakes
- **Fixing CORS on the frontend.** It's server-controlled.
--- followups
j100, j132, j78, j92
--- tip
Explain preflight.

=== j100
--- mistakes
- **Confusing it with CORS.** CORS relaxes the policy.
--- followups
j99, j132, j131, j92
--- tip
Define an origin.

=== j101
--- mistakes
- **Ignoring rendering steps between tasks.**
--- followups
j43, j44, j118, j117
--- tip
Describe one loop iteration.

=== j102
--- mistakes
- **Thinking it frees reachable objects.**
--- followups
j103, j104, j157, j105
--- tip
Explain reachability.

=== j103
--- mistakes
- **Forgotten listeners and timers.**
--- followups
j157, j102, j104, j10
--- tip
List common causes.

=== j104
--- mistakes
- **Expecting to iterate it.**
--- followups
j105, j102, j103, j24
--- tip
Give a private data example.

=== j105
--- mistakes
- **Storing primitives.** Only objects.
--- followups
j104, j102, j103, j106
--- tip
Give a "visited" set example.

=== j106
--- mistakes
- **Expecting symbols in JSON or for...in.**
--- followups
j4, j152, j109, j108
--- tip
Mention well-known symbols.

=== j107
--- mistakes
- **Mixing BigInt and Number.** It throws.
--- followups
j4, j16, j34, j5
--- tip
Mention money and IDs.

=== j108
--- mistakes
- **Using it in hot paths.** It's slower.
--- followups
j109, j146, j113, j24
--- tip
Show a get trap.

=== j109
--- mistakes
- **Not returning Reflect results in traps.**
--- followups
j108, j146, j51, j15
--- tip
Explain pairing with Proxy.

=== j110
--- mistakes
- **Not using fn.length.**
--- followups
j187, j47, j10, j48
--- tip
Write a generic curry.

=== j111
--- mistakes
- **Hidden dependencies on outside state.**
--- followups
j112, j40, j115, j114
--- tip
Give the two rules.

=== j112
--- mistakes
- **Side effects inside reducers or map.**
--- followups
j111, j40, j113, j26
--- tip
Give examples.

=== j113
--- mistakes
- **Mutating nested objects.**
--- followups
j40, j59, j149, j21
--- tip
Show spread updates.

=== j114
--- mistakes
- **Overusing chains that are hard to read.**
--- followups
j26, j48, j47, j9
--- tip
Name map, filter and reduce.

=== j115
--- mistakes
- **Unbounded caches.**
--- followups
j10, j174, j111, j104
--- tip
Show a memoise function.

=== j116
--- mistakes
- **Thinking then runs synchronously.**
--- followups
j172, j118, j71, j72
--- tip
Describe callbacks queued as microtasks.

=== j117
--- mistakes
- **Unbounded concurrency.**
--- followups
j198, j44, j118, j75
--- tip
Explain limiting work.

=== j118
--- mistakes
- **Infinite microtask loops.** They block rendering.
--- followups
j44, j43, j101, j116
--- tip
Name queueMicrotask.

=== j119
--- mistakes
- **Ignoring errors in nested callbacks.**
--- followups
j9, j71, j120, j73
--- tip
Show the async/await version.

=== j120
--- mistakes
- **Forgetting to return inside then.**
--- followups
j71, j73, j119, j74
--- tip
Show values flowing.

=== j121
--- mistakes
- **Hidden global state.**
--- followups
j124, j122, j136, j123
--- tip
Note modules are singletons.

=== j122
--- mistakes
- **Overusing factories for simple objects.**
--- followups
j121, j123, j53, j55
--- tip
Show a factory function.

=== j123
--- mistakes
- **Forgetting to unsubscribe.**
--- followups
j125, j173, j103, j121
--- tip
Give an example.

=== j124
--- mistakes
- **Using IIFE modules in modern code.**
--- followups
j136, j49, j121, j10
--- tip
Compare with ES modules.

=== j125
--- mistakes
- **No unsubscribe.**
--- followups
j123, j173, j121, j103
--- tip
Contrast with observer.

=== j126
--- mistakes
- **Splitting tiny modules.**
--- followups
j127, j137, j128, r96
--- tip
Mention dynamic import.

=== j127
--- mistakes
- **Lazy loading critical content.**
--- followups
j126, j137, hc40, r95
--- tip
Give an image example.

=== j128
--- mistakes
- **Side-effect imports blocking it.**
--- followups
j136, j126, r100, j130
--- tip
Mention ES modules.

=== j129
--- mistakes
- **Using the same delay for every case.**
--- followups
j45, j46, j167, j168
--- tip
Give one use case per technique.

=== j130
--- mistakes
- **Optimising without profiling.**
--- followups
j126, j45, j82, j115
--- tip
List techniques by impact.

=== j131
--- mistakes
- **Trusting input in innerHTML.**
--- followups
j133, j87, j132, j92
--- tip
Name stored, reflected and DOM XSS.

=== j132
--- mistakes
- **No SameSite or CSRF tokens.**
--- followups
j92, j131, j100, j134
--- tip
Explain the attack.

=== j133
--- mistakes
- **Writing your own sanitiser.**
--- followups
j131, j87, r153, j132
--- tip
Mention DOMPurify.

=== j134
--- mistakes
- **Storing secrets in the payload.**
--- followups
j135, j92, j91, j132
--- tip
Explain signing and expiry.

=== j135
--- mistakes
- **Mixing them up.**
--- followups
j134, j92, j132, n120
--- tip
Give examples.

=== j136
--- mistakes
- **Mixing CommonJS and ESM carelessly.**
--- followups
j137, j128, j124, j126
--- tip
Show named and default exports.

=== j137
--- mistakes
- **Dynamic paths bundlers can't analyse.**
--- followups
j126, j136, j127, r98
--- tip
Show await import().

=== j138
--- mistakes
- **Overusing it to hide bugs.**
--- followups
j37, j38, j139, j17
--- tip
Show calls and indexing.

=== j139
--- mistakes
- **Using || with valid 0 or "".**
--- followups
j38, j36, j35, j17
--- tip
Show the difference.

=== j140
--- mistakes
- **Confusing # fields with TypeScript private.**
--- followups
j53, j104, j54, j51
--- tip
Explain true privacy.

=== j141
--- mistakes
- **Testing implementation details.**
--- followups
j142, j143, j145, j144
--- tip
Describe a good unit test.

=== j142
--- mistakes
- **Leaking state between tests.**
--- followups
j141, j143, j144, r157
--- tip
Mention Vitest.

=== j143
--- mistakes
- **Over-mocking.**
--- followups
j141, j142, j145, r160
--- tip
Explain what to mock.

=== j144
--- mistakes
- **Updating snapshots without review.**
--- followups
j142, j141, r157, j145
--- tip
Say when they help.

=== j145
--- mistakes
- **Only unit tests.**
--- followups
j141, j143, r159, j142
--- tip
Contrast with unit tests.

=== j146
--- mistakes
- **Not returning true from set.**
--- followups
j108, j109, j24, j149
--- tip
Show a validation trap.

=== j147
--- mistakes
- **Using variables before declaration.**
--- followups
j3, j2, j12, j41
--- tip
Show the ReferenceError.

=== j148
--- mistakes
- **Using it where spread is clearer.**
--- followups
j58, j57, j56, j22
--- tip
Show Math.max with an array.

=== j149
--- mistakes
- **Expecting deep freeze.**
--- followups
j150, j160, j40, j113
--- tip
Contrast with seal.

=== j150
--- mistakes
- **Expecting values to be locked.** Seal allows changes to existing values.
--- followups
j149, j160, j24, j40
--- tip
Compare freeze, seal and preventExtensions.

=== j151
--- mistakes
- **Forgetting it runs lazily.**
--- followups
j152, j153, j106, j117
--- tip
Show yield and next().

=== j152
--- mistakes
- **Returning the wrong shape.** next() must return value and done.
--- followups
j151, j106, j25, j153
--- tip
Implement a range iterator.

=== j153
--- mistakes
- **Using for...of instead of for await.**
--- followups
j151, j152, j73, j117
--- tip
Give a paginated API example.

=== j154
--- mistakes
- **Sharing objects without copying.** Data is cloned when messaged.
--- followups
j155, j156, j43, j130
--- tip
Name heavy work examples.

=== j155
--- mistakes
- **Ignoring cross-origin isolation headers.**
--- followups
j156, j154, j107, j43
--- tip
Explain shared memory.

=== j156
--- mistakes
- **Assuming normal writes are atomic across threads.**
--- followups
j155, j154, j43, j117
--- tip
Name Atomics.

=== j157
--- mistakes
- **Comparing one snapshot.** Compare several.
--- followups
j103, j102, j104, r175
--- tip
Describe heap snapshots.

=== j158
--- mistakes
- **Polyfilling everything.** Target your browsers.
--- followups
j159, j98, j169, j136
--- tip
Contrast with transpiling.

=== j159
--- mistakes
- **Thinking it adds missing APIs.** That's polyfills.
--- followups
j158, j136, j39, j128
--- tip
Name Babel, SWC, TypeScript.

=== j160
--- mistakes
- **Assuming freeze is deep.**
--- followups
j149, j150, j166, j50
--- tip
Write deepFreeze.

=== j161
--- mistakes
- **Breaking emoji with split("").**
--- followups
j162, j68, j25, j50
--- tip
Mention Array.from for Unicode.

=== j162
--- mistakes
- **Ignoring case and punctuation.**
--- followups
j161, j50, j25, j64
--- tip
Mention two-pointer approach.

=== j163
--- mistakes
- **O(n²) nested loops.** Use a Set.
--- followups
j164, j180, j185, j104
--- tip
Discuss complexity.

=== j164
--- mistakes
- **Using filter with indexOf on large arrays.**
--- followups
j163, j185, j186, j21
--- tip
Show the Set one-liner.

=== j165
--- mistakes
- **Ignoring depth.**
--- followups
j66, j50, j194, j28
--- tip
Write recursive and iterative versions.

=== j166
--- mistakes
- **Not handling cycles.**
--- followups
j60, j59, j191, j104
--- tip
Use a WeakMap for cycles.

=== j167
--- mistakes
- **Losing this and arguments.**
--- followups
j45, j168, j129, j10
--- tip
Write it in under 10 lines.

=== j168
--- mistakes
- **Dropping the trailing call.**
--- followups
j46, j167, j129, j10
--- tip
Discuss leading and trailing calls.

=== j169
--- mistakes
- **Skipping holes and this argument.**
--- followups
j26, j170, j171, j158
--- tip
Use Array.prototype carefully.

=== j170
--- mistakes
- **Not passing index and array.**
--- followups
j27, j169, j171, j158
--- tip
Mirror the spec.

=== j171
--- mistakes
- **Ignoring missing initial value.**
--- followups
j28, j169, j170, j158
--- tip
Handle the empty-array error.

=== j172
--- mistakes
- **Running callbacks synchronously.**
--- followups
j116, j71, j72, j118
--- tip
Use queueMicrotask.

=== j173
--- mistakes
- **No off or once.**
--- followups
j123, j125, j103, j86
--- tip
Use a Map of sets.

=== j174
--- mistakes
- **O(n) operations.** Use a Map.
--- followups
j115, j104, j24, j190
--- tip
Explain Map ordering.

=== j175
--- mistakes
- **Exponential recursion.**
--- followups
j50, j115, j176, j151
--- tip
Show memoised and iterative versions.

=== j176
--- mistakes
- **Ignoring large numbers.** Use BigInt.
--- followups
j50, j107, j175, j42
--- tip
Write both versions.

=== j177
--- mistakes
- **Using it on unsorted input.**
--- followups
j178, j50, j67, j184
--- tip
Explain O(log n).

=== j178
--- mistakes
- **No early exit.**
--- followups
j67, j177, j183, j181
--- tip
Mention it's O(n²).

=== j179
--- mistakes
- **Not using Object.groupBy where available.**
--- followups
j28, j180, j192, j24
--- tip
Show reduce and groupBy.

=== j180
--- mistakes
- **Using objects with unsafe keys.** Use Map.
--- followups
j179, j163, j28, j24
--- tip
Show a Map count.

=== j181
--- mistakes
- **Concat then sort.** It's slower.
--- followups
j178, j177, j67, j185
--- tip
Use two pointers.

=== j182
--- mistakes
- **Off-by-one errors.**
--- followups
j62, j165, j25, j179
--- tip
Use slice in a loop.

=== j183
--- mistakes
- **Using sort with Math.random.** It's biased.
--- followups
j67, j178, j184, j25
--- tip
Explain Fisher-Yates.

=== j184
--- mistakes
- **Spreading huge arrays into Math.max.**
--- followups
j28, j177, j178, j58
--- tip
Use one loop.

=== j185
--- mistakes
- **Nested loops.**
--- followups
j186, j164, j163, j64
--- tip
Use a Set.

=== j186
--- mistakes
- **Duplicates in the result.**
--- followups
j185, j164, j21, j163
--- tip
Use a Set.

=== j187
--- mistakes
- **Ignoring arity.**
--- followups
j110, j47, j188, j10
--- tip
Use fn.length.

=== j188
--- mistakes
- **Wrong order.**
--- followups
j48, j187, j28, j114
--- tip
Use reduceRight.

=== j189
--- mistakes
- **Retrying non-retryable errors.**
--- followups
j199, j74, j76, ai44
--- tip
Add backoff.

=== j190
--- mistakes
- **Memory growing forever.**
--- followups
j46, j174, j198, n99
--- tip
Describe token bucket.

=== j191
--- mistakes
- **Not handling arrays and key order.**
--- followups
j166, j60, j6, j50
--- tip
Handle types first.

=== j192
--- mistakes
- **Writing a loop when fromEntries works.**
--- followups
j193, j179, j24, j28
--- tip
Use Object.fromEntries.

=== j193
--- mistakes
- **Using for...in without hasOwn.**
--- followups
j192, j25, j24, j194
--- tip
Use Object.entries.

=== j194
--- mistakes
- **Treating arrays as objects.**
--- followups
j165, j50, j193, j166
--- tip
Use dotted keys.

=== j195
--- mistakes
- **Ignoring new and partial args.**
--- followups
j56, j196, j197, j15
--- tip
Handle partial arguments.

=== j196
--- mistakes
- **Not cleaning up the temp property.**
--- followups
j57, j195, j197, j106
--- tip
Use a Symbol key.

=== j197
--- mistakes
- **Not handling missing args.**
--- followups
j58, j196, j195, j148
--- tip
Reuse your call.

=== j198
--- mistakes
- **No concurrency limit.**
--- followups
j117, j75, j190, j73
--- tip
Track running count.

=== j199
--- mistakes
- **Immediate retries.**
--- followups
j189, j74, j76, ai44
--- tip
Add exponential backoff.

=== j200
--- mistakes
- **Mutating state directly.**
--- followups
j123, j40, r14, r59
--- tip
Explain subscribe and setState.
