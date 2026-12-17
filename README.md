# GLONNY CARE — Public Website

A responsive, static public-facing website built with HTML5, CSS3 and vanilla JavaScript. No Node.js, package manager, database or build step is required.

## 1. Extract the ZIP

1. Download `GLONNY_CARE_Public_Website.zip`.
2. In Windows 11, right-click the ZIP and choose **Extract All…**.
3. Choose a convenient folder, such as `Documents\Web Projects`.

## 2. Open in Visual Studio Code

1. Open Visual Studio Code.
2. Select **File → Open Folder**.
3. Select the extracted `GLONNY_CARE_Public_Website` folder.
4. Open `index.html` to edit the page.

## 3. Run with Live Server

1. In VS Code, open **Extensions** (`Ctrl + Shift + X`).
2. Search for **Live Server** by Ritwick Dey and install it if it is not already installed.
3. Right-click `index.html` and select **Open with Live Server**.
4. Your browser should open the local website. Save changes in VS Code and Live Server will refresh the page.

You can also double-click `index.html` to preview it, but Live Server is more convenient while editing.

## 4. Edit website text

- Main page content and navigation: `index.html`.
- Fonts, colours, spacing, layout and responsive rules: `styles.css`.
- Mobile menu, FAQ accordion and placeholder member-link behaviour: `script.js`.
- The main brand colours are defined near the top of `styles.css` in the `:root` variables.

Search within `index.html` for the visible heading or sentence you want to change. Keep the surrounding HTML tags intact.

## 5. Replace images

The current photography uses remote Unsplash image URLs. An internet connection is required for those images to load. To use company-owned images:

1. Copy the approved image files into `assets/images/`.
2. In `styles.css`, replace the relevant `https://images.unsplash.com/...` URL with a relative path such as `assets/images/home-hero.jpg`.
3. The hero image is set in `.hero-photo`; product-category images are set in the `--image` values on the product cards in `index.html`; other section images are set in `.starter-photo` and `.community-image`.
4. Use appropriately licensed images and optimise large files before publishing.

The temporary mark is `assets/glonny-mark.svg`. It is a simple placeholder graphic, not an official GLONNY CARE logo. Replace it with the approved brand mark when available.

## 6. Change contact information

In `index.html`, search for `hello@glonnycare.example`. Replace both the visible email address and the `mailto:` address with the company's verified business email. Add only confirmed phone numbers, office addresses and social-media URLs. The current email is deliberately provisional and will not deliver to the company.

## 7. Important content and business safeguards

- The ₦10,000 starter package amount is the supplied business decision.
- Starter-package contents are not finalised; the website labels them as such.
- Product categories and photography are illustrative. No sample product, stock status or product price is represented as an approved catalogue item.
- Testimonials are explicitly marked as sample placeholders, not customer endorsements.
- Commission copy states that commissions are tied to eligible, verified product sales under the approved policy. It does not promise income or reward recruitment itself.
- Customer purchases are described as separate from membership.
- Registration, login, payment, ordering, referral tracking, commissions and member accounts are **not connected**. The member links display an explanatory notice.

Before launch, confirm the final starter-package contents, product catalogue, approved commission policy, contact details, privacy notice, terms, fulfilment and delivery information. Have the final commercial and legal wording reviewed by the company.

## 8. Prepare for deployment

1. Replace the provisional contact information and all required placeholders.
2. Replace remote stock photography with approved brand/product images where possible.
3. Add the company's approved Privacy Policy, Terms and Conditions, delivery/returns information and any required disclosures.
4. Test on current desktop and mobile browsers. Check all links, image loading and contact destinations.
5. Upload the contents of this folder to your static hosting provider (for example, the public web root on your hosting account, or a static deployment service). `index.html` must be at the site's root.
6. Connect the domain and enable HTTPS through the hosting provider.
7. Keep this public website separate from the future secure membership platform. Do not collect passwords, payment details or sensitive member information on this static site.

## Project structure

```text
GLONNY_CARE_Public_Website/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── glonny-mark.svg
    └── images/
```
