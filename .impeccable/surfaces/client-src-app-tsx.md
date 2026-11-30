---
version: 1
slug: "client-src-app-tsx"
primary_target: "client/src/App.tsx"
related_targets: ["client/src/index.css"]
---

# Student app surface brief

Scope: client/src/App.tsx (all 11 screens) and client/src/index.css. Mode: Operate. Phone-first, works on laptop; the admin screen is desktop.
Audience: 1st/2nd-year B.Tech students between lectures, on their phones. Job: find a role open to beginners and apply without guessing.
Constraints: WCAG 2.1 AA, keep the IP mark, fit labels exactly Good fit / Possible with learning / Not yet, and all sample data is labelled as sample.
The user said "design a complete frontend with standout properties"; no direction card was picked, so the rolled direction stands.

## Direction contract

THESIS: Your skills are your campus ID. Every role carries its own card, and fit is read by holding the two cards side by side. This refuses the white-card job feed with a fit chip.
OWN-WORLD: Institution navy (#1b2660) band and rail, a gold lanyard stripe, a cool laminate-grey ground, and white card stock with rounded corners, a slot notch and a barcode strip. Label:value field grids in small caps, with tabular figures. Fit is a lanyard band across the top of each role card: green / amber / brick. One family, Atkinson Hyperlegible, on a strict five-step scale.
STORY: A student sees their own ID (projects → skills), sees roles whose band says plainly whether they fit, opens one, sees their card matched against the role's card skill by skill, follows the checklist, and watches every application advance on one shared stage line.
FIRST VIEWPORT: Phone (390): a navy band with the IP mark, a bell and an avatar; the student ID card overlaps the band (photo initials, name, course, "2 projects · 5 skills", skill tags, barcode); below it "Roles your card opens" with the first role card's lanyard band visible. Primary action: the search field inside the band. Desktop: the navy band becomes a left rail with nav; the ID card sits at the top of the content column.
FORM: candidate 5 of 7 (College ID card + lanyard). Signature move: the ID match, your card and the role card side by side with skill rows aligned (has / missing / learnable). Raises: tabular figures (Ikeda); fixed fields in fixed places on every role card (character catalog); nothing labelled twice (Saville); one family at five steps (Emigre); tracker stages on one shared baseline (botanical folio). seed:72361d93fd249812
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
