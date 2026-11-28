# Homepage contact editorial redesign

## Spacing, swatches and contact rows

The user requested a 64 px visual gap above the panel and 48–64 px below it, plus a clearer decorative treatment for the swatches and more consistent right-column typography. The existing editorial reference guided the palette. The swatches now form a decorative strip next to the label. The three rows share a value style and aligned icons. The review section’s adjacent bottom padding accounts for the 10 px inside the carousel viewport. The previous legacy FAQ review supplies public contact context, while the user’s request supplies the design measurements.

**Sol handoff.** Verify the gaps from the bottom of the review cards to the contact panel and from the panel to the footer. Check the swatch strip, mobile stacking, contact row wrapping and existing enquiry action. Keep local pending approval. No new business inputs are needed. Whitespace passed. Browser and build checks for this follow-up are pending.

The user selected Option 2, supplied the screenshot and palette, and asked for a 300–360 px desktop treatment with two columns and mobile stacking. This follows the previously shared CEO Part 2 point 10 request for a more premium contact section and accurate contact details. No message timestamp was supplied. The screenshot directed the hierarchy, swatches and divided contact rows. The [legacy Ekotint FAQ](https://ekotintpaint.com/faq/) was rechecked for publicly listed support context. The review covered text only. The local shared contact data remains authoritative for this edit.

**Sol handoff.** Check contact height and balance at 1024 and 1440 px, mobile wrapping and overflow at 320 and 390 px, the heading and CTA, phone and email destinations, the full address, and enquiry modal activation. Run isolated typecheck and build. Keep local pending approval. No new business inputs are needed.

For the initial editorial design, Sol verified 315 px and 355 px desktop heights, stacking at 320 and 390 px, expected contact paths and enquiry activation. Typecheck and the 28-page export passed.

## Earlier address-text refinement

14 November 2026, Asia/Karachi. Local preview 3023; leave unrelated 3000 untouched. Astra implements; Sol handles focused validation/build. No push or deployment.

The user supplied a cropped, selected address and asked “a very littl sharp plz not much”. This is limited to the address in the homepage contact card. Earlier CEO Part 2 point 10 asked for polished contact presentation and consistent details; the later plum/ivory contact correction remains accepted. Reread the related handover and supplied chat; no finer message timestamp was supplied, and the assistant did not participate in the original CEO conversation.

Changed only `.location > address` in `HomeContactSection.module.css`: colour #6c5e73 → #62536a, inherited regular weight → 450 using the existing Manrope variable font (declared range400–700). This is deliberately a smaller change than a full medium/semibold step. The 13px size, line-height, text, max-width, margins, contact layout and phone links remain.

Reference checked14November: https://brightopaints.com/pages/contact . Official extracted text shows distinct address/support information, informing readable contact hierarchy only; rendered weight/colour was not established and no competitor contact data was adopted. An initial `/pages/contact-us` attempt was inaccessible; the established `/pages/contact` reference loaded. The user's crop and explicit subtlety request determine the actual styling. Installed Next CSS Modules guide at `node_modules/next/dist/docs/01-app/01-getting-started/11-css.md` was read before editing; existing locally scoped module retained.

Focused validation: at1440/390, confirm computed address colour rgb(98,83,106), weight450, size13px and line-height unchanged; inspect one desktop contact-card crop for a restrained change and no overflow. Compare unchanged contact values/phone href by source. No new tests or broad regression for this small reversible CSS edit. One whitespace check and webpack build; standalone typecheck optional (record if unrun). Preserve preview3023 and do not edit app source to satisfy checks. If browser approval is needed, own that request/report its pending yield promptly. Keep bounded; write `CONTACT-ADDRESS-TYPE-QA-2026-11-14.md` with actual evidence/limits.

Sol final whitespace check and webpack build passed (23/23 static pages, including framework TypeScript). Standalone typecheck was not repeated for this CSS-only change. Actual 1440/390 checks confirmed #62536a, weight450,13px and no overflow; source confirmed unchanged line-height/spacing/text. Reused enquiry keyboard Enter/Escape focus-return check also passed. Root inspected the desktop contact capture and accepted the restrained weight/contrast. Exact evidence and unrun broad/physical-device/font-renderer limits: `CONTACT-ADDRESS-TYPE-QA-2026-11-14.md`. No pending implementation/client input. Keep local; no push/deployment.

Copy/paste Sol prompt: Read docs/SOL-CONTACT-ADDRESS-TYPE-HANDOFF.md. Check the subtle address styling and responsive fit, then build. Keep local; no push or deployment.

Copy/paste Sol prompt for later edits: Read docs/SOL-CONTACT-ADDRESS-TYPE-HANDOFF.md and its final QA report before further contact changes. Keep local; no push or deployment.
