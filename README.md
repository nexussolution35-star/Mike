# Mike's Pro Kitchens — Website

A conversion-focused marketing site for **Mike's Pro Kitchens** — a carpenter / bespoke-kitchen
workshop ("We are here for all your cupboard needs").

The build follows a strict brief:

- **Website A (Newmark Hotels)** — used as the **conversion framework**. Every section, form,
  trust component and the exact section sequence of A's homepage is replicated.
- **Website B (GSG Metal Carpentry)** — used as the **visual reference**. Typography, spacing,
  dark/light alternating sections, dark image cards, shield value-icons, pill buttons & inputs,
  scroll reveals and overall design language are taken from B.
- **Brand** — colours and the recreated **MPK** logo are driven by the supplied logo
  (lime→forest green gradient + charcoal), replacing B's blue accent.

## Section sequence (A's conversion architecture → MPK)

| # | Website A (Newmark)            | Mike's Pro Kitchens                          |
|---|--------------------------------|----------------------------------------------|
| 1 | Sticky nav (6 links + CTA)     | Sticky nav + **Get a Free Quote**            |
| 2 | Full-screen hero slider        | Showcase slider of signature kitchen builds  |
| 3 | "World-class company" intro    | Master-workshop brand statement + stat badge |
| 4 | Destinations (browse + counts) | **Our kitchens & cabinetry** category browser|
| 5 | Featured experiences cards      | Featured services cards + value shields      |
| 6 | (Packages)                      | **Kitchen packages** cards                   |
| 7 | (Tours & transfers)             | **How your kitchen is made** process + stats |
| 8 | Inspiring stories (blog)        | "From the workshop" articles                 |
| 9 | Newsletter signup form          | Newsletter lead form (Name/Surname/Email)    |
| 10| Testimonials slider             | "What our clients say" slider                |
| 11| Awards & associations           | Accreditations / brand trust strip           |
| 12| (Contact conversion)            | **Request your free quote** form (B style)   |
| 13| Join & enjoy more (loyalty)     | "Join the family & enjoy more" benefits band |
| 14| Footer (call/email/reserve)     | Footer: call / email / book + nav + social   |

## Structure

```
index.html              Single-page site (all sections above)
assets/css/styles.css   Design system (tokens, components, responsive)
assets/js/main.js       Hero slider, category switcher, testimonials,
                        scroll reveals, count-up stats, mobile menu, forms
assets/img/             Self-contained, locally-hosted imagery
```

## Running

It's a static site — open `index.html`, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Notes

- Fully responsive (desktop → mobile) with a full-screen slide-in mobile menu.
- All imagery is stored locally in `assets/img/` (no external hotlinking); fonts are
  Google Fonts (Oswald + Inter) with system fallbacks.
- Forms are wired for a front-end demo (no backend); connect the `<form>` actions to your
  CRM / mail handler to go live.
