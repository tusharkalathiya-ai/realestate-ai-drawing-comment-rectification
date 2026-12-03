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
    bg: "/images/hero-review.webp", // Unsplash photo-1581092446327-9b52bd1570c2, two colleagues reviewing plans on a table (Unsplash License)
    bgPos: "center 55%",
    tint: [0.55, 0.7, 0.88], // a little lighter than the default so the photo stays visible behind the text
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
  glance: [
    ["Client", "Engineering design consultancy"],
    ["Industry", "Construction and building services"],
    ["Solution", "AI-powered drawing comment rectification"],
    ["Scale", "Full drawing sheets with multiple consultant comments"],
    ["Users", "Design engineers and drafting teams"],
    ["Technology", "Python, PyMuPDF"],
  ],
  problem: {
    label: "The problem",
    title: "Every review round is slow, manual work",
    sub: "Engineers read each comment, find the right spot and fix it by hand, one comment at a time.",
    body: [
      "Every drawing came back from consultant review covered in markups. On a busy project this meant slow turnarounds, comments that were missed or only partly fixed, and no clear record of what had changed or why.",
    ],
    cards: [
      ["One comment at a time", "A sheet that comes back covered in markups takes hours of manual edits."],
      ["Missed or partial fixes", "On a busy project, comments get missed or only partly fixed."],
      ["No clear record", "Nothing shows what changed or why."],
    ],
  },
  showcase: {
    label: "What we built",
    title: "From consultant comment to corrected drawing",
    sub: "Each comment moves through a clear, reviewable process.",
    video: {
      src: "https://res.cloudinary.com/dehfoxtfr/video/upload/q_auto,vc_auto/DulbPOC_gbjddx.mp4",
      poster: "https://res.cloudinary.com/dehfoxtfr/video/upload/so_71,w_1280,q_auto,f_jpg/DulbPOC_gbjddx.jpg",
      address: "Drawing rectification",
      width: 1920,
      height: 1080,
    },
    steps: [
      ["01", "Understand", "An AI model reads each comment and its surrounding drawing, then decides the right fix, such as replacing text, swapping a symbol or adding a calculated table."],
      ["02", "Apply", "Fixes are made directly on the vector drawing, keeping the original fonts, sizes and layout. Anything that can't be placed safely goes onto an engineer checklist."],
      ["03", "Review", "Engineers see a before and after image for every change, then approve or reject each one before the drawing is issued."],
    ],
    note: "A built-in verification step compares the output with human-revised drawings to confirm each comment was handled.",
  },
  foundation: {
    label: "The data foundation",
    title: "The context behind every fix",
    sub: "To fix a comment correctly, the system has to understand both the comment and the drawing it points to. Four sources of context come together:",
    cards: [
      // rawpixel, CC0: https://www.rawpixel.com/image/5913068/image-public-domain-pen-student
      ["Consultant markups", "Comments are read directly from the PDF, with the exact text and location of each one.", { src: "/images/context-markups.webp", alt: "A pen resting on a printed floor plan" }],
      // rawpixel, CC0: https://www.rawpixel.com/image/5962449/free-public-domain-cc0-photo
      ["Drawing content", "The text and symbols at each comment location give every fix its context.", { src: "/images/context-drawing.webp", alt: "A set square lying on a technical drawing" }],
      // rawpixel, CC0: https://www.rawpixel.com/image/9045468/image-paper-person-watercolor
      ["Legend and notes", "The sheet's own symbols and specifications become the reference for every change.", { src: "/images/context-legend.webp", alt: "A printed floor plan with handwritten notes" }],
      // rawpixel, CC0: https://www.rawpixel.com/image/9657889/image-people-public-domain-construction
      ["Engineer inputs", "Facts the drawing doesn't contain, such as mounting heights, are supplied instead of guessed.", { src: "/images/context-engineers.webp", alt: "Two engineers in high-visibility jackets checking drawings on site" }],
    ],
    outro: "Together, these inputs mean every fix is grounded in the drawing itself, not assumptions.",
  },
  features: {
    label: "Workflow fit",
    title: "Works with your files and your workflow",
    cards: [
      ["Your PDFs and markups", "Reads consultant comments directly from the PDF, with the exact text and location of each one."],
      ["Your CAD workflow", "No change to your existing CAD workflow. Fixes are applied directly on the vector drawing, keeping original fonts, sizes and layout."],
    ],
  },
  dark: {
    label: "Control and traceability",
    title: "Built for liability-conscious teams",
    sub: "It never guesses. When the drawing lacks the answer, it asks your engineer.",
    chips: [["Applied on the drawing", "done"], ["On the engineer checklist", "flag"]],
    cards: [
      ["Clear status on every comment", "Every comment is answered with a clear status. Nothing is silently skipped."],
      ["A record of what changed and why", "Engineers see a before and after image for every change, then approve or reject each one."],
      ["Nothing else touched", "0.004% of the drawing changed outside the intended edits."],
    ],
  },
  outcome: {
    // rawpixel, CC0: https://www.rawpixel.com/image/9657888/image-people-public-domain-construction
    image: { src: "/images/outcome-review.webp", alt: "A site team reviewing drawings together" },
    label: "The outcome",
    title: "Engineers review changes, not make them",
    body: [
      "The biggest shift wasn't just speed. It was how engineers spent their time.",
      "A sheet that once took hours of manual edits is now processed in under a minute, with every change highlighted and traceable.",
      "Because unclear items are flagged instead of guessed, engineers stay in control of every design decision.",
      "What was once a slow, repetitive task became a fast, transparent review process, with no change to the existing CAD workflow.",
    ],
  },
  cta: {
    title: "Send us a drawing",
    sub: "See it resolve your comments.",
    label: "Send us a drawing",
    href: CONTACT,
    // Background photo (decorative). Unsplash photo-1762146828422-50a8bd416d3c, building floor-plan drawings spread out on a surface (Unsplash License), cropped
    bg: { src: "/images/closing-bg.webp", pos: "center" },
  },
  footer: { note: "AI drawing comment rectification for engineering teams." },
};
