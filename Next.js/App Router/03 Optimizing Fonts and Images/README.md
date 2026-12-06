# Optimizing Fonts and Images

Core Web Vitals:
- Largest Contentful Paint(LCP): Measures loading performance, good within 2.5 seconds
- Interaction To The Next Paint(INP): Measures responsiveness, good within less than 0.2 seconds
- Cumulative Layout Shift(CLS): Measures visual stability, good less than 0.1 score
- Google collects them using real user interaction with your site(field data)
- data collected in tests like Google Lighthouse is lab data
- Google only considers field data when ranking your site
- relevancy to the content and quality of content are more important than page experience, however you can easily improve page experience through your own work

`next/font`:
- module that downloads font files in build time and hosts them near your other static assets, so theres no additional network requests for the font
- to get font from it, import specific factory function(e.g. Inter) and then export it by specifiying the font weights, subsets and other parameters you need

`public` folder:
- can serve static files
- accessed by using `/` e.g. `public/avatars/me.png` is `/avatars/me.png`

`<Image />` component:
- prevents layout shift
- automatic image resize
- lazy loading images by default
- serving images in modern format when the browser supports it

Recommended reading:
- [image Optimization Docs](https://nextjs.org/docs/app/building-your-application/optimizing/images)
- [font Optimization Docs](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [improving Web Performance with Images (MDN)](https://developer.mozilla.org/en-US/docs/Learn/Performance/Multimedia)
- [web Fonts (MDN)](https://developer.mozilla.org/en-US/docs/Learn/CSS/Styling_text/Web_fonts)
- [how Core Web Vitals Affect SEO](https://vercel.com/blog/how-core-web-vitals-affect-seo)
- [how Google handles JavaScript throughout the indexing process](https://vercel.com/blog/how-google-handles-javascript-throughout-the-indexing-process)