# TI Graphing Calculator design reference

This specification describes the site in the September 25, 2026 WordPress backup. The baseline is the saved WordPress content and settings, supported by the bundled Kadence theme, block renderers, and LiteSpeed CSS. Homepage layout was checked in Chrome at desktop and mobile widths using HTML rendered by a local WordPress restore and assets from the backup.

## Color palette

Preserve Kadence's CSS variable names so the original block color references work in Astro. Values come from the active `kadence_global_palette` option in `database.sql`.

| Variable | Value | Recorded use |
| --- | --- | --- |
| `--global-palette1` | `#172352` | Navy main header, mobile drawer, bottom footer, scroll-to-top control, calculator hero gradient start |
| `--global-palette2` | `#00ff66` | Green desktop navigation hover and active states, social icon background, mobile navigation hover background |
| `--global-palette3` | `#1a202c` | Default H1–H3, calculator hero gradient end |
| `--global-palette4` | `#2d3748` | Body copy and H4–H5 |
| `--global-palette5` | `#5a6272` | H6 |
| `--global-palette6` | `#cfdbe9` | Middle footer background |
| `--global-palette7` | `#eaf4fb` | Available as a light-blue block color. Follow individual block attributes for use. |
| `--global-palette8` | `#f7fafc` | Global content background setting and default mobile menu text |
| `--global-palette9` | `#ffffff` | Site canvas, desktop menu text, TI-84 hero text, bottom footer text, embed background |

The global content background and individual page backgrounds are separate settings. Pages and articles use unboxed content, so resolve the visible surface from the page template and its block settings. Keep the desktop link states, mobile navigation states, and calculator colors tied to their original selectors.

## Typography

| Role | Family and weight | Desktop | Mobile | Line height |
| --- | --- | --- | --- | --- |
| Body | Poppins, regular 400, sans-serif fallback | 17px | Inherits base size | 1.6 |
| H1 | Rajdhani 700 | 54px | 26px | 1.5 |
| H2 | Rajdhani 700 | 38px | 22px | 1.5 |
| H3 | Rajdhani 700 | 28px | 20px | 1.5 |
| H4 | Rajdhani 700 | 24px | 18px | 1.5 |
| H5 | Rajdhani 700 | 22px | 17px | 1.5 |
| H6 | Rajdhani 700 | 20px | No saved override | 1.5 |
| Desktop navigation | Inherited family, configured 800 | 20px | Uses mobile menu rules | Inherited |

`theme_mods_kadence` stores Rajdhani variants 300, 400, 500, 600, and 700 and enables base italic loading. The table describes theme defaults. Kadence Advanced Heading blocks can override them with fluid size tokens and per-device settings. The cached block CSS defines `lg` as `clamp(1.75rem, 1.576rem + 0.543vw, 2rem)`. Standalone graphing uses `xl` on desktop and `lg` on mobile. Calculator plugin CSS declares a separate Roboto, Helvetica Neue, Helvetica, Arial stack for its original body selector. Keep that declaration scoped to the calculator styling wherever the verified reference requires it.

## Layout and responsive rules

- **Containers.** Kadence uses a 1290px standard width, an 842px narrow width, and 1.5rem edge padding. Full-width backgrounds extend across the viewport while rows with `inheritMaxWidth` constrain their inner grid.
- **Spacing.** Kadence Blocks defines `xxs` 0.5rem, `xs` 1rem, `sm` 1.5rem, `md` 2rem, `lg` 3rem, `xl` 4rem, and `xxl` 5rem. Block attributes specify desktop, tablet, and mobile padding and gutters. Row CSS includes breakpoints at 1024px and 767px. Keep each row's saved column behavior.
- **Desktop header.** A navy main row places the site logo left, the primary menu center, and social icons right. Saved dimensions include a 90px main row and 206px logo width. The rendered header region measured 105px at both tested widths. The menu order is Home, TI-84 Guide, TI 30, Graphing Calculator, and Blog. Resolve category paths from the menu object IDs and taxonomy records.
- **Mobile header.** Uses the same menu assignment in a navy drawer. Preserve the saved hamburger trigger, drawer interaction, link states, and keyboard behavior.
- **Footer.** The middle row uses four widget slots in order 4, 2, 1, 3, with equal desktop columns and stacked mobile layout. The slots come from `sidebars_widgets` and `widget_block`. Preserve the original links and text, including Quick Links and the site description. The bottom row prints the copyright, year, and site title with 15px top and bottom spacing. The scroll-to-top chevron is enabled for all device sizes.
- **Content shell.** The theme suppresses automatic page and post titles and vertical padding. Use the titles and spacing already authored in their content blocks. The archive template has a title and boxed content. Post 991 is a Kadence element containing a TI-84 heading and shortcode. Check its saved display rules when rebuilding the category template.

## Page and component reference

| Backup record | Route or template | Layout and behavior |
| --- | --- | --- |
| 956 | `/` | Full-width navy-to-charcoal gradient. Centered white H1 and affiliation notice, followed by the TI-84. Introductory copy and copy-embed controls precede a three-tool image grid. Long-form content uses images, comparison tables, icon lists, and FAQ accordions. |
| 958 | `/graphing-calculator/` | Centered H1 and Desmos graph mount in the openings of a stacked row. The saved row contains a gradient value, but the matched generated CSS does not apply it. It uses 3rem top and bottom row padding. |
| 961 | `/ti-30-calculator/` | Full-width navy-to-charcoal calculator hero. Preserve its own heading, responsive block settings, comparison tables, article sections, and FAQs. |
| 1201 | `/ti-84-calc/` | Standalone embed target. Saved white background, centered navy heading, and TI-84 shortcode. The homepage copy control references this URL. Preserve the stored embed code and test it from another origin. |
| 366 | `/ti-calculators-online/` | Full-width gradient introduction, three tool cards, benefit and audience sections, and FAQ. Uses buttons, illustrations, and responsive grids. |
| 368, 1043, 1056, 1062, 1073 | Contact, About, Privacy Policy, Terms and Conditions, Disclaimer | Preserve the exact body, heading hierarchy, images, lists, and links. Contact includes a Kadence form with separate saved form records. |

Use source block attributes and HTML together. For example, home row `956_abfcdd-44` stores `align: full`, `inheritMaxWidth: true`, a one-column layout, a 180-degree palette1-to-palette3 gradient, desktop padding of `md / lg` and mobile padding of `sm / md` for top and bottom. Heading `956_d95292-70` stores centered alignment and `lg` on desktop and mobile.

### Homepage verification from the backup

The LiteSpeed database maps all four unexpired homepage CSS variants to `2e93edde8cab68643bf0a36407171192.css`. That file agrees with the saved hero settings, including the centered heading, single-column layout, and mobile padding. The variants with a left-aligned title, two-column hero, or larger desktop heading are marked expired. Keep the active CSS as the homepage reference.

- The tool grid `956_8cf9ac-16` uses three equal desktop columns and stacks on mobile. Desktop vertical padding is 3rem. Mobile top and bottom padding are 2rem and 1.5rem, with 1rem side padding.
- The saved homepage has six unique upload references, four table blocks, six FAQ panels, the TI-84 shortcode, and an embed targeting `/ti-84-calc/`. All six referenced upload files exist in the extraction.
- The TI-84 and TI-30 shortcode CSS adds a 4px animated border with yellow, blue, green, and violet stops, a 12px radius, and a white glow. The mount is capped at 600px. Its transform is `scale(1.1)`, switching to `scale(1.3, 1.1)` from 767px. Verify the resulting keypad bounds on mobile during rendered comparison.

### Chrome viewport reference

| Viewport | Header | Hero heading | Tool grid |
| --- | --- | --- | --- |
| 1440 × 1000 | Desktop logo, centered menu with green active Home item, and social icons | Centered white, 32px, one line | Three equal columns |
| 390 × 844 | Logo and hamburger | Centered white, 28px, three lines | One 310px column, without horizontal page overflow |

Both viewports rendered the navy-to-charcoal hero, affiliation notice, and centered calculator faceplate. The mobile capture also showed the emulator's startup screen. The desktop capture shows the faceplate while the display is still initializing. These are layout references. The snapshot blocked external requests, so the configured Rajdhani/Poppins webfonts and third-party behavior remain to be checked with those resources enabled.

- [Desktop homepage screenshot](.wp-restore/home-desktop.png)
- [Mobile homepage screenshot](.wp-restore/home-mobile.png)

### Calculators

- **TI-84 and TI-30.** Preserve the shortcode wrappers, calculator mount IDs, `data-calculator` hooks, 50px vertical wrapper padding, SVG faceplates, and canvas display. TI-84 key colors include second-key blue `#1d76bb` and alpha-key green `#6fbf4a`. The TI-30 uses case gray `#434e54` and second-key green `#aacc7a`. Both use the plugin's SVG rules and the `#ff1229` calculator focus outline. Match keyboard input and touch behavior.
- **Graphing calculator.** `calc-graph.js` mounts Desmos at 100% width and 640px height, uses the light theme, and starts with a blue `y=x^2`. Preserve its expression list, keypad, grid, zoom controls, and settings. Record the script dependency from the PHP registration and confirm reuse terms before deployment.
- **CSS isolation.** The calculator stylesheet has global `body`, `svg`, `canvas`, and print selectors. Verify their effect in WordPress and scope them to the appropriate Astro shell or calculator component so other content keeps its intended styling.

## Media to reuse

All paths below are relative to `wordpress-extracted/uploads/`. Use each published block's original image, alt text, caption, link, and sizing. Resolve attachment metadata for responsive variants and preserve existing public media paths where needed.

| File | Use |
| --- | --- |
| `2025/09/logo.webp` | Custom logo, attachment 892 |
| `2025/09/ti84-calculator.webp`, `ti30-calculator.webp`, `graphing-calculator.webp` in the same folder | Three tool images on the homepage and calculator directory |
| `2025/09/online-ti84-ti30-graphing-calculators.webp` | Calculator directory introduction |
| `2025/09/students.webp`, `teachers.webp`, `professionals.webp` in the same folder | Calculator directory audience illustrations |
| `2025/09/online-graphing-calculator.webp`, `online-graphing-calculator-for-education.webp` in the same folder | Graphing calculator article |

## HTML and CSS migration

1. Use `database.sql` to export the 10 published pages and 9 published articles. Retain the original `post_content` as the migration reference, including Gutenberg block comments and HTML. Use post metadata, attachments, taxonomy, menus, footer widgets, and Kadence elements to recover the parts outside the post body. Use post IDs and `/%postname%/` to map permanent URLs. Page 956 is the front page.
2. Preserve all published wording and content structure, including section order, heading levels, lists, tables, figure captions, link destinations, and FAQ answers. Retain the saved markup where it renders independently. For dynamic rows, SVG icons, accordions, shortcodes, and forms, use the theme and plugin renderers as the HTML reference and recreate the behavior in Astro. Keep classes and IDs that carry styling, link anchors, or calculator behavior.
3. Build shared CSS from the verified Kadence tokens. Use the bundled theme and block CSS for selector and media-query details. Compare the matching LiteSpeed CSS before copying any page-specific rule. Extract applicable rules and dependencies into source stylesheets so cache variants cannot override one another.
4. Verify each page against the locally rendered backup at desktop, tablet, and mobile sizes. Compare computed fonts and colors, header and footer order, section spacing, images, tables, accordion states, and embed behavior. Compare published body text and links against the database export. Keep the raw database, backup, and private configuration outside the deployed artifact.

## Source files

- `wordpress-extracted/database.sql` contains `kadence_global_palette`, `theme_mods_kadence`, page and post markup, menu and widget settings, and attachment metadata.
- `wordpress-extracted/themes/kadence/` contains Kadence 1.5.2. See `assets/css/global.min.css`, `header.min.css`, `footer.min.css`, and `inc/components/styles/component.php`.
- `wordpress-extracted/plugins/kadence-blocks/` contains Kadence Blocks 3.7.11.1. See `dist/style-blocks-rowlayout.css`, `dist/style-blocks-advancedheading.css`, and `includes/class-kadence-blocks-css.php`.
- `wordpress-extracted/litespeed/css/` contains generated styles. Representative files include `2e93edde8cab68643bf0a36407171192.css` for home block IDs, `06bd531d61147b2c49ef4ba51c359753.css` for graphing, and `d3347f986a50ad6c0f8a024df0c292bc.css` for TI-30.
- `wordpress-extracted/plugins/ti84-calculator/` contains the three shortcode templates, browser scripts, styles, state files, and faceplates.
