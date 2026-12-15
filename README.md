# Seaglass

Seaglass is a free storefront theme for **Wave**, the Swell storefront app with a visual editor and an AI agent. It is a calm, warm theme for spas, salons, clinics and wellness studios, businesses that sell time with a practitioner more than goods: stone tones, one sea-glass green, soft serif headings and plenty of space. It answers what visitors ask first: what you offer, how to book, why to trust you and where to find you.

![Seaglass on a desktop screen](assets/preview.png)

- Listing copy (the Swell Theme Store page): [`DESCRIPTION.md`](DESCRIPTION.md)
- The installable theme app: [`app/`](app)

## Using it

1. Install Seaglass from the Swell Theme Store. It is free.
2. Customize it in the Wave editor: click any section or line of text to change it, set fonts, colors, spacing and Seaglass's own settings in the Theme tab, or ask the AI agent for a change in plain words.
3. Publish when it's ready. Until then every change stays a draft.

Seaglass reads the store's own Swell data (treatments as products grouped by category, with their lengths in a Duration option or attribute; subscription products as memberships; bundles and products with a Sessions option as packages; gift card products; menus, policies, the blog and store details), so set those up in the Swell dashboard first. Online booking needs a bookings app from the Swell App Store; without one, the booking areas show your own booking link, phone, email and contact page. Shoppers check out on Swell's hosted checkout.

## What's inside

Seaglass changes the store's look and puts booking first, with a treatment menu, memberships, packages and gift cards. Its own sections:

- `booking_header`: the header: logo, menu, search, account, cart and a Book button, with the store's phone and a short line of your own above it on wide screens
- `booking_hero`: the home page opening: a Book button and a way to the treatments, the words beside a photo in an arch, over a full-width photo or alone on a calm band; drawn sea-glass stones in the store's colors until there is a photo
- `treatment_menu`: a category's treatments as a printed menu, each name and price joined by a dotted line with its durations and a line of description under it, "From" prices for several lengths and one Book button closing the category; or photo cards. On a category's own page it heads the page and lists its subcategories
- `treatment_details`: a treatment's page: its photos beside a column of blocks (name, durations and rating, description, a Book button, then each length at its price to prepay or give as a gift, notes and add-ons)
- `booking_embed`: where booking happens, which the Book buttons link to: an installed bookings app's calendar, opened on the page's treatment, or else your booking link, the store's phone and email and the contact page; your notes beside it
- `booking_policies`: your notes before booking (cancellation, late arrival, deposits) as cards, then links to the store's own policies
- `memberships`: membership tiers from subscription products: the price for each billing period, the saving, trial terms, benefits and Join, with one tier highlighted
- `packages`: packages and series: what's included, the session counts with their prices, the saving and Buy
- `gift_cards`: a gift card drawn in the store's colors beside its amounts and a link to its page; on the gift card's own page, the buy box
- `practitioners`: the team: portrait, name, role, credentials, specialties, a bio that opens in place and a Book with link
- `before_after`: your before and after photo pairs, labeled and captioned, with your small print under them
- `client_stories`: your clients' words with their name, a detail and the treatment they had, linked to its page
- `story_split`: your approach: a photo in an arch or rounded frame beside a heading, text, up to four points and a link
- `visit_info`: the strip above the footer on every page: up to four locations with address, hours, phone, a note and a directions link, the store's phone and email, and a Book button
- `book_bar`: on phones, a bar fixed to the bottom of the screen with Call, Directions and Book; on wide screens nothing, or one floating Book button

Its own blocks fill the treatment page: the name with its trail; the durations and rating; the Book button; a heading over the buying blocks; the quantity box; notes; add-ons (the up-sells).

Its own templates are home, product (a treatment), collection (a treatment category) and password, a Gift card product template, plus Book, Memberships, Team and Visit page layouts; its own Header group holds the announcement bar and the header with booking, and its own Footer group the visit strip, a footer in columns with an email sign-up, and the booking bar. Its theme settings (`theme/config/settings_content.json`) cover: where the Book buttons lead, and the bookings app and widget the booking sections show; the option or attribute that holds a treatment's lengths and the option that makes a series; the quantity box; a sticky header; what happens after adding to the cart; Powered by Swell. Its colors, fonts (Newsreader and Figtree) and style choices are in `theme/config/settings.json`.

## How it's built

Seaglass is built on Swell's shared theme core, like every Wave theme. The core provides the sections every theme has (header, footer, cart, account, search, blog, policies and the rest) and Store text, and every theme must show a Header and a Footer group on every page; Seaglass adds its own sections, templates, settings and design over it. `app/` is the assembled theme, built from the core and the files here; change Seaglass's own files and rebuild it, never edit `app/` by hand.

How a section is written, the repository layout and how a theme is assembled are the same for every theme on the core: see the README of [Tide](https://github.com/swellstores/wave-tide-theme), Swell's first free theme.

## License

Seaglass is open source under the MIT license (`LICENSE`).
