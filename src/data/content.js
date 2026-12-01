// All the text, numbers, links and images for this page live here.
// Contact link: set NEXT_PUBLIC_CONTACT_URL (for example a mailto: link or a booking page).
import { CONTACT } from "@/lib/site";

export const content = {
  brand: "Real Estate OS",
  seo: {
    title: "AI Drawing Comment Rectification for PDFs",
    description: "Upload a PDF drawing and get a revised drawing with every consultant comment answered in under a minute. Engineers review the changes instead of making them.",
    headline: "AI turns consultant comments into corrected engineering drawings",
    keywords: ["AI drawing rectification", "engineering drawing comments", "PDF markup automation", "consultant comments", "document automation", "PyMuPDF", "Real Estate OS"],
    image: "/images/review-plans.webp",
    imageAlt: "An engineer marking up a printed engineering drawing",
  },
  nav: { label: "Send us a drawing", href: CONTACT },
  hero: {
    title: ["Resolve drawing comments", "in under a minute, not hours"],
    sub: "Upload a PDF, get a revised drawing with every comment answered. Your engineer just reviews.",
    primary: { label: "Send us a drawing", href: CONTACT },
    bg: "/images/hero-plans.webp", // Unsplash photo-1762146828422-50a8bd416d3c, architectural blueprints spread out on a surface (Unsplash License), cropped
    bgPos: "center",
    tint: [0.5, 0.66, 0.88], // lighter than the default so the blueprints stay visible behind the text
  },
  // A real-world photo (not an app screenshot) for this page.
  // Unsplash photo-1581092583537-20d51b4b4f1b, people reviewing architectural blueprints (Unsplash License), cropped.
  product: {
    src: "/images/review-plans.webp",
    alt: "An engineer marking up a printed engineering drawing",
    width: 930,
    height: 523,
  },
  stats: [
    ["57 s", "To process a full commented sheet"],
    ["100%", "Of comments answered with a clear status"],
    ["0.004%", "Of the drawing changed outside the intended edits"],
  ],
  features: {
    title: "Works with your files and your workflow",
    cards: [
      ["Your PDFs and markups", "Reads consultant comments directly from the PDF, with the exact text and location of each one."],
      ["Your CAD workflow", "No change to your existing CAD workflow. Fixes are applied directly on the vector drawing, keeping original fonts, sizes and layout."],
    ],
  },
  problem: {
    label: "The problem",
    title: "Every review round is slow, manual work",
    sub: "Engineers read each comment, find the right spot and fix it by hand, one comment at a time.",
    cards: [
      ["One comment at a time", "A sheet that comes back covered in markups takes hours of manual edits."],
      ["Missed or partial fixes", "On a busy project, comments get missed or only partly fixed."],
      ["No clear record", "Nothing shows what changed or why."],
    ],
  },
  dark: {
    title: "Built for liability-conscious teams",
    sub: "It never guesses. When the drawing lacks the answer, it asks your engineer.",
    chips: [["Applied on the drawing", "done"], ["On the engineer checklist", "flag"]],
    cards: [
      ["Clear status on every comment", "Every comment is answered with a clear status. Nothing is silently skipped."],
      ["A record of what changed and why", "Engineers see a before and after image for every change, then approve or reject each one."],
      ["Nothing else touched", "0.004% of the drawing changed outside the intended edits."],
    ],
  },
  cta: {
    title: "Send us a drawing",
    sub: "See it resolve your comments.",
    label: "Send us a drawing",
    href: CONTACT,
    // Unsplash photos, Unsplash License: photo-1716037991590-c975184b37df, photo-1655975719898-8f3432eed322, photo-1768677903496-becc4be07258
    images: [
      { src: "/images/closing-1.webp", alt: "A site engineer in a hard hat holding up a printed plan" },
      { src: "/images/closing-2.webp", alt: "A crane beside a building under construction" },
      { src: "/images/closing-3.webp", alt: "A worker on a reinforcement bar grid at a construction site" },
    ],
  },
  footer: { note: "AI drawing comment rectification for engineering teams." },
};
