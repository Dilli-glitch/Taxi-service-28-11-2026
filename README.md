# PondyRide original theme
Copy all files into D:\Taxi-Service after backing up. Keep public/images (PNG files not included). npm install if needed; npm run dev. Set SITE_URL in .env.local before indexing.
Original CSS and sections restored; booking remains WhatsApp enquiry, no displayed fares. The navigation is sticky rather than overlaid to support every page. Reviews are from your supplied HTML (edited to remove pricing); verify authenticity before publishing, along with vehicle features, gallery labels and route details. Fonts load from Google Fonts. Existing route metadata and city database retained.

Footer fix: corrected the className in app/layout.tsx to original-footer and improved contrast in app/original-theme.css. Existing local PNG images are not included; retain public/images. No new dependencies. Full production build and browser testing not performed.

Mobile-first update: hero contact buttons use a gentle expanding outline (not flashing text), with reduced-motion support. Mobile contact bar provides direct call and WhatsApp. Responsive overrides are in app/mobile-first.css. Keep public/images from your current project. No new dependencies.

## Contact icon update
Shared SVG phone and recognizable WhatsApp icons, dual hero pulse rings, reduced-motion support. Preserve your existing public/images folder. No new dependencies.

## Travel blog
Visit /blog. Edit lib/blog.ts to maintain the six starter guides. Blog pages are included in the sitemap after SITE_URL is configured. Review articles and local image accuracy before publishing.

## White homepage hero
The homepage uses the supplied `public/images/hero-taxi.png` in a bright white hero with a dedicated photo panel, animated contact actions and responsive booking form. Other pages retain their existing coastal hero. The supplied image visibly says CityRide Taxi; replace with a PondyRide-branded asset before publication if appropriate. Keep all previous local vehicle/gallery/logo PNG files. No new packages required.

## Golden homepage
White and golden-yellow hero with curved taxi photo, compact-styled existing booking form, and popular route shortcuts. Existing route pages and blog keep their coastal theme. The supplied image still displays CityRide Taxi branding; replace before publishing.

Booking update: pickup date and time remain blank initially. Any time on the selected date is accepted, including earlier times today; past calendar dates remain restricted. Booking is a WhatsApp enquiry, not confirmation.
