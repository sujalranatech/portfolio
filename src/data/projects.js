export const projects = [
  {
    "id": "pulsemetrics",
    "title": "PulseMetrics",
    "description": "A web performance and SEO dashboard for auditing mobile and desktop speed, Core Web Vitals, and page metadata.",
    "category": "Developer Tools",
    "technologies": [
      "Next.js",
      "PostgreSQL",
      "Prisma",
      "PageSpeed Insights"
    ],
    "image": "images/projects/pulsemetrics.png",
    "demoUrl": "https://pulsemetrics-one.vercel.app/",
    "features": [
      "Mobile and desktop PageSpeed audits",
      "Core Web Vitals and site-wide SEO checks",
      "Saved audit history in PostgreSQL"
    ]
  },
  {
    "id": "real-time-chat",
    "title": "NexoChat",
    "description": "A real-time chat application built around live conversations and a responsive messaging interface.",
    "category": "Full Stack",
    "technologies": [
      "React.js",
      "Node.js",
      "Socket.io",
      "MongoDB"
    ],
    "image": "images/projects/realtime-chat.png",
    "demoUrl": "https://nexochat-alpha.vercel.app/",
    "features": [
      "Real-time messaging with Socket.io",
      "React messaging interface",
      "Node.js and MongoDB backend"
    ]
  },
  {
    "id": "e-commerce-website",
    "title": "Fashion Studio",
    "description": "A fashion storefront for browsing collections, exploring products, and shopping online.",
    "category": "E-Commerce",
    "technologies": [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "image": "images/projects/e-commerce.png",
    "demoUrl": "https://fashion-studio-gamma.vercel.app/",
    "features": [
      "Curated fashion collections",
      "Product browsing and shopping bag",
      "Responsive storefront"
    ]
  },
  {
    "id": "hotel-inquiry-platform",
    "title": "Nivasa — Hotel Inquiries",
    "description": "A hotel discovery platform where visitors explore stays, select travel dates and rooms, and send an inquiry to the concierge.",
    "category": "Full Stack",
    "technologies": [
      "React.js",
      "Node.js",
      "Express",
      "MongoDB"
    ],
    "image": "images/projects/booking.png",
    "demoUrl": "https://stay-nest-psi-navy.vercel.app/",
    "features": [
      "Hotel and destination browsing",
      "Stay-date and room selection",
      "Room inquiry form with contact details"
    ]
  }
]

export const categories = ['All', ...new Set(projects.map(project => project.category))]
