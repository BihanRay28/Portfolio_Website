# Bihan Ray Portfolio

A modern, responsive personal portfolio website for Bihan Ray. It highlights education, research experience, selected projects, technical skills, certifications, contact information, GitHub repositories, and a LinkedIn profile badge in a subtle Undertale-inspired interface style.

## Files

- `index.html` contains the page structure and LinkedIn badge embed.
- `styles.css` contains the responsive layout, typography, spacing, dark theme, white menu-box borders, yellow selection states, and red SOUL-inspired accents.
- `main.js` loads GitHub repositories, controls the mobile navigation, and turns the contact form into a prefilled email.

## Running locally

No build step or framework is required. Open `index.html` in a browser, or serve the folder with any static web server:

```bash
npx serve .
```

The GitHub repository list is loaded in the browser from:

```text
https://api.github.com/users/BihanRay28/repos
```

## Updating GitHub or LinkedIn

To change the GitHub account, update `GITHUB_USERNAME` in `main.js`.

To change the LinkedIn badge, update both the profile URL and the `data-vanity` value in `index.html`:

```html
<div
  class="LI-profile-badge"
  data-version="v1"
  data-size="medium"
  data-locale="en_US"
  data-type="horizontal"
  data-theme="light"
  data-vanity="bihan-ray-4156b0322"
></div>
```

The hero uses LinkedIn's official profile badge at the top so LinkedIn can render the live profile photo when third-party scripts are allowed. If LinkedIn blocks the badge in a local browser preview, the design falls back to a white-framed `BR` identity tile with a red SOUL-style marker.

LinkedIn does not provide a first-party full-feed embed for every profile. If a full LinkedIn activity feed is needed, use a trusted third-party widget provider and review its privacy, tracking, and maintenance tradeoffs before adding it to the site.

## Notes

- The contact form is intentionally static. Submitting it opens the visitor's email app with the message prefilled.
- The GitHub loader handles paginated API results by following the `Link` header.
- Public contact details are included because this is a personal portfolio.
