/* ============================================
   CONFIG.JS — Canvas Element Positions & Data
   ============================================
   Layout reference: Umi-style dense scatter
   — Elements crowd tightly around central hero
   — Mix of card types, sizes, illustrations
   — Overlap and layering creates depth
   ============================================ */

const CONFIG = {
  canvas: {
    width: 5000,
    height: 4000,
    centerX: 2500,
    centerY: 2000,
  },

  startX: 2500,
  startY: 2000,

  minZoom: (() => {
    const w = window.innerWidth;
    return w < 768 ? 0.3 : 0.4;
  })(),
  maxZoom: 1.5,
  defaultZoom: (() => {
    const w = window.innerWidth;
    if (w >= 2560) return 1.4;
    if (w >= 1920) return 1.3;
    if (w >= 1440) return 1.26;
    if (w >= 1024) return 1.21;
    if (w >= 768) return 0.85;
    return 0.55;
  })(),

  inertiaDecay: 0.92,
  inertiaDuration: 1.2,
  clickThreshold: 5,

  navTargets: {
    hero:    { x: 2500, y: 2000 },
    work:    { x: 2500, y: 2000 },
    play:    { x: 3200, y: 1800 },
    about:   { x: 2100, y: 2300 },
    contact: { x: 2900, y: 2250 },
  },

  // ── Mobile element position overrides (minimal adjustments) ──
  // Only move elements that are off-screen or per user request.
  // At zoom 0.55 on 375px, visible x: ~2159–2841, y: ~1215–2485
  mobileOverrides: {
    'about':           { x: 2180, y: 2100 },        // was 2050 (barely visible) → into landing frame
    'illust-chai':     { x: 2650, y: 2000 },         // was 2500 → push to right edge
  },

  // ── Element definitions ──
  elements: [
    // ─── HERO (dead center, large) ───
    {
      id: 'hero',
      type: 'hero',
      x: 2200,
      y: 1880,
      width: 620,
      height: 250,
      depth: 3,
      rotation: 0,
      data: {
        name: '',
        tagline: 'Non-Linear',
        highlightWord: 'Creative.',
        tagline2: '',
        subtitle: 'SEO Expert · Website Designer · Writer · Video Editor'
      }
    },

    // ─── STICKER (next to hero) ───
    {
      id: 'illust-designer',
      type: 'image-sticker',
      x: 2050, // Moved slightly right from 1950
      y: 2000, 
      width: 316,
      height: 316,
      depth: 2,
      rotation: -3,
      data: {
        src: 'images/4.png',
        hoverSrc: 'images/6.mp4',
        alt: 'Mehmood — designer at work',
        speechBubble: 'how are you doing?',
      }
    },

    // ─── CHAI STICKER (interactive, opens recipe panel) ───
    {
      id: 'illust-chai',
      type: 'image-sticker',
      x: 2580, // Moved slightly right from 2500
      y: 1750, // Kept the same Y coordinate
      width: 340, height: 340,
      depth: 2, rotation: 5,
      data: {
        src: 'images/1.png',
        hoverSrc: 'images/3.gif',
        alt: 'Man drinking chai',
        speechBubble: 'Chai?',
        clickAction: 'openChaiPanel'
      }
    },

    // ─── DRAGGABLE STICKERS (scattered around) ───
    {
      id: 'sticker-bookshelf',
      type: 'draggable-sticker',
      x: 2920,
      y: 1520,
      width: 281,
      height: 281,
      depth: 2,
      rotation: 5,
      data: { src: 'assets/sticker 6.png', alt: 'Bookshelf' }
    },
    {
      id: 'sticker-watering',
      type: 'draggable-sticker',
      x: 2280, // Moved slightly right from 2200
      y: 2080,
      width: 289,
      height: 289,
      depth: 2,
      rotation: -7,
      data: { src: 'assets/sticker 7.png', alt: 'Watering can' }
    },
    {
      id: 'sticker-outfit',
      type: 'draggable-sticker',
      x: 2500,
      y: 1650,
      width: 272,
      height: 272,
      depth: 2,
      rotation: 8,
      data: { src: 'images/7.png', alt: 'SEO Illustration' }
    },
    {
      id: 'sticker-plant',
      type: 'draggable-sticker',
      x: 2080, // Moved slightly right from 2000
      y: 2250, // Moved lower from 2150
      width: 252,
      height: 252,
      depth: 2,
      rotation: -4,
      data: { 
        src: 'assets/sticker 9.png', 
        alt: 'Potted plant',
        speechBubble: 'how are you'
      }
    },

    // ─── NARUTO RUNNER GAME STICKER ───
    {
      id: 'sticker-naruto',
      type: 'image-sticker',
      x: 2460, // Minor adjustment higher and left from 2480, 1780
      y: 1765,
      width: 240, height: 240,
      depth: 2, rotation: -3,
      data: {
        src: 'assets/naruto/1.png',
        hoverFrames: [
          'assets/naruto/1.png',
          'assets/naruto/2.png',
          'assets/naruto/2.1.png',
          'assets/naruto/2.3.png',
          'assets/naruto/3.png',
          'assets/naruto/3.5.png',
          'assets/naruto/4.png',
          'assets/naruto/5.png',
          'assets/naruto/5.5.png',
          'assets/naruto/5.6.png'
        ],
        alt: 'Play Naruto Runner',
        speechBubble: "Click me, dattebayo!",
        clickAction: 'openNarutoGame'
      }
    },

    {
      id: 'stack-brand',
      type: 'work-stack',
      x: 2920,
      y: 1880,
      width: 300,
      height: 390,
      depth: 3,
      rotation: 3,
      data: {
        stackName: 'Recent Work',
        stackType: 'brand',
        categoryTags: ['SEO', 'Content Writing', 'Link Building'],
        cards: [
          { title: 'Sooftware', color: '#F8C614', thumb: 'images/14.png', desc: 'Software Solutions — 2026', link: 'https://www.sooftware.com/' },
          { title: 'DAWG Project', color: '#F37B75', thumb: 'images/15.png', desc: 'Web Gateway — 2026', link: 'https://dawg-project.vercel.app/' },
          { title: 'Enhanced Med Clinics', color: '#6CC2EA', thumb: 'images/16.png', desc: 'Medical Services — 2026', link: 'https://www.enhancedmedclinics.com/' }
        ]
      }
    },
    {
      id: 'stack-packaging',
      type: 'work-stack',
      x: 1620,
      y: 2050,
      width: 300,
      height: 390,
      depth: 3,
      rotation: -1,
      data: {
        stackName: 'Featured Works',
        stackType: 'packaging',
        categoryTags: ['SEO', 'Content', 'Coding'],
        cards: [
          { title: 'flstudiox.com', color: '#F37B75', thumb: 'images/11.png', desc: 'FL Studio X — Web solutions' },
          { title: 'tmsimregistrationph.net', color: '#A0D4A6', thumb: 'images/12.png', desc: 'TM SIM Registration — Helper' },
          { title: 'athenasols.com', color: '#F8C614', thumb: 'images/13.png', desc: 'Athena Sols — Professional design' },
        ]
      }
    },

    // ─── ABOUT & CONTACT INFO CARDS ───
    {
      id: 'about',
      type: 'info-card',
      x: 2050,
      y: 1750, // Moved higher from 1900
      width: 320,
      height: 420,
      depth: 3,
      rotation: -2,
      data: {
        variant: 'about',
        title: 'Hey, I\'m Mehmood',
        content: 'Get to know me →',
        photo: 'images/9.jpg'
      }
    },
    {
      id: 'contact',
      type: 'info-card',
      x: 2720, // Moved slightly left from 2800
      y: 1500, // Moved higher from 1650
      width: 280,
      height: 280,
      depth: 3,
      rotation: 2,
      data: {
        variant: 'contact',
        title: "Let's Talk",
        content: "Good work starts with good conversations.",
        email: 'mehmodclassic@gmail.com',
        cta: 'Say hello',
        icon: '→'
      }
    },
  ],

  // ── Brand project data for grid + case study ──
  brandProjects: [
    {
      id: 'presales',
      title: 'PreSales Collective',
      subtitle: 'Branding, illustration, and web design for PreSales Collective — the world\'s largest community for presales professionals. A cohesive visual system built to serve 50,000+ members worldwide.',
      category: 'Brand Identity Design',
      industry: 'Professional Community',
      year: '2025',
      director: 'Mehmood Ahmed',
      thumb: 'assets/Branding Case Studies/Presales Collective/Thumbnail.png',
      heroImage: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-01.png',
      toc: ['The Challenge', 'Process', 'Outcome'],
      sections: [
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-02.png', caption: 'The refined PSC monogram — professional authority with approachable warmth.' },
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-03.png' },
        { type: 'text', heading: 'The Challenge', body: '<p>PreSales Collective had outgrown its original identity. With 50,000+ members across the globe, the brand needed a visual system that could scale across events, digital content, merchandise, and a content-heavy website.</p><h4>Scalability requirements</h4><p>The identity needed to work from conference stage backdrops to social media thumbnails, maintaining consistency across hundreds of content pieces per month.</p>' },
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-04.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-05.png' },
        { type: 'text', heading: 'Process', body: '<p>Custom illustrations and a refined typographic system anchor the brand. Soft gradients and a lavender palette set the tone — professional yet approachable.</p><h4>Design methodology</h4><ol><li>Brand strategy & positioning research</li><li>Visual identity exploration & concepts</li><li>Custom illustration system development</li><li>Typography & color palette design</li><li>Website infrastructure & content templates</li></ol>' },
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-06.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-08.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-09.png' },
        { type: 'text', heading: 'Outcome', body: '<p>A scalable identity system with custom illustrations, type guidelines, and a content-forward website infrastructure — designed to serve a global community and grow with it.</p><p>The new brand increased member engagement and gave the community a visual identity that matched its industry authority.</p>' },
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-10.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-12.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Presales Collective/Identity Concept 2-13.png' },
      ]
    },
    {
      id: 'operators',
      title: 'Operators',
      subtitle: 'Operators is a premier platform empowering strategic operations professionals — Chiefs of Staff, BizOps leaders, and more — by connecting them with curated communities and expert resources.',
      category: 'Brand Identity Design',
      industry: 'Tech Community',
      year: '2025',
      director: 'Mehmood Ahmed',
      thumb: 'assets/Branding Case Studies/operators/Thumbnail.png',
      heroImage: 'assets/Branding Case Studies/operators/Behance-01.png',
      toc: ['The Challenge', 'Process', 'Outcome'],
      sections: [
        { type: 'image', src: 'assets/Branding Case Studies/operators/Behance-02.png', caption: 'Logo construction — the cross-shaped mark built on a precise grid system.' },
        { type: 'image', src: 'assets/Branding Case Studies/operators/Behance-03.png' },
        { type: 'text', heading: 'The Challenge', body: '<p>Operators needed an identity that could stand alongside the biggest names in tech while feeling grassroots and genuine. The mark needed to signal precision, collaboration, and belonging.</p><h4>Community-first branding</h4><p>Unlike corporate brands, community identities need to feel ownable by members — something they\'re proud to wear and share.</p>' },
        { type: 'image', src: 'assets/Branding Case Studies/operators/Behance-04.png' },
        { type: 'image', src: 'assets/Branding Case Studies/operators/Behance-05.png' },
        { type: 'text', heading: 'Process', body: '<p>The cross-shaped mark suggests precision and collaboration. A dark palette with a neon yellow accent gives the brand an unmistakable presence.</p><h4>Design methodology</h4><ol><li>Community member interviews & surveys</li><li>Visual audit of tech community brands</li><li>Logo exploration & grid-based construction</li><li>Color system & dark mode-first approach</li><li>Brand guidelines & merchandise templates</li></ol>' },
        { type: 'image', src: 'assets/Branding Case Studies/operators/Behance-06.png' },
        { type: 'image', src: 'assets/Branding Case Studies/operators/Behance-07.png' },
        { type: 'text', heading: 'Outcome', body: '<p>A tight identity system that works across digital platforms, event materials, and community merchandise — building recognition for a fast-growing tech network.</p><p>The bold, minimal mark became instantly recognizable in the tech community space.</p>' },
        { type: 'image', src: 'assets/Branding Case Studies/operators/Behance-10.png' },
      ]
    },
    {
      id: 'miitra',
      title: 'Miitra',
      subtitle: 'Miitra is a lightweight customer data platform that aims to revolutionize the way community managers help their communities interact, collaborate, and thrive.',
      category: 'Brand Identity Design',
      industry: 'SaaS / Community Tech',
      year: '2024',
      director: 'Mehmood Ahmed',
      thumb: 'assets/Branding Case Studies/Miitra/Thumbnail.png',
      heroImage: 'assets/Branding Case Studies/Miitra/Behance-01.png',
      toc: ['The Challenge', 'Process', 'Outcome'],
      sections: [
        { type: 'image', src: 'assets/Branding Case Studies/Miitra/Behance-02.png', caption: 'Brand pillars — maximize engagement, leave no member behind, personalized at scale.' },
        { type: 'text', heading: 'The Challenge', body: '<p>Miitra needed to stand apart in the crowded community-management space. The brand had to communicate data intelligence and human connection simultaneously — technical enough for product teams, warm enough for community managers.</p><h4>Market positioning</h4><p>With Slack communities growing rapidly, Miitra needed a visual identity that signaled both analytical rigor and genuine community care.</p>' },
        { type: 'image', src: 'assets/Branding Case Studies/Miitra/Behance-03.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Miitra/Behance-04.png' },
        { type: 'text', heading: 'Process', body: '<p>The custom "M" mark abstracts growth and connection — two pillars of community building. A deep green palette with mint accents creates a sophisticated tech feel without being cold.</p><h4>Design methodology</h4><ol><li>Community research & stakeholder interviews</li><li>Visual identity exploration & concept development</li><li>Logo design & typography selection</li><li>Color palette & illustration system</li><li>Brand guidelines & digital applications</li></ol>' },
        { type: 'image', src: 'assets/Branding Case Studies/Miitra/Behance-05.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Miitra/Behance-07.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Miitra/Behance-08.png' },
        { type: 'text', heading: 'Outcome', body: '<p>A complete identity system spanning web, mobile, marketing collateral, and custom illustrations — designed to scale as the platform grows from startup to industry standard.</p><p>The custom illustration style became the brand\'s most distinctive asset, creating a recognizable visual language across all touchpoints.</p>' },
        { type: 'image', src: 'assets/Branding Case Studies/Miitra/01_new_Macbook-Pro-03-Standard-Mockup.png', caption: 'The final brand identity system in context.' },
      ]
    },
    {
      id: 'mycelium',
      title: 'Mycelium India',
      subtitle: 'Mycelium India is a leading biotech company harnessing the power of mycelium for health and sustainability — nutraceuticals and eco-friendly packaging solutions for a better future.',
      category: 'Brand Identity Design',
      industry: 'Biotech / Agriculture',
      year: '2023',
      director: 'Mehmood Ahmed',
      thumb: 'assets/Branding Case Studies/Mycelium India/Thumbnail.png',
      heroImage: 'assets/Branding Case Studies/Mycelium India/Behance-01.png',
      toc: ['The Challenge', 'Process', 'Outcome'],
      sections: [
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-02.png', caption: 'Logomark and logo with wordmark — the flowing M references mycelium networks.' },
        { type: 'text', heading: 'The Challenge', body: '<p>Mycelium India is pioneering fungi-based solutions for agriculture and sustainability. The existing brand didn\'t reflect their scientific credibility or their mission to bring fungi innovation mainstream.</p><h4>Brand perception gap</h4><p>The company needed to be taken seriously by investors and scientists while remaining approachable for farmers and consumers.</p>' },
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-03.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-04.png' },
        { type: 'text', heading: 'Process', body: '<p>The flowing "M" mark references mycelium networks — organic, interconnected, alive. We explored multiple color directions before landing on a rich teal palette that grounds the brand in nature.</p><h4>Design methodology</h4><ol><li>Industry research & competitive analysis</li><li>Brand strategy & positioning workshops</li><li>Logo design exploring organic forms</li><li>Color & typography system development</li><li>Comprehensive brand guidelines</li></ol>' },
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-05.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-08.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-09.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-10.png' },
        { type: 'text', heading: 'Outcome', body: '<p>The rebrand positioned Mycelium India as a credible, forward-thinking biotech company. The visual language earns trust from both scientists and investors while celebrating the beauty of fungal networks.</p><p>The identity system now works across research presentations, product packaging, and digital platforms.</p>' },
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-11.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-14.png' },
        { type: 'image', src: 'assets/Branding Case Studies/Mycelium India/Behance-15.png' },
      ]
    }
  ],

  brandProjects: [
    {
      id: 'sooftware',
      title: 'Sooftware',
      subtitle: 'Software solutions and reviews platform.',
      category: 'Recent Work',
      industry: 'Software',
      year: '2026',
      director: 'Mehmood Ahmed',
      thumb: 'images/14.png',
      heroImage: 'images/14.png',
      link: 'https://www.sooftware.com/',
      tags: ['SEO', 'Content Writing', 'Link Building'],
      color: '#F8C614',
      toc: [],
      sections: []
    },
    {
      id: 'dawg',
      title: 'DAWG Project',
      subtitle: 'Dynamic and accessible web gateway.',
      category: 'Recent Work',
      industry: 'Technology',
      year: '2026',
      director: 'Mehmood Ahmed',
      thumb: 'images/15.png',
      heroImage: 'images/15.png',
      link: 'https://dawg-project.vercel.app/',
      tags: ['SEO', 'Content Writing', 'Link Building'],
      color: '#F37B75',
      toc: [],
      sections: []
    },
    {
      id: 'enhancedmed',
      title: 'Enhanced Med Clinics',
      subtitle: 'Expert medical care and aesthetic treatments.',
      category: 'Recent Work',
      industry: 'Healthcare',
      year: '2026',
      director: 'Mehmood Ahmed',
      thumb: 'images/16.png',
      heroImage: 'images/16.png',
      link: 'https://www.enhancedmedclinics.com/',
      tags: ['SEO', 'Content Writing', 'Link Building'],
      color: '#6CC2EA',
      toc: [],
      sections: []
    }
  ],

  // ── Packaging projects for slider + case study ──
  packagingProjects: [
    {
      id: 'flstudiox',
      title: 'flstudiox.com',
      subtitle: 'Web development and SEO optimizer platform.',
      category: 'Featured Work',
      industry: 'Technology',
      year: '2026',
      director: 'Mehmood Ahmed',
      thumb: 'images/11.png',
      heroImage: 'images/11.png',
      link: 'https://flstudiox.com/',
      tags: ['On-Page SEO', 'Technical SEO', 'Content Writing'],
      color: '#F37B75',
      toc: [],
      sections: []
    },
    {
      id: 'tmsim',
      title: 'tmsimregistrationph.net',
      subtitle: 'Convenient SIM registration platform helper.',
      category: 'Featured Work',
      industry: 'Public Services',
      year: '2026',
      director: 'Mehmood Ahmed',
      thumb: 'images/12.png',
      heroImage: 'images/12.png',
      link: 'https://tmsimregistrationph.net/',
      tags: ['Content Writing', 'WordPress work', 'Link Building'],
      color: '#A0D4A6',
      toc: [],
      sections: []
    },
    {
      id: 'athenasols',
      title: 'athenasols.com',
      subtitle: 'Creative digital solutions and branding agency.',
      category: 'Featured Work',
      industry: 'Digital Agency',
      year: '2026',
      director: 'Mehmood Ahmed',
      thumb: 'images/13.png',
      heroImage: 'images/13.png',
      link: 'https://athenasols.com/',
      tags: ['Frontend Development', 'Backend Development', 'SEO optimize'],
      color: '#F8C614',
      toc: [],
      sections: []
    }
  ],

  // ── Legacy project page content (kept for any remaining references) ──
  projects: {},

  // ── Web projects for slider ──
  webProjects: [
    { id: 'web-kindred', title: 'Kindred Web Studio', url: 'https://kindredwebstudio.com', tags: ['Web Design', 'Development'], color: '#6CC2EA', screenshot: 'assets/screenshots/kindred.png?v=5' },
    { id: 'web-sylva', title: 'Sylva', url: 'https://withsylva.com', tags: ['Web Design', 'Development'], color: '#EA89B9', screenshot: 'assets/screenshots/sylva.png?v=3' },
    { id: 'web-operators', title: 'Operators', url: 'https://joinoperators.com', tags: ['Web Design', 'Development'], color: '#A0D4A6', screenshot: 'assets/screenshots/operators.png?v=3' },
    { id: 'web-presales', title: 'PreSales Collective', url: 'https://presalescollective.com', tags: ['Web Design', 'Development', 'Brand Refresh'], color: '#F8C614', screenshot: 'assets/screenshots/presales.png?v=3' },
    { id: 'web-closedloop', title: 'Closed Loop Center', url: 'https://closedloopcenter.com', tags: ['Web Design', 'UX Strategy'], color: '#F37B75', screenshot: 'assets/screenshots/closedloop.png?v=3' },
  ],

  about: {
    heading: 'My story',
    bio: "I started in science, studying food and systems — learning how structure, detail, and precision shape outcomes. But over time, I found myself drawn to something more dynamic: the digital space, where ideas move faster and impact is immediate. I moved into content writing and SEO, learning how words, structure, and strategy can turn invisible websites into visible businesses. From there, web development became a natural extension — not just writing for the web, but building it, shaping it, optimizing it. Now I work at the intersection of content, search, and web performance — creating digital experiences that don’t just look good, but rank, load fast, and convert.",
    philosophy: "I believe the best work happens when strategy meets execution. I focus on the details most people overlook but every user feels — page speed, structure, search intent, and clarity.",
    aiThesis: "I use tools, data, and AI as part of the process — but the thinking, the decisions, and the direction are always intentional. That’s where the real value is.",
    skills: ['SEO Strategy', 'Content & Blogging', 'WordPress Development', 'On-Page Optimization', 'Performance & Core Web Vitals', 'AI-Assisted Workflows']
  },

  contact: {
    statement: "Good work comes from good conversations.",
    email: 'mehmodclassic@gmail.com',
    social: [
      { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/mehmood-ahmed-meds-33a0443ab/' }
    ]
  }
};
