# Painting Company Template

Reusable Next.js template for a painting company website.

## Customize

Edit [`lib/siteConfig.ts`](/Users/lcrawshaw/Desktop/portland-painting-nextjs/lib/siteConfig.ts) to update:

- Company name
- Phone and email
- Address
- Service areas
- Homepage copy
- About content
- Service card content
- Interior and exterior page copy
- Testimonial placeholders

## Theme Colors

Color customization is now centralized in [`src/app/globals.css`](/Users/lcrawshaw/Desktop/portland-painting-nextjs/src/app/globals.css).

Update the `:root` theme tokens there to quickly rebrand the template:

- `--color-primary`
- `--color-primary-hover`
- `--color-primary-soft`
- `--color-primary-deep`
- `--color-surface`
- `--color-surface-muted`
- `--color-surface-subtle`
- `--color-border`
- `--color-border-strong`
- `--color-heading`
- `--color-text-muted`
- `--color-text-subtle`
- `--color-text-faint`
- `--color-footer-bg`
- `--color-footer-surface`
- `--color-footer-border`
- `--color-footer-text-muted`

These tokens are mapped into Tailwind in [`tailwind.config.ts`](/Users/lcrawshaw/Desktop/portland-painting-nextjs/tailwind.config.ts) under the `theme.*` color namespace, so shared UI can use classes like:

- `bg-theme-primary`
- `hover:bg-theme-primary-hover`
- `bg-theme-primary-soft`
- `bg-theme-surface`
- `bg-theme-surface-muted`
- `border-theme-border`
- `text-theme-heading`
- `text-theme-text-muted`

Reusable theme utility classes also live in [`src/app/globals.css`](/Users/lcrawshaw/Desktop/portland-painting-nextjs/src/app/globals.css), including:

- `theme-primary-button`
- `theme-form-shell`
- `theme-form-input`
- `theme-form-file-input`
- `theme-form-label`
- `theme-form-heading`
- `theme-form-description`
- `theme-form-status`
- `theme-page-badge`
- `theme-page-badge-icon`
- `theme-page-badge-text`
- `theme-page-badge-link`
- `theme-section-muted`

The shared layout and template components already use these tokens/utilities, so most recolors should only require updating the values in `globals.css`.

## Routes Kept

- `/`
- `/about`
- `/contact`
- `/estimate`
- `/painting/interior`
- `/painting/exterior`

## Notes

- Business-specific analytics and schema were removed.
- Navigation, layout hierarchy, and styling remain intact.
- The template builds successfully with `npm run build`.
