=== hc1
--- mistakes
- **Calling HTML a programming language.** It's a markup language for structure and meaning.
- **Using it for styling.** Presentation belongs in CSS.
- **Ignoring semantics.** The right elements help accessibility and SEO.
--- followups
hc2, hc5, hc51, hc50
--- tip
Mention structure, semantics and accessibility.

=== hc2
--- mistakes
- **Missing lang on the html element.** Screen readers need it to pronounce text correctly.
- **Missing charset or viewport meta.** Text can garble and mobile layouts break.
- **Content outside body.** Browsers fix it, but the result may not be what you expect.
--- followups
hc3, hc11, hc9, hc10
--- tip
Write the minimal document from memory.

=== hc3
--- mistakes
- **Leaving it out.** Browsers fall back to quirks mode with old layout rules.
- **Using old long doctypes.** `<!DOCTYPE html>` is all HTML5 needs.
- **Thinking it's an HTML tag.** It's an instruction to the browser.
--- followups
hc2, hc4, hc11, hc1
--- tip
Explain quirks versus standards mode.

=== hc4
--- mistakes
- **Using presentational tags like font or center.** They're obsolete.
- **Thinking HTML5 is only new tags.** It also brought APIs like canvas, storage and media.
- **Ignoring input types.** HTML5 added email, date and more.
--- followups
hc5, hc3, hc44, hc29
--- tip
Name semantic tags, media and new input types.

=== hc5
--- mistakes
- **Divs for everything.** Screen readers lose structure.
- **Choosing tags for their look.** Pick by meaning, style with CSS.
- **Overusing section and article.** Use them only for real sections.
--- followups
hc6, hc31, hc34, hc7
--- tip
Tie semantics to accessibility and SEO.

=== hc6
--- mistakes
- **Using section without a heading.** Sections should be labelled.
- **Multiple main elements.** Only one should be visible.
- **nav for every group of links.** Use it for major navigation blocks.
--- followups
hc5, hc31, hc32, hc34
--- tip
Sketch a page outline with semantic tags.

=== hc7
--- mistakes
- **Using div or span as buttons.** They lack keyboard and screen reader support.
- **Putting block content inside span.** It's invalid.
- **Nesting divs deeply.** It makes markup hard to read.
--- followups
hc8, hc5, hc61, hc31
--- tip
Contrast block and inline defaults.

=== hc8
--- mistakes
- **Setting width on inline elements.** It's ignored.
- **Vertical margins on inline elements.** They don't push lines apart.
- **Forgetting display can change it.** CSS controls the behaviour.
--- followups
hc61, hc60, hc7, hc57
--- tip
Mention inline-block.

=== hc9
--- mistakes
- **Keyword stuffing.** It doesn't help ranking.
- **Missing charset early in head.** Put it in the first 1024 bytes.
- **Duplicate meta descriptions.** Each page needs its own.
--- followups
hc10, hc35, hc34, hc12
--- tip
Name charset, viewport and description.

=== hc10
--- mistakes
- **Disabling zoom.** It hurts accessibility.
- **Fixed widths in the tag.** Use `width=device-width`.
- **Forgetting it entirely.** Mobile browsers render a zoomed-out desktop page.
--- followups
hc86, hc85, hc87, hc9
--- tip
Write the standard tag.

=== hc11
--- mistakes
- **Visible content in head.** Browsers move it into body.
- **Huge inline scripts in head.** They block rendering.
- **Mixing up head and header.** header is a visible page section.
--- followups
hc2, hc9, hc13, hc14
--- tip
Say what belongs in each.

=== hc12
--- mistakes
- **Same title on every page.** Search results become confusing.
- **Very long titles.** They get cut off.
- **Missing brand.** Add it consistently, usually at the end.
--- followups
hc35, hc34, hc9, hc11
--- tip
Mention search results and tabs.

=== hc13
--- mistakes
- **Preloading too many resources.** They compete for bandwidth.
- **Wrong rel values.** The browser ignores the link.
- **Forgetting crossorigin on font preloads.** The font downloads twice.
--- followups
hc14, hc15, hc36, hc52
--- tip
Name stylesheet, icon, preload and canonical.

=== hc14
--- mistakes
- **Blocking scripts in head without defer.** They delay rendering.
- **Inline scripts with user data.** XSS risk.
- **Forgetting type="module" behaviour.** Modules are deferred by default.
--- followups
hc15, hc13, hc48, j136
--- tip
Mention type="module".

=== hc15
--- mistakes
- **Using async for scripts that depend on each other.** Order isn't guaranteed.
- **Using defer on inline scripts.** It has no effect.
- **Assuming defer runs before DOMContentLoaded finishes.** It runs right before the event.
--- followups
hc14, j43, hc13, j137
--- tip
Draw the timing.

=== hc16
--- mistakes
- **Missing width and height.** Images cause layout shift.
- **Huge images scaled down with CSS.** Users download extra bytes.
- **Missing alt.** Screen readers announce the file name.
--- followups
hc17, hc40, hc43, hc41
--- tip
Mention alt, sizes and lazy loading.

=== hc17
--- mistakes
- **Alt text like "image of".** Screen readers already say it's an image.
- **Missing alt on decorative images.** Use `alt=""` so they're skipped.
- **Repeating nearby captions.** Don't read the same text twice.
--- followups
hc16, hc31, hc33, hc34
--- tip
Explain decorative versus informative images.

=== hc18
--- mistakes
- **"Click here" link text.** It gives no context.
- **Links that look like buttons doing actions.** Use buttons for actions.
- **target="_blank" without telling users.** Unexpected new tabs confuse people.
--- followups
hc19, hc31, hc34, hc49
--- tip
Mention descriptive link text.

=== hc19
--- mistakes
- **Hard-coding absolute URLs to your own site.** They break across environments.
- **Relative paths without a leading slash.** They resolve against the current folder.
- **Mixing http and https.** Mixed content gets blocked.
--- followups
hc18, hc13, hc34, j97
--- tip
Give an example of each.

=== hc20
--- mistakes
- **No labels.** Screen readers can't name fields.
- **GET for sensitive data.** It ends up in URLs and logs.
- **No server-side validation.** Client checks can be bypassed.
--- followups
hc21, hc23, hc25, hc22
--- tip
Mention method and action.

=== hc21
--- mistakes
- **Using divs as inputs.** They lack built-in behaviour.
- **Radio buttons without a shared name.** They don't group.
- **Missing fieldset for groups.** Related fields need a legend.
--- followups
hc22, hc20, hc23, hc47
--- tip
List common elements.

=== hc22
--- mistakes
- **Using text for email or numbers.** You lose mobile keyboards and validation.
- **Number inputs for IDs or phone numbers.** Use text with inputmode.
- **Relying on date pickers looking the same.** They vary by browser.
--- followups
hc21, hc26, hc25, hc24
--- tip
Name a few types.

=== hc23
--- mistakes
- **Using placeholder instead of label.** It disappears while typing.
- **Mismatched for and id.** The label isn't linked.
- **Hidden labels without accessible text.** Use a visually-hidden class.
--- followups
hc24, hc31, hc33, hc20
--- tip
Show for and id.

=== hc24
--- mistakes
- **Using it as the only label.** It vanishes on input.
- **Low-contrast placeholder text.** It's hard to read.
- **Example text that looks like a value.** Users think the field is filled.
--- followups
hc23, hc31, hc25, hc22
--- tip
Explain why labels matter.

=== hc25
--- mistakes
- **Relying only on client validation.** Validate on the server.
- **No indication of required fields.** Mark them visibly.
- **Ugly default messages.** Customise them with the Constraint Validation API if needed.
--- followups
hc26, hc22, hc20, hc24
--- tip
Mention server validation.

=== hc26
--- mistakes
- **No hint about the format.** Users can't guess the rule.
- **Overly strict patterns.** Real names and phone numbers vary.
- **Forgetting it matches the whole value.** Anchors are implied.
--- followups
hc25, hc22, hc21, hc24
--- tip
Give a pattern example.

=== hc27
--- mistakes
- **Tables for layout.** Use grid or flexbox.
- **Missing th and scope.** Screen readers can't link headers.
- **No caption.** Tables need a description.
--- followups
hc31, hc81, hc5, hc32
--- tip
Name thead, tbody, th.

=== hc28
--- mistakes
- **No sandbox for untrusted content.** Embedded pages get too much power.
- **Missing title.** Screen readers need a label.
- **Loading heavy iframes eagerly.** Use `loading="lazy"`.
--- followups
hc31, hc40, hc29, hc30
--- tip
Mention security attributes.

=== hc29
--- mistakes
- **No accessible fallback.** Canvas content is invisible to screen readers.
- **Blurry drawings on retina screens.** Scale for devicePixelRatio.
- **Using canvas for simple graphics.** SVG is easier to style and scale.
--- followups
hc30, hc31, hc4, hc44
--- tip
Compare with SVG.

=== hc30
--- mistakes
- **Missing titles for meaningful SVGs.** Screen readers need a name.
- **Huge inline SVGs.** They bloat HTML.
- **Hard-coded colours.** Use `currentColor` so icons follow text colour.
--- followups
hc29, hc31, hc33, hc16
--- tip
Explain when SVG wins.

=== hc31
--- mistakes
- **Removing focus outlines.** Keyboard users get lost.
- **Relying on colour only.** Colour-blind users miss information.
- **Testing only with a mouse.** Check keyboard and screen readers too.
--- followups
hc32, hc33, hc49, hc17
--- tip
Name keyboard, contrast and semantics.

=== hc32
--- mistakes
- **ARIA where native elements exist.** A real button beats role="button".
- **Wrong roles.** They confuse screen readers.
- **ARIA without keyboard support.** Roles don't add behaviour.
--- followups
hc33, hc31, hc49, hc5
--- tip
Quote "no ARIA is better than bad ARIA".

=== hc33
--- mistakes
- **Using it on elements with visible text.** It overrides what users see.
- **Labels that differ from visible text.** Voice control users can't match them.
- **Adding it to divs without roles.** Some screen readers ignore it.
--- followups
hc32, hc31, hc23, hc17
--- tip
Use icon buttons as the example.

=== hc34
--- mistakes
- **Ignoring headings and structure.** Search engines use them.
- **Hiding content with CSS for SEO.** It can be treated as spam.
- **Missing canonical tags.** Duplicate URLs split signals.
--- followups
hc35, hc12, hc5, hc17
--- tip
Mention titles, headings and semantic HTML.

=== hc35
--- mistakes
- **Cut-off or duplicate descriptions.** Each page needs a full, unique sentence.
- **Keyword stuffing.** Write for people.
- **Assuming Google always uses it.** It may pick page text instead.
--- followups
hc34, hc12, hc9, hc36
--- tip
Aim for 140 to 155 characters.

=== hc36
--- mistakes
- **One size only.** Different devices need different sizes.
- **Missing apple-touch-icon.** iOS uses a screenshot instead.
- **Caching problems after changes.** Change the file name.
--- followups
hc13, hc34, hc9, hc30
--- tip
Mention SVG and PNG icons.

=== hc37
--- mistakes
- **Storing sensitive data.** It's visible in the DOM.
- **Using them instead of state.** Keep app state in JavaScript.
- **Invalid names.** Use lowercase with hyphens.
--- followups
j90, hc38, hc39, j89
--- tip
Show dataset access.

=== hc38
--- mistakes
- **Trusting pasted HTML.** Sanitise it.
- **No keyboard or screen reader testing.** Editable regions need care.
- **Building a rich editor from scratch.** Use a tested library.
--- followups
j131, hc37, hc39, j87
--- tip
Mention sanitising.

=== hc39
--- mistakes
- **No keyboard alternative.** Some users can't drag.
- **Forgetting preventDefault on dragover.** Drops won't work.
- **Expecting touch support.** HTML drag and drop is poor on mobile.
--- followups
hc38, hc31, r197, hc37
--- tip
Name drag events.

=== hc40
--- mistakes
- **Lazy loading the hero image.** It delays LCP.
- **No dimensions.** Layout shifts as images load.
- **Expecting it on background images.** It only works on img and iframe.
--- followups
hc16, hc43, hc41, hc42
--- tip
Mention LCP.

=== hc41
--- mistakes
- **No img fallback.** picture needs an img inside.
- **Mixing art direction with resolution switching.** Use srcset for sizes, picture for different crops.
- **Wrong source order.** The first matching source wins.
--- followups
hc42, hc43, hc16, hc89
--- tip
Use art direction as the example.

=== hc42
--- mistakes
- **Serving one large image to every device.** Mobile users download too much.
- **Missing sizes.** Browsers assume full width.
- **Not using modern formats.** AVIF and WebP are smaller.
--- followups
hc43, hc41, hc40, hc86
--- tip
Mention srcset and sizes.

=== hc43
--- mistakes
- **No sizes with width descriptors.** Browsers pick oversized images.
- **Mixing x and w descriptors.** Use one kind per srcset.
- **Wrong widths.** Descriptors must match real image widths.
--- followups
hc42, hc41, hc16, hc40
--- tip
Explain how browsers choose.

=== hc44
--- mistakes
- **Autoplay with sound.** Browsers block it and users dislike it.
- **No captions.** Deaf users miss content.
- **Huge files.** Compress and stream.
--- followups
hc45, hc31, hc40, hc29
--- tip
Mention track elements.

=== hc45
--- mistakes
- **Hidden controls.** Users can't pause.
- **Autoplay.** Usually blocked.
- **No transcript.** Provide one for accessibility.
--- followups
hc44, hc31, hc4, hc46
--- tip
Name key attributes.

=== hc46
--- mistakes
- **Using it for gauges.** Use meter for measurements.
- **No label.** Screen readers need context.
- **Not updating value.** It looks frozen.
--- followups
hc47, hc21, hc32, hc45
--- tip
Contrast with meter.

=== hc47
--- mistakes
- **Building custom accordions without keyboard support.** details works out of the box.
- **Putting headings inside summary carelessly.** Keep summary content simple.
- **Animating it naively.** The open state toggles instantly.
--- followups
hc31, hc46, r189, hc32
--- tip
Mention it's accessible by default.

=== hc48
--- mistakes
- **Relying on it for SEO.** Search crawlers run JavaScript, so noscript content isn't a ranking trick.
- **Using it for essential content.** Almost all users have JavaScript on; build pages that work without relying on noscript.
- **Forgetting it works in head.** In head it can hold link, style and meta tags for no-JS users.
--- followups
hc14, hc15, hc34, hc4
--- tip
Explain when it shows.

=== hc49
--- mistakes
- **Positive tabindex values.** They break natural order.
- **tabindex on non-interactive elements without reason.** It adds noise.
- **Forgetting -1 for programmatic focus.** Use it for modals and headings.
--- followups
hc31, hc32, hc33, hc23
--- tip
Explain 0 and -1.

=== hc50
--- mistakes
- **Confusing source HTML with the DOM.** Scripts change the DOM.
- **Thinking the DOM is HTML.** It's an object tree.
- **Querying before it's built.** Wait for parsing.
--- followups
j81, j82, hc2, j88
--- tip
Describe the tree.

=== hc51
--- mistakes
- **Inline styles everywhere.** They're hard to maintain.
- **Ignoring the cascade.** Order and specificity matter.
- **Thinking CSS is only colours.** It handles layout, animation and more.
--- followups
hc52, hc53, hc55, hc57
--- tip
Mention the cascade.

=== hc52
--- mistakes
- **Inline styles for reusable rules.** Use classes.
- **Large internal styles on every page.** External files cache.
- **Ignoring precedence.** Inline beats stylesheets.
--- followups
hc51, hc55, hc96, hc97
--- tip
Rank them by specificity.

=== hc53
--- mistakes
- **Over-specific selectors.** They're hard to override.
- **Styling by IDs.** High specificity.
- **Long descendant chains.** They're fragile.
--- followups
hc54, hc55, hc95, hc56
--- tip
Give examples.

=== hc54
--- mistakes
- **Forgetting :has() and attribute selectors.** They solve many problems.
- **Universal selector overuse.** It can slow matching.
- **Confusing pseudo-classes and pseudo-elements.** `:hover` vs `::before`.
--- followups
hc53, hc55, hc95, hc92
--- tip
Name a few types.

=== hc55
--- mistakes
- **Fighting specificity with !important.** It escalates.
- **Not knowing the order.** Inline, IDs, classes, elements.
- **Forgetting :where() can reset specificity.** It has zero specificity.
--- followups
hc56, hc53, hc95, hc54
--- tip
Calculate an example.

=== hc56
--- mistakes
- **Using it to fix every conflict.** It makes overrides harder.
- **!important in components.** Users can't override them.
- **Forgetting user styles.** Users' !important wins.
--- followups
hc55, hc53, hc95, hc96
--- tip
Give a valid use.

=== hc57
--- mistakes
- **Forgetting box-sizing border-box.** Widths grow with padding.
- **Confusing margin and padding.** Padding is inside the border.
- **Ignoring margin collapse.** Vertical margins merge.
--- followups
hc58, hc59, hc60, hc90
--- tip
Draw the four layers.

=== hc58
--- mistakes
- **Expecting margins to stack.** Vertical margins collapse.
- **Padding for spacing between siblings.** Use gap or margin.
- **Negative padding.** It's not allowed.
--- followups
hc57, hc59, hc76, hc81
--- tip
Explain margin collapse.

=== hc59
--- mistakes
- **Borders shifting layout on hover.** Use outline or transparent borders.
- **Forgetting border-box.** Borders add width.
- **Using borders for focus.** Outline doesn't move layout.
--- followups
hc57, hc58, hc70, hc69
--- tip
Mention shorthand.

=== hc60
--- mistakes
- **Using display none for content screen readers need.** It's hidden from them too.
- **Not knowing display: contents.** It can remove semantics.
- **Animating display.** It can't transition normally.
--- followups
hc61, hc62, hc76, hc81
--- tip
Name common values.

=== hc61
--- mistakes
- **Inline-block whitespace gaps.** Spaces in HTML create gaps.
- **Expecting inline elements to take width.** They don't.
- **Using inline-block for layouts.** Flexbox is easier.
--- followups
hc8, hc60, hc76, hc57
--- tip
Compare width and margin behaviour.

=== hc62
--- mistakes
- **Expecting visibility hidden to remove space.** It keeps space.
- **Hiding content accessibly.** Use a visually-hidden class for screen-reader text.
- **opacity 0 blocking clicks.** Invisible elements still receive clicks.
--- followups
hc60, hc69, hc31, hc98
--- tip
Compare the three ways to hide.

=== hc63
--- mistakes
- **Hidden overflow cutting focus outlines.** Keyboard users lose focus.
- **Scroll containers without visible scrollbars.** Users don't know they scroll.
- **Breaking sticky positioning.** Overflow on ancestors stops it.
--- followups
hc57, hc64, hc89, hc87
--- tip
Name auto, hidden and clip.

=== hc64
--- mistakes
- **Absolute without a positioned parent.** It positions against the page.
- **Fixed inside transformed parents.** It acts like absolute.
- **Overusing absolute for layout.** Flexbox and grid adapt better.
--- followups
hc65, hc66, hc76, hc81
--- tip
Explain containing blocks.

=== hc65
--- mistakes
- **Sticky not working due to overflow on a parent.** Check ancestors.
- **No top value for sticky.** It needs an offset.
- **Relative for no reason.** It creates containing blocks unexpectedly.
--- followups
hc64, hc66, hc63, hc81
--- tip
Name all five.

=== hc66
--- mistakes
- **z-index on static elements.** It needs positioning or flex/grid items.
- **Ignoring stacking contexts.** Children can't escape them.
- **Huge z-index values.** Use a scale.
--- followups
hc64, hc65, hc69, hc100
--- tip
Explain stacking contexts.

=== hc67
--- mistakes
- **Floats for layout.** Use flexbox or grid.
- **Forgetting containers collapse.** Floats don't add height.
- **Using float for centring.** It can't centre.
--- followups
hc68, hc76, hc81, hc82
--- tip
Mention text wrap as the remaining use.

=== hc68
--- mistakes
- **Clearfix hacks in modern layouts.** Use `display: flow-root`.
- **Clearing in the wrong place.** Clear on the element after floats.
- **Using clear with flexbox.** It has no effect.
--- followups
hc67, hc76, hc81, hc60
--- tip
Mention flow-root.

=== hc69
--- mistakes
- **Fading text below contrast standards.** It becomes unreadable.
- **opacity affecting children.** Use rgba for backgrounds only.
- **Forgetting it creates a stacking context.** z-index behaves differently.
--- followups
hc62, hc71, hc99, hc66
--- tip
Note it creates a stacking context.

=== hc70
--- mistakes
- **Large background images without optimisation.** They slow pages.
- **Important content as background images.** Screen readers skip them.
- **Forgetting background-size.** Images repeat or crop oddly.
--- followups
hc71, hc89, hc42, hc90
--- tip
Name size, position and repeat.

=== hc71
--- mistakes
- **Poor contrast.** Check WCAG ratios.
- **Hard-coded colours everywhere.** Use variables.
- **Ignoring modern colour spaces.** oklch makes palettes easier.
--- followups
hc93, hc70, hc31, hc69
--- tip
Mention modern spaces like oklch.

=== hc72
--- mistakes
- **No fallback fonts.** Text renders oddly if fonts fail.
- **Loading too many weights.** Each is a download.
- **Missing font-display.** Text may be invisible while loading.
--- followups
hc74, hc75, hc88, n126
--- tip
Mention font-display.

=== hc73
--- mistakes
- **Justify on narrow columns.** It creates rivers of space.
- **Centring long paragraphs.** They're hard to read.
- **Using left instead of start.** start works with right-to-left text.
--- followups
hc72, hc74, hc78, hc76
--- tip
Mention logical values like start.

=== hc74
--- mistakes
- **Units in line-height.** Unitless values scale better.
- **Too tight line-height.** Text feels cramped.
- **Same line-height for headings and body.** Headings need less.
--- followups
hc72, hc88, hc75, hc73
--- tip
Recommend around 1.5 for body text.

=== hc75
--- mistakes
- **Large spacing on body text.** It hurts readability.
- **Negative spacing on small text.** It cramps letters.
- **Using px.** em scales with font size.
--- followups
hc72, hc74, hc88, hc73
--- tip
Use em units.

=== hc76
--- mistakes
- **Using flexbox for 2D layouts.** Grid fits better.
- **Margins instead of gap.** gap is simpler.
- **Forgetting min-width: 0.** Flex items may overflow.
--- followups
hc77, hc78, hc79, hc82
--- tip
Name main properties.

=== hc77
--- mistakes
- **Forgetting axes swap with flex-direction: column.** Justify and align switch roles.
- **Mixing up justify and align.** justify is the main axis.
- **Expecting align-items to wrap lines.** Use align-content for that.
--- followups
hc76, hc78, hc79, hc80
--- tip
Draw both axes.

=== hc78
--- mistakes
- **Margins instead of gap.** gap handles spacing cleanly.
- **space-between with uneven items.** The last row looks odd.
- **Expecting it on the cross axis.** It only works on the main axis.
--- followups
hc79, hc77, hc76, hc80
--- tip
Name the values.

=== hc79
--- mistakes
- **Confusing align-items and align-content.** One aligns items, the other lines.
- **stretch surprises.** Items stretch by default.
- **No height on the container.** Vertical centring needs space.
--- followups
hc78, hc77, hc76, hc81
--- tip
Show centering.

=== hc80
--- mistakes
- **Items not shrinking due to min-width auto.** Set `min-width: 0`.
- **Misunderstanding flex: 1.** It sets grow 1, shrink 1, basis 0.
- **Using width with flex-basis.** basis wins.
--- followups
hc76, hc78, hc82, hc77
--- tip
Explain `flex: 1`.

=== hc81
--- mistakes
- **Fixed pixel columns.** Use fr and minmax.
- **Not using auto-fit with minmax.** Responsive grids get simpler.
- **Placing every item manually.** Let auto-placement work.
--- followups
hc82, hc76, hc86, hc90
--- tip
Show repeat(auto-fit, minmax()).

=== hc82
--- mistakes
- **Thinking one replaces the other.** They complement each other.
- **Grid for a single row of buttons.** Flexbox is simpler.
- **Flexbox for page layouts.** Grid handles rows and columns.
--- followups
hc81, hc76, hc86, hc80
--- tip
Use content-first versus layout-first.

=== hc83
--- mistakes
- **Device-specific breakpoints.** Use content-based ones.
- **Max-width everywhere.** Mobile-first uses min-width.
- **Ignoring container queries.** Components can adapt to their container.
--- followups
hc84, hc85, hc86, hc87
--- tip
Mention container queries.

=== hc84
--- mistakes
- **Too many breakpoints.** They're hard to maintain.
- **Breakpoints in px only.** em respects zoom.
- **Copying framework values blindly.** Set them where your content breaks.
--- followups
hc83, hc85, hc86, hc81
--- tip
Set them where content breaks.

=== hc85
--- mistakes
- **Desktop-first overrides everywhere.** Styles pile up.
- **Hiding content on mobile.** Mobile users need it too.
- **Testing only on desktop.** Check real devices.
--- followups
hc86, hc83, hc84, hc10
--- tip
Use min-width queries.

=== hc86
--- mistakes
- **Fixed widths.** Layouts break on small screens.
- **Images without max-width.** They overflow.
- **Ignoring touch targets.** Buttons must be big enough.
--- followups
hc85, hc83, hc81, hc42
--- tip
Name fluid grids, images and queries.

=== hc87
--- mistakes
- **100vh on mobile.** Browser toolbars hide content; use dvh.
- **vw causing horizontal scroll.** It includes the scrollbar.
- **Font sizes in vw only.** Text can't be zoomed well; use clamp.
--- followups
hc88, hc86, hc90, hc83
--- tip
Mention dvh and svh.

=== hc88
--- mistakes
- **Nested em compounding.** Sizes grow unexpectedly.
- **px for font sizes.** They ignore user settings.
- **Mixing units randomly.** Pick a system.
--- followups
hc87, hc72, hc74, hc86
--- tip
Default to rem.

=== hc89
--- mistakes
- **Stretching images.** Use cover or contain.
- **Forgetting object-position.** Crops may cut faces.
- **Using it without dimensions.** It needs a sized box.
--- followups
hc90, hc16, hc41, hc70
--- tip
Compare values.

=== hc90
--- mistakes
- **Padding hacks in modern CSS.** aspect-ratio replaces them.
- **Conflicting heights.** Explicit heights override the ratio.
- **Forgetting it on images.** Width and height attributes set it automatically.
--- followups
hc89, hc16, hc87, hc81
--- tip
Mention layout shift.

=== hc91
--- mistakes
- **Deep nesting.** It raises specificity.
- **Using Sass for what CSS now does.** Native nesting and variables exist.
- **Large mixin outputs.** They bloat CSS.
--- followups
hc92, hc94, hc96, hc95
--- tip
Note native CSS now has nesting and variables.

=== hc92
--- mistakes
- **Over-nesting.** It raises specificity.
- **Assuming old browser support.** Check support.
- **Mixing & syntax rules.** Native nesting differs slightly from Sass.
--- followups
hc91, hc55, hc95, hc54
--- tip
Mention native nesting.

=== hc93
--- mistakes
- **Confusing Sass variables with CSS variables.** Sass variables disappear at build time.
- **No fallbacks.** Provide defaults.
- **Using variables in media queries.** CSS variables don't work there.
--- followups
hc94, hc91, hc71, n151
--- tip
Explain runtime values.

=== hc94
--- mistakes
- **No fallback value.** Missing variables break styles.
- **Typos in names.** They fail silently.
- **Too many global variables.** Scope them.
--- followups
hc93, n153, hc91, hc71
--- tip
Show theming.

=== hc95
--- mistakes
- **Long nested names.** Keep blocks small.
- **Mixing BEM with deep selectors.** It defeats the point.
- **Using it everywhere with utility CSS.** Pick one approach.
--- followups
hc96, hc55, hc53, hc97
--- tip
Explain block, element, modifier.

=== hc96
--- mistakes
- **Global selectors inside modules.** They leak.
- **Hyphenated names with dot access.** Use bracket notation.
- **Composing too much.** It gets hard to trace.
--- followups
n15, hc95, hc97, hc52
--- tip
Explain scoping.

=== hc97
--- mistakes
- **Dynamic class names.** Tailwind can't detect them.
- **Huge class lists.** Extract components.
- **Ignoring the design tokens.** Customise the theme.
--- followups
n146, hc96, hc95, hc93
--- tip
Discuss trade-offs.

=== hc98
--- mistakes
- **Animating layout properties.** Use transform and opacity.
- **Ignoring prefers-reduced-motion.** Some users get sick.
- **Infinite animations everywhere.** They distract.
--- followups
hc99, hc100, hc69, hc31
--- tip
Explain keyframes.

=== hc99
--- mistakes
- **Transitioning all.** It animates more than intended.
- **Long durations.** UI feels slow.
- **Transitions on display.** They don't work normally.
--- followups
hc98, hc100, hc69, hc66
--- tip
Name duration and easing.

=== hc100
--- mistakes
- **Forgetting transform creates a stacking context.** z-index and fixed children change.
- **Combining transforms in the wrong order.** Order changes the result.
- **Animating top and left instead.** transform is smoother.
--- followups
hc99, hc98, hc66, hc64
--- tip
Mention GPU-friendly animation.
