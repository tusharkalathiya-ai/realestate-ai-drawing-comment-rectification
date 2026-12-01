// The case study shown on this site. Edit the text, numbers and images here.
// SEO fields: seoTitle is the page <title>, title the <h1>, summary the sub-heading,
// description the meta description, headline the link-preview title.
export const study = {
  slug: "ai-drawing-comment-rectification",
  eyebrow: "Engineering · Document automation",
  tag: "Engineering",
  name: "AI Drawing Comment Rectification",
  seoTitle: "AI Drawing Comment Rectification for PDFs",
  title: "AI Drawing Comment Rectification for Engineering PDFs",
  headline: "AI turns consultant comments into corrected engineering drawings",
  description: "AI reads consultant comments on engineering PDF drawings and applies each fix in under a minute, with every change tracked for engineer review.",
  summary: "We built an AI system that reads consultant comments on engineering drawings and applies the fixes directly to the PDF, so engineers can review changes instead of making them by hand.",
  image: "/impact-studies/drawing-rectification-results.jpg",
  imageAlt: "Drawing rectification results screen with run statistics and the corrected engineering drawing",
  heroBg: "/impact-studies/hero-drawing-plans-bg.webp", // Unsplash Yn8D5B8C-eY, architectural drawing sheet with drafting tools
  heroPos: "center 50%",
  keywords: ["AI drawing rectification", "engineering drawing comments", "PDF markup automation", "consultant comments", "document automation", "PyMuPDF", "StellarMind"],
  video: {
    // Cloudinary public id: DulbPOC_gbjddx
    src: "https://res.cloudinary.com/dehfoxtfr/video/upload/q_auto,vc_auto/DulbPOC_gbjddx.mp4",
    poster: "https://res.cloudinary.com/dehfoxtfr/video/upload/so_75,w_1280,q_auto,f_jpg/DulbPOC_gbjddx.jpg",
    address: "Drawing rectification",
    width: 1920,
    height: 1080,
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
  challenge: {
    label: "The challenge",
    title: "Review comments had become a manual bottleneck",
    body: [
      "Every drawing came back from consultant review covered in markups. Engineers had to read each comment, find the right spot and make the fix by hand, one comment at a time.",
      "On a busy project this meant slow turnarounds, comments that were missed or only partly fixed, and no clear record of what had changed or why.",
    ],
  },
  foundation: {
    label: "The data foundation",
    title: "The context behind every fix",
    intro: "To fix a comment correctly, the system has to understand both the comment and the drawing it points to. We brought together four sources of context:",
    items: [
      ["Consultant markups", "Comments were read directly from the PDF, with the exact text and location of each one."],
      ["Drawing content", "The text and symbols at each comment location gave every fix its context."],
      ["Legend and notes", "The sheet's own symbols and specifications became the reference for every change."],
      ["Engineer inputs", "Facts the drawing didn't contain, such as mounting heights, were supplied instead of guessed."],
    ],
    icons: ["MessageSquareText", "FileText", "ListTree", "UserCog"],
    outro: "Together, these inputs meant every fix was grounded in the drawing itself, not assumptions.",
  },
  solution: {
    label: "What we built",
    title: "From consultant comment to corrected drawing",
    intro: "Each comment moves through a clear, reviewable process.",
    steps: [
      ["01", "Understand", "An AI model reads each comment and its surrounding drawing, then decides the right fix, such as replacing text, swapping a symbol or adding a calculated table."],
      ["02", "Apply", "Fixes are made directly on the vector drawing, keeping the original fonts, sizes and layout. Anything that can't be placed safely goes onto an engineer checklist."],
      ["03", "Review", "Engineers see a before and after image for every change, then approve or reject each one before the drawing is issued."],
    ],
    note: "A built-in verification step compares the output with human-revised drawings to confirm each comment was handled.",
  },
  closing: "Let’s clear your markups",
  outcome: {
    label: "The outcome",
    title: "Engineers review changes, not make them",
    body: [
      "The biggest shift wasn't just speed. It was how engineers spent their time.",
      "A sheet that once took hours of manual edits is now processed in under a minute, with every change highlighted and traceable.",
      "Because unclear items are flagged instead of guessed, engineers stay in control of every design decision.",
      "What was once a slow, repetitive task became a fast, transparent review process, with no change to the client's existing CAD workflow.",
    ],
  },
};
