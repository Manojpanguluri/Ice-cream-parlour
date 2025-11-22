# Ice Cream Parlour Website

A responsive React-based website for an ice cream parlour with modern UI components.

## Features

- Responsive design that works on all devices
- Interactive navigation menu
- Product showcase with carousels
- Product grid display
- Customer testimonials
- Contact information and store hours

## Technologies Used

- React.js
- Tailwind CSS
- Swiper.js for carousels
- Remix Icons

## Setup Instructions

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Build for production:
   ```
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   └── Nav.jsx          # Navigation component
├── Pages/
│   └── Index/
│       └── Index.jsx    # Main page content
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Global styles
```

## Customization

To customize the website:

1. Update product information in `src/Pages/Index/Index.jsx`
2. Modify styles in `src/index.css`
3. Change navigation links in `src/components/Nav.jsx`

## Deployment

The site can be deployed to any static hosting service like Netlify, Vercel, or GitHub Pages.