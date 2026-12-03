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
- **Forgetting the trade-offs.** Server features need a Node or edge runtime to host; a static export gives up several of them.
- **Ignoring the build pipeline.** Bundling, code splitting and image optimisation are features too, not just routing.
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
- **Sharing layouts by copying JSX.** In the Pages Router, persistent layouts come from `_app` or a per-page `getLayout` pattern.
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
- **Using index files in the App Router.** Routes come from `page` files, not `index` files.
- **Expecting special files to be routes.** `layout`, `loading` and `error` files shape a route but don't create one.
--- followups
n16, n27, n32, n17
--- tip
Sketch a small folder tree and the URLs it produces.

=== n7
--- mistakes
- **Fetching data in _app.** `getInitialProps` in `_app` disables automatic static optimisation for every page.
- **Using it in the App Router.** In `app/`, the root `layout` replaces `_app`.
- **Putting page-specific providers in _app.** Everything there wraps every page, so it ships everywhere.
- **Forgetting it persists between pages.** State in `_app` survives client navigation, which is useful but can leak data between pages.
--- followups
n8, n31, n4, n150
--- tip
Say what you'd put there (global CSS, providers, persistent layout) and what the App Router uses instead.

=== n8
--- mistakes
- **Adding interactive code to _document.** It only renders on the server; event handlers and client state won't work there.
- **Using it for page titles.** Per-page head tags belong in `next/head` (Pages Router) or the Metadata API (App Router).
- **Adding stylesheets or scripts there that belong in pages.** Global head content in `_document` loads on every page.
- **Expecting it to run on the client.** It only renders on the server for the initial HTML.
--- followups
n7, n31, n191, n128
--- tip
Keep it short: `_document` customises the `<html>` and `<body>` shell, and the App Router does this in the root layout.

=== n9
--- mistakes
- **Including /public in URLs.** A file at `public/logo.png` is served at `/logo.png`.
- **Storing secrets there.** Everything in `public/` is downloadable by anyone.
- **Serving large images directly.** Use `next/image` so images are resized and compressed.
- **Putting files there that need processing.** Files are served as-is; nothing is bundled or optimised.
--- followups
n121, n195, n194, n11
--- tip
Give examples of what belongs there: favicons, robots files, verification files and static downloads.

=== n10
--- mistakes
- **Returning a 200 with "not found" text.** Search engines treat that as a soft 404; call `notFound()` so the response has a 404 status.
- **Forgetting nested not-found files.** In the App Router, a `not-found` file can live in any segment for a section-specific page.
- **Making the not-found page heavy.** It should load fast and link back to useful pages.
--- followups
n35, n32, n190, n198
--- tip
Mention both routers: `pages/404.js` and `app/not-found.js` with `notFound()`.

=== n11
--- mistakes
- **Putting secrets in config.** Values in `env` inside the config get inlined into the client bundle.
- **Expecting changes without a restart.** Config changes need the dev server restarted.
- **Using CommonJS in a TypeScript config.** `next.config.ts` uses ES module syntax and types from `next`.
- **Adding image hosts with wildcards.** Broad patterns let others use your image optimiser.
--- followups
n164, n165, n166, n174
--- tip
Name a few real options you've used, such as redirects, headers, images and output.

=== n12
--- mistakes
- **Committing .env files with secrets.** Commit an example file and keep real values in the host's settings.
- **Expecting runtime values in the browser.** Client-side variables are inlined at build time, so changing them needs a rebuild.
- **Reading env vars in client code without the prefix.** They come through as `undefined` in the browser.
--- followups
n13, n11, n177, n92
--- tip
Explain the load order of `.env`, `.env.local` and environment-specific files.

=== n13
--- mistakes
- **Prefixing secrets with NEXT_PUBLIC_.** That exposes them in the JavaScript bundle to every visitor.
- **Reading dynamic keys.** Only direct references like `process.env.NEXT_PUBLIC_API_URL` are replaced; `process.env[name]` isn't.
- **Expecting runtime changes in the browser.** Public values are inlined at build time, so changing them needs a rebuild.
--- followups
n12, n11, n92, n77
--- tip
State the rule plainly: no prefix stays on the server, the prefix means public.

=== n14
--- mistakes
- **Importing global CSS from any component.** Global stylesheets go in the root layout (or `_app` in the Pages Router).
- **Expecting class names to be scoped automatically.** Only CSS Modules are scoped; plain CSS is global.
- **Importing CSS from node_modules in the wrong place.** Third-party global CSS should be imported once, near the root.
--- followups
n15, n150, n155, n146
--- tip
Contrast global CSS, CSS Modules and Tailwind, and when you'd use each.

=== n15
--- mistakes
- **Using hyphenated class names with dot access.** `styles.my-button` won't work; use `styles["my-button"]` or camelCase.
- **Styling elements without a class.** Module files need class selectors; bare element selectors aren't scoped.
- **Composing too much across files.** Heavy `composes` chains make styles hard to trace.
--- followups
n14, n155, n146, n152
--- tip
Explain that class names are hashed at build time to avoid collisions.

=== n16
--- mistakes
- **Treating params as synchronous in newer versions.** In Next.js 15, `params` is a promise in pages and layouts; await it.
- **Not handling unknown slugs.** Call `notFound()` when the record doesn't exist.
- **Forgetting static params.** Add `generateStaticParams` to prebuild known pages.
- **Using the same slug for unrelated content.** Slugs must be unique within the route.
--- followups
n17, n18, n193, n91
--- tip
Show a `[slug]` page that loads data, handles missing records and prebuilds popular pages.

=== n17
--- mistakes
- **Expecting a string.** A catch-all param is an array of segments.
- **Forgetting it doesn't match the base path.** `[...slug]` doesn't match `/docs` itself; use `[[...slug]]` for that.
- **Not validating segment count.** Unexpected extra segments should return 404 rather than render a broken page.
--- followups
n18, n19, n16, n6
--- tip
Use a docs site as the example: `/docs/a/b/c` gives `["a", "b", "c"]`.

=== n18
--- mistakes
- **Using a catch-all where one segment is enough.** It accepts URLs you didn't plan for; validate segments.
- **Mixing up the types.** `[slug]` gives a string; `[...slug]` gives an array.
- **Forgetting static params for catch-alls.** Prebuild known paths with `generateStaticParams` too.
--- followups
n17, n19, n16, n91
--- tip
Answer with one URL example for each pattern.

=== n19
--- mistakes
- **Not handling undefined.** On the base route the param is `undefined`, so code must handle the missing value.
- **Overlapping with a page file.** You can't have both an optional catch-all and a separate page for the same base path.
- **Using it when two separate routes would be clearer.** Optional catch-alls can hide routing mistakes.
--- followups
n17, n18, n6, n16
--- tip
Explain the difference from `[...slug]` with the base URL as the example.

=== n20
--- mistakes
- **Importing from the wrong package.** The App Router uses `next/navigation`; `next/router` is for the Pages Router.
- **Using it in Server Components.** It's a client hook; Server Components use `redirect()` instead.
- **Expecting router.query in the App Router.** Use `useParams` and `useSearchParams` instead.
--- followups
n21, n22, n24, n182
--- tip
Name the related App Router hooks: `usePathname`, `useSearchParams` and `useParams`.

=== n21
--- mistakes
- **Using push after login redirects.** `replace` avoids sending users back to the login page with the back button.
- **Using the router instead of links.** Use `Link` for normal navigation so pages prefetch and stay accessible.
- **Using either for external URLs.** Assign `window.location` or use a plain link for other sites.
--- followups
n22, n20, n25, n104
--- tip
Give the login redirect as the classic `replace` example.

=== n22
--- mistakes
- **Navigating during render.** Call the router in event handlers or effects, not while rendering.
- **Using client navigation on the server.** Server Components and Server Actions use `redirect()`.
- **Forgetting to await navigation in tests.** Navigation is asynchronous; wait for the new page.
--- followups
n21, n20, n104, n159
--- tip
Cover both sides: `useRouter` in client code and `redirect()` on the server.

=== n23
--- mistakes
- **Expecting it in the App Router.** Shallow routing is a Pages Router option; the App Router updates the URL with `useSearchParams` and the History API.
- **Assuming data reloads.** Shallow routing skips data fetching functions by design.
- **Using it to load new data.** Shallow routing skips data fetching, so the page won't refresh its props.
--- followups
n24, n21, n4, n141
--- tip
Use filters in the URL as the example.

=== n24
--- mistakes
- **Reading search params in a layout.** Layouts don't receive them; read them in the page.
- **Forgetting Suspense.** `useSearchParams` in a static route needs a Suspense boundary, or the route falls back to client rendering.
- **Not validating values.** Query strings are user input; parse and validate them.
- **Encoding values by hand.** Use `URLSearchParams` so special characters are escaped correctly.
--- followups
n20, n23, n50, n16
--- tip
Show both reading `searchParams` in a page and `useSearchParams` in a client component.

=== n25
--- mistakes
- **Wrapping an anchor inside Link.** Modern Next.js renders the `<a>` itself.
- **Using Link for external sites.** A plain `<a>` is fine there.
- **Using buttons for navigation.** Links stay crawlable and open in new tabs.
- **Disabling prefetch everywhere.** It makes navigation slower; only turn it off for expensive routes.
--- followups
n26, n21, n22, n141
--- tip
Mention client-side navigation and prefetching as Link's two main benefits.

=== n26
--- mistakes
- **Assuming prefetching works in development.** It only runs in production builds.
- **Prefetching heavy dynamic pages everywhere.** Turn it off for links to expensive routes when it wastes bandwidth.
- **Expecting prefetched data to stay fresh forever.** The client router cache expires prefetched data.
--- followups
n25, n141, n34, n49
--- tip
Explain that links in the viewport prefetch, and dynamic routes prefetch up to the nearest loading boundary.

=== n27
--- mistakes
- **Expecting the group name in the URL.** `(marketing)` is left out of the path.
- **Creating conflicting routes.** Two groups can't both define the same URL.
- **Multiple root layouts by accident.** Each group with its own root layout causes a full page load when moving between them.
--- followups
n30, n6, n28, n31
--- tip
Give the example of separate layouts for marketing pages and the app area.

=== n28
--- mistakes
- **Forgetting default files.** Slots need a `default` file so hard refreshes don't 404.
- **Expecting slots in the URL.** `@slot` folders don't add URL segments.
- **Overusing slots for simple layouts.** Plain components are simpler when panels don't need their own loading or error states.
--- followups
n29, n27, n30, n34
--- tip
Use a dashboard with independent panels as the example.

=== n29
--- mistakes
- **Forgetting the full page.** A refresh or shared link shows the normal route, so that page must exist.
- **Mixing up the markers.** `(.)`, `(..)` and `(...)` refer to route segments, not file folders.
- **No way to close the modal.** Handle Escape, a close button and router.back().
--- followups
n28, n30, n6, n27
--- tip
Use the photo-modal example: a modal on click, a full page on refresh.

=== n30
--- mistakes
- **Fetching the same data in each layout without caching.** Use the fetch cache or `React.cache` to dedupe.
- **Expecting layouts to re-render on navigation.** They keep state; use a template if you need a reset.
- **Duplicating UI between sibling layouts.** Move shared parts up a level or into a route group's layout.
--- followups
n31, n33, n27, n48
--- tip
Sketch a root layout, a dashboard layout and a page, and say what each owns.

=== n31
--- mistakes
- **Leaving out html and body in the root layout.** The root layout must render them.
- **Putting page-specific state in layouts.** Layouts persist across navigation.
- **Fetching data the layout doesn't need.** Every page in the segment waits for it.
--- followups
n30, n33, n32, n7
--- tip
Mention layouts don't receive search params and stay mounted between pages.

=== n32
--- mistakes
- **Forgetting the page makes the route public.** Without a page file there's no URL.
- **Making the whole page a Client Component.** Keep the page on the server and move interactive parts into small client components.
- **Exporting other things from page files.** Only certain exports like metadata and config are allowed.
--- followups
n31, n6, n16, n63
--- tip
Explain which props a page receives (params and search params).

=== n33
--- mistakes
- **Using templates by default.** They remount on every navigation and lose state; use layouts unless you need that.
- **Expecting templates to keep form input.** They remount, so input state is lost on navigation.
- **Using one for analytics.** Page-view tracking is better done with a client component that reads the pathname.
--- followups
n31, n30, n34, n35
--- tip
Give a reason to use one, such as restarting an enter animation per page.

=== n34
--- mistakes
- **Thinking it replaces all Suspense.** It's one boundary per segment; add smaller Suspense boundaries for parts of a page.
- **Heavy skeletons.** Loading UIs should be light so they appear instantly.
- **Expecting it on the first visit without streaming.** It shows while the server streams, not after data arrives.
--- followups
n57, n58, n35, n56
--- tip
Explain it wraps the page in Suspense automatically.

=== n35
--- mistakes
- **Making it a Server Component.** Error files must be Client Components.
- **Expecting it to catch root layout errors.** Use `global-error` for those.
- **Hiding errors from logs.** Report them to monitoring before showing a friendly message.
- **Showing the raw error message.** In production, server error messages are hidden; show friendly copy.
--- followups
n34, n10, n100, n186
--- tip
Mention the `reset` function that lets users retry.

=== n36
--- mistakes
- **Using it for per-user data.** It runs at build time, so every visitor gets the same page.
- **Calling your own API route from it.** Call the data source directly instead.
- **Long build times from too many pages.** Prebuild what matters and generate the rest on demand.
--- followups
n37, n38, n40, n193
--- tip
Contrast with getServerSideProps, and mention `revalidate` for ISR.

=== n37
--- mistakes
- **Using it for static content.** Every request runs it, which is slower and costs more.
- **Returning non-serialisable data.** Props must be JSON-serialisable; convert dates.
- **Slow responses from sequential fetches.** Run independent requests in parallel.
--- followups
n36, n114, n3, n49
--- tip
Say when you'd pick it (per-request data such as auth) and what replaces it in the App Router.

=== n38
--- mistakes
- **Generating every page at build time.** Prebuild popular pages and use fallback for the rest.
- **Using it without getStaticProps.** It only works alongside getStaticProps on dynamic routes.
- **Returning paths in the wrong shape.** Each path needs a `params` object with string values.
--- followups
n39, n36, n193, n40
--- tip
Mention generateStaticParams as the App Router replacement.

=== n39
--- mistakes
- **Not handling the loading state with fallback: true.** The page first renders with `router.isFallback` set.
- **Using fallback: false for growing content.** New items 404 until the next build.
- **Not handling missing data with blocking.** Return `notFound: true` for records that don't exist.
--- followups
n38, n40, n36, n193
--- tip
Recommend `blocking` when you want SEO-friendly pages without a loading state.

=== n40
--- mistakes
- **Expecting instant updates.** The first visit after the revalidate time still serves the old page.
- **Very short revalidate times.** They act like SSR and lose the caching benefit.
- **Using ISR for per-user pages.** Cached pages are shared by everyone.
--- followups
n41, n42, n144, n3
--- tip
Explain stale-while-revalidate in plain words.

=== n41
--- mistakes
- **Different values on fetches in one route.** The lowest value wins for the route.
- **Using time where events fit.** If you know when data changes, on-demand revalidation is more precise.
- **Assuming revalidate runs on a timer.** Regeneration happens only when a request arrives after the time has passed.
--- followups
n40, n42, n47, n144
--- tip
Mention both route-level and fetch-level revalidate settings.

=== n42
--- mistakes
- **Unprotected revalidation endpoints.** Check a secret so others can't flush your cache.
- **Revalidating the wrong path or tag.** Use tags for data used on many pages.
- **Not handling failures.** If revalidation fails, the old page stays; log and alert on errors.
--- followups
n144, n145, n40, n59
--- tip
Use a CMS webhook as the example.

=== n43
--- mistakes
- **Calling your own Route Handlers from Server Components.** Query the data source directly.
- **Sequential awaits.** Start independent requests together with `Promise.all`.
- **Leaking secrets to client components.** Pass only the fields the client needs.
- **Fetching in client components when the server could.** It adds loading states and exposes API keys.
--- followups
n44, n45, n52, n48
--- tip
Show an async Server Component that fetches and renders in a few lines.

=== n44
--- mistakes
- **Assuming fetch is cached by default.** Next.js 15 changed the default to not cached; opt in with cache options.
- **Expecting database calls to use the fetch cache.** It only applies to fetch; use other caching for databases.
- **Mixing up Next.js fetch options with standard ones.** `next.revalidate` and `next.tags` are Next.js extensions.
--- followups
n45, n46, n47, n142
--- tip
Name the options Next.js adds: `cache`, `next.revalidate` and `next.tags`.

=== n45
--- mistakes
- **Caching user-specific responses.** Personal data must not end up in a shared cache.
- **Not tagging cached data.** Without tags you can't invalidate it precisely.
- **Caching responses with errors.** Check `response.ok` before relying on cached data.
--- followups
n44, n142, n144, n143
--- tip
Explain how you'd choose between time-based and tag-based invalidation.

=== n46
--- mistakes
- **Using it everywhere.** It makes the route dynamic and removes caching benefits.
- **Using it to fix stale data that only needs revalidation.** Tag-based revalidation keeps caching benefits.
- **Forgetting it makes the whole route dynamic.** One uncached fetch is enough to opt the route out of static rendering.
--- followups
n45, n49, n50, n143
--- tip
Give a real example where data must be fresh every request, such as a stock price.

=== n47
--- mistakes
- **Mixing revalidate with no-store.** They conflict; choose one.
- **Setting 0 to mean "never".** Zero means always dynamic; `false` means cache indefinitely.
- **Expecting it to apply to non-fetch data.** Use route-level settings or other caching for databases.
--- followups
n41, n45, n144, n142
--- tip
State what the number means (seconds) and the edge values.

=== n48
--- mistakes
- **Expecting it to persist between requests.** `React.cache` dedupes within one server render only.
- **Using it in Client Components.** It's for server code.
- **Wrapping functions with different arguments.** Arguments are compared by reference, so new objects miss the cache.
--- followups
n43, n45, n142, n30
--- tip
Use the example of a `getUser` called in layout and page that hits the database once.

=== n49
--- mistakes
- **Accidentally making routes dynamic.** Reading cookies, headers or search params switches a route to dynamic rendering.
- **Assuming dynamic means slow.** Dynamic routes can still stream and cache data.
- **Not checking the build output.** `next build` marks each route as static or dynamic; read it after changes.
--- followups
n50, n3, n140, n157
--- tip
List what triggers dynamic rendering.

=== n50
--- mistakes
- **Reading headers in a shared layout.** It makes every page under it dynamic.
- **Forgetting search params make pages dynamic.** Reading them opts the page out of static rendering.
- **Using uncached fetches by accident.** Since Next.js 15, fetches aren't cached unless you opt in, which can make routes dynamic.
--- followups
n49, n46, n168, n157
--- tip
Name the dynamic APIs: `cookies`, `headers`, `searchParams` and uncached data.

=== n51
--- mistakes
- **Using it in new code.** Newer versions replace it with `connection()` and cache options.
- **Calling it in client code.** It's a server-side function.
- **Expecting it to affect other routes.** It only opts the current render out of static rendering.
--- followups
n46, n49, n50, n143
--- tip
Explain the purpose (opt out of static rendering) and mention the newer alternative.

=== n52
--- mistakes
- **Passing functions or class instances.** Props crossing the boundary must be serialisable.
- **Passing whole records.** Send only the fields the client needs so private data doesn't leak.
- **Fetching the same data again in the client.** Pass it down instead of refetching.
--- followups
n77, n68, n72, n76
--- tip
Mention Server Actions as the way to pass callable behaviour.

=== n53
--- mistakes
- **Fetching in useEffect without handling races or errors.** Use a data library or proper cleanup.
- **Fetching on the client what the server could render.** Server fetching avoids loading spinners and waterfalls.
- **Exposing secret API keys.** Client code can't hold secrets; proxy through the server.
--- followups
n54, n55, n43, n56
--- tip
Say when client fetching makes sense, such as live or user-driven data.

=== n54
--- mistakes
- **Using a non-stable key.** Keys that change every render refetch constantly.
- **Duplicating server data.** Pass initial data from the server to avoid a loading flash.
- **Global mutations without revalidating keys.** Call `mutate` for the affected keys after changes.
--- followups
n55, n53, n56, n161
--- tip
Explain stale-while-revalidate and revalidation on focus.

=== n55
--- mistakes
- **Creating the QueryClient on every render.** Create it once per app (or per request on the server).
- **Ignoring Server Components.** Prefetch on the server and hydrate the cache when you need it on the client.
- **Sharing a QueryClient between users on the server.** Create one per request on the server.
--- followups
n54, n53, n161, n66
--- tip
Mention it shines for mutations, caching and background refresh in client-heavy screens.

=== n56
--- mistakes
- **One spinner for the whole page.** Stream sections with separate Suspense boundaries.
- **Layout shift.** Skeletons should match the final size.
- **No timeout or error state.** Loading must end in either data or a clear error.
--- followups
n34, n57, n58, n53
--- tip
Compare loading files, Suspense and client loading states.

=== n57
--- mistakes
- **Wrapping everything in one boundary.** Smaller boundaries let fast parts show first.
- **Missing error handling.** Pair Suspense with an error boundary.
- **Suspending in a Client Component without a cached promise.** Promises created during render suspend forever.
--- followups
n58, n34, n156, rh11
--- tip
Explain that the server streams HTML for each boundary as it resolves.

=== n58
--- mistakes
- **Creating waterfalls.** Nested components that each await in sequence delay the stream; fetch in parallel.
- **Streaming critical SEO content late.** Keep the main content outside slow boundaries.
- **Forgetting HTTP caching layers.** Some proxies buffer streamed responses.
--- followups
n57, n34, n157, n95
--- tip
Sketch a page where the header is instant and a slow panel streams in.

=== n59
--- mistakes
- **No authentication in actions.** They're public endpoints; check the user in every action.
- **Not validating input.** Validate form data on the server.
- **Forgetting revalidation.** Call `revalidatePath` or `revalidateTag` after changing data.
- **Returning sensitive data.** Action return values are sent to the browser.
--- followups
n158, n159, n161, n60
--- tip
Stress they are POST endpoints that Next.js wires up for you.

=== n60
--- mistakes
- **Putting it on Server Components.** The directive marks server functions, not components.
- **Exporting non-async functions from a file marked with it.** Every export must be async.
- **Defining actions inside Client Components.** Put them in a separate file with the directive.
--- followups
n59, n75, n63, n158
--- tip
Contrast with "use client" in one sentence.

=== n61
--- mistakes
- **Thinking RSC means SSR.** Server Components run on the server and send a payload; SSR turns that into HTML for the first load.
- **Using state or effects in them.** They don't support hooks like useState.
- **Passing non-serialisable props to Client Components.** Functions, class instances and symbols can't cross the boundary; pass plain data.
- **Thinking Server Components re-render on the client.** They only re-run when the server renders again.
--- followups
n62, n156, n69, n72
--- tip
Name the benefit: less JavaScript sent to the browser and direct data access.

=== n62
--- mistakes
- **Marking every file "use client".** Only the entry file of a client subtree needs it.
- **Importing server-only code into client files.** Use the `server-only` package to catch this.
- **Expecting Client Components to run only in the browser.** They also render on the server for the first HTML.
--- followups
n63, n61, n67, n70
--- tip
Give a table-style comparison: data access, interactivity, bundle cost.

=== n63
--- mistakes
- **Putting it at the top of large trees.** Push it down to the smallest interactive component.
- **Putting the directive in every child file.** One boundary is enough; imports inherit it.
- **Thinking it stops server rendering.** Client Components are still server-rendered for the initial HTML.
--- followups
n62, n67, n72, n64
--- tip
Name triggers: state, effects, event handlers and browser APIs.

=== n64
--- mistakes
- **Expecting useState to work.** Server Components can't use state or effect hooks; they can call `use` with promises in some cases and server-only helpers.
- **Calling custom hooks that use state.** They fail the same way.
- **Using context in Server Components.** `useContext` isn't available there.
--- followups
n61, n62, n69, rh11
--- tip
Explain why: they render once on the server and never re-render in the browser.

=== n65
--- mistakes
- **Making a Client Component async.** That isn't supported; fetch in an effect, a library or pass a promise and use `use`.
- **Awaiting in render with useEffect workarounds.** Fetch in effects or a library, or pass promises from the server.
- **Forgetting Suspense when using use().** A suspending client component needs a boundary.
--- followups
n53, n64, rh11, n62
--- tip
Contrast with async Server Components.

=== n66
--- mistakes
- **Creating context in a Server Component.** Providers must be Client Components.
- **Wrapping the whole layout as client.** Make a small provider component and pass server children into it.
- **Reading context in a Server Component.** It isn't available there; pass data as props.
- **Putting server-only data into a client context.** It ships to the browser.
--- followups
n72, rh3, n76, n63
--- tip
Show the `Providers` client component pattern.

=== n67
--- mistakes
- **Thinking the boundary is per component.** Everything imported into a client file becomes client code.
- **Importing server utilities into client files.** Database code then ends up in the bundle or fails.
- **Not marking server-only modules.** The `server-only` package turns mistakes into build errors.
--- followups
n70, n71, n72, n63
--- tip
Describe the boundary as the "use client" entry file and its imports.

=== n68
--- mistakes
- **Passing Date or Map objects and expecting them unchanged.** Check which types are supported; convert others.
- **Passing secrets as props.** Anything passed to a Client Component is visible in the browser.
- **Sending large objects.** They increase the page payload.
--- followups
n77, n52, n72, n76
--- tip
Mention passing promises and unwrapping them with `use`.

=== n69
--- mistakes
- **Using browser APIs.** `window` and `localStorage` don't exist on the server.
- **Event handlers in Server Components.** `onClick` needs a Client Component.
- **Using effects.** `useEffect` isn't available.
--- followups
n74, n64, n61, n73
--- tip
List the limits with the fix for each.

=== n70
--- mistakes
- **Thinking the client component makes the parent client.** The parent stays a Server Component.
- **Passing functions from server to client.** Only Server Actions can be passed.
- **Marking the parent "use client" to make it work.** That isn't necessary.
--- followups
n71, n72, n67, n63
--- tip
Say this is the normal direction and works everywhere.

=== n71
--- mistakes
- **Importing a Server Component into a client file.** It becomes client code; pass it as children instead.
- **Expecting the server component to keep server-only access.** Once imported into client code, it runs in the browser.
- **Debugging bundle bloat without checking imports.** Server code pulled into client files increases the bundle.
--- followups
n72, n70, n67, n76
--- tip
Show the children pattern as the solution.

=== n72
--- mistakes
- **Forgetting the client wrapper doesn't control rendering of its children.** The server renders children before passing them.
- **Passing render functions instead of elements.** Functions can't cross the boundary.
- **Over-wrapping.** Use the pattern only where a client wrapper needs server-rendered children.
--- followups
n71, n66, n70, n67
--- tip
Use a modal or provider wrapping server content as the example.

=== n73
--- mistakes
- **Importing client-only libraries into Server Components.** Wrap them in a small client component.
- **Assuming every library works in Server Components.** Many need browser APIs or context.
- **Adding "use client" in node_modules.** Wrap the library in your own client file instead.
--- followups
n63, n69, n148, n133
--- tip
Describe the wrapper pattern for third-party components.

=== n74
--- mistakes
- **Checking typeof window in Server Components.** Move the code into a Client Component or an effect.
- **Using dynamic imports in Server Components to fix it.** Move the code to the client.
- **Hydration mismatches from guarded code.** Use effects for browser-only values.
--- followups
n69, n133, n63, n80
--- tip
Mention `next/dynamic` with SSR off for browser-only widgets.

=== n75
--- mistakes
- **Treating them as opposites.** "use client" marks a client boundary; "use server" marks server functions callable from the client.
- **Thinking "use server" makes a component a Server Component.** Components are server by default.
- **Putting "use client" on functions.** It applies to files.
--- followups
n60, n63, n59, n62
--- tip
Give one example for each directive.

=== n76
--- mistakes
- **Expecting shared state across the boundary.** Server state comes from data; client state lives in the browser; sync through props, actions and revalidation.
- **Trying to read client state on the server.** The server only sees requests, cookies and URLs.
- **Duplicating state in both places.** Keep one source of truth.
--- followups
n52, n66, n59, n144
--- tip
Describe the loop: server renders, client mutates with an action, server revalidates.

=== n77
--- mistakes
- **Passing functions as props to client components.** Only Server Actions can cross as callable functions.
- **Passing class instances.** Methods are lost.
- **Passing Date objects without checking support.** Serialise when unsure.
--- followups
n52, n68, n156, n59
--- tip
Name what can and can't be serialised.

=== n78
--- mistakes
- **Using browser or server-only APIs in shared components.** They must work in both environments.
- **Adding "use client" to shared components needlessly.** They work in both when they avoid client-only features.
- **Using hooks in shared components.** That makes them client-only.
--- followups
n62, n67, n63, n70
--- tip
Give an example, such as a presentational button.

=== n79
--- mistakes
- **Rendering different output on server and client.** Dates, random values and `window` checks cause mismatches.
- **Disabling SSR to avoid hydration issues.** Fix the mismatch instead.
- **Heavy hydration on large pages.** Keep client components small to reduce hydration work.
--- followups
n80, n61, n156, n74
--- tip
Explain that hydration attaches event handlers to existing HTML.

=== n80
--- mistakes
- **Silencing the warning everywhere.** Use `suppressHydrationWarning` only for known cases like timestamps.
- **Reading localStorage during render.** Read it in an effect after mount.
- **Invalid HTML nesting.** A `div` inside a `p` causes mismatches.
- **Browser extensions altering the DOM.** Some warnings come from extensions; test in a clean profile.
--- followups
n79, n74, n153, n133
--- tip
List common causes and the fix for each.

=== n81
--- mistakes
- **Calling API routes from getServerSideProps.** Call the logic directly to avoid an extra network hop.
- **Not returning a response for every path.** Requests hang.
- **Missing validation.** Validate request bodies.
--- followups
n82, n84, n100, n92
--- tip
Mention the file lives in `pages/api`.

=== n82
--- mistakes
- **Accepting every method.** Return 405 for methods you don't support.
- **Using GET for changes.** Changes need POST, PUT, PATCH or DELETE.
- **Ignoring HEAD and OPTIONS.** CORS preflight uses OPTIONS.
--- followups
n83, n81, n84, n100
--- tip
Name the methods and how you'd restrict them.

=== n83
--- mistakes
- **No 405 fallback.** Unhandled methods should return 405 with an `Allow` header.
- **Duplicated logic in branches.** Share validation and auth helpers.
- **Unclear status codes.** Return 201 for created and 204 for no content where it fits.
--- followups
n82, n84, n100, n81
--- tip
Contrast a switch on `req.method` with App Router exported functions.

=== n84
--- mistakes
- **Assuming GET handlers are cached.** Since Next.js 15 they're dynamic by default.
- **Putting route handlers and pages at the same path.** They conflict.
- **Not handling errors.** Return proper status codes.
--- followups
n85, n86, n87, n90
--- tip
Show exporting `GET` and `POST` functions from a route file.

=== n85
--- mistakes
- **Placing route and page files in the same folder.** They conflict at the same path.
- **Exporting unsupported names.** Only HTTP method names and config are recognised.
- **Using it for things Server Actions handle better.** Forms in your own app can use actions.
--- followups
n84, n87, n90, n100
--- tip
Explain it uses Web Request and Response objects.

=== n86
--- mistakes
- **Reading the body twice.** Streams can be read only once.
- **Skipping validation.** Validate the parsed body.
- **Assuming JSON.** Check the content type first.
--- followups
n87, n84, n94, n100
--- tip
Mention `request.json()` and `request.formData()`.

=== n87
--- mistakes
- **Forgetting status codes.** Pass a status for errors instead of always 200.
- **Returning non-serialisable data.** Convert dates and remove functions.
- **Missing cache headers.** Set them for public data.
--- followups
n86, n90, n100, n84
--- tip
Show `Response.json(data, { status })`.

=== n88
--- mistakes
- **Insecure session cookies.** Use `httpOnly`, `secure` and `sameSite`.
- **Setting cookies in Server Components.** That isn't allowed; use actions or handlers.
- **Huge cookies.** Browsers limit cookie size.
--- followups
n169, n106, n113, n89
--- tip
Name the cookie options you set for sessions.

=== n89
--- mistakes
- **Trusting forwarded headers blindly.** Only trust them from your own proxy.
- **Reading headers makes routes dynamic.** Be aware of the caching impact.
- **Forgetting case-insensitivity.** Header names are case-insensitive.
--- followups
n88, n168, n93, n90
--- tip
Show reading and setting headers in one handler.

=== n90
--- mistakes
- **Using NextResponse where plain Response works.** Use it for helpers like redirects, rewrites and cookies.
- **Assuming NextResponse is required.** Standard `Response` works for most cases.
- **Mutating request objects.** Create new responses instead.
--- followups
n84, n101, n104, n105
--- tip
Name what each class adds on top of the Web standard.

=== n91
--- mistakes
- **Not validating the param.** Treat it as user input.
- **Ignoring params being async in Next.js 15.** Await them.
- **Leaking whether records exist.** Return the same error for missing and forbidden where it matters.
--- followups
n16, n84, n86, n100
--- tip
Show a `[id]/route` handler returning 404 when missing.

=== n92
--- mistakes
- **Relying on middleware alone.** Check auth inside the handler too.
- **Trusting client-sent user IDs.** Get the user from the session.
- **Returning 200 with an error message.** Use 401 or 403.
--- followups
n111, n107, n120, n99
--- tip
Explain checking the session and returning 401 or 403.

=== n93
--- mistakes
- **Allowing every origin with credentials.** That's insecure and browsers reject it.
- **Forgetting OPTIONS preflight.** Handle it for non-simple requests.
- **Setting CORS headers only in one place.** Config headers, middleware and handlers can overlap; pick one.
--- followups
n166, n89, n84, n101
--- tip
Explain when CORS applies and that it's enforced by browsers.

=== n94
--- mistakes
- **Buffering large files in memory.** Stream them or upload directly to storage with signed URLs.
- **No file type or size checks.** Check the real content type and limit size on the server; the client can lie about both.
- **Trusting the file name.** Generate your own names.
- **No content checks on user uploads.** Verify type and size, and scan files before other users can download them.
--- followups
n86, n59, n100, n84
--- tip
Recommend direct-to-storage uploads for large files.

=== n95
--- mistakes
- **Buffering at a proxy.** Check hosting settings so chunks arrive as sent.
- **Not setting the right content type.** Use `text/event-stream` for SSE.
- **No cancellation.** Stop work when the client disconnects.
--- followups
n58, ai20, n97, n84
--- tip
Mention ReadableStream and AI responses as common uses.

=== n96
--- mistakes
- **Using Node-only libraries.** Edge runtime lacks many Node APIs.
- **Long-running work.** Edge functions have strict time limits.
- **Large dependencies.** They slow cold starts.
--- followups
n97, n109, n179, n84
--- tip
Name a good use: fast, light logic close to users.

=== n97
--- mistakes
- **Choosing Edge by default.** Database drivers and Node APIs often need the Node.js runtime.
- **Assuming edge is always faster.** Distance to your database matters more.
- **Mixing runtimes without checking APIs.** Test both paths.
--- followups
n96, n109, n179, n110
--- tip
Compare start time, API support and limits.

=== n98
--- mistakes
- **Doing heavy work in global middleware.** It runs on many requests; keep it light.
- **Assuming per-route middleware files.** There's one middleware file; use the matcher or wrappers.
- **Not handling errors in wrappers.** A thrown error in shared middleware logic breaks every route it wraps; catch and return a clear response.
--- followups
n101, n103, n92, n99
--- tip
Mention a wrapper function pattern for per-route logic.

=== n99
--- mistakes
- **In-memory counters on serverless.** Instances don't share memory; use a shared store like Redis.
- **Rate limiting only by IP.** Shared IPs and proxies make it unfair; use user IDs where possible.
- **Not returning 429 with Retry-After.** Clients need to know they were limited and when to try again.
--- followups
n98, n92, n100, ai44
--- tip
Explain token bucket or sliding window and where state lives.

=== n100
--- mistakes
- **Leaking stack traces to clients.** Return a safe message and log details.
- **Different error shapes across routes.** Use one format.
- **Not logging enough context.** Include request IDs.
--- followups
n35, n87, n186, n99
--- tip
Describe consistent error responses with status codes.

=== n101
--- mistakes
- **Doing database queries in middleware.** It runs on every matched request; keep it fast.
- **Relying on it as the only auth check.** Check auth where data is accessed too.
- **Large libraries in middleware.** They slow every request.
- **Forgetting static files.** Exclude them in the matcher.
--- followups
n102, n103, n107, n110
--- tip
Name good uses: redirects, rewrites, headers and simple auth checks.

=== n102
--- mistakes
- **Putting the file in app/.** It belongs in the project root or `src/`.
- **Multiple middleware files.** Only one is used.
- **Wrong export name.** It must export `middleware` (or default).
--- followups
n101, n103, n108, n109
--- tip
Mention one file per project with a matcher.

=== n103
--- mistakes
- **Matching static assets.** Exclude `_next` and image files so middleware doesn't run for them.
- **Regex mistakes.** Test the matcher against real URLs.
- **Forgetting API routes.** Decide whether middleware should run there.
--- followups
n101, n102, n107, n108
--- tip
Show a matcher that skips static files.

=== n104
--- mistakes
- **Redirect loops.** Don't redirect to a path that the same rule matches.
- **Using temporary redirects for permanent moves.** Choose the right status.
- **Losing the original URL.** Pass a return URL for logins.
--- followups
n105, n164, n107, n21
--- tip
Contrast redirects that change the URL with rewrites that don't.

=== n105
--- mistakes
- **Using rewrites where redirects are needed.** Users and search engines see the original URL with rewrites.
- **Proxying to external URLs without checks.** Never build the target from user input, or the app becomes an open proxy.
- **Caching rewritten content incorrectly.** Vary caches when needed.
--- followups
n104, n165, n167, n101
--- tip
Give an A/B test or multi-tenant example.

=== n106
--- mistakes
- **Treating cookie values as trusted.** Verify signed tokens before using them.
- **Assuming cookies are always present.** Handle missing values.
- **Modifying request cookies expecting the browser to update.** Set them on the response.
--- followups
n88, n169, n107, n113
--- tip
Show reading a session cookie and redirecting when missing.

=== n107
--- mistakes
- **Only checking in middleware.** Verify again in Server Components, actions and handlers.
- **Redirect loops on the login page.** Exclude it from protection.
- **Slow token verification.** Use fast checks.
--- followups
n115, n111, n120, n92
--- tip
Explain middleware as a fast first check, not the only guard.

=== n108
--- mistakes
- **Assuming it runs after redirects in config.** Headers and redirects from config run before middleware.
- **Expecting middleware to run after rendering.** It runs before.
- **Ignoring the matcher.** It controls where middleware runs.
--- followups
n101, n164, n165, n103
--- tip
List the order: config headers and redirects, middleware, rewrites, then routes.

=== n109
--- mistakes
- **Using Node APIs in middleware without checking runtime.** Historically it ran on the Edge runtime; check your version's support.
- **Assuming database drivers work.** Many need Node.js.
- **Large bundles.** Keep middleware small.
--- followups
n97, n110, n96, n101
--- tip
Mention the runtime limits that affect library choice.

=== n110
--- mistakes
- **Large bundles or slow calls.** They delay every matched request.
- **Heavy computation.** Middleware should be quick.
- **Treating it as an API.** Use Route Handlers for logic.
--- followups
n109, n101, n107, n97
--- tip
List limits and how you'd work around each.

=== n111
--- mistakes
- **Storing tokens in localStorage.** Prefer httpOnly cookies to limit XSS damage.
- **Checking auth only on the client.** Always check on the server.
- **Rolling your own crypto.** Use proven libraries.
- **No session expiry.** Sessions should time out and be revocable after logout or a password change.
--- followups
n112, n113, n116, n120
--- tip
Describe the full flow: sign-in, session cookie, server checks.

=== n112
--- mistakes
- **Missing the secret in production.** Auth.js needs a secret set to sign sessions.
- **Misconfigured callbacks.** Wrong URLs break OAuth.
- **Exposing tokens to the client.** Keep provider tokens server-side.
--- followups
n117, n118, n119, n113
--- tip
Name what it handles: providers, sessions, callbacks.

=== n113
--- mistakes
- **Long sessions with no rotation.** Expire and refresh sessions.
- **Session data in localStorage.** Prefer httpOnly cookies.
- **No logout on all devices.** Plan session revocation.
--- followups
n111, n116, n88, n119
--- tip
Compare database sessions and JWT sessions.

=== n114
--- mistakes
- **Redirecting on the client after rendering.** Redirect from getServerSideProps so protected content never renders.
- **Duplicating auth logic per page.** Share a helper.
- **Not caching user lookups.** Repeat queries slow every page.
--- followups
n37, n107, n111, n115
--- tip
Show returning a redirect object when there is no session.

=== n115
--- mistakes
- **Matching too broadly.** Exclude public pages and assets.
- **Using middleware as the only check.** Also verify the user where data is read or changed.
- **Forgetting API routes.** Protect them too.
--- followups
n107, n103, n111, n120
--- tip
Pair middleware with server-side checks.

=== n116
--- mistakes
- **Storing sensitive data in the JWT.** The payload is readable by anyone; it's signed, not encrypted.
- **No expiry or revocation plan.** A stolen JWT stays valid until it expires, so keep it short-lived and keep a way to revoke refresh tokens.
- **Long-lived tokens.** Use short expiry plus refresh.
- **Storing JWTs in localStorage.** Any XSS bug can read them; httpOnly cookies are safer.
--- followups
n113, n111, n88, n92
--- tip
Discuss short-lived tokens with refresh tokens.

=== n117
--- mistakes
- **Wrong callback URLs.** Each environment needs its redirect URL registered with the provider.
- **Not handling account linking.** Same email from two providers needs a plan.
- **Requesting too many scopes.** Ask only for what you need.
--- followups
n112, n118, n120, n113
--- tip
Walk through the OAuth redirect flow.

=== n118
--- mistakes
- **Using it in Server Components.** It's a client hook; use the server helper instead.
- **Not handling the loading state.** Status starts as loading.
- **Missing provider.** It needs SessionProvider.
--- followups
n119, n112, n113, n66
--- tip
Mention the session provider it needs.

=== n119
--- mistakes
- **Fetching the session repeatedly.** Cache the lookup per request.
- **Calling the client hook on the server.** `useSession` only works in Client Components; use the server helper instead.
- **Passing the full session to clients.** Pass only needed fields.
--- followups
n118, n113, n120, n48
--- tip
Show calling the auth helper in an async Server Component.

=== n120
--- mistakes
- **Hiding buttons as the only protection.** Enforce roles on the server for every action and query.
- **Trusting roles held in client state.** Users can edit anything in the browser; read roles from the session on the server.
- **Hard-coded role checks everywhere.** Centralise permissions.
--- followups
n107, n92, n111, n59
--- tip
Describe a central permission check reused by pages, actions and handlers.

=== n121
--- mistakes
- **Missing width and height.** They prevent layout shift; use `fill` with a sized parent otherwise.
- **Missing alt text.** Screen readers and search engines rely on it; use an empty `alt` only for decorative images.
- **Using it for SVG icons.** Often unnecessary.
- **Wrong sizes attribute with fill.** Set `sizes` for responsive images.
--- followups
n122, n124, n125, n123
--- tip
Name what it does: resizing, modern formats, lazy loading.

=== n122
--- mistakes
- **Using it for tiny icons.** SVGs or inline icons are simpler.
- **Not configuring remote hosts.** External images fail.
- **Marking many images as priority.** They compete for bandwidth and slow the main image.
--- followups
n121, n124, n138, n123
--- tip
Tie benefits to Core Web Vitals.

=== n123
--- mistakes
- **Lazy loading the hero image.** Above-the-fold images should load eagerly.
- **Lazy loading carousels' first image.** It delays LCP.
- **Not reserving space.** It causes layout shift.
--- followups
n124, n121, n130, n138
--- tip
Explain how lazy loading improves initial load.

=== n124
--- mistakes
- **Marking many images as priority.** Only the main above-the-fold image should be.
- **Forgetting it disables lazy loading.** Priority images load immediately, so use it only for the main above-the-fold image.
- **Using it on images below the fold.** They delay more important resources for no gain.
--- followups
n123, n121, n138, n122
--- tip
Connect it to Largest Contentful Paint.

=== n125
--- mistakes
- **Allowing any host.** Wide patterns let others use your optimiser; list exact hosts.
- **Using the old domains option.** `remotePatterns` is preferred.
- **Not restricting paths.** Limit `pathname` too, so only the folders you use can be optimised.
--- followups
n121, n11, n122, n9
--- tip
Show a `remotePatterns` entry.

=== n126
--- mistakes
- **Loading fonts with link tags too.** That double-loads fonts.
- **Loading many weights.** Load only what you use.
- **Not using variable fonts.** They reduce files.
--- followups
n127, n138, n150, n151
--- tip
Explain self-hosting and no layout shift.

=== n127
--- mistakes
- **Assuming it covers all fonts.** Use next/font to get the full benefit.
- **Relying on Google Fonts link tags.** Use next/font.
- **Ignoring fallback metrics.** They prevent layout shift.
--- followups
n126, n138, n128, n150
--- tip
Mention font-display and size-adjust.

=== n128
--- mistakes
- **Using beforeInteractive for analytics.** It delays the page; use `afterInteractive` or `lazyOnload`.
- **Scripts in the wrong place.** beforeInteractive scripts belong in the root layout.
- **Running code before the script loads.** Use `onLoad` or `onReady` for code that depends on the script.
--- followups
n136, n138, n8, n129
--- tip
Name the strategies with an example each.

=== n129
--- mistakes
- **Importing large libraries into shared code.** They end up in every page.
- **Barrel files pulling in everything.** Import directly.
- **Ignoring shared chunks.** Check what's in them.
--- followups
n130, n132, n135, n134
--- tip
Explain automatic per-route splitting.

=== n130
--- mistakes
- **Dynamic imports for tiny components.** The extra request can cost more than it saves.
- **Dynamic imports with variable paths.** Bundlers can't analyse them.
- **No loading state.** Users see a blank gap while the chunk downloads; pass a `loading` component.
--- followups
n132, n133, n129, n131
--- tip
Give an example: a heavy chart below the fold.

=== n131
--- mistakes
- **Using it with SSR expectations.** next/dynamic integrates better with Next.js rendering.
- **No Suspense boundary.** A lazy component must render inside Suspense, or React throws.
- **Named exports.** React.lazy needs a default export.
--- followups
n132, n130, n57, n129
--- tip
Compare React.lazy and next/dynamic.

=== n132
--- mistakes
- **Calling it inside components.** Call it at module level.
- **Using `ssr: false` in a Server Component.** That option only works inside a Client Component.
- **No loading fallback.** Without one, the space stays empty and the layout shifts when the component appears.
--- followups
n133, n130, n131, n129
--- tip
Mention the loading option.

=== n133
--- mistakes
- **Using ssr: false in Server Components.** That option must be used inside a Client Component.
- **Rendering SEO content without SSR.** Crawlers may miss it.
- **Layout shift from late components.** Reserve space.
--- followups
n132, n74, n80, n130
--- tip
Give a browser-only library as the example.

=== n134
--- mistakes
- **Importing whole libraries.** Import specific functions so unused code is dropped.
- **Side effects in modules.** They prevent removal.
- **CommonJS dependencies.** They block tree shaking.
--- followups
n135, n129, n130, n189
--- tip
Mention ES modules are needed for tree shaking.

=== n135
--- mistakes
- **Not checking after adding a dependency.** Analyse bundles in PRs.
- **Only checking total size.** Look at per-route sizes.
- **Ignoring duplicates.** Different versions of the same library add weight.
--- followups
n134, n129, n189, n138
--- tip
Name the bundle analyzer and what you'd look for.

=== n136
--- mistakes
- **Loading every script on every page.** Load scripts only where needed.
- **Blocking scripts.** Use lazy strategies.
- **No consent handling.** Tracking scripts may need consent.
--- followups
n128, n138, n129, n123
--- tip
Mention Partytown-style worker offloading as an option.

=== n137
--- mistakes
- **Assuming every webpack plugin works.** Check compatibility.
- **Expecting identical output to webpack.** Test builds.
- **Ignoring its warnings.** Unsupported loaders or config show up as warnings before they break builds.
--- followups
n189, n176, n129, n11
--- tip
Explain the speed benefit in development.

=== n138
--- mistakes
- **Measuring only lab data.** Use real-user data too.
- **Ignoring INP.** Long tasks hurt interactivity.
- **Unsized images and ads.** They cause layout shift.
--- followups
n124, n126, n121, n135
--- tip
Name LCP, INP and CLS with one fix each.

=== n139
--- mistakes
- **Caching personal data publicly.** Separate shared and private data.
- **Caching without an invalidation plan.** Decide up front whether each piece of data expires by time or by an event such as a CMS update.
- **Mixing up the cache layers.** The data cache, full route cache, router cache and request memoisation each expire differently; name the one you mean.
--- followups
n140, n141, n142, n144
--- tip
Walk through the cache layers.

=== n140
--- mistakes
- **Expecting dynamic routes to be cached.** Only static routes are stored.
- **Calling dynamic APIs in a shared layout.** Reading cookies or headers there makes every page below it dynamic and skips this cache.
- **Expecting it to update on its own.** Cached routes change only after revalidation or a new deployment.
--- followups
n141, n142, n144, n49
--- tip
Explain when it's invalidated.

=== n141
--- mistakes
- **Expecting fresh data after a mutation without refresh.** Revalidate or call `router.refresh()`.
- **Stale screens after a mutation.** Call `revalidatePath`/`revalidateTag` in the action, or `router.refresh()` on the client.
- **Assuming it's shared between users.** It lives in each browser's memory for the session.
--- followups
n140, n142, n144, n26
--- tip
Explain it lives in the browser.

=== n142
--- mistakes
- **Assuming it caches everything.** It caches fetch results you opt in.
- **Caching private data.** Responses that depend on the user must not go into the shared data cache.
- **Untagged entries.** Without tags you can only revalidate by path or time, which is coarse.
--- followups
n141, n140, n144, n45
--- tip
Explain persistence across requests and deployments.

=== n143
--- mistakes
- **Opting out globally.** Opt out per fetch or route only where freshness matters.
- **Disabling caching to fix one stale value.** Targeted revalidation keeps the speed of caching elsewhere.
- **Forgetting layouts.** A cached fetch in a layout can keep serving old data even if the page opts out.
--- followups
n46, n51, n49, n142
--- tip
Name route-level and fetch-level options.

=== n144
--- mistakes
- **Revalidating too broadly.** Use tags to target data.
- **Calling them from Client Components.** They're server functions; call them in Server Actions or Route Handlers.
- **Revalidating before the write finishes.** Await the database update first, or the page rebuilds with old data.
--- followups
n145, n42, n59, n142
--- tip
Contrast path and tag invalidation.

=== n145
--- mistakes
- **Untagged fetches.** Add tags to data you'll invalidate.
- **Typos in tag names.** Keep tags in shared constants so the fetch and the revalidate call always match.
- **Overly broad tags.** A tag like "all" flushes far more than needed.
--- followups
n144, n42, n45, n142
--- tip
Show tagging a fetch and revalidating it in an action.

=== n146
--- mistakes
- **Building class names dynamically.** Tailwind can't detect them; use full class strings.
- **Missing content paths in older configs.** Classes outside the scanned paths get dropped from the CSS.
- **Very long class lists everywhere.** Extract repeated patterns into components.
--- followups
n150, n152, n153, n154
--- tip
Mention why it suits Server Components.

=== n147
--- mistakes
- **Skipping the registry setup.** Without it, styles flash on load.
- **Using it in Server Components.** styled-components needs client context, so styled parts must be Client Components.
- **Ignoring the runtime cost.** Styles are generated in the browser, which adds work on every render.
--- followups
n148, n152, n146, n63
--- tip
Explain the style registry for server rendering.

=== n148
--- mistakes
- **Using runtime CSS-in-JS in Server Components.** It needs client context.
- **Wrapping whole pages in client providers for styling.** It pushes large parts of the app to the client.
- **Skipping the server-render setup.** Without it, users see unstyled content before styles load.
--- followups
n147, n152, n146, n63
--- tip
Recommend zero-runtime options.

=== n149
--- mistakes
- **Forgetting to install sass.** Next.js supports Sass out of the box, but the `sass` package must be installed.
- **Deep selector nesting.** It raises specificity and makes overrides painful.
- **Importing global Sass partials into every module.** Variables are fine; repeated output CSS is not.
--- followups
n15, n14, n146, n154
--- tip
Mention module support with Sass.

=== n150
--- mistakes
- **Importing it in many places.** Import it once in the root layout.
- **Putting component styles there.** Keep it to resets, tokens and base element styles.
- **Importing it from many files.** Import it once in the root layout.
--- followups
n14, n155, n151, n146
--- tip
Say what belongs there: resets, variables, base styles.

=== n151
--- mistakes
- **Hard-coding colors everywhere.** Define tokens once.
- **No fallback values.** `var(--brand, #2b4bff)` keeps the page usable if a variable is missing.
- **A variable for every one-off value.** Tokens are for values reused across the design.
--- followups
n153, n150, n146, n126
--- tip
Show theme switching through variables.

=== n152
--- mistakes
- **Using libraries that need client context.** Runtime CSS-in-JS forces components to become Client Components.
- **Runtime CSS-in-JS in Server Components.** It needs client context and won't run there.
- **Inline styles for everything.** They can't use media queries or hover states.
--- followups
n146, n15, n148, n150
--- tip
Recommend CSS Modules or Tailwind.

=== n153
--- mistakes
- **Flash of wrong theme.** Set the theme before paint with a small inline script.
- **Ignoring the system preference.** Start from `prefers-color-scheme` and let users override it.
- **Not saving the choice.** Store it in a cookie or localStorage so it survives reloads.
--- followups
n151, n80, n146, n66
--- tip
Explain system preference plus user override.

=== n154
--- mistakes
- **Replacing the default config and losing plugins.** A custom PostCSS config replaces Next.js's defaults, so add back what you need.
- **Conflicting plugin order.** PostCSS plugins run in order; Tailwind must run before autoprefixing.
- **A custom config that drops the defaults.** Next.js stops applying its defaults when you provide your own.
--- followups
n146, n149, n150, n14
--- tip
Mention Tailwind uses PostCSS.

=== n155
--- mistakes
- **Relying on import order across pages.** Keep styles scoped to avoid conflicts.
- **Using !important to win.** Fix specificity instead.
- **Expecting CSS Modules to beat global styles automatically.** Specificity and load order still decide.
--- followups
n14, n150, n15, n146
--- tip
Explain specificity versus import order.

=== n156
--- mistakes
- **Thinking it's HTML.** It's a compact description of the server-rendered tree used to update the client.
- **Passing large props to Client Components.** Everything passed is included in the payload.
- **Treating it as a public API.** The format is internal to React and can change.
--- followups
n61, n79, n77, n141
--- tip
Explain its role during navigation.

=== n157
--- mistakes
- **Expecting it to work everywhere.** It needs Suspense boundaries around dynamic parts.
- **Dynamic code outside a Suspense boundary.** It forces the whole route to render dynamically.
- **Assuming it's enabled by default.** Check whether your version needs a flag.
--- followups
n58, n49, n3, n140
--- tip
Describe a static shell with dynamic holes.

=== n158
--- mistakes
- **Using actions for public APIs.** Use Route Handlers for third-party clients.
- **Skipping auth checks in actions.** Anyone can call them with a POST request.
- **Using actions for data reads.** Read in Server Components; use actions for changes.
--- followups
n59, n84, n159, n161
--- tip
Contrast who calls each.

=== n159
--- mistakes
- **No validation or auth.** Check both in the action.
- **Not resetting or giving feedback after success.** Users can't tell the submit worked.
- **No pending state.** Users click twice and create duplicates.
--- followups
n59, rh12, rh13, n161
--- tip
Mention progressive enhancement.

=== n160
--- mistakes
- **Using the old hook name.** `useFormState` was renamed to `useActionState` in React 19.
- **Calling useFormStatus in the same component as the form.** It must be inside a child of the form.
- **Wrong action arguments.** With `useActionState`, the action receives the previous state first.
--- followups
rh12, rh13, n159, n59
--- tip
Show both hooks in one form.

=== n161
--- mistakes
- **No message when the update fails.** The optimistic value disappears; tell users why so they don't think it saved.
- **Updating optimistic state outside a transition.** React warns and the value snaps back.
- **Keeping optimistic values after the server responds.** Replace them with confirmed data.
--- followups
rh14, n59, n144, n54
--- tip
Use a like button as the example.

=== n162
--- mistakes
- **Doing user-visible work in it.** It runs after the response.
- **Assuming it always runs.** Check how it behaves when the response errors or the function times out.
- **Unbounded work.** Serverless time limits still apply after the response is sent.
--- followups
n59, n84, n186, n45
--- tip
Give logging as the example.

=== n163
--- mistakes
- **Mixing up 401 and 403.** 401 means not signed in, 403 means not allowed.
- **Using them without checking version support.** They may require an experimental flag.
- **No matching UI files.** Add `forbidden` and `unauthorized` pages so users see a helpful message.
--- followups
n120, n10, n107, n111
--- tip
Explain the matching special files.

=== n164
--- mistakes
- **Using temporary redirects for permanent moves.** Use permanent so search engines pass signals.
- **Redirect chains.** Point straight to the final URL instead of hopping through several.
- **Untested wildcard patterns.** A broad source can catch URLs you didn't mean to move.
--- followups
n165, n104, n166, n190
--- tip
Mention 308 versus 307.

=== n165
--- mistakes
- **Proxying without thinking about caching or auth.** Rewritten API calls may need auth headers and shouldn't be cached if they're per-user.
- **Using rewrites where a redirect is needed for SEO.** Search engines keep the old URL with rewrites.
- **Clashing with file routes.** Know whether a rewrite runs before or after file routes.
--- followups
n164, n105, n93, n166
--- tip
Give an example of hiding an external API path.

=== n166
--- mistakes
- **Forgetting security headers.** Set them for all routes.
- **Duplicate or conflicting headers.** Several matching rules can set the same header twice.
- **Long cache headers on HTML.** Users and CDNs keep serving old pages.
--- followups
n164, n93, n89, n11
--- tip
Name a few security headers.

=== n167
--- mistakes
- **Expecting Pages Router i18n config in the App Router.** Use a `[lang]` segment and middleware.
- **No default locale.** Visitors with unsupported languages need a fallback.
- **Translated pages without hreflang.** Search engines can't tell they're alternates.
--- followups
n105, n101, n190, n16
--- tip
Mention hreflang for SEO.

=== n168
--- mistakes
- **Calling it in client code.** It's server-only.
- **Treating headers() as synchronous in Next.js 15.** It returns a promise; await it.
- **Reading it inside cached functions.** Request data must not end up in a shared cache.
--- followups
n169, n50, n89, n88
--- tip
Mention reading it makes a route dynamic.

=== n169
--- mistakes
- **Setting cookies during render.** Set them in actions or handlers.
- **Treating cookies() as synchronous in Next.js 15.** Await it.
- **Expecting httpOnly cookies in client code.** JavaScript can't read them by design.
--- followups
n168, n88, n106, n113
--- tip
Show reading and setting in the right places.

=== n170
--- mistakes
- **Leaving it unprotected.** Use a secret to enable it.
- **Leaving draft mode enabled.** Provide a way to exit it and clear the cookie.
- **Caching draft content.** Drafts must bypass caches.
--- followups
n171, n42, n49, n144
--- tip
Explain the CMS preview flow.

=== n171
--- mistakes
- **Using it in the App Router.** Use draft mode there.
- **Leaving preview cookies active.** Clear them after previewing.
- **Using it for personalisation.** It's for editors previewing drafts.
--- followups
n170, n36, n4, n42
--- tip
Explain how it bypasses static generation.

=== n172
--- mistakes
- **Not transpiling shared packages.** Configure transpile options.
- **Two React versions in the bundle.** Hoist or dedupe React across packages.
- **No shared lint and TypeScript configs.** Packages drift apart.
--- followups
n173, n189, n177, n11
--- tip
Mention a workspace tool like Turborepo.

=== n173
--- mistakes
- **Different aliases in tests.** Keep test and build config in sync.
- **Aliases that don't match the test runner.** Jest or Vitest need the same mapping.
- **Circular imports hidden by aliases.** Short paths make cycles easy to create.
--- followups
n172, n11, n181, n180
--- tip
Show a tsconfig paths example.

=== n174
--- mistakes
- **Using export with server features.** Static export can't run Server Actions or dynamic routes.
- **Missing assets with standalone output.** Copy `public` and `.next/static` next to the server.
- **Using export with middleware or Server Actions.** Static export can't run them.
--- followups
n175, n177, n176, n11
--- tip
Contrast standalone and export.

=== n175
--- mistakes
- **Expecting image optimisation.** It needs a server or a custom loader.
- **Dynamic routes without static params.** Pages not listed at build time don't exist in the export.
- **Expecting middleware, rewrites or headers.** These need a server and don't work in a static export.
--- followups
n174, n177, n121, n59
--- tip
List what doesn't work.

=== n176
--- mistakes
- **Judging performance in dev.** Dev mode is slower and unoptimised.
- **Shipping a development build.** It's slower and leaks extra error details.
- **Ignoring build warnings.** They often point to real runtime problems.
--- followups
n177, n189, n137, n174
--- tip
Explain why to test production builds.

=== n177
--- mistakes
- **Forgetting caching config when self-hosting.** Plan cache storage across instances.
- **No health checks or monitoring when self-hosting.** You have to add them yourself.
- **ISR across several instances without shared storage.** Instances serve different versions.
--- followups
n174, n178, n97, n189
--- tip
Compare managed features against control.

=== n178
--- mistakes
- **Using a custom server without need.** You lose some optimisations.
- **Losing automatic optimisations.** A custom server can disable some built-in features.
- **Planning serverless hosting with a custom server.** Most serverless platforms don't support it.
--- followups
n177, n174, n101, n97
--- tip
Give a valid use case.

=== n179
--- mistakes
- **Edge for database-heavy pages.** Distance to the database can cancel the benefit.
- **Heavy computation at the edge.** CPU and time limits are tight.
- **Node-only APIs.** Many libraries don't run on the edge runtime.
--- followups
n97, n96, n109, n3
--- tip
Explain when edge helps.

=== n180
--- mistakes
- **Only unit tests.** Add end-to-end tests for key flows.
- **Tests that only run locally.** Run them in CI on every change.
- **Flaky end-to-end tests.** Wait for elements, not fixed timeouts.
--- followups
n181, n183, n184, n185
--- tip
Describe a testing pyramid.

=== n181
--- mistakes
- **Testing implementation details.** Test what users see.
- **Missing the jsdom environment.** DOM tests fail without it.
- **Not mocking next/navigation.** Hooks like `useRouter` throw outside the app.
--- followups
n180, n182, n184, n173
--- tip
Mention Vitest as an option too.

=== n182
--- mistakes
- **Mocking the wrong module.** Mock `next/navigation` for the App Router.
- **Not resetting mocks between tests.** State leaks into the next test.
- **Mocking more than needed.** Mock only what the component uses.
--- followups
n181, n20, n180, n183
--- tip
Show a simple mock.

=== n183
--- mistakes
- **Testing against dev server.** Use a production build.
- **Hard-coded waits.** Use auto-waiting locators instead of sleep.
- **Shared test data.** Tests that depend on each other fail randomly.
--- followups
n180, n181, n184, n185
--- tip
Mention running in CI.

=== n184
--- mistakes
- **Unit testing async Server Components directly.** Support is limited; use end-to-end tests.
- **Mocking everything.** You end up testing mocks instead of behaviour.
- **No end-to-end coverage.** Async Server Components are best covered in a real browser.
--- followups
n183, n180, n181, n61
--- tip
Explain the current tooling limits.

=== n185
--- mistakes
- **Not testing error paths.** Check bad input, missing auth and server failures, not just the happy path.
- **Skipping auth and validation failures.** Test 401, 403 and 400 paths, not just success.
- **Hitting the real database.** Use a test database or mocks.
--- followups
n180, n84, n100, n181
--- tip
Show calling the handler with a Request.

=== n186
--- mistakes
- **Debugging only in the browser.** Server code logs in the terminal.
- **Not checking server logs.** Server Component errors appear in the terminal, not the browser console.
- **Debugging production issues in dev mode only.** Reproduce with `next build` and `next start`.
--- followups
n187, n188, n189, n35
--- tip
Mention Node inspector.

=== n187
--- mistakes
- **Thinking it shows in production.** It's development only.
- **Ignoring its warnings.** Hydration and key warnings point at real bugs.
- **Expecting it in production.** Production shows your error pages instead.
--- followups
n186, n80, n35, n188
--- tip
Explain what it reports.

=== n188
--- mistakes
- **Expecting Server Components in the tree.** DevTools shows client components mostly.
- **Never opening the Profiler.** It shows what re-rendered and why.
- **Measuring performance in development.** Dev builds are slower; profile a production build.
--- followups
n186, n187, r163, n61
--- tip
Mention the profiler.

=== n189
--- mistakes
- **Ignoring large dependencies.** They slow builds.
- **Building every page at build time.** Prebuild popular pages and render the rest on demand.
- **No build cache in CI.** Restoring `.next/cache` speeds builds a lot.
--- followups
n135, n137, n176, n172
--- tip
Describe measuring before changing.

=== n190
--- mistakes
- **Client-rendered content for SEO pages.** Render it on the server.
- **Missing canonical tags.** Duplicate URLs split ranking signals.
- **Same title and description on many pages.** Each page needs its own.
--- followups
n191, n192, n194, n195
--- tip
List metadata, sitemap, canonical and structured data.

=== n191
--- mistakes
- **Duplicate titles.** Write unique titles per page.
- **Missing metadataBase.** Relative image and canonical URLs then resolve wrongly.
- **Conflicting metadata between layout and page.** The page overrides the layout; check the final output.
--- followups
n192, n190, n194, n195
--- tip
Show static and dynamic metadata.

=== n192
--- mistakes
- **Missing absolute image URLs.** Set metadataBase.
- **Wrong image size.** Use 1200×630 for Open Graph.
- **Not testing previews.** Check with the platforms' sharing debuggers.
--- followups
n191, n190, n194, n121
--- tip
Mention opengraph-image files.

=== n193
--- mistakes
- **Generating every page.** Prebuild popular ones.
- **Huge param lists.** Thousands of params slow builds; prebuild the important ones.
- **Not setting dynamicParams on purpose.** Decide whether unknown params should 404 or render.
--- followups
n38, n16, n40, n194
--- tip
Explain dynamicParams.

=== n194
--- mistakes
- **Listing redirecting URLs.** Only canonical 200 pages belong.
- **The same lastmod for every URL.** Use each page's real update date.
- **Including noindex or redirecting pages.** List only canonical 200 pages.
--- followups
n195, n190, n191, n193
--- tip
Mention real lastmod dates.

=== n195
--- mistakes
- **Blocking CSS or JS.** Crawlers need them to render pages.
- **Blocking pages you want indexed.** robots.txt blocks crawling, which hides content from search.
- **Wrong sitemap URL.** Use the full, canonical host.
--- followups
n194, n190, n9, n191
--- tip
Remember robots blocks crawling, not indexing.

=== n196
--- mistakes
- **Mixing up caching defaults.** Version 15 changed fetch caching defaults.
- **Assuming params and cookies are synchronous in 15.** They became async.
- **Ignoring React 19 changes.** Several hooks and APIs changed alongside Next.js 15.
--- followups
n5, n44, n197, n198
--- tip
Name one headline change per version.

=== n197
--- mistakes
- **Migrating everything at once.** Move routes gradually.
- **Copying data functions into app/.** `getServerSideProps` doesn't run in the App Router.
- **Not testing both routers during migration.** Shared components can break in one of them.
--- followups
n5, n4, n198, n36
--- tip
Explain both routers can coexist.

=== n198
--- mistakes
- **Overusing "use client".** It throws away Server Component benefits.
- **Fetching in Client Components when the server could.** It adds spinners and exposes endpoints.
- **Assuming caching behaves like older versions.** Defaults changed in Next.js 15.
--- followups
n5, n63, n141, n80
--- tip
List three pitfalls and fixes.

=== n199
--- mistakes
- **Claiming one is always best.** Pick based on the project's needs.
- **Comparing outdated versions.** These frameworks change fast; compare current features.
- **Ignoring team experience.** The best framework is often the one your team can ship with.
--- followups
n1, n3, n2, n157
--- tip
Compare by rendering model and use case.
