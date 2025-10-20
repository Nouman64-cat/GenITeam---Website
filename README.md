# GentTeam Landing Page

A modern, responsive landing page for GentTeam - an AI-powered outsourcing company. Built with semantic HTML5, Bootstrap 5, and vanilla JavaScript.

## Features

- **Responsive Design**: Mobile-first approach using Bootstrap 5 grid system
- **Modern UI**: Dark theme with green accents matching the Figma design
- **Smooth Animations**: IntersectionObserver-based reveal animations with reduced motion support
- **Accessibility**: WCAG compliant with proper focus management and screen reader support
- **Performance**: Lazy loading, optimized images, and minimal JavaScript
- **Form Validation**: Client-side validation with real-time feedback

## Sections

1. **Hero Section**: Main value proposition with AI-powered messaging
2. **Trusted Clients**: Client logos and testimonials
3. **Why Work With Us**: 5 feature cards highlighting company benefits
4. **Case Studies**: 7 detailed case studies with alternating layouts
5. **Industries We Serve**: 6 industry-specific service cards
6. **Call to Action**: Conversion-focused section
7. **Request Quote**: Contact form with validation
8. **Footer**: Links, contact info, and social media

## File Structure

```
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Custom styles and CSS variables
├── js/
│   └── main.js         # JavaScript functionality
├── images-e/           # Image assets from Figma
└── README.md           # This file
```

## Technologies Used

- **HTML5**: Semantic markup with proper accessibility
- **CSS3**: Custom properties, Grid, Flexbox, animations
- **Bootstrap 5**: Responsive grid and utility classes
- **Vanilla JavaScript**: No frameworks, optimized for performance
- **Intersection Observer API**: For scroll-triggered animations

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Getting Started

1. Open `index.html` in a web browser
2. No build process required - works locally
3. All assets are optimized for S3 deployment

## Customization

### Colors
Update CSS variables in `:root` section of `style.css`:
```css
:root {
  --primary-dark: #1A202C;
  --accent-green: #48BB78;
  /* ... other variables */
}
```

### Content
Replace placeholder text and images with actual content:
- Update client logos in the trusted clients section
- Replace case study descriptions with real content
- Add actual company contact information

### Images
All images are located in the `images-e/` folder and are already referenced in the HTML. Replace with your actual images maintaining the same filenames.

## Performance Notes

- Images are lazy-loaded for better performance
- CSS and JS are minified-ready
- Respects `prefers-reduced-motion` for accessibility
- Optimized for Core Web Vitals

## Accessibility Features

- Semantic HTML structure
- Proper heading hierarchy (one H1)
- Alt text for all images
- Focus-visible indicators
- Skip to main content link
- Screen reader friendly
- High contrast ratios

## License

© 2023 GentTeam. All rights reserved.
