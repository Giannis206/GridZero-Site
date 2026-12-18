# Grid Zero

Public website for **Grid Zero**, a boutique functional training studio at [gridzero.gr](https://gridzero.gr).

The site is written entirely in Greek (`lang="el"`), set in Manrope (Greek and Latin, including diacritics). It is a small-group studio: **8–10 μέλη ανά ώρα**. There is no public pricing. Visitors book with **Κλείσε Ραντεβού**, which opens Gym Booking inside the same page.

## Stack

- Vite
- React 19
- TypeScript
- Tailwind CSS 4

## Sections

| Section | Anchor | What it covers |
| --- | --- | --- |
| Hero | `#arxiki` | Boutique headline, 8–10 member capacity, stats bar, primary **Κλείσε Ραντεβού** |
| Λειτουργική Προπόνηση | `#proponisi` | Owner copy on functional training as whole-body movement |
| Το πλεονέκτημα των 8–10 ατόμων | `#filosofia` | Real-time coaching versus a crowded gym |
| Η κοινότητα | `#koinotita` | Training beside the same small group |
| Η ασφάλεια | `#asfaleia` | Space and controlled capacity |
| Πρόγραμμα & Ωράριο | `#programma` | Operating hours and hourly slots. A slot opens the inline booking view |
| Προπονητές | `#proponites` | Role-based trainer cards, ready for real names and photos |
| Επικοινωνία | `#epikoinonia` | Studio details and inline Gym Booking. The embed itself is `#kratisi` |

Header and footer repeat the navigation and the booking action. On small screens a fixed **Κλείσε Ραντεβού** bar stays available. Booking never opens a new tab.

### Operating hours

- **Δευτέρα – Παρασκευή:** 08:00 – 13:00 & 16:00 – 21:00
- **Σάββατο:** 10:00 – 14:00
- **Κυριακή:** Κλειστά

## Color palette

Used on every section, including header, footer, and the booking dialog.

| Role | Hex | Use |
| --- | --- | --- |
| Dominant background | `#1A1A1A` | Page background |
| Surface | `#141414` | Cards, header, footer. `#22211F` is only a subtle raised step |
| Text | `#F5F0E8` | Headings and body |
| Accent | `#B87333` | Buttons, active tabs, highlights, focus rings. Hover is `#C4843F` |
| Secondary | `#8A8578` | Labels, captions, hairlines |

Button label text is `#141414` on `#B87333` so the copper buttons stay readable. There are no white page backgrounds and no second accent color.

## Local development

```bash
npm install
npm run dev
```

Production check:

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` typechecks with `tsc -b` and then builds the static site into `dist/`.

## Where to edit content

Everything the studio owner is expected to change lives in [`src/config/site.ts`](src/config/site.ts).

### Gym Booking studio URL

`GYM_BOOKING_URL` is the only booking address. Every **Κλείσε Ραντεβού** button and the inline iframe use it.

```ts
export const GYM_BOOKING_URL =
  import.meta.env.VITE_GYM_BOOKING_URL?.trim() || "https://gymbooking.gr/";
```

To point the site at Grid Zero’s studio page, do one of these:

1. Replace the fallback string in `src/config/site.ts`.
2. Set `VITE_GYM_BOOKING_URL` in a local `.env` file (see [`.env.example`](.env.example)).

Until that studio URL exists, the embed loads `https://gymbooking.gr/`. The frame shows a loading skeleton and a note if the calendar does not appear. The booking view stays inside the site: the Επικοινωνία section at `#epikoinonia` (embed `#kratisi`) and a dialog. Neither uses `target="_blank"`.

### Trainer profiles

Edit the `TRAINERS` array in `src/config/site.ts`.

| Field | What to put |
| --- | --- |
| `role` | Role shown while `name` is empty |
| `name` | Real name. Leave `""` to show only the role |
| `monogram` | Placeholder mark on the card until a photo exists |
| `specialty` | Coaching focus |
| `focus` | Short description |
| `photoUrl` | Photo path or URL. Leave `""` for the monogram |

Current placeholders are role-based only: Επικεφαλής Προπονητής, Προπονήτρια Functional & Mobility, Προπονητής Athletic Performance.

Hours, navigation, hero copy, and the four training texts are in the same file.

## Project structure

```text
src/
  config/site.ts          content, hours, booking URL, trainers
  components/
    booking/              Κλείσε Ραντεβού button, iframe, dialog
    layout/               header, footer, logo
    sections/             page sections
  context/                booking open/close state
  App.tsx
  main.tsx
  index.css               palette and shared styles
public/favicon.svg
```

## Not on the public site

Membership prices are not shown. Do not add a prices or packages section unless that decision changes.
