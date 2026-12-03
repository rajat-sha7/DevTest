=== hc1
--- mistakes
- **Calling HTML a programming language.** It's a markup language for structure and meaning.
- **Using it for styling.** Presentation belongs in CSS.
--- followups
hc2, hc5, hc51, hc50
--- tip
Mention structure, semantics and accessibility.

=== hc2
--- mistakes
- **Missing lang on html.** Screen readers need it.
- **Missing charset or viewport meta.**
--- followups
hc3, hc11, hc9, hc10
--- tip
Write the minimal document from memory.

=== hc3
--- mistakes
- **Leaving it out.** Browsers fall into quirks mode.
--- followups
hc2, hc4, hc11, hc1
--- tip
Explain quirks versus standards mode.

=== hc4
--- mistakes
- **Using presentational tags like font or center.**
--- followups
hc5, hc3, hc44, hc29
--- tip
Name semantic tags, media and new input types.

=== hc5
--- mistakes
- **Divs for everything.**
--- followups
hc6, hc31, hc34, hc7
--- tip
Tie semantics to accessibility and SEO.

=== hc6
--- mistakes
- **Using section without a heading.**
- **Multiple main elements.**
--- followups
hc5, hc31, hc32, hc34
--- tip
Sketch a page outline with semantic tags.

=== hc7
--- mistakes
- **Using div or span as buttons.**
--- followups
hc8, hc5, hc61, hc31
--- tip
Contrast block and inline defaults.

=== hc8
--- mistakes
- **Setting width on inline elements.** It's ignored.
--- followups
hc61, hc60, hc7, hc57
--- tip
Mention inline-block.

=== hc9
--- mistakes
- **Keyword stuffing.** It doesn't help ranking.
--- followups
hc10, hc35, hc34, hc12
--- tip
Name charset, viewport and description.

=== hc10
--- mistakes
- **Disabling zoom.** It hurts accessibility.
--- followups
hc86, hc85, hc87, hc9
--- tip
Write the standard tag.

=== hc11
--- mistakes
- **Visible content in head.**
--- followups
hc2, hc9, hc13, hc14
--- tip
Say what belongs in each.

=== hc12
--- mistakes
- **Same title on every page.**
--- followups
hc35, hc34, hc9, hc11
--- tip
Mention search results and tabs.

=== hc13
--- mistakes
- **Preloading too many resources.**
--- followups
hc14, hc15, hc36, hc52
--- tip
Name stylesheet, icon, preload and canonical.

=== hc14
--- mistakes
- **Blocking scripts in head without defer.**
--- followups
hc15, hc13, hc48, j136
--- tip
Mention type="module".

=== hc15
--- mistakes
- **Async for scripts that depend on each other.** Order isn't guaranteed.
--- followups
hc14, j43, hc13, j137
--- tip
Draw the timing.

=== hc16
--- mistakes
- **Missing width and height.** It causes layout shift.
--- followups
hc17, hc40, hc43, hc41
--- tip
Mention alt, sizes and lazy loading.

=== hc17
--- mistakes
- **Alt text like "image of".**
- **Missing alt on decorative images.** Use alt="".
--- followups
hc16, hc31, hc33, hc34
--- tip
Explain decorative versus informative images.

=== hc18
--- mistakes
- **target="_blank" without rel safety on old browsers.**
- **"Click here" link text.**
--- followups
hc19, hc31, hc34, hc49
--- tip
Mention descriptive link text.

=== hc19
--- mistakes
- **Absolute URLs to the wrong domain.**
--- followups
hc18, hc13, hc34, j97
--- tip
Give an example of each.

=== hc20
--- mistakes
- **No labels.**
- **GET for sensitive data.** It shows in the URL.
--- followups
hc21, hc23, hc25, hc22
--- tip
Mention method and action.

=== hc21
--- mistakes
- **Using divs as inputs.**
--- followups
hc22, hc20, hc23, hc47
--- tip
List common elements.

=== hc22
--- mistakes
- **Using text for email or numbers.** You lose mobile keyboards and validation.
--- followups
hc21, hc26, hc25, hc24
--- tip
Name a few types.

=== hc23
--- mistakes
- **Using placeholder instead of label.**
--- followups
hc24, hc31, hc33, hc20
--- tip
Show for and id.

=== hc24
--- mistakes
- **Using it as the only label.**
--- followups
hc23, hc31, hc25, hc22
--- tip
Explain why labels matter.

=== hc25
--- mistakes
- **Relying only on client validation.**
--- followups
hc26, hc22, hc20, hc24
--- tip
Mention server validation.

=== hc26
--- mistakes
- **No title or hint explaining the format.**
--- followups
hc25, hc22, hc21, hc24
--- tip
Give a pattern example.

=== hc27
--- mistakes
- **Tables for layout.**
- **Missing th and scope.**
--- followups
hc31, hc81, hc5, hc32
--- tip
Name thead, tbody, th.

=== hc28
--- mistakes
- **No sandbox or title.**
--- followups
hc31, hc40, hc29, hc30
--- tip
Mention security attributes.

=== hc29
--- mistakes
- **No accessible fallback.**
--- followups
hc30, hc31, hc4, hc44
--- tip
Compare with SVG.

=== hc30
--- mistakes
- **Missing title or aria for meaningful SVGs.**
--- followups
hc29, hc31, hc33, hc16
--- tip
Explain when SVG wins.

=== hc31
--- mistakes
- **Removing focus outlines.**
- **Relying on colour only.**
--- followups
hc32, hc33, hc49, hc17
--- tip
Name keyboard, contrast and semantics.

=== hc32
--- mistakes
- **ARIA where native elements exist.**
--- followups
hc33, hc31, hc49, hc5
--- tip
Quote "no ARIA is better than bad ARIA".

=== hc33
--- mistakes
- **Using it on elements with visible text.**
--- followups
hc32, hc31, hc23, hc17
--- tip
Use icon buttons as the example.

=== hc34
--- mistakes
- **Ignoring headings and structure.**
--- followups
hc35, hc12, hc5, hc17
--- tip
Mention titles, headings and semantic HTML.

=== hc35
--- mistakes
- **Cut-off or duplicate descriptions.**
--- followups
hc34, hc12, hc9, hc36
--- tip
Aim for 140 to 155 characters.

=== hc36
--- mistakes
- **One size only.**
--- followups
hc13, hc34, hc9, hc30
--- tip
Mention SVG and PNG icons.

=== hc37
--- mistakes
- **Storing sensitive data.**
--- followups
j90, hc38, hc39, j89
--- tip
Show dataset access.

=== hc38
--- mistakes
- **Trusting pasted HTML.**
--- followups
j131, hc37, hc39, j87
--- tip
Mention sanitising.

=== hc39
--- mistakes
- **No keyboard alternative.**
--- followups
hc38, hc31, r197, hc37
--- tip
Name drag events.

=== hc40
--- mistakes
- **Lazy loading the hero image.**
--- followups
hc16, hc43, hc41, hc42
--- tip
Mention LCP.

=== hc41
--- mistakes
- **No img fallback.**
--- followups
hc42, hc43, hc16, hc89
--- tip
Use art direction as the example.

=== hc42
--- mistakes
- **Serving one large image to all devices.**
--- followups
hc43, hc41, hc40, hc86
--- tip
Mention srcset and sizes.

=== hc43
--- mistakes
- **No sizes attribute with width descriptors.**
--- followups
hc42, hc41, hc16, hc40
--- tip
Explain how browsers choose.

=== hc44
--- mistakes
- **Autoplay with sound.**
- **No captions.**
--- followups
hc45, hc31, hc40, hc29
--- tip
Mention track elements.

=== hc45
--- mistakes
- **Hidden controls.**
--- followups
hc44, hc31, hc4, hc46
--- tip
Name key attributes.

=== hc46
--- mistakes
- **Using it for gauges.** Use meter.
--- followups
hc47, hc21, hc32, hc45
--- tip
Contrast with meter.

=== hc47
--- mistakes
- **Building custom accordions without keyboard support.**
--- followups
hc31, hc46, r189, hc32
--- tip
Mention it's accessible by default.

=== hc48
--- mistakes
- **Relying on it for SEO.**
--- followups
hc14, hc15, hc34, hc4
--- tip
Explain when it shows.

=== hc49
--- mistakes
- **Positive tabindex values.** They break natural order.
--- followups
hc31, hc32, hc33, hc23
--- tip
Explain 0 and -1.

=== hc50
--- mistakes
- **Confusing source HTML with the DOM.**
--- followups
j81, j82, hc2, j88
--- tip
Describe the tree.

=== hc51
--- mistakes
- **Inline styles everywhere.**
--- followups
hc52, hc53, hc55, hc57
--- tip
Mention the cascade.

=== hc52
--- mistakes
- **Inline styles for reusable rules.**
--- followups
hc51, hc55, hc96, hc97
--- tip
Rank them by specificity.

=== hc53
--- mistakes
- **Over-specific selectors.**
--- followups
hc54, hc55, hc95, hc56
--- tip
Give examples.

=== hc54
--- mistakes
- **Forgetting :has() and attribute selectors.**
--- followups
hc53, hc55, hc95, hc92
--- tip
Name a few types.

=== hc55
--- mistakes
- **Fighting specificity with !important.**
--- followups
hc56, hc53, hc95, hc54
--- tip
Calculate an example.

=== hc56
--- mistakes
- **Using it to fix every conflict.**
--- followups
hc55, hc53, hc95, hc96
--- tip
Give a valid use.

=== hc57
--- mistakes
- **Forgetting box-sizing border-box.**
--- followups
hc58, hc59, hc60, hc90
--- tip
Draw the four layers.

=== hc58
--- mistakes
- **Expecting margins to stack.** Vertical margins collapse.
--- followups
hc57, hc59, hc76, hc81
--- tip
Explain margin collapse.

=== hc59
--- mistakes
- **Borders shifting layout on hover.** Use outline or transparent borders.
--- followups
hc57, hc58, hc70, hc69
--- tip
Mention shorthand.

=== hc60
--- mistakes
- **Using display none for content screen readers need.**
--- followups
hc61, hc62, hc76, hc81
--- tip
Name common values.

=== hc61
--- mistakes
- **Inline-block whitespace gaps.**
--- followups
hc8, hc60, hc76, hc57
--- tip
Compare width and margin behaviour.

=== hc62
--- mistakes
- **Using visibility hidden expecting no space.** It keeps space.
--- followups
hc60, hc69, hc31, hc98
--- tip
Compare the three ways to hide.

=== hc63
--- mistakes
- **Hiding overflow that hides focus outlines.**
--- followups
hc57, hc64, hc89, hc87
--- tip
Name auto, hidden and clip.

=== hc64
--- mistakes
- **Absolute without a positioned parent.**
--- followups
hc65, hc66, hc76, hc81
--- tip
Explain containing blocks.

=== hc65
--- mistakes
- **Sticky not working due to overflow on a parent.**
--- followups
hc64, hc66, hc63, hc81
--- tip
Name all five.

=== hc66
--- mistakes
- **z-index on static elements.**
- **Ignoring stacking contexts.**
--- followups
hc64, hc65, hc69, hc100
--- tip
Explain stacking contexts.

=== hc67
--- mistakes
- **Floats for layout.** Use flexbox or grid.
--- followups
hc68, hc76, hc81, hc82
--- tip
Mention text wrap as the remaining use.

=== hc68
--- mistakes
- **Clearfix hacks in modern layouts.**
--- followups
hc67, hc76, hc81, hc60
--- tip
Mention flow-root.

=== hc69
--- mistakes
- **Fading text below contrast standards.**
--- followups
hc62, hc71, hc99, hc66
--- tip
Note it creates a stacking context.

=== hc70
--- mistakes
- **Large background images without optimisation.**
--- followups
hc71, hc89, hc42, hc90
--- tip
Name size, position and repeat.

=== hc71
--- mistakes
- **Poor contrast.**
--- followups
hc93, hc70, hc31, hc69
--- tip
Mention modern spaces like oklch.

=== hc72
--- mistakes
- **No fallback fonts.**
--- followups
hc74, hc75, hc88, n126
--- tip
Mention font-display.

=== hc73
--- mistakes
- **Justify on narrow columns.** It creates gaps.
--- followups
hc72, hc74, hc78, hc76
--- tip
Mention logical values like start.

=== hc74
--- mistakes
- **Units in line-height.** Unitless values scale better.
--- followups
hc72, hc88, hc75, hc73
--- tip
Recommend around 1.5 for body text.

=== hc75
--- mistakes
- **Large spacing on body text.**
--- followups
hc72, hc74, hc88, hc73
--- tip
Use em units.

=== hc76
--- mistakes
- **Using flex for 2D layouts.**
--- followups
hc77, hc78, hc79, hc82
--- tip
Name main properties.

=== hc77
--- mistakes
- **Forgetting the axes swap with column.**
--- followups
hc76, hc78, hc79, hc80
--- tip
Draw both axes.

=== hc78
--- mistakes
- **Using margins instead of gap.**
--- followups
hc79, hc77, hc76, hc80
--- tip
Name the values.

=== hc79
--- mistakes
- **Confusing align-items and align-content.**
--- followups
hc78, hc77, hc76, hc81
--- tip
Show centering.

=== hc80
--- mistakes
- **Items not shrinking due to min-width auto.**
--- followups
hc76, hc78, hc82, hc77
--- tip
Explain `flex: 1`.

=== hc81
--- mistakes
- **Fixed pixel columns.** Use fr and minmax.
--- followups
hc82, hc76, hc86, hc90
--- tip
Show repeat(auto-fit, minmax()).

=== hc82
--- mistakes
- **Thinking one replaces the other.**
--- followups
hc81, hc76, hc86, hc80
--- tip
Use content-first versus layout-first.

=== hc83
--- mistakes
- **Device-specific breakpoints.**
--- followups
hc84, hc85, hc86, hc87
--- tip
Mention container queries.

=== hc84
--- mistakes
- **Too many breakpoints.**
--- followups
hc83, hc85, hc86, hc81
--- tip
Set them where content breaks.

=== hc85
--- mistakes
- **Desktop-first overrides everywhere.**
--- followups
hc86, hc83, hc84, hc10
--- tip
Use min-width queries.

=== hc86
--- mistakes
- **Fixed widths.**
--- followups
hc85, hc83, hc81, hc42
--- tip
Name fluid grids, images and queries.

=== hc87
--- mistakes
- **100vh on mobile.** Use dvh.
--- followups
hc88, hc86, hc90, hc83
--- tip
Mention dvh and svh.

=== hc88
--- mistakes
- **Nested em compounding.**
--- followups
hc87, hc72, hc74, hc86
--- tip
Default to rem.

=== hc89
--- mistakes
- **Stretching images.** Use cover or contain.
--- followups
hc90, hc16, hc41, hc70
--- tip
Compare values.

=== hc90
--- mistakes
- **Padding hacks in modern CSS.**
--- followups
hc89, hc16, hc87, hc81
--- tip
Mention layout shift.

=== hc91
--- mistakes
- **Deep nesting.**
--- followups
hc92, hc94, hc96, hc95
--- tip
Note native CSS now has nesting and variables.

=== hc92
--- mistakes
- **Over-nesting raising specificity.**
--- followups
hc91, hc55, hc95, hc54
--- tip
Mention native nesting.

=== hc93
--- mistakes
- **Confusing Sass variables with CSS variables.**
--- followups
hc94, hc91, hc71, n151
--- tip
Explain runtime values.

=== hc94
--- mistakes
- **No fallback value.**
--- followups
hc93, n153, hc91, hc71
--- tip
Show theming.

=== hc95
--- mistakes
- **Long nested names.**
--- followups
hc96, hc55, hc53, hc97
--- tip
Explain block, element, modifier.

=== hc96
--- mistakes
- **Global selectors inside modules.**
--- followups
n15, hc95, hc97, hc52
--- tip
Explain scoping.

=== hc97
--- mistakes
- **Dynamic class names.**
--- followups
n146, hc96, hc95, hc93
--- tip
Discuss trade-offs.

=== hc98
--- mistakes
- **Animating layout properties.** Use transform and opacity.
- **Ignoring prefers-reduced-motion.**
--- followups
hc99, hc100, hc69, hc31
--- tip
Explain keyframes.

=== hc99
--- mistakes
- **Transitioning all.**
--- followups
hc98, hc100, hc69, hc66
--- tip
Name duration and easing.

=== hc100
--- mistakes
- **Forgetting transform creates a stacking context.**
--- followups
hc99, hc98, hc66, hc64
--- tip
Mention GPU-friendly animation.
