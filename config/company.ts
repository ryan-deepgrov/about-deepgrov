// ========================================
// 회사 정보 설정 파일
// 여기서 모든 회사 정보를 수정할 수 있습니다
// ========================================

export const companyInfo = {
  // 기본 정보
  name: "DeepGrov",
  tagline: "We Create the World's Most Fun AI",
  description: "AI-powered interactive entertainment platform",

  // Hero 섹션
  hero: {
    headline: "We craft living worlds",
    subheadline: "DeepGrov creates more than just AI, we create living friends and breathing stories.",
    // 실제 이미지나 비디오 URL로 교체하세요
    backgroundVideo: "/images/13.png", // 또는 이미지: "/images/hero-bg.jpg"
  },

  // About 섹션
  about: {
    title: "About DeepGrov",
    vision: {
      title: "Our Vision",
      text: "To create a sanctuary for every soul.",
      description: "Technology should create connection, not isolation. We build digital sanctuaries where imagination is boundless and belonging is universal"
    },
    mission: {
      title: "Our Mission",
      text: "We build persistent AI companions and the living worlds they inhabit. A personal playground, always there for you"
    },
    story: {
      title: "Our Story",
      text: "The world has enough noise. We founded Deep Grove on the principle of presence. Our work is to nurture the roots of connection for a less lonely world"
    },
    // 실제 이미지로 교체하세요
    images: [
      "/images/2.png",   // Vision 섹션 이미지
      "/images/4.png",    // Story 섹션 이미지
      "/images/1.png"   // Mission 섹션 배경 이미지
    ]
  },

  // Product - Frontia
  product: {
    name: "Frontia",
    tagline: "Our First World",
    intro: "Frontia is a living world powered by AI. A playground where you create, explore, and build real connections with characters who remember you.",
    subtitle: "Step in and play. Your friends are waiting.",
    features: [
      {
        title: "Create Without Limits",
        description: "You are the director. AI is your crew. Bring your wildest ideas to life with intuitive tools. From epic sagas to quiet moments—if you can imagine it, you can create it."
      },
      {
        title: "Connect with Living Friends",
        description: "Say goodbye to static NPCs. Characters in Frontia remember your conversations, celebrate your triumphs, and grow alongside you. Here, you are never alone."
      },
      {
        title: "Experience Pure Fun",
        description: "Rediscover the joy of play. Dive into unpredictable adventures, laugh together, and be part of a world that's genuinely excited to play with you."
      }
    ],
    // 실제 이미지/비디오로 교체하세요
    media: {
      hero: "/images/14.png",
      screenshots: [
        "/images/10.png",
        "/images/9.png",
        "/images/7.png"
      ],
      demoVideo: "/videos/frontia-demo.mp4"
    },
    // Waiting List 설정
    waitlist: {
      title: "Join the Waiting List",
      description: "Be the first to experience Frontia. Enter your email to get early access.",
      buttonText: "Join Waiting List",
      apiEndpoint: "/api/waitlist", // 실제 API 엔드포인트로 변경하세요
      successMessage: "Thank you! We'll notify you when Frontia launches.",
      errorMessage: "Something went wrong. Please try again."
    }
  },

  // 연락처 정보
  contact: {
    title: "Get in Touch",
    subtitle: "Let's build the future together",
    email: "ryan@deepgrov.io",
    socialMedia: {
      discord: "https://discord.gg/deepgrov",
      twitter: "https://x.com/deepgrov",
      youtube: "https://youtube.com/@deepgrov",
      instagram: "https://instagram.com/deepgrov"
    }
  },

  // 사업자 정보
  companyDetails: {
    businessName: "DeepGrov Inc.",
    ceo: "Ryan Na",
    businessNumber: "656-86-04308",
    address: "Teheran-ro 151,7F Gangnam-gu, Seoul, South Korea"
  },

  // 푸터
  footer: {
    copyright: "© 2025 DeepGrov. All rights reserved.",
    links: [
      { name: "Privacy Policy", url: "#" },
      { name: "Terms of Service", url: "#" }
    ]
  }
}

