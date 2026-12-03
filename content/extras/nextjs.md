=== n1
--- mistakes
- **Calling Next.js a replacement for React.** It is a framework built on React; you still write React components, and Next.js adds routing, rendering and build tooling.
- **Saying Next.js is only for SSR.** It supports static generation, server rendering, streaming and client rendering, chosen per route.
- **Ignoring the server.** Next.js apps run server code (Server Components, Route Handlers), so secrets and data access need server-side thinking.
--- followups
n3, n2, n61, n199
--- tip
Answer in one line ("React framework with routing, rendering strategies and a build pipeline"), then name two features you've used.

=== n2
--- mistakes
- **Listing features without context.** Interviewers want to know why each one matters, for example file routing removes router setup and next/image cuts image weight.
- **Mixing Pages Router and App Router features.** `getServerSideProps` belongs to the Pages Router; Server Components and Server Actions to the App Router.
--- followups
n5, n3, n59, n121
--- tip
Pick four features and tie each to a problem it solves rather than reading a long list.

=== n3
--- mistakes
- **Treating them as whole-app choices.** Next.js picks the strategy per route, and one app usually mixes them.
- **Thinking ISR pages are always fresh.** After the revalidate time, the next visitor still gets the cached page while a new one is built in the background.
- **Using SSR for content that rarely changes.** Static or ISR pages are faster and cheaper to serve.
--- followups
n40, n49, n36, n37, n157
--- tip
Use one page type per strategy, such as a marketing page (SSG), a product page (ISR), a dashboard (SSR) and a chat widget (CSR).

=== n4
--- mistakes
- **Calling it deprecated.** The Pages Router is still supported; new features land in the App Router first.
- **Mixing data functions into components.** `getServerSideProps` and `getStaticProps` only work in files under `pages/`, not in regular components.
--- followups
n5, n197, n36, n7
--- tip
Contrast it with the App Router in two lines and say which one you'd choose for a new project and why.

=== n5
--- mistakes
- **Adding "use client" everywhere.** It turns whole trees into client code and loses Server Component benefits.
- **Expecting Pages Router data functions to work.** In `app/`, you fetch data directly in async Server Components.
- **Forgetting layouts persist.** Layouts don't re-render on navigation, so per-page state shouldn't live there.
--- followups
n61, n30, n198, n197, n43
--- tip
Mention the core ideas: Server Components by default, nested layouts, streaming and Server Actions.

=== n6
--- mistakes
- **Creating routes from any file in app/.** Only `page` files become routes; components can live next to them without being public.
- **Forgetting folder naming rules.** Folders in parentheses are route groups and folders starting with an underscore are private and skipped by routing.
--- followups
n16, n27, n32, n17
--- tip
Sketch a small folder tree and the URLs it produces.

=== n7
--- mistakes
- **Fetching data in _app.** `getInitialProps` in `_app` disables automatic static optimisation for every page.
- **Using it in the App Router.** In `app/`, the root `layout` replaces `_app`.
--- followups
n8, n31, n4, n150
--- tip
Say what you'd put there (global CSS, providers, persistent layout) and what the App Router uses instead.

=== n8
--- mistakes
- **Adding interactive code to _document.** It only renders on the server; event handlers and client state won't work there.
- **Using it for page titles.** Per-page head tags belong in `next/head` (Pages Router) or the Metadata API (App Router).
--- followups
n7, n31, n191, n128
--- tip
Keep it short: `_document` customises the `<html>` and `<body>` shell, and the App Router does this in the root layout.

=== n9
--- mistakes
- **Including /public in URLs.** A file at `public/logo.png` is served at `/logo.png`.
- **Storing secrets there.** Everything in `public/` is downloadable by anyone.
- **Serving large images directly.** Use `next/image` so images are resized and compressed.
--- followups
n121, n195, n194, n11
--- tip
Give examples of what belongs there: favicons, robots files, verification files and static downloads.

=== n10
--- mistakes
- **Returning a 200 with "not found" text.** Search engines treat that as a soft 404; call `notFound()` so the response has a 404 status.
- **Forgetting nested not-found files.** In the App Router, a `not-found` file can live in any segment for a section-specific page.
--- followups
n35, n32, n190, n198
--- tip
Mention both routers: `pages/404.js` and `app/not-found.js` with `notFound()`.

=== n11
--- mistakes
- **Putting secrets in config.** Values in `env` inside the config get inlined into the client bundle.
- **Expecting changes without a restart.** Config changes need the dev server restarted.
--- followups
n164, n165, n166, n174
--- tip
Name a few real options you've used, such as redirects, headers, images and output.

=== n12
--- mistakes
- **Committing .env files with secrets.** Commit an example file and keep real values in the host's settings.
- **Expecting runtime values in the browser.** Client-side variables are inlined at build time, so changing them needs a rebuild.
--- followups
n13, n11, n177, n92
--- tip
Explain the load order of `.env`, `.env.local` and environment-specific files.

=== n13
--- mistakes
- **Prefixing secrets with NEXT_PUBLIC_.** That exposes them in the JavaScript bundle to every visitor.
- **Reading dynamic keys.** Only direct references like `process.env.NEXT_PUBLIC_API_URL` are replaced; `process.env[name]` isn't.
--- followups
n12, n11, n92, n77
--- tip
State the rule plainly: no prefix stays on the server, the prefix means public.

=== n14
--- mistakes
- **Importing global CSS from any component.** Global stylesheets go in the root layout (or `_app` in the Pages Router).
- **Expecting class names to be scoped automatically.** Only CSS Modules are scoped; plain CSS is global.
--- followups
n15, n150, n155, n146
--- tip
Contrast global CSS, CSS Modules and Tailwind, and when you'd use each.

=== n15
--- mistakes
- **Using hyphenated class names with dot access.** `styles.my-button` won't work; use `styles["my-button"]` or camelCase.
- **Styling elements without a class.** Module files need class selectors; bare element selectors aren't scoped.
--- followups
n14, n155, n146, n152
--- tip
Explain that class names are hashed at build time to avoid collisions.

=== n16
--- mistakes
- **Treating params as synchronous in newer versions.** In Next.js 15, `params` is a promise in pages and layouts; await it.
- **Not handling unknown slugs.** Call `notFound()` when the record doesn't exist.
- **Forgetting static params.** Add `generateStaticParams` to prebuild known pages.
--- followups
n17, n18, n193, n91
--- tip
Show a `[slug]` page that loads data, handles missing records and prebuilds popular pages.

=== n17
--- mistakes
- **Expecting a string.** A catch-all param is an array of segments.
- **Forgetting it doesn't match the base path.** `[...slug]` doesn't match `/docs` itself; use `[[...slug]]` for that.
--- followups
n18, n19, n16, n6
--- tip
Use a docs site as the example: `/docs/a/b/c` gives `["a", "b", "c"]`.

=== n18
--- mistakes
- **Using a catch-all where one segment is enough.** It accepts URLs you didn't plan for; validate segments.
- **Mixing up the types.** `[slug]` gives a string; `[...slug]` gives an array.
--- followups
n17, n19, n16, n91
--- tip
Answer with one URL example for each pattern.

=== n19
--- mistakes
- **Not handling undefined.** On the base route the param is `undefined`, so code must handle the missing value.
- **Overlapping with a page file.** You can't have both an optional catch-all and a separate page for the same base path.
--- followups
n17, n18, n6, n16
--- tip
Explain the difference from `[...slug]` with the base URL as the example.

=== n20
--- mistakes
- **Importing from the wrong package.** The App Router uses `next/navigation`; `next/router` is for the Pages Router.
- **Using it in Server Components.** It's a client hook; Server Components use `redirect()` instead.
--- followups
n21, n22, n24, n182
--- tip
Name the related App Router hooks: `usePathname`, `useSearchParams` and `useParams`.

=== n21
--- mistakes
- **Using push after login redirects.** `replace` avoids sending users back to the login page with the back button.
- **Using the router instead of links.** Use `Link` for normal navigation so pages prefetch and stay accessible.
--- followups
n22, n20, n25, n104
--- tip
Give the login redirect as the classic `replace` example.

=== n22
--- mistakes
- **Navigating during render.** Call the router in event handlers or effects, not while rendering.
- **Using client navigation on the server.** Server Components and Server Actions use `redirect()`.
--- followups
n21, n20, n104, n159
--- tip
Cover both sides: `useRouter` in client code and `redirect()` on the server.

=== n23
--- mistakes
- **Expecting it in the App Router.** Shallow routing is a Pages Router option; the App Router updates the URL with `useSearchParams` and the History API.
- **Assuming data reloads.** Shallow routing skips data fetching functions by design.
--- followups
n24, n21, n4, n141
--- tip
Use filters in the URL as the example.

=== n24
--- mistakes
- **Reading search params in a layout.** Layouts don't receive them; read them in the page.
- **Forgetting Suspense.** `useSearchParams` in a static route needs a Suspense boundary, or the route falls back to client rendering.
- **Not validating values.** Query strings are user input; parse and validate them.
--- followups
n20, n23, n50, n16
--- tip
Show both reading `searchParams` in a page and `useSearchParams` in a client component.

=== n25
--- mistakes
- **Wrapping an anchor inside Link.** Modern Next.js renders the `<a>` itself.
- **Using Link for external sites.** A plain `<a>` is fine there.
- **Using buttons for navigation.** Links stay crawlable and open in new tabs.
--- followups
n26, n21, n22, n141
--- tip
Mention client-side navigation and prefetching as Link's two main benefits.

=== n26
--- mistakes
- **Assuming prefetching works in development.** It only runs in production builds.
- **Prefetching heavy dynamic pages everywhere.** Turn it off for links to expensive routes when it wastes bandwidth.
--- followups
n25, n141, n34, n49
--- tip
Explain that links in the viewport prefetch, and dynamic routes prefetch up to the nearest loading boundary.

=== n27
--- mistakes
- **Expecting the group name in the URL.** `(marketing)` is left out of the path.
- **Creating conflicting routes.** Two groups can't both define the same URL.
--- followups
n30, n6, n28, n31
--- tip
Give the example of separate layouts for marketing pages and the app area.

=== n28
--- mistakes
- **Forgetting default files.** Slots need a `default` file so hard refreshes don't 404.
- **Expecting slots in the URL.** `@slot` folders don't add URL segments.
--- followups
n29, n27, n30, n34
--- tip
Use a dashboard with independent panels as the example.

=== n29
--- mistakes
- **Forgetting the full page.** A refresh or shared link shows the normal route, so that page must exist.
- **Mixing up the markers.** `(.)`, `(..)` and `(...)` refer to route segments, not file folders.
--- followups
n28, n30, n6, n27
--- tip
Use the photo-modal example: a modal on click, a full page on refresh.

=== n30
--- mistakes
- **Fetching the same data in each layout without caching.** Use the fetch cache or `React.cache` to dedupe.
- **Expecting layouts to re-render on navigation.** They keep state; use a template if you need a reset.
--- followups
n31, n33, n27, n48
--- tip
Sketch a root layout, a dashboard layout and a page, and say what each owns.

=== n31
--- mistakes
- **Leaving out html and body in the root layout.** The root layout must render them.
- **Putting page-specific state in layouts.** Layouts persist across navigation.
--- followups
n30, n33, n32, n7
--- tip
Mention layouts don't receive search params and stay mounted between pages.

=== n32
--- mistakes
- **Forgetting the page makes the route public.** Without a page file there's no URL.
- **Making the whole page a Client Component.** Keep the page on the server and move interactive parts into small client components.
--- followups
n31, n6, n16, n63
--- tip
Explain which props a page receives (params and search params).

=== n33
--- mistakes
- **Using templates by default.** They remount on every navigation and lose state; use layouts unless you need that.
--- followups
n31, n30, n34, n35
--- tip
Give a reason to use one, such as restarting an enter animation per page.

=== n34
--- mistakes
- **Thinking it replaces all Suspense.** It's one boundary per segment; add smaller Suspense boundaries for parts of a page.
- **Heavy skeletons.** Loading UIs should be light so they appear instantly.
--- followups
n57, n58, n35, n56
--- tip
Explain it wraps the page in Suspense automatically.

=== n35
--- mistakes
- **Making it a Server Component.** Error files must be Client Components.
- **Expecting it to catch root layout errors.** Use `global-error` for those.
- **Hiding errors from logs.** Report them to monitoring before showing a friendly message.
--- followups
n34, n10, n100, n186
--- tip
Mention the `reset` function that lets users retry.

=== n36
--- mistakes
- **Using it for per-user data.** It runs at build time, so every visitor gets the same page.
- **Calling your own API route from it.** Call the data source directly instead.
--- followups
n37, n38, n40, n193
--- tip
Contrast with getServerSideProps, and mention `revalidate` for ISR.

=== n37
--- mistakes
- **Using it for static content.** Every request runs it, which is slower and costs more.
- **Returning non-serialisable data.** Props must be JSON-serialisable; convert dates.
--- followups
n36, n114, n3, n49
--- tip
Say when you'd pick it (per-request data such as auth) and what replaces it in the App Router.

=== n38
--- mistakes
- **Generating every page at build time.** Prebuild popular pages and use fallback for the rest.
- **Using it without getStaticProps.** It only works alongside getStaticProps on dynamic routes.
--- followups
n39, n36, n193, n40
--- tip
Mention generateStaticParams as the App Router replacement.

=== n39
--- mistakes
- **Not handling the loading state with fallback: true.** The page first renders with `router.isFallback` set.
- **Using fallback: false for growing content.** New items 404 until the next build.
--- followups
n38, n40, n36, n193
--- tip
Recommend `blocking` when you want SEO-friendly pages without a loading state.

=== n40
--- mistakes
- **Expecting instant updates.** The first visit after the revalidate time still serves the old page.
- **Very short revalidate times.** They act like SSR and lose the caching benefit.
--- followups
n41, n42, n144, n3
--- tip
Explain stale-while-revalidate in plain words.

=== n41
--- mistakes
- **Different values on fetches in one route.** The lowest value wins for the route.
- **Using time where events fit.** If you know when data changes, on-demand revalidation is more precise.
--- followups
n40, n42, n47, n144
--- tip
Mention both route-level and fetch-level revalidate settings.

=== n42
--- mistakes
- **Unprotected revalidation endpoints.** Check a secret so others can't flush your cache.
- **Revalidating the wrong path or tag.** Use tags for data used on many pages.
--- followups
n144, n145, n40, n59
--- tip
Use a CMS webhook as the example.

=== n43
--- mistakes
- **Calling your own Route Handlers from Server Components.** Query the data source directly.
- **Sequential awaits.** Start independent requests together with `Promise.all`.
- **Leaking secrets to client components.** Pass only the fields the client needs.
--- followups
n44, n45, n52, n48
--- tip
Show an async Server Component that fetches and renders in a few lines.

=== n44
--- mistakes
- **Assuming fetch is cached by default.** Next.js 15 changed the default to not cached; opt in with cache options.
- **Expecting database calls to use the fetch cache.** It only applies to fetch; use other caching for databases.
--- followups
n45, n46, n47, n142
--- tip
Name the options Next.js adds: `cache`, `next.revalidate` and `next.tags`.

=== n45
--- mistakes
- **Caching user-specific responses.** Personal data must not end up in a shared cache.
- **Not tagging cached data.** Without tags you can't invalidate it precisely.
--- followups
n44, n142, n144, n143
--- tip
Explain how you'd choose between time-based and tag-based invalidation.

=== n46
--- mistakes
- **Using it everywhere.** It makes the route dynamic and removes caching benefits.
--- followups
n45, n49, n50, n143
--- tip
Give a real example where data must be fresh every request, such as a stock price.

=== n47
--- mistakes
- **Mixing revalidate with no-store.** They conflict; choose one.
- **Setting 0 to mean "never".** Zero means always dynamic; `false` means cache indefinitely.
--- followups
n41, n45, n144, n142
--- tip
State what the number means (seconds) and the edge values.

=== n48
--- mistakes
- **Expecting it to persist between requests.** `React.cache` dedupes within one server render only.
- **Using it in Client Components.** It's for server code.
--- followups
n43, n45, n142, n30
--- tip
Use the example of a `getUser` called in layout and page that hits the database once.

=== n49
--- mistakes
- **Accidentally making routes dynamic.** Reading cookies, headers or search params switches a route to dynamic rendering.
--- followups
n50, n3, n140, n157
--- tip
List what triggers dynamic rendering.

=== n50
--- mistakes
- **Reading headers in a shared layout.** It makes every page under it dynamic.
--- followups
n49, n46, n168, n157
--- tip
Name the dynamic APIs: `cookies`, `headers`, `searchParams` and uncached data.

=== n51
--- mistakes
- **Using it in new code.** Newer versions replace it with `connection()` and cache options.
--- followups
n46, n49, n50, n143
--- tip
Explain the purpose (opt out of static rendering) and mention the newer alternative.

=== n52
--- mistakes
- **Passing functions or class instances.** Props crossing the boundary must be serialisable.
- **Passing whole records.** Send only the fields the client needs so private data doesn't leak.
--- followups
n77, n68, n72, n76
--- tip
Mention Server Actions as the way to pass callable behaviour.

=== n53
--- mistakes
- **Fetching in useEffect without handling races or errors.** Use a data library or proper cleanup.
- **Fetching on the client what the server could render.** Server fetching avoids loading spinners and waterfalls.
--- followups
n54, n55, n43, n56
--- tip
Say when client fetching makes sense, such as live or user-driven data.

=== n54
--- mistakes
- **Using a non-stable key.** Keys that change every render refetch constantly.
- **Duplicating server data.** Pass initial data from the server to avoid a loading flash.
--- followups
n55, n53, n56, n161
--- tip
Explain stale-while-revalidate and revalidation on focus.

=== n55
--- mistakes
- **Creating the QueryClient on every render.** Create it once per app (or per request on the server).
- **Ignoring Server Components.** Prefetch on the server and hydrate the cache when you need it on the client.
--- followups
n54, n53, n161, n66
--- tip
Mention it shines for mutations, caching and background refresh in client-heavy screens.

=== n56
--- mistakes
- **One spinner for the whole page.** Stream sections with separate Suspense boundaries.
- **Layout shift.** Skeletons should match the final size.
--- followups
n34, n57, n58, n53
--- tip
Compare loading files, Suspense and client loading states.

=== n57
--- mistakes
- **Wrapping everything in one boundary.** Smaller boundaries let fast parts show first.
- **Missing error handling.** Pair Suspense with an error boundary.
--- followups
n58, n34, n156, rh11
--- tip
Explain that the server streams HTML for each boundary as it resolves.

=== n58
--- mistakes
- **Creating waterfalls.** Nested components that each await in sequence delay the stream; fetch in parallel.
- **Streaming critical SEO content late.** Keep the main content outside slow boundaries.
--- followups
n57, n34, n157, n95
--- tip
Sketch a page where the header is instant and a slow panel streams in.

=== n59
--- mistakes
- **No authentication in actions.** They're public endpoints; check the user in every action.
- **Not validating input.** Validate form data on the server.
- **Forgetting revalidation.** Call `revalidatePath` or `revalidateTag` after changing data.
--- followups
n158, n159, n161, n60
--- tip
Stress they are POST endpoints that Next.js wires up for you.

=== n60
--- mistakes
- **Putting it on Server Components.** The directive marks server functions, not components.
- **Exporting non-async functions from a file marked with it.** Every export must be async.
--- followups
n59, n75, n63, n158
--- tip
Contrast with "use client" in one sentence.

=== n61
--- mistakes
- **Thinking RSC means SSR.** Server Components run on the server and send a payload; SSR turns that into HTML for the first load.
- **Using state or effects in them.** They don't support hooks like useState.
--- followups
n62, n156, n69, n72
--- tip
Name the benefit: less JavaScript sent to the browser and direct data access.

=== n62
--- mistakes
- **Marking every file "use client".** Only the entry file of a client subtree needs it.
- **Importing server-only code into client files.** Use the `server-only` package to catch this.
--- followups
n63, n61, n67, n70
--- tip
Give a table-style comparison: data access, interactivity, bundle cost.

=== n63
--- mistakes
- **Putting it at the top of large trees.** Push it down to the smallest interactive component.
--- followups
n62, n67, n72, n64
--- tip
Name triggers: state, effects, event handlers and browser APIs.

=== n64
--- mistakes
- **Expecting useState to work.** Server Components can't use state or effect hooks; they can call `use` with promises in some cases and server-only helpers.
--- followups
n61, n62, n69, rh11
--- tip
Explain why: they render once on the server and never re-render in the browser.

=== n65
--- mistakes
- **Making a Client Component async.** That isn't supported; fetch in an effect, a library or pass a promise and use `use`.
--- followups
n53, n64, rh11, n62
--- tip
Contrast with async Server Components.

=== n66
--- mistakes
- **Creating context in a Server Component.** Providers must be Client Components.
- **Wrapping the whole layout as client.** Make a small provider component and pass server children into it.
--- followups
n72, rh3, n76, n63
--- tip
Show the `Providers` client component pattern.

=== n67
--- mistakes
- **Thinking the boundary is per component.** Everything imported into a client file becomes client code.
--- followups
n70, n71, n72, n63
--- tip
Describe the boundary as the "use client" entry file and its imports.

=== n68
--- mistakes
- **Passing Date or Map objects and expecting them unchanged.** Check which types are supported; convert others.
--- followups
n77, n52, n72, n76
--- tip
Mention passing promises and unwrapping them with `use`.

=== n69
--- mistakes
- **Using browser APIs.** `window` and `localStorage` don't exist on the server.
--- followups
n74, n64, n61, n73
--- tip
List the limits with the fix for each.

=== n70
--- mistakes
- **Thinking the client component makes the parent client.** The parent stays a Server Component.
--- followups
n71, n72, n67, n63
--- tip
Say this is the normal direction and works everywhere.

=== n71
--- mistakes
- **Importing a Server Component into a client file.** It becomes client code; pass it as children instead.
--- followups
n72, n70, n67, n76
--- tip
Show the children pattern as the solution.

=== n72
--- mistakes
- **Forgetting the client wrapper doesn't control rendering of its children.** The server renders children before passing them.
--- followups
n71, n66, n70, n67
--- tip
Use a modal or provider wrapping server content as the example.

=== n73
--- mistakes
- **Importing client-only libraries into Server Components.** Wrap them in a small client component.
--- followups
n63, n69, n148, n133
--- tip
Describe the wrapper pattern for third-party components.

=== n74
--- mistakes
- **Checking typeof window in Server Components.** Move the code into a Client Component or an effect.
--- followups
n69, n133, n63, n80
--- tip
Mention `next/dynamic` with SSR off for browser-only widgets.

=== n75
--- mistakes
- **Treating them as opposites.** "use client" marks a client boundary; "use server" marks server functions callable from the client.
--- followups
n60, n63, n59, n62
--- tip
Give one example for each directive.

=== n76
--- mistakes
- **Expecting shared state across the boundary.** Server state comes from data; client state lives in the browser; sync through props, actions and revalidation.
--- followups
n52, n66, n59, n144
--- tip
Describe the loop: server renders, client mutates with an action, server revalidates.

=== n77
--- mistakes
- **Passing functions as props to client components.** Only Server Actions can cross as callable functions.
--- followups
n52, n68, n156, n59
--- tip
Name what can and can't be serialised.

=== n78
--- mistakes
- **Using browser or server-only APIs in shared components.** They must work in both environments.
--- followups
n62, n67, n63, n70
--- tip
Give an example, such as a presentational button.

=== n79
--- mistakes
- **Rendering different output on server and client.** Dates, random values and `window` checks cause mismatches.
--- followups
n80, n61, n156, n74
--- tip
Explain that hydration attaches event handlers to existing HTML.

=== n80
--- mistakes
- **Silencing the warning everywhere.** Use `suppressHydrationWarning` only for known cases like timestamps.
- **Reading localStorage during render.** Read it in an effect after mount.
--- followups
n79, n74, n153, n133
--- tip
List common causes and the fix for each.

=== n81
--- mistakes
- **Calling API routes from getServerSideProps.** Call the logic directly to avoid an extra network hop.
--- followups
n82, n84, n100, n92
--- tip
Mention the file lives in `pages/api`.

=== n82
--- mistakes
- **Accepting every method.** Return 405 for methods you don't support.
--- followups
n83, n81, n84, n100
--- tip
Name the methods and how you'd restrict them.

=== n83
--- mistakes
- **No 405 fallback.** Unhandled methods should return 405 with an `Allow` header.
--- followups
n82, n84, n100, n81
--- tip
Contrast a switch on `req.method` with App Router exported functions.

=== n84
--- mistakes
- **Assuming GET handlers are cached.** Since Next.js 15 they're dynamic by default.
--- followups
n85, n86, n87, n90
--- tip
Show exporting `GET` and `POST` functions from a route file.

=== n85
--- mistakes
- **Placing route and page files in the same folder.** They conflict at the same path.
--- followups
n84, n87, n90, n100
--- tip
Explain it uses Web Request and Response objects.

=== n86
--- mistakes
- **Reading the body twice.** Streams can be read only once.
- **Skipping validation.** Validate the parsed body.
--- followups
n87, n84, n94, n100
--- tip
Mention `request.json()` and `request.formData()`.

=== n87
--- mistakes
- **Forgetting status codes.** Pass a status for errors instead of always 200.
--- followups
n86, n90, n100, n84
--- tip
Show `Response.json(data, { status })`.

=== n88
--- mistakes
- **Insecure session cookies.** Use `httpOnly`, `secure` and `sameSite`.
--- followups
n169, n106, n113, n89
--- tip
Name the cookie options you set for sessions.

=== n89
--- mistakes
- **Trusting forwarded headers blindly.** Only trust them from your own proxy.
--- followups
n88, n168, n93, n90
--- tip
Show reading and setting headers in one handler.

=== n90
--- mistakes
- **Using NextResponse where plain Response works.** Use it for helpers like redirects, rewrites and cookies.
--- followups
n84, n101, n104, n105
--- tip
Name what each class adds on top of the Web standard.

=== n91
--- mistakes
- **Not validating the param.** Treat it as user input.
--- followups
n16, n84, n86, n100
--- tip
Show a `[id]/route` handler returning 404 when missing.

=== n92
--- mistakes
- **Relying on middleware alone.** Check auth inside the handler too.
--- followups
n111, n107, n120, n99
--- tip
Explain checking the session and returning 401 or 403.

=== n93
--- mistakes
- **Allowing every origin with credentials.** That's insecure and browsers reject it.
- **Forgetting OPTIONS preflight.** Handle it for non-simple requests.
--- followups
n166, n89, n84, n101
--- tip
Explain when CORS applies and that it's enforced by browsers.

=== n94
--- mistakes
- **Buffering large files in memory.** Stream them or upload directly to storage with signed URLs.
- **No file type or size checks.**
--- followups
n86, n59, n100, n84
--- tip
Recommend direct-to-storage uploads for large files.

=== n95
--- mistakes
- **Buffering at a proxy.** Check hosting settings so chunks arrive as sent.
--- followups
n58, ai20, n97, n84
--- tip
Mention ReadableStream and AI responses as common uses.

=== n96
--- mistakes
- **Using Node-only libraries.** Edge runtime lacks many Node APIs.
--- followups
n97, n109, n179, n84
--- tip
Name a good use: fast, light logic close to users.

=== n97
--- mistakes
- **Choosing Edge by default.** Database drivers and Node APIs often need the Node.js runtime.
--- followups
n96, n109, n179, n110
--- tip
Compare start time, API support and limits.

=== n98
--- mistakes
- **Doing heavy work in global middleware.** It runs on many requests; keep it light.
--- followups
n101, n103, n92, n99
--- tip
Mention a wrapper function pattern for per-route logic.

=== n99
--- mistakes
- **In-memory counters on serverless.** Instances don't share memory; use a shared store like Redis.
--- followups
n98, n92, n100, ai44
--- tip
Explain token bucket or sliding window and where state lives.

=== n100
--- mistakes
- **Leaking stack traces to clients.** Return a safe message and log details.
--- followups
n35, n87, n186, n99
--- tip
Describe consistent error responses with status codes.

=== n101
--- mistakes
- **Doing database queries in middleware.** It runs on every matched request; keep it fast.
- **Relying on it as the only auth check.** Check auth where data is accessed too.
--- followups
n102, n103, n107, n110
--- tip
Name good uses: redirects, rewrites, headers and simple auth checks.

=== n102
--- mistakes
- **Putting the file in app/.** It belongs in the project root or `src/`.
--- followups
n101, n103, n108, n109
--- tip
Mention one file per project with a matcher.

=== n103
--- mistakes
- **Matching static assets.** Exclude `_next` and image files so middleware doesn't run for them.
--- followups
n101, n102, n107, n108
--- tip
Show a matcher that skips static files.

=== n104
--- mistakes
- **Redirect loops.** Don't redirect to a path that the same rule matches.
--- followups
n105, n164, n107, n21
--- tip
Contrast redirects that change the URL with rewrites that don't.

=== n105
--- mistakes
- **Using rewrites where redirects are needed.** Users and search engines see the original URL with rewrites.
--- followups
n104, n165, n167, n101
--- tip
Give an A/B test or multi-tenant example.

=== n106
--- mistakes
- **Treating cookie values as trusted.** Verify signed tokens before using them.
--- followups
n88, n169, n107, n113
--- tip
Show reading a session cookie and redirecting when missing.

=== n107
--- mistakes
- **Only checking in middleware.** Verify again in Server Components, actions and handlers.
--- followups
n115, n111, n120, n92
--- tip
Explain middleware as a fast first check, not the only guard.

=== n108
--- mistakes
- **Assuming it runs after redirects in config.** Headers and redirects from config run before middleware.
--- followups
n101, n164, n165, n103
--- tip
List the order: config headers and redirects, middleware, rewrites, then routes.

=== n109
--- mistakes
- **Using Node APIs in middleware without checking runtime.** Historically it ran on the Edge runtime; check your version's support.
--- followups
n97, n110, n96, n101
--- tip
Mention the runtime limits that affect library choice.

=== n110
--- mistakes
- **Large bundles or slow calls.** They delay every matched request.
--- followups
n109, n101, n107, n97
--- tip
List limits and how you'd work around each.

=== n111
--- mistakes
- **Storing tokens in localStorage.** Prefer httpOnly cookies to limit XSS damage.
- **Checking auth only on the client.** Always check on the server.
--- followups
n112, n113, n116, n120
--- tip
Describe the full flow: sign-in, session cookie, server checks.

=== n112
--- mistakes
- **Missing the secret in production.** Auth.js needs a secret set to sign sessions.
--- followups
n117, n118, n119, n113
--- tip
Name what it handles: providers, sessions, callbacks.

=== n113
--- mistakes
- **Long sessions with no rotation.** Expire and refresh sessions.
--- followups
n111, n116, n88, n119
--- tip
Compare database sessions and JWT sessions.

=== n114
--- mistakes
- **Redirecting on the client after rendering.** Redirect from getServerSideProps so protected content never renders.
--- followups
n37, n107, n111, n115
--- tip
Show returning a redirect object when there is no session.

=== n115
--- mistakes
- **Matching too broadly.** Exclude public pages and assets.
--- followups
n107, n103, n111, n120
--- tip
Pair middleware with server-side checks.

=== n116
--- mistakes
- **Storing sensitive data in the JWT.** The payload is readable by anyone; it's signed, not encrypted.
- **No expiry or revocation plan.**
--- followups
n113, n111, n88, n92
--- tip
Discuss short-lived tokens with refresh tokens.

=== n117
--- mistakes
- **Wrong callback URLs.** Each environment needs its redirect URL registered with the provider.
--- followups
n112, n118, n120, n113
--- tip
Walk through the OAuth redirect flow.

=== n118
--- mistakes
- **Using it in Server Components.** It's a client hook; use the server helper instead.
--- followups
n119, n112, n113, n66
--- tip
Mention the session provider it needs.

=== n119
--- mistakes
- **Fetching the session repeatedly.** Cache the lookup per request.
--- followups
n118, n113, n120, n48
--- tip
Show calling the auth helper in an async Server Component.

=== n120
--- mistakes
- **Hiding buttons as the only protection.** Enforce roles on the server for every action and query.
--- followups
n107, n92, n111, n59
--- tip
Describe a central permission check reused by pages, actions and handlers.

=== n121
--- mistakes
- **Missing width and height.** They prevent layout shift; use `fill` with a sized parent otherwise.
- **Missing alt text.**
--- followups
n122, n124, n125, n123
--- tip
Name what it does: resizing, modern formats, lazy loading.

=== n122
--- mistakes
- **Using it for tiny icons.** SVGs or inline icons are simpler.
--- followups
n121, n124, n138, n123
--- tip
Tie benefits to Core Web Vitals.

=== n123
--- mistakes
- **Lazy loading the hero image.** Above-the-fold images should load eagerly.
--- followups
n124, n121, n130, n138
--- tip
Explain how lazy loading improves initial load.

=== n124
--- mistakes
- **Marking many images as priority.** Only the main above-the-fold image should be.
--- followups
n123, n121, n138, n122
--- tip
Connect it to Largest Contentful Paint.

=== n125
--- mistakes
- **Allowing any host.** Wide patterns let others use your optimiser; list exact hosts.
--- followups
n121, n11, n122, n9
--- tip
Show a `remotePatterns` entry.

=== n126
--- mistakes
- **Loading fonts with link tags too.** That double-loads fonts.
--- followups
n127, n138, n150, n151
--- tip
Explain self-hosting and no layout shift.

=== n127
--- mistakes
- **Assuming it covers all fonts.** Use next/font to get the full benefit.
--- followups
n126, n138, n128, n150
--- tip
Mention font-display and size-adjust.

=== n128
--- mistakes
- **Using beforeInteractive for analytics.** It delays the page; use `afterInteractive` or `lazyOnload`.
--- followups
n136, n138, n8, n129
--- tip
Name the strategies with an example each.

=== n129
--- mistakes
- **Importing large libraries into shared code.** They end up in every page.
--- followups
n130, n132, n135, n134
--- tip
Explain automatic per-route splitting.

=== n130
--- mistakes
- **Dynamic imports for tiny components.** The extra request can cost more than it saves.
--- followups
n132, n133, n129, n131
--- tip
Give an example: a heavy chart below the fold.

=== n131
--- mistakes
- **Using it with SSR expectations.** next/dynamic integrates better with Next.js rendering.
--- followups
n132, n130, n57, n129
--- tip
Compare React.lazy and next/dynamic.

=== n132
--- mistakes
- **Calling it inside components.** Call it at module level.
--- followups
n133, n130, n131, n129
--- tip
Mention the loading option.

=== n133
--- mistakes
- **Using ssr: false in Server Components.** That option must be used inside a Client Component.
--- followups
n132, n74, n80, n130
--- tip
Give a browser-only library as the example.

=== n134
--- mistakes
- **Importing whole libraries.** Import specific functions so unused code is dropped.
--- followups
n135, n129, n130, n189
--- tip
Mention ES modules are needed for tree shaking.

=== n135
--- mistakes
- **Not checking after adding a dependency.** Analyse bundles in PRs.
--- followups
n134, n129, n189, n138
--- tip
Name the bundle analyzer and what you'd look for.

=== n136
--- mistakes
- **Loading every script on every page.** Load scripts only where needed.
--- followups
n128, n138, n129, n123
--- tip
Mention Partytown-style worker offloading as an option.

=== n137
--- mistakes
- **Assuming every webpack plugin works.** Check compatibility.
--- followups
n189, n176, n129, n11
--- tip
Explain the speed benefit in development.

=== n138
--- mistakes
- **Measuring only lab data.** Use real-user data too.
--- followups
n124, n126, n121, n135
--- tip
Name LCP, INP and CLS with one fix each.

=== n139
--- mistakes
- **Caching personal data publicly.** Separate shared and private data.
--- followups
n140, n141, n142, n144
--- tip
Walk through the cache layers.

=== n140
--- mistakes
- **Expecting dynamic routes to be cached.** Only static routes are stored.
--- followups
n141, n142, n144, n49
--- tip
Explain when it's invalidated.

=== n141
--- mistakes
- **Expecting fresh data after a mutation without refresh.** Revalidate or call `router.refresh()`.
--- followups
n140, n142, n144, n26
--- tip
Explain it lives in the browser.

=== n142
--- mistakes
- **Assuming it caches everything.** It caches fetch results you opt in.
--- followups
n141, n140, n144, n45
--- tip
Explain persistence across requests and deployments.

=== n143
--- mistakes
- **Opting out globally.** Opt out per fetch or route only where freshness matters.
--- followups
n46, n51, n49, n142
--- tip
Name route-level and fetch-level options.

=== n144
--- mistakes
- **Revalidating too broadly.** Use tags to target data.
--- followups
n145, n42, n59, n142
--- tip
Contrast path and tag invalidation.

=== n145
--- mistakes
- **Untagged fetches.** Add tags to data you'll invalidate.
--- followups
n144, n42, n45, n142
--- tip
Show tagging a fetch and revalidating it in an action.

=== n146
--- mistakes
- **Building class names dynamically.** Tailwind can't detect them; use full class strings.
--- followups
n150, n152, n153, n154
--- tip
Mention why it suits Server Components.

=== n147
--- mistakes
- **Skipping the registry setup.** Without it, styles flash on load.
--- followups
n148, n152, n146, n63
--- tip
Explain the style registry for server rendering.

=== n148
--- mistakes
- **Using runtime CSS-in-JS in Server Components.** It needs client context.
--- followups
n147, n152, n146, n63
--- tip
Recommend zero-runtime options.

=== n149
--- mistakes
- **Forgetting to install sass.**
--- followups
n15, n14, n146, n154
--- tip
Mention module support with Sass.

=== n150
--- mistakes
- **Importing it in many places.** Import it once in the root layout.
--- followups
n14, n155, n151, n146
--- tip
Say what belongs there: resets, variables, base styles.

=== n151
--- mistakes
- **Hard-coding colors everywhere.** Define tokens once.
--- followups
n153, n150, n146, n126
--- tip
Show theme switching through variables.

=== n152
--- mistakes
- **Using libraries that need client context.**
--- followups
n146, n15, n148, n150
--- tip
Recommend CSS Modules or Tailwind.

=== n153
--- mistakes
- **Flash of wrong theme.** Set the theme before paint with a small inline script.
--- followups
n151, n80, n146, n66
--- tip
Explain system preference plus user override.

=== n154
--- mistakes
- **Overriding the default config without needed plugins.**
--- followups
n146, n149, n150, n14
--- tip
Mention Tailwind uses PostCSS.

=== n155
--- mistakes
- **Relying on import order across pages.** Keep styles scoped to avoid conflicts.
--- followups
n14, n150, n15, n146
--- tip
Explain specificity versus import order.

=== n156
--- mistakes
- **Thinking it's HTML.** It's a compact description of the server-rendered tree used to update the client.
--- followups
n61, n79, n77, n141
--- tip
Explain its role during navigation.

=== n157
--- mistakes
- **Expecting it to work everywhere.** It needs Suspense boundaries around dynamic parts.
--- followups
n58, n49, n3, n140
--- tip
Describe a static shell with dynamic holes.

=== n158
--- mistakes
- **Using actions for public APIs.** Use Route Handlers for third-party clients.
--- followups
n59, n84, n159, n161
--- tip
Contrast who calls each.

=== n159
--- mistakes
- **No validation or auth.** Check both in the action.
--- followups
n59, rh12, rh13, n161
--- tip
Mention progressive enhancement.

=== n160
--- mistakes
- **Using the old hook name.** `useFormState` was renamed to `useActionState` in React 19.
--- followups
rh12, rh13, n159, n59
--- tip
Show both hooks in one form.

=== n161
--- mistakes
- **No rollback message on failure.**
--- followups
rh14, n59, n144, n54
--- tip
Use a like button as the example.

=== n162
--- mistakes
- **Doing user-visible work in it.** It runs after the response.
--- followups
n59, n84, n186, n45
--- tip
Give logging as the example.

=== n163
--- mistakes
- **Mixing up 401 and 403.** 401 means not signed in, 403 means not allowed.
--- followups
n120, n10, n107, n111
--- tip
Explain the matching special files.

=== n164
--- mistakes
- **Using temporary redirects for permanent moves.** Use permanent so search engines pass signals.
--- followups
n165, n104, n166, n190
--- tip
Mention 308 versus 307.

=== n165
--- mistakes
- **Proxying without caching or auth thought.**
--- followups
n164, n105, n93, n166
--- tip
Give an example of hiding an external API path.

=== n166
--- mistakes
- **Forgetting security headers.** Set them for all routes.
--- followups
n164, n93, n89, n11
--- tip
Name a few security headers.

=== n167
--- mistakes
- **Expecting Pages Router i18n config in the App Router.** Use a `[lang]` segment and middleware.
--- followups
n105, n101, n190, n16
--- tip
Mention hreflang for SEO.

=== n168
--- mistakes
- **Calling it in client code.** It's server-only.
--- followups
n169, n50, n89, n88
--- tip
Mention reading it makes a route dynamic.

=== n169
--- mistakes
- **Setting cookies during render.** Set them in actions or handlers.
--- followups
n168, n88, n106, n113
--- tip
Show reading and setting in the right places.

=== n170
--- mistakes
- **Leaving it unprotected.** Use a secret to enable it.
--- followups
n171, n42, n49, n144
--- tip
Explain the CMS preview flow.

=== n171
--- mistakes
- **Using it in the App Router.** Use draft mode there.
--- followups
n170, n36, n4, n42
--- tip
Explain how it bypasses static generation.

=== n172
--- mistakes
- **Not transpiling shared packages.** Configure transpile options.
--- followups
n173, n189, n177, n11
--- tip
Mention a workspace tool like Turborepo.

=== n173
--- mistakes
- **Different aliases in tests.** Keep test and build config in sync.
--- followups
n172, n11, n181, n180
--- tip
Show a tsconfig paths example.

=== n174
--- mistakes
- **Using export with server features.** Static export can't run Server Actions or dynamic routes.
--- followups
n175, n177, n176, n11
--- tip
Contrast standalone and export.

=== n175
--- mistakes
- **Expecting image optimisation.** It needs a server or a custom loader.
--- followups
n174, n177, n121, n59
--- tip
List what doesn't work.

=== n176
--- mistakes
- **Judging performance in dev.** Dev mode is slower and unoptimised.
--- followups
n177, n189, n137, n174
--- tip
Explain why to test production builds.

=== n177
--- mistakes
- **Forgetting caching config when self-hosting.** Plan cache storage across instances.
--- followups
n174, n178, n97, n189
--- tip
Compare managed features against control.

=== n178
--- mistakes
- **Using a custom server without need.** You lose some optimisations.
--- followups
n177, n174, n101, n97
--- tip
Give a valid use case.

=== n179
--- mistakes
- **Edge for database-heavy pages.** Distance to the database can cancel the benefit.
--- followups
n97, n96, n109, n3
--- tip
Explain when edge helps.

=== n180
--- mistakes
- **Only unit tests.** Add end-to-end tests for key flows.
--- followups
n181, n183, n184, n185
--- tip
Describe a testing pyramid.

=== n181
--- mistakes
- **Testing implementation details.** Test what users see.
--- followups
n180, n182, n184, n173
--- tip
Mention Vitest as an option too.

=== n182
--- mistakes
- **Mocking the wrong module.** Mock `next/navigation` for the App Router.
--- followups
n181, n20, n180, n183
--- tip
Show a simple mock.

=== n183
--- mistakes
- **Testing against dev server.** Use a production build.
--- followups
n180, n181, n184, n185
--- tip
Mention running in CI.

=== n184
--- mistakes
- **Unit testing async Server Components directly.** Support is limited; use end-to-end tests.
--- followups
n183, n180, n181, n61
--- tip
Explain the current tooling limits.

=== n185
--- mistakes
- **Not testing error paths.**
--- followups
n180, n84, n100, n181
--- tip
Show calling the handler with a Request.

=== n186
--- mistakes
- **Debugging only in the browser.** Server code logs in the terminal.
--- followups
n187, n188, n189, n35
--- tip
Mention Node inspector.

=== n187
--- mistakes
- **Thinking it shows in production.** It's development only.
--- followups
n186, n80, n35, n188
--- tip
Explain what it reports.

=== n188
--- mistakes
- **Expecting Server Components in the tree.** DevTools shows client components mostly.
--- followups
n186, n187, r163, n61
--- tip
Mention the profiler.

=== n189
--- mistakes
- **Ignoring large dependencies.** They slow builds.
--- followups
n135, n137, n176, n172
--- tip
Describe measuring before changing.

=== n190
--- mistakes
- **Client-rendered content for SEO pages.** Render it on the server.
--- followups
n191, n192, n194, n195
--- tip
List metadata, sitemap, canonical and structured data.

=== n191
--- mistakes
- **Duplicate titles.** Write unique titles per page.
--- followups
n192, n190, n194, n195
--- tip
Show static and dynamic metadata.

=== n192
--- mistakes
- **Missing absolute image URLs.** Set metadataBase.
--- followups
n191, n190, n194, n121
--- tip
Mention opengraph-image files.

=== n193
--- mistakes
- **Generating every page.** Prebuild popular ones.
--- followups
n38, n16, n40, n194
--- tip
Explain dynamicParams.

=== n194
--- mistakes
- **Listing redirecting URLs.** Only canonical 200 pages belong.
--- followups
n195, n190, n191, n193
--- tip
Mention real lastmod dates.

=== n195
--- mistakes
- **Blocking CSS or JS.** Crawlers need them to render pages.
--- followups
n194, n190, n9, n191
--- tip
Remember robots blocks crawling, not indexing.

=== n196
--- mistakes
- **Mixing up caching defaults.** Version 15 changed fetch caching defaults.
--- followups
n5, n44, n197, n198
--- tip
Name one headline change per version.

=== n197
--- mistakes
- **Migrating everything at once.** Move routes gradually.
--- followups
n5, n4, n198, n36
--- tip
Explain both routers can coexist.

=== n198
--- mistakes
- **Overusing "use client".** It throws away Server Component benefits.
--- followups
n5, n63, n141, n80
--- tip
List three pitfalls and fixes.

=== n199
--- mistakes
- **Claiming one is always best.** Pick based on the project's needs.
--- followups
n1, n3, n2, n157
--- tip
Compare by rendering model and use case.
