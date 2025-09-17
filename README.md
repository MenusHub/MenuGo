# MenuGo – Digital QR Menu (Demo)

MenuGo is a modern, mobile-first digital menu template for restaurants, cafés, and food businesses. It’s fast, responsive, and easy to update. Designed to be hosted on any static host (GitHub Pages, Netlify, Vercel) and to be accessed via QR codes.

## Features
- Responsive, mobile-first single page
- Clean, modern UI and clear typography
- Categories: Burgers, Pizza, Grills, Drinks, Desserts (easily extendable)
- Filter by category with accessible tabs (keyboard support)
- Optional item descriptions and images
- RTL (Right-to-Left) layout toggle for Arabic
- JSON dataset with sample items; automatic fallback if fetch fails
- Zero build tools required; deploy on any static host

## Tech Stack
- HTML5
- CSS3 (custom properties, responsive grid)
- Vanilla JavaScript (no frameworks)

## Project Structure
```
MenuGo/
├─ index.html          # Main page
├─ style.css           # Styles (mobile-first, RTL-ready)
├─ script.js           # Rendering, filtering, RTL toggle
├─ data/
│  └─ menu.json        # Sample dataset (editable)
└─ assets/             # SVG icons & placeholders
   ├─ logo.svg
   ├─ placeholder.svg
   ├─ burger.svg
   ├─ pizza.svg
   ├─ grill.svg
   ├─ drink.svg
   └─ dessert.svg
```

## Getting Started (Local)
You can simply open `index.html` in a browser, or serve the folder with any static server (recommended for correct JSON fetching):

```bash
# Option 1: Node - serve
npx serve .

# Option 2: Python - http.server
python -m http.server 8080
# Then open http://localhost:8080
```

Note: If `data/menu.json` cannot be fetched (e.g., due to CORS or file protocol), the app automatically falls back to the embedded dataset in `script.js`.

## Deploy
- GitHub Pages
  1. Push the project to a GitHub repository.
  2. In repo Settings → Pages → Build and deployment → Deploy from branch.
  3. Select `main` and `/ (root)`.
  4. Save. Your site will be available at the Pages URL.

- Netlify
  - Drag-and-drop the project folder onto the Netlify dashboard, or connect the Git repo. No build command needed.

- Vercel
  - Import the repository in Vercel and deploy. No build step required.

## Using QR Codes
Once deployed, generate a QR code that points to your public URL.

- Quick CLI (Node):
```bash
npx qrcode-terminal https://your-domain.example
```
- Online generators: search for "QR code generator" and paste your URL, then download/print the QR.

## Customization Guide
### 1) Branding (name/logo)
- Edit the header in `index.html`:
  - Replace `MenuGo` text.
  - Swap `assets/logo.svg` with your own image (keep size reasonable for mobile, e.g., 32×32).

### 2) Categories & Items
- Edit `data/menu.json`. Each category contains an `items` array. Supported item fields:
  - `name` (string, required)
  - `price` (string, required)
  - `description` (string, optional)
  - `image` (string path or URL, optional)

Example:
```json
{
  "categories": [
    {
      "name": "Burgers",
      "items": [
        {
          "name": "Classic Burger",
          "price": "$8.50",
          "description": "Beef patty, lettuce, tomato, pickles, house sauce.",
          "image": "assets/burger.svg"
        }
      ]
    }
  ]
}
```

- Add or reorder categories freely; the UI will render them automatically. The tab order prefers: Burgers, Pizza, Grills, Drinks, Desserts (others follow).

### 3) Images
- Place images in `assets/` and reference them via relative path, e.g., `assets/my-burger.jpg`.
- SVGs are ideal for icons; photos are supported and lazy-loaded via the `loading="lazy"` attribute.

### 4) RTL (Right-to-Left)
- Use the RTL button in the header to toggle between LTR and RTL.
- The preference persists in `localStorage` under the key `menugo.rtl`.
- To default to RTL on first load, set `dir="rtl"` on `<html>` in `index.html`.

### 5) Styling
- Adjust theme variables in `:root` inside `style.css`:
```css
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --brand: #0ea5e9;
  --brand-ink: #0369a1;
  --border: #e2e8f0;
}
```
- Modify card layout, grid columns, spacing, and borders as needed.

## Accessibility
- Tabs implement ARIA roles and keyboard navigation (Arrow keys, Home/End).
- Live region updates for the menu grid (`aria-live="polite"`).
- Images include `alt` text (defaults to the item name).
- Respects `prefers-reduced-motion` to minimize animations.

## Performance Notes
- Images are lazy-loaded.
- Small inline SVG icons reduce requests.
- JSON is fetched with `cache: 'no-store'` to ensure updates reflect immediately; if fetch fails, the embedded dataset is used.

## Troubleshooting
- JSON not loading from local file: Use a static server instead of opening `index.html` directly, or rely on the embedded fallback.
- RTL not sticking: Ensure the browser allows `localStorage`. The toggle stores `menugo.rtl = "true"|"false"`.

## Roadmap Ideas (Optional)
- Search and dietary filters (vegan, spicy, gluten-free)
- Multiple languages with i18n JSON files
- Item detail modals and add-ons
- Dark mode toggle

## License
This project is provided as a demo template. You may adapt it for your own restaurant or client projects. If you need a formal license, consider MIT for simplicity.

---
Built with care for delightful mobile experiences. Enjoy MenuGo!
