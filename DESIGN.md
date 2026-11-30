---
name: InternPath
description: A student's skills become their campus ID; every role carries its own card, and fit is read by holding the two side by side.
colors:
  navy: "#1b2660"
  navy-2: "#26337a"
  navy-ink: "#c9cff0"
  gold: "#e3a52b"
  ground: "#e9ecf4"
  card: "#ffffff"
  ink: "#141a3a"
  muted: "#4b5270"
  line: "#d3d8e6"
  line-soft: "#e6e9f1"
  good: "#1d6b45"
  good-soft: "#e3f1e9"
  learn: "#f2b84b"
  learn-ink: "#3a2600"
  learn-text: "#7a4a00"
  learn-soft: "#fbf0d9"
  not: "#a63d2b"
  not-soft: "#f7e4e0"
typography:
  display:
    fontFamily: "Atkinson Hyperlegible, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Atkinson Hyperlegible, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Atkinson Hyperlegible, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Atkinson Hyperlegible, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  body-sm:
    fontFamily: "Atkinson Hyperlegible, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  label:
    fontFamily: "Atkinson Hyperlegible, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.08em"
    fontFeature: "tnum"
rounded:
  pill: "99px"
  id: "18px"
  card: "14px"
  control: "12px"
  field: "10px"
  tag: "8px"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.card}"
    typography: "{typography.title}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.navy-2}"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.navy}"
    typography: "{typography.title}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.line-soft}"
  button-ghost:
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "44px"
  chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  chip-pressed:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.card}"
  tag:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.tag}"
    padding: "4px 10px"
  file-chip:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.navy}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.tag}"
    padding: "5px 6px 5px 10px"
  id-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.id}"
  role-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.card}"
  lanyard-good:
    backgroundColor: "{colors.good}"
    textColor: "{colors.card}"
    typography: "{typography.body-sm}"
    padding: "9px 14px"
  lanyard-learning:
    backgroundColor: "{colors.learn}"
    textColor: "{colors.learn-ink}"
    typography: "{typography.body-sm}"
    padding: "9px 14px"
  lanyard-notyet:
    backgroundColor: "{colors.not}"
    textColor: "{colors.card}"
    typography: "{typography.body-sm}"
    padding: "9px 14px"
  field-input:
    backgroundColor: "#fbfcfe"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.field}"
    padding: "11px 12px"
  band:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.card}"
    padding: "10px 16px 14px"
  rail:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.navy-ink}"
    padding: "22px 14px"
    width: "248px"
  switch:
    backgroundColor: "#8a92ae"
    rounded: "{rounded.pill}"
    width: "52px"
    height: "32px"
  switch-on:
    backgroundColor: "{colors.good}"
---

# Design System: InternPath

## Overview

**Creative North Star: "The College ID Card"**

Your skills are your campus ID. The student carries a white, laminated card on a gold lanyard, issued by an institution whose navy band runs across the top of every phone screen and down the left of every laptop screen. Each role carries its own card in the same stock, and fit is read the way you would compare two IDs: held side by side, field by field. The system refuses the white-card job feed with a fit chip tacked on. Fit is the first thing a role card says, in a colored lanyard band across its top.

The world is built from a small set of physical materials: navy institution ground for chrome, laminate-grey (cool grey) for the page, white card stock with generous rounded corners for anything the student holds, and gold for the lanyard and the things that carry the eye (the active tab notch, the unread dot, selection, and the keyboard focus ring on navy surfaces). Information sits in label:value field grids with small tracked uppercase labels and tabular figures, so the same fact is always in the same place. One family, Atkinson Hyperlegible, runs at a strict five-step scale.

The density is phone-first and calm: one column, 16px gutters, cards stacked 12 to 20px apart, and 44 to 48px touch targets throughout. On a laptop the navy band becomes a sticky rail and the content column caps at 880px. Motion is one deliberate entrance, where the two cards in the ID match slide together. Everything else is a short state transition.

**Key Characteristics:**
- Navy band (phone) and navy rail (desktop, 960px and up) are the institution. Gold is the lanyard.
- White card stock on a laminate-grey ground. Depth comes from soft ambient shadow, not borders.
- Fit is a full-width lanyard band across the top of a role card, in green, amber or brick.
- Label:value field grids with small caps labels, dashed perforation rules and tabular figures.
- One family at five sizes: 12, 14, 16, 20, 28.
- One entrance animation (the ID match). Reduced motion turns off all animation and transitions.

## Colors

An institutional navy and gold pairing over cool laminate grey, with three fit hues that are reserved for meaning.

### Primary
- **Institution Navy** (navy): the band, the rail, primary buttons, pressed chips, reached tracker nodes, active nav text, logo initials and links. This is the color of authority and of the action.
- **Hover Navy** (navy-2): hover on navy surfaces (primary button, band icon buttons, rail items), the on-band chip ground, avatars and the rail's divider.
- **Band Ink** (navy-ink): secondary text on navy (band meta, greeting subline, idle rail items, rail ID caption). 9.2:1 on navy.

### Secondary
- **Lanyard Gold** (gold): the lanyard stripe on the student ID card and on "Your card" in the match grid, the 6px right edge of the desktop rail, the active tab notch, the unread dot, the brand mark tile, text selection and the keyboard focus ring on the navy band and rail. It is a stripe and a marker, never a text color and never a fill for large areas.

### Tertiary: fit semantics
- **Good Fit Green** (good, good-soft): the "Good fit" lanyard and pill, a has-skill mark, Verified, live status, checked boxes, switches set to on, the progress fill and success text. White on good is 6.5:1.
- **Learning Amber** (learn, learn-ink, learn-text, learn-soft): the "Possible with learning" lanyard and pill (learn-ink on learn, 8.1:1). learn-text (7.5:1 on white) and learn-soft carry the next-step strip, improvement tips and the admin "Pending check" status.
- **Not Yet Brick** (not, not-soft): the "Not yet" lanyard and pill (white on not, 6.3:1), a missing essential skill mark, errors, and destructive actions (remove, danger rows).

### Neutral
- **Laminate Grey** (ground): the page ground. It also fills tags, logo tiles, file chips and the ID card's slot notch.
- **Card Stock** (card): every card, panel, row list, tabbar and chip.
- **Ink** (ink): headings and primary text. 14.4:1 on ground.
- **Muted** (muted): body paragraphs, captions and field labels. 6.5:1 on ground, 7.7:1 on white.
- **Rule** (line) and **Soft Rule** (line-soft): borders, dashed perforations, the progress track, row dividers and the hover fill for secondary and ghost buttons.
- Control-off grey (#8a92ae, 3.1:1 on white) is a component-level value for unchecked boxes, unreached tracker nodes and the off switch track. It is not a token.

### Named Rules
**The Lanyard Rule.** Gold marks belonging and position (the lanyard, the active notch, unread, focus on navy). It never carries text and never signals fit.

**The Fit Is Reserved Rule.** Green, amber and brick mean Good fit, Possible with learning and Not yet, plus their direct derivatives (has / learnable / missing, success / pending / error). No decorative use. The fit label text is exactly "Good fit", "Possible with learning" or "Not yet", and it always travels with its icon (check, ring, x), so color is never the only signal.

**The Pending Check Rule.** "Not yet" belongs only to the fit label. A listing that has not been verified reads "Pending check" in its Checked field, never "Not yet" and never in brick.

## Typography

**Display Font:** Atkinson Hyperlegible (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Atkinson Hyperlegible
**Label Font:** Atkinson Hyperlegible, uppercase and tracked

**Character:** a single legibility-first humanist sans built for low vision, used at 400 and 700 only. It reads like a well-set institutional form rather than a startup landing page. Tabular figures are on globally (`font-variant-numeric: tabular-nums`) so stipends, counts and ID numbers align.

### Hierarchy
- **Display** (700, 28px, 1.15, -0.02em): the screen's h1 (the greeting on the band, the role title, the admin title) and the ID photo initials.
- **Headline** (700, 20px, 1.25, -0.01em): section h2 and the screen intro line. Also the admin summary figures.
- **Title** (700, 16px, 1.3): card titles (h3), row titles, the ID name, buttons and the band title.
- **Body** (400, 16px, 1.5): running text and inputs. Prose caps at 68ch.
- **Body small** (400 or 700, 14px): secondary paragraphs, field values (700), chips, tags, lanyard text, match cells and captions.
- **Label** (400, 12px, 0.08em, uppercase): only the `dt` field labels of label:value grids, table headers and the desktop stage scale. At 12px without uppercase, the same step serves small meta (timestamps, status pills, sample notes, nav labels).

### Named Rules
**The Five Steps Rule.** Every size is 12, 14, 16, 20 or 28 (the --t1 to --t5 custom properties). There is no sixth step.

**The Field Label Rule.** Uppercase tracked 12px text exists only as the label half of a label:value pair or as a column header. It never sits above a heading as an eyebrow or kicker.

## Layout

The layout is phone-first with a single column. The `.screen` container caps at 480px, centered, with 84px bottom padding to clear the fixed five-item tabbar. Content gutters are 16px. Sections stack on a 20px grid gap (24px on settings), and cards within a list sit 10 to 14px apart. On home, the content block overlaps the tall navy band by -60px (-64px on desktop), so the student ID card appears to hang from the band.

At **960px and up** the shell becomes a two-column grid of a 248px sticky navy rail and the content. The tabbar, band brand and band avatar hide. Band and content padding grow to 40px gutters, and the content column caps at 880px (720px for everything on the role page). Role cards go to two columns. The tracker gains a shared stage scale header (a 300px label column plus four equal stage columns), so every application's stage line reads on one baseline, and the per-row stage names become screen-reader only.

The primary call to action on the role page sits directly under the ID match. On phone it is sticky above the tabbar on a fade to ground; on desktop it is static.

## Elevation & Depth

A hybrid. Surfaces are flat white on grey and lift with a soft two-layer ambient shadow. The student ID card alone carries a deeper drop because it is the object the student holds. Inside cards, depth is tonal (#fbfcfe insets, ground-filled tiles) and structural lines are dashed perforations rather than shadows.

### Shadow Vocabulary
- **Card** (`box-shadow: 0 1px 2px #141a3a14, 0 6px 18px #141a3a12`, the --shadow property): role cards, panels, row lists, the ID match, the tracker rows, feed items and tables.
- **ID card** (`box-shadow: 0 2px 4px #141a3a1f, 0 18px 40px #141a3a24`): the student ID card only.
- **Inset card** (`box-shadow: 0 1px 2px #141a3a0f`): the two cards inside the match grid.
- **Slot** (`box-shadow: inset 0 1px 2px #141a3a33`): the punched lanyard slot on the ID card.
- **Knob** (`box-shadow: 0 1px 3px #141a3a40`): the switch thumb.

### Named Rules
**The One Held Object Rule.** Only the student's own ID card gets the deep shadow. Everything else uses the card shadow or none.

## Shapes

The corners are generous and card-like, stepping down with the size of the object: 18px for the ID card and the ID match, 14px (--r) for cards and panels, 12px for buttons, search fields, inner match cards and tip strips, 10px for inputs, logos and icon buttons, 8px for tags and file chips, and full pill (99px) for chips, fit pills, status pills, progress and switches. Circles mark state (match marks, tracker nodes, avatars, feed dots).

Dashed 1px rules in line color act as card perforation: the ID card footer, the role card field grid, the empty state and the dropzone. A darker dash (#aab2cc) separates essential from learnable skills in the match grid. Card-world details are drawn, not imaged: a pill-shaped slot notch at the top of the ID card, an 8px gold stripe across its top, and an SVG barcode strip with the ID number in the footer.

## Components

### Buttons
Solid and institutional, with a small press.
- **Shape:** gently rounded (12px), at least 48px tall, 18px side padding, 16px bold.
- **Primary:** navy with white text. Hover goes to navy-2. Disabled is #9aa2c0 with white text and a not-allowed cursor.
- **Secondary:** white with a 1.5px navy border and navy text. Hover fills line-soft.
- **Ghost:** navy 14px text, 44px tall, with a line-soft hover. Used for "View role" in the role card foot.
- **Link button:** navy 14px bold text with an underline on hover. Used for "Add a project", "See all" and inline actions.
- **Press:** a 1px translateY on :active over 0.15s on the house ease.

### Chips
- **Filter chip:** white pill, 40px tall, 1px line border, 14px text. Hover gives a navy border. Pressed (aria-pressed) is navy fill, white bold text.
- **On band:** navy-2 fill with a #4152a0 border. Pressed inverts to white with navy text.
- **Skill tag:** an 8px-radius ground tile with a line border, 14px. The overflow tag ("+N more") is dashed and muted. Detected skills on a project show as good-soft tags with good text.
- **Status pill:** 12px bold, 4px 9px padding, pill radius. Live is good on good-soft. Closed is muted on line-soft.

### Student ID card (signature)
The student's own card, and the only object with the deep shadow. It has an 18px radius, an 8px gold stripe at the top, and a punched slot notch centered 14px down. Its body is a 76px x 92px photo tile (initials at 28px navy on a pale navy gradient) beside a label:value field list (Student, Course, Evidence). Below come skill tags (three shown plus a "+N more" chip), then a dashed footer holding the SVG barcode, the tracked ID number and a link action. With no projects yet, the same card becomes the setup form: 26px top padding, labelled inputs, and a 1fr / 84px row for course and year.

### Role card with fit lanyard band (signature)
A white card (14px, card shadow). Its first child is the lanyard band, a full-width strip in the fit color (9px 14px padding) holding the fit icon, the bold fit label and the right-aligned reason at 12px. Then come a 44px logo tile with the title and company, plus Verified (shield icon, good) when the listing is verified. Next is a three-column field grid between dashed rules, always Stipend, Where and Checked in that order. The Checked field reads "Pending check" when the listing has not been verified. The foot holds the beginner line and a ghost "View role". The reason text sits at 0.95 opacity and still measures 6.1:1 on good, 7.3:1 on learn and 5.9:1 on not.

### ID match (signature)
Two cards held side by side: a 1fr / 34px / 1fr grid inside an 18px white panel. "Your card" is headed by the gold stripe and "Role card" by a thin lanyard in the fit color. Each skill is one aligned row (at least 56px). The student's evidence ("Shown in Club website", "Not on your card yet", "Learn on the job") sits on the left. A 28px circular mark sits in the gutter: has is a good fill with a check, missing essential is not-soft with a brick border and an x, and learnable is ground with a ring. The skill and its Essential or Learnable label sit on the right. A darker dashed rule divides the essential group from the learnable group. A fit pill sits in the block head, and a learn-soft next-step strip with an arrow closes the panel. The primary action follows directly under the panel.

### Tracker stage line
Each application is a white row card: logo, role, company and status pill, then a four-node stage line (Submitted, Viewed, Shortlisted, Decision). The nodes are 24px circles on a 2px line track. Reached nodes fill navy with a check, and the track between reached nodes turns navy. On a closed application the reached nodes go to #6b7390. A reply line with a clock icon follows. Closed applications add a learn-soft improvement tip. On desktop all rows share one stage scale header.

### Rows
A white list card with soft-rule dividers. Each row is at least 64px tall with 10px 14px padding: a 40px ground icon tile in navy, a bold title over a 14px muted caption, and a trailing chevron. Hover is #f5f7fb. Check rows use a 26px box (7px radius, 2px #8a92ae border) that fills good when done, and the title turns good. Danger rows color the title and icon brick.

### Inputs / Fields
- **Style:** #fbfcfe fill, 1.5px line border, 10px radius, 11px 12px padding, 16px text. The label sits above the field at 14px bold.
- **Focus:** the field focus is its own treatment. The gold outline is suppressed, the border turns navy and a 3px navy-tint glow (`0 0 0 3px #1b26602e`) appears. The band search field instead takes a 3px gold ring (`box-shadow: 0 0 0 3px var(--gold)`) on focus-within, which reads 6.5:1 against the navy band.
- **Error:** 14px bold brick text below the field. Success uses 14px bold good text with an icon.
- **Dropzone:** a 1.5px dashed #9aa2c0 box with 12px radius on #f7f8fc, holding a navy icon and label. Hover gives a navy border and a line-soft fill. Focus on the hidden file input outlines the dropzone in navy.

### File chips and résumé panel
- **File chip:** an 8px-radius ground chip with a line border. The file name is bold navy and truncates at 220px, the size is a 12px muted caption, and a 28px remove button (chip-x) has a line hover.
- **Résumé panel:** a standard white panel (14px, card shadow, 18px 16px padding) with a 16px heading, the current file as a row (icon tile plus file chip), and 44px-tall 14px action buttons. Upload is a label styled as a secondary button, and it takes the navy outline when its input has focus.

### Switches
A 52px x 32px pill track in control-off grey with a 24px white knob. On, the track turns good and the knob moves 20px over 0.25s on the house ease. Each switch carries aria-checked.

### Navigation
- **Phone band:** a sticky navy header (10px 16px 14px) with the IP brand mark (a 30px gold tile with navy "IP"), icon buttons (44px, white, navy-2 hover, gold unread dot ringed in navy) and an avatar. The home band is tall and holds the greeting and the search field.
- **Phone tabbar:** fixed, white, with a line top border and five items at 52px or more with 12px labels. The active item is navy bold with a 28px x 4px gold notch hanging from the top edge.
- **Desktop rail (960px and up):** a 248px sticky navy column with 22px 14px padding. Nav items are 46px tall at 16px in navy-ink, hover to navy-2 with white text, and the current item is a white tile with navy bold text. The student's ID sits at the foot above a navy-2 rule. A 6px gold right edge is the lanyard stripe. This is a recorded decision: the detector's side-tab rule is excepted for client/src/index.css in .impeccable/config.json.

### Motion
The house ease is `cubic-bezier(0.16, 1, 0.3, 1)`. There is one entrance: on the role page the two match cards slide 14px toward each other over 0.7s (the role card desaturated at the start), and the rows rise 6px over 0.6s, staggered 120ms plus 70ms per row. State transitions are short: 0.15s press, 0.2s fills, 0.25s switch knob and 0.5s progress width. Under `prefers-reduced-motion: reduce`, every animation and transition is removed.

### Accessibility
WCAG 2.1 AA is the target. All text pairs measured in this palette clear 4.5:1 (lowest: good on good-soft at 5.6:1). The keyboard focus ring is a 3px outline at a 2px offset with a 6px radius: navy on light surfaces (about 13:1 on white and 11:1 on the ground) and gold inside the navy band, rail and beginners block (6.5:1). Fit is never color alone: label text and icon always accompany it. Touch targets are 44px or larger. Sample data is labelled as sample in place ("Sample listing", "sample listings").

## Do's and Don'ts

### Do:
- **Do** use only the five type steps (12, 14, 16, 20, 28) through --t1 to --t5.
- **Do** lead every role card with its fit lanyard band, labelled exactly "Good fit", "Possible with learning" or "Not yet", with its check, ring or x icon.
- **Do** keep role card fields fixed and in order: Stipend, Where, Checked.
- **Do** write "Pending check" for an unverified listing's check status. "Not yet" is reserved for the fit label.
- **Do** put facts in label:value grids with 12px uppercase 0.08em muted labels and 14px bold values.
- **Do** use the card shadow (--shadow) for every card and keep the deep shadow for the student ID card.
- **Do** use gold for the lanyard stripe, the rail's 6px right edge, the active tab notch, unread dots, selection, and focus rings on navy.
- **Do** switch the navy band to the 248px rail at 960px and cap content at 880px.
- **Do** remove all animation and transitions under prefers-reduced-motion.

### Don't:
- **Don't** use green, amber or brick for anything except fit and its direct status derivatives.
- **Don't** use "Not yet" or brick for verification status.
- **Don't** set gold as a text color or a large fill.
- **Don't** add a sixth type size or a second typeface.
- **Don't** put uppercase tracked labels above headings as eyebrows or kickers. That treatment belongs only to field labels and column headers.
- **Don't** add colored side-stripe accents to cards. The rail's gold edge is the lanyard and is the only sanctioned side stripe.
- **Don't** add a second entrance animation. The ID match is the one moment of motion.
- **Don't** present sample companies, quotes or stats without a sample label.
