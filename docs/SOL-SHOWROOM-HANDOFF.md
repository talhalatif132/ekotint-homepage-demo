# Ekotint Showroom handoff

**Published 28 November 2026.** The approved Home, FAQ and Showroom release is READY in Vercel. Showroom includes the default-open directory, contact name edits, two-line addresses and the final four-card row. The About Ekotint link remains under Discover and About returns 404. Services and other existing public pages were carried over byte for byte. Typecheck and isolated build passed. [Live Showroom](https://ekotint-paints-demo.vercel.app/showroom/) · [Deployment](https://vercel.com/talha-1d53/ekotint-paints-demo/6vs5RiP6v1DNM2nhiKzJZtTH9Wnz)

Live Chrome loaded all three updated pages and verified 20 map pins, 20 visible dealer cards on entry, and working dealer search. No first-party image, font or script requests failed during this smoke check.

On 28 November the user requested that **Browse all 20 Karachi dealers** start expanded. The native disclosure now opens on page load and can still be toggled via its summary. The legacy page recheck returned a cache miss. [Legacy Showroom](https://ekotintpaint.com/showroom-2/)

On 28 November the user requested the contact names “M Ameer, M khuwaja” and “Arsalaan, Adnan” by removing Hamza and Ahmed. The shared dealer data supplies both the cards and map. The user also added Saify Bader as the fourth card in the last desktop row. Verify both updates in the local preview and run typecheck and build. Publication requires approval.

## Last desktop row on 28 November 2026

The user requested Bismillah Multicolor Centre shop 2, Saify (Tauheed Comm.) Multicolor Centre and Paint Station Multicolor Center in the last row. The directory places those three last in the requested order. Royal occupies the first slot of that four-card row. The shared dealer feed keeps its original order for the map. The legacy recheck returned a cache miss on 28 November. [Legacy Ekotint Showroom](https://ekotintpaint.com/showroom-2/)

Chrome confirmed 20 cards, the final four-column order, the two-line address limit and a successful search for Bismillah at 1440 px. **Sol handoff.** Run typecheck and an isolated build for the latest revision, and verify the ordering and aligned contact actions at the responsive breakpoints. Keep local until publication is approved.

## Two-line address display on 28 November 2026

The user approved the first row and asked to trim addresses longer than two lines in the other rows. The latest screenshot guided this address-only change. The legacy page recheck failed to connect on 28 November. [Legacy Ekotint Showroom](https://ekotintpaint.com/showroom-2/)

The address display uses a two-line clamp and exposes the full address on hover. Full address text remains in the card and map data, and dealer names can wrap naturally. Chrome verified all 20 cards at 1440, 1024, 800 and 390 px, including the address line limit and every row’s phone and directions alignment. At 1440 px, the first row stayed 311 px and rows three and four each reduced by 21 px. At that width four dealer names still wrap.

**Sol handoff.** Confirm the address clamp and full address access in the map, then run typecheck and an isolated build for this revision. Keep local until the user approves publication.

## Phone alignment on 28 November 2026

The user approved the current design and asked to align phone numbers and directions as a bottom group while the header, address, divider and contact person retain their natural spacing. The previous local Chrome capture supplied the visual comparison. The legacy Showroom request returned a cache miss on 28 November. The CSS Grid specification informed the shared row sizing. [Legacy Ekotint Showroom](https://ekotintpaint.com/showroom-2/) · [CSS Grid subgrids](https://www.w3.org/TR/css-grid-2/#subgrids)

The cards now group the phone list and directions button with an automatic top margin. Subgrid shares the phone-list and directions tracks within a row, so the empty second slot appears only beside dealers with two phones. The flex layout remains available in browsers without subgrid. Chrome verified all 20 cards at widths of 1440, 1024, 800 and 390 px. Every row shared its first phone position and directions baseline, and phone lists used one or two slots as appropriate. All five 1440 px row heights matched the previous capture. Whitespace passed.

**Sol handoff.** Verify alignment and phone slots after filtering, confirm links, and run typecheck and an isolated build for this revision. These checks remain pending. Keep local until the user approves publication.

## Row alignment on 28 November 2026

The user approved the individual card styling and asked for equal heights and aligned directions buttons within each row, plus less space around the contact details. The approved second screenshot guided typography, colours, icons, vertical phone links and button styling. The legacy Showroom page was rechecked on 28 November and the request failed to connect. [Legacy Ekotint Showroom](https://ekotintpaint.com/showroom-2/)

The directory stretches cards within each row and uses the row’s natural height. The directions link uses available space above it to align with its neighbours, and the contact group uses smaller vertical gaps. Only directory card CSS changed. Chrome at 1440 px showed four columns, equal heights and aligned directions buttons in all five rows. Row heights ranged from 298 to 353 px. The whitespace check passed.

**Sol handoff.** Verify this CSS-only revision at the four responsive layouts, check row and directions alignment with mixed-length addresses and filtered results, and run typecheck and an isolated build. Those checks remain pending. Keep local until the user approves publication.

## Final dealer card reference on 28 November 2026

The user supplied a before screenshot with stretched cards, horizontal phone links and two extra icons. They designated their second screenshot as the final reference and asked to compare the two on each pass. No time of day was supplied. The design now uses top-aligned cards sized to their own content, a visible Contact person label, vertical phone links and a single trailing arrow in the directions action. Card spacing and typography follow the second image. Actual dealer text and the responsive breakpoints come from the directory. The legacy page returned a cache miss on 28 November and the screenshots guided this layout. [Legacy Ekotint Showroom](https://ekotintpaint.com/showroom-2/)

Chrome captured the two-column layout at 800 px and 2× device scale. The Modern and Khan cards were compared visually against the final reference, and the address gap, directions gap and accent line were adjusted before a second capture. The Modern card retains “Safoora Goth” in its full stored address. Whitespace passed.

**Sol handoff.** Check shorter and taller cards at a four-column width. Verify vertical phone links, natural card heights, full addresses, search, hover and Google Maps links at desktop, tablet and mobile widths. Run typecheck and an isolated build. These checks for this revision are pending. Keep local until the user approves publication.

## Dealer card spacing refinement on 28 November 2026

The user said the Option 2 cards matched the colour theme but had too much vertical space. They supplied the normal and hover examples again and asked for tighter padding, inline phone links, outline contact and navigation icons, a shorter directions button and four cards per large desktop row. No time of day was supplied. The screenshots guided the accent, border, area label and hover treatment. The legacy page returned a cache miss on 28 November. Brighto’s public locator confirmed the list and map controls, but its HTML did not expose rendered card dimensions. [Legacy Ekotint Showroom](https://ekotintpaint.com/showroom-2/) · [Brighto Store Locator](https://brightopaints.com/pages/store-locator)

The directory now uses 18–20 px padding and 10 px vertical gaps between content groups. Phone links wrap when their combined width exceeds the available space. The 40 px directions buttons align at the bottom of each row, with card height determined by the longest content in that row. The contact label is available to assistive technology. The dealer records, search and map use their existing logic.

**Sol handoff.** Check the rendered row heights and 40 px buttons at 1440, 1536, 1920 and 2560 px. Verify four desktop columns, natural phone wrapping, full addresses and aligned directions buttons, plus one-, two- and three-column layouts at smaller widths. Verify contact and directions links, search and clear, hover and reduced motion. Run typecheck and an isolated build. Keep local until the user approves publication.

The local Showroom preview returned HTTP 200 and the whitespace check passed. Browser measurements, typecheck and build for this spacing refinement are pending Sol’s verification.

## Compact dealer cards on 28 November 2026

The user selected Option 2 and supplied normal and hover screenshots for the cards. The layout uses the requested Manrope typography, palette, dimensions and responsive grid. This follows earlier CEO feedback relayed by the user asking for more elegant dealer boxes. No timestamp was supplied. The live legacy page returned a cache miss during the reference recheck, so the existing dealer feed snapshot supplies all addresses and area labels. Each area is present in the existing address or dealer name. A source comparison confirmed all previous dealer fields and link helpers match the prior version. [Legacy Showroom](https://ekotintpaint.com/showroom-2/)

**Sol handoff.** Verify the one-, two-, three- and four-column layouts, equal heights and aligned directions buttons within rows, contact links, search and clear, hover and reduced motion. Check all 20 labels and directions destinations. Run isolated typecheck and build. Whitespace passed. The existing dealer record confirmation applies to publication. Keep local pending approval.

The isolated HTML export matched all 20 recorded Google Maps destinations and all 30 click-to-call links. All 20 area labels were verified against the stored names and addresses. Browser checks were pending at handoff.

## Showroom-only production release on 24 November 2026

The user approved deploying only Showroom to the existing Vercel project and explicitly excluded About. Sol built an isolated copy of the previous source with the reviewed Showroom and its Leaflet and icon dependencies. The deployment adds the new route and its assets to the 21 November static artifact. The 19 previously public pages were verified byte for byte and the About and four legacy catalogue routes returned 404. Visitors can use the direct Showroom URL. The existing pages keep their prior navigation.

Deployment `dpl_Hze68choPXotTp3uSYLEXdEtwYEg` is READY in production. Typecheck and build passed. Live Chrome showed 20 pins and loaded basemap tiles at 1440 and 390 px. The directory opened with four and one columns respectively, returned two results for Gulshan, and cleared back to 20. Call and directions links were outside this browser smoke check. Physical dealer records still require Ekotint confirmation. [Live Showroom](https://ekotint-paints-demo.vercel.app/showroom/) · [Vercel deployment](https://vercel.com/talha-1d53/ekotint-paints-demo/Hze68choPXotTp3uSYLEXdEtwYEg)

## Scope

On 24 November 2026 the user prioritised the old Showroom page over About, then supplied a screenshot of its wide map with dealer pins. They asked to review the implementation plan first and approved it with “ok do it dont work blindly”. No time of day was supplied. The CEO’s feedback shared by the user called for clear wording for nontechnical customers in Part 1 point 5, accurate contact details in Part 2 point 10, and useful, polished content in Part 2 point 12.

The local `/showroom/` concentrates on the map immediately under a centred heading. A pin opens the dealer’s name, address, contact person when available, phone links and directions. The map fits the Karachi dealer bounds initially, supports zoom and fullscreen where the browser supports it, and has a reset control. The same contact details and directions are available in a collapsed text directory. The shared footer provides entry from other pages.

## Dealer directory redesign on 24 November 2026

The user shared a screenshot of the four-column directory and relayed the CEO’s request for a more premium, elegant presentation. They then clarified that the individual dealer boxes should stay. No time of day was supplied. The refreshed cards use stronger dealer headings, a location icon, a fine border and a separate contact area. **Get directions** is a full-width action at the same bottom inset in each card. The grid fits up to four cards across and stacks on phones. The right-aligned search and the existing 20 dealer records support the same browse and filter flow.

Brighto’s public locator shows list and map modes with a location field. Little Greene’s Marylebone page groups the address and phone under its location information. These references informed the directory’s emphasis on finding and contacting a dealer. The review covered the public page text and exposed controls. The card design follows the user’s feedback and Ekotint’s existing type and plum colours. [Brighto Store Locator](https://brightopaints.com/pages/store-locator) · [Little Greene Marylebone Showroom](https://www.littlegreene.com/marylebone)

Chrome captures at 1440 and 390 px were inspected for hierarchy, wrapping and action placement. The refreshed preview is available at `http://127.0.0.1:3023/showroom/`. The changed files passed whitespace review. Sol’s functional checks, typecheck and production build are pending for this follow-up. Dealer record confirmation is still a publication input.

## Dealer contact names on 24 November 2026

The user supplied a screenshot of the legacy Saadi Multicolor Centre popup showing M Noman Khan and requested the contact person in the new cards. No screenshot timestamp was supplied. The reference was the screenshot and the previously captured legacy dealer feed. A fresh web-tool fetch of the legacy page returned a cache miss. The public feed snapshot and showroom dealer records were matched by ID and dealer name, with spaces before punctuation tidied. The map popup and the directory both show the contact row. Saify Bader’s feed entry lists the store itself in the contact-person field, so its card displays its dealer and phone details. Ekotint should confirm the names with the other dealer details before publication. [Legacy Ekotint Showroom](https://ekotintpaint.com/showroom-2/)

The local HTML was checked against all 20 legacy records and has the expected 19 named contact rows. A focused Chrome check verified Saadi and the two-contact Ansar hover cards at 1440 px, plus the Saadi contact and reachable directions after touchscreen taps at 390 and 320 px. The preview is running. Final typecheck, production build and the full map suite are pending for this follow-up.

## Directory search follow-up on 24 November 2026

The user showed the expanded dealer cards, asked whether they should have search, then approved the proposed field and asked to place it on the right. No time of day was supplied. Opening **Browse all 20 Karachi dealers** reveals **Search by area or dealer name** above the cards. The field aligns with the grid’s right edge on desktop and fills the grid width on phones. Searches match names and address terms, ignoring case and punctuation, with a result count or an empty state. Card widths stay consistent for small result sets. The location field on Brighto’s store locator was reviewed on 24 November. The local version uses Ekotint’s existing 20 dealer records for the approved directory filter. [Brighto store locator](https://brightopaints.com/pages/store-locator)

Sol verified desktop right alignment and full-width phone layouts at 1440, 390 and 320 px. Chrome passed collapsed keyboard navigation, mixed-case and hyphenated queries, correct call and directions links for matching cards, the empty state, clearing back to 20 cards, and all 20 map pins. Typecheck and whitespace passed. Production build and full map regression checks are unrun for this follow-up. The local preview remains running.

The user then asked for **Search by area or dealer name** to sit to the left of the search field. At desktop widths the label and input share a right-aligned row, with the result count under the field. At widths up to 600 px the label sits above the full-width input. The alignment follows the user's instruction. Brighto’s public locator was rechecked on 24 November as a location search reference. [Brighto store locator](https://brightopaints.com/pages/store-locator)

Sol verified the label position, right-edge alignment, result count placement and absence of horizontal overflow at 1440, 640, 390 and 320 px. Whitespace checks passed. The local preview remains running. Production build and full map regression checks are unrun for this alignment change.

The user then described the field as average and asked for a more elegant, sharper treatment. The 48 px control uses Ekotint’s plum colours, a lilac background behind the search icon, a sharper border and a clearly visible focus ring. Its named clear button appears when the field contains text, restores the directory results and returns focus to the input. The approved desktop and phone placements guide the layout. Brighto’s public location field was checked on 24 November for its scope as a locator search. Styling follows Ekotint’s controls and the user's feedback. [Brighto store locator](https://brightopaints.com/pages/store-locator)

Sol verified at 1440, 390 and 320 px that the field fits and aligns correctly, search returns matching cards, and the single 44 px clear button restores all 20 cards and refocuses the field by pointer or keyboard. Desktop and phone captures were inspected. Typecheck and whitespace passed. Production build and full map regression checks are unrun for this styling change. The local preview remains running.

## Pin selection follow-up on 24 November 2026

The latest correction used two screenshots to identify the full dealer card as the required hover result. The locator now reuses the dealer detail content, including the name, address, phone links, close control and **Get directions**. The hover card is positioned around the hovered pin without moving the map. Pointer movement onto the card and its links keeps it open. It closes after the pointer leaves, from the close control, or when a dealer becomes selected. Touch and keyboard can open the selected detail. The UI reference was the user’s second screenshot and the implementation reference was Leaflet 1.9.4’s popup API, reviewed on 24 November 2026. [Leaflet popup documentation](https://leafletjs.com/reference-1.9.4.html#popup)

The user pointed to **Show all dealers**, described the upward adjustment on selection as helpful, and asked for the same attention to pins at the map border or toward the bottom. No time of day was supplied. The control fits all 20 pins. Selection measures the popup and marker together and pans once to give the selected dealer room in the current view. Bottom clearance adapts to the available height, with a scrollable detail popup where needed on short phones. The behaviour supports reduced motion.

Reviewed Leaflet 1.9.4 popup padding and `panBy` on 24 November. The native padding protects the popup's bounds, which leaves little room beyond a marker whose popup is above it. The earlier legacy review is the layout reference. This interaction follow-up used the user’s current screenshot and the Leaflet API reference. [Legacy Showroom](https://ekotintpaint.com/showroom-2/) · [Leaflet popup and pan reference](https://leafletjs.com/reference-1.9.4.html#popup-autopan)

An earlier interpretation of the requested hover behaviour showed dealer phone numbers in a tooltip. The user’s comparison screenshots clarified that they wanted the full card shown above.

Sol’s focused Chrome checks on the edge-panning change passed at 1440, 390 and 320 px. Selecting a low pin increased clearance from 63 to 72 px on desktop, 5 to 70 px at 390, and 15 to 26 px at 320. The 320 px run verified reduced motion, visibility of the focused call link, and access to directions inside the scrolling popup. Side and north edges, Escape, reset, and stable page and map dimensions passed.

Sol verified full hover cards for Ansar, Aamir and Saify in Chrome at 1440 px. The dealer details and links matched the legacy records, the card stayed in view while the map held still, and the pointer could move from the pin onto **Get directions**. Close, pointer leave, click selection with panning, Enter and Escape all passed. Touchscreen tap opened the full card at 390 px. Typecheck and whitespace passed. The local preview remains running. A fresh production export and the full map suite are pending for this follow-up.

## Heading and directory follow-up on 24 November 2026

The user supplied a crop of the old heading and intro and asked for similar wording. The intro now names the Karachi dealer network and explains how to get contact details and Google Maps directions from a pin. The copy uses the site’s British spelling of “authorised”, consistent with the intent of the legacy heading. This pass used the supplied crop and the legacy page reviewed earlier that day. [Legacy Ekotint Showroom](https://ekotintpaint.com/showroom-2/)

The user’s 14:12:39 screenshot showed **Get directions** wrapping alongside phone links and sitting at different heights between dealer cards. The directory now puts that action on its own line with a consistent bottom inset.

Sol verified the new copy, absence of horizontal overflow, all 20 dealer link targets and their 44 px minimum height at 1280, 1440, 1920, 390 and 320 px widths. The directions links sit 9 px from the outer bottom of each card and align across desktop rows. The map fits within the tested laptop viewports and the 390×844 phone viewport. The 320×568 viewport needs 145 px of vertical scrolling to see its bottom edge. Typecheck and whitespace passed, and local dev remains available. The new production build, tile quality check and full map interaction suite are still unrun for this follow-up.

## Sources reviewed on 24 November 2026

- Chrome opened the legacy page with HTTP 200 and verified a 500 px Google map, 20 markers, and dealer phone information in the popups. The initial markup inspection in the prior pass identified a shortcode and missed the separately rendered map. Google reported `ApiProjectMapError` in the rendered check. The downloaded HTML included a Google Maps script with a blank key parameter. [Legacy Ekotint Showroom](https://ekotintpaint.com/showroom-2/) · [Google Maps diagnostics](https://developers.google.com/maps/documentation/javascript/error-messages)
- The public dealer-locator frontend calls `POST /wp-admin/admin-ajax.php` with `action=get_dealers` to populate the old map. The successful response contained all 20 dealer rows. `src/app/showroom/dealers.ts` snapshots those names, addresses, coordinates, public phone numbers and named contacts. Data preparation decoded HTML entities, trimmed field edges and split comma-separated phone numbers. Directions use the coordinates for the corresponding legacy pin. `/private/tmp/ekotint-legacy-showroom-dealers.json` holds the retrieved source on this machine for QA. [Legacy dealer-locator frontend](https://ekotintpaint.com/wp-content/plugins/dealer-locator/assets/js/frontend.js) · [Google Maps directions URLs](https://developers.google.com/maps/documentation/urls/get-started)
- Brighto, Dulux Pakistan and Benjamin Moore were reviewed for how a map and a text list coexist. The legacy Ekotint screenshot governs the layout. Review of the other brands covered their public entry views and controls. [Brighto Store Locator](https://brightopaints.com/pages/store-locator) · [Dulux Pakistan Storefinder](https://www.dulux.com.pk/en/storefinder) · [Benjamin Moore Store Locator](https://www.benjaminmoore.com/en-us/store-locator)
- The local preview uses Leaflet 1.9.4 and the OpenStreetMap standard tiles with attribution. This supplies an interactive street map while retaining Google Maps for directions. The public tile policy describes its usage requirements and best-effort availability. [Leaflet reference](https://leafletjs.com/reference-1.9.4.html) · [OpenStreetMap tile usage policy](https://operations.osmfoundation.org/policies/tiles/)

## Pending inputs and review

Ekotint should confirm dealer records, addresses, pin accuracy, phone numbers and ongoing authorisation before publishing. The data matches the public legacy map as retrieved on the review date. Opening hours and stock were outside the retrieved fields. A Google-branded basemap would require a working Maps JavaScript API project for the intended domain. Keep this build local for review. Fresh user approval is required to publish, deploy or push.

## Sol verification

Sol passed typecheck and whitespace checks. `npm run build` completed on a standard retry and exported 27 static pages, including `out/showroom/index.html`. Next.js first exited with a dependency advisory after generating the files and printed an upgrade reminder on the successful retry. The project remains at Next.js 16.4.3.

Chrome passed the final static export at 1280×800, 1440×900, 1920×1080, 768×1024, 390×844 and 320×568. Live tiles decoded with attribution and all 20 pins fit inside the map at each width. The 320×568 viewport requires 64 px of vertical scrolling to see the bottom of the map. Phone layouts reserve room for the dealer details and restore the zoom buttons when the popup closes. Desktop and phone screenshots were inspected.

All 20 pin records, popup labels, call link targets and Google Maps coordinate URLs matched the legacy feed. Sol also verified 44 px controls, pointer and keyboard opening, focus on the call action and return on Escape, fullscreen, zoom and reset, the directory, footer navigation and the blocked-tile fallback. Call and directions targets were inspected without starting calls or routes. Physical address and phone verification is pending.

Preview `http://127.0.0.1:3023/showroom/`. After edits, repeat the pin and link checks, desktop and narrow phone layouts, keyboard focus and tile fallback. Run typecheck and build, then restore the local preview. Keep the result local until publication is approved.
