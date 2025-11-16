
import React from 'react';
import type { PageData } from './types';
import { CodeIcon, LayersIcon, ZapIcon, GlobeLockIcon, SearchIcon, CpuIcon, WorkflowIcon, ClockIcon, ShieldCheckIcon, RadarIcon, ArrowRightIcon, CheckCircleIcon, XCircleIcon, GaugeIcon } from './components/IconComponents';

export const PAGES_DATA: PageData[] = [
  // 0: GeoHub AI Suite (Hub Page)
  {
    id: 0,
    slug: 'geohub-ai-suite',
    name: 'GeoHub AI Suite',
    isHub: true,
    hero: {
      title: "GeoHub AI Suite: Edge Fusion for Instant Anomalies",
      subtitle: "Sub-10cm drone-sat blends in 30 min—50% cheaper than BlackSky for SMBs.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(CodeIcon), text: "No-Code Dash" },
        { icon: React.createElement(ZapIcon), text: "YOLO Open ML" },
        { icon: React.createElement(LayersIcon), text: "Supply Chain Wins" }
      ],
      ctas: [
        { text: "Build Dashboard", type: "primary", link: "#" },
        { text: "Anomaly Demo", type: "secondary", link: "#" }
      ],
      backgroundStyle: "Drone-Sat Parallax",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')]"
    },
    productGrid: {
      title: "Explore the Geospatial Counters Suite",
      products: [
        { name: "Dynamic Imagery Access", slug: "dynamic-imagery-access", description: "On-Demand Insights API." },
        { name: "Orbital Insights Module", slug: "orbital-insights-module", description: "Hybrid Space Alerts." },
        { name: "Data Fusion Portal", slug: "data-fusion-portal", description: "Secure, Open Geospatial Hub." },
        { name: "Smart Search Engine", slug: "smart-search-engine", description: "LLM for Effortless Discovery." },
        { name: "Edge ML Toolkit", slug: "edge-ml-toolkit", description: "Self-Service Geospatial AI." },
        { name: "Insights Ecosystem", slug: "insights-ecosystem", description: "Modular Hyperspectral SaaS." },
        { name: "Persistent Monitor", slug: "persistent-monitor", description: "Intraday Global AI Watch." },
        { name: "Real-Time Sentinel", slug: "real-time-sentinel", description: "Ethical Edge AI Onboard." },
        { name: "RadarEye Fusion", slug: "radareye-fusion", description: "All-Weather SAR Hybrids." }
      ]
    },
    features: {
      title: "Core Features",
      grid: [
        // FIX: Replaced JSX with React.createElement
        { title: "Fusion Engine", description: "Visually toggle between drone, satellite, and fused data layers.", visual: React.createElement('img', { src: "https://picsum.photos/400/300?random=1", className: "rounded-lg mt-4", alt: "Fusion Engine" }) },
        { title: "Anomaly Builder", description: "Use YOLOv8 to build and train custom anomaly detection models with ease.", visual: React.createElement('img', { src: "https://picsum.photos/400/300?random=2", className: "rounded-lg mt-4", alt: "Anomaly Builder" }) },
        { title: "Custom Alerts", description: "A drag-and-drop UI to configure alerts for any event, delivered anywhere.", visual: React.createElement('img', { src: "https://picsum.photos/400/300?random=3", className: "rounded-lg mt-4", alt: "Custom Alerts" }) }
      ]
    },
    competitiveEdge: {
      type: 'table',
      title: "Competitive Edge: vs. BlackSky",
      description: "Faster SMB Adoption through superior performance and open standards.",
      data: [
        { feature: 'Latency', us: '30 min', them: '1-2 hours', win: true },
        { feature: 'Cost', us: '50% Lower', them: 'Standard Rates', win: true },
        { feature: 'Openness', us: 'GitHub / Open ML', them: 'Proprietary', win: true }
      ]
    },
    useCases: {
      title: "Real-World Applications",
      type: 'carousel',
      items: [
        { title: 'Supply Chains', description: 'Track container movement and port congestion in near real-time.' },
        { title: 'Agriculture', description: 'Receive automated alerts for crop health and irrigation needs.' },
        { title: 'Urban Planning', description: 'Monitor urban development and infrastructure changes.' },
        { title: 'Code Integration', description: 'Embed geospatial intelligence directly into your Python applications.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Inputs", content: "Sentinel, Commercial Satellites, Custom Drone Feeds." },
        { title: "Models", content: "YOLOv8, Custom PyTorch/TensorFlow models." },
        { title: "Pricing", content: "$0.02/query with a generous free tier for SMBs." }
      ]
    },
    ctaFooter: {
      text: "Ready to fuse your world?",
      linkText: "Start Trial for SMBs",
      link: "#"
    }
  },
  // 1: Dynamic Imagery Access
  {
    id: 1,
    slug: 'dynamic-imagery-access',
    name: 'Dynamic Imagery Access',
    hero: {
      title: "Dynamic Imagery Access: On-Demand Insights API",
      subtitle: "STAC multi-source at $0.05/km²—predictive vs. BlackSky subs.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(ZapIcon), text: "Free Sentinel" },
        { icon: React.createElement(ClockIcon), text: "Proactive Alerts" },
        { icon: React.createElement(GlobeLockIcon), text: "No Lock-In" }
      ],
      ctas: [
        { text: "Query Builder", type: "primary", link: "#" },
        { text: "Crisis Video", type: "secondary", link: "#" }
      ],
      backgroundStyle: "GIF Pull Animation",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=1')]"
    },
    features: {
      title: "API-First Features",
      grid: [
        // FIX: Replaced JSX with React.createElement
        { title: "API Endpoints", description: "Clean, well-documented endpoints. Includes code snippets for quick integration.", visual: React.createElement('pre', { className: "bg-brand-secondary p-2 rounded text-sm mt-2 text-brand-cyan" }, React.createElement('code', null, '/api/v1/query?area=...')) },
        { title: "Ingestion Preview", description: "Visualize data sources on an interactive map before you query.", visual: React.createElement('img', { src: "https://picsum.photos/400/300?random=4", className: "rounded-lg mt-4", alt: "Ingestion Preview" }) },
        { title: "Pricing Calculator", description: "Interactive widget to estimate costs based on area and frequency.", visual: React.createElement('div', { className: "bg-brand-secondary p-4 rounded-lg mt-2 text-center text-xl font-bold" }, '$0.05 / km²') }
      ]
    },
    competitiveEdge: {
      type: 'timeline',
      title: "Shift from Subscriptions to Pay-Per-Insight",
      description: "Our model offers significant cost savings and added ML capabilities over traditional subscriptions.",
      data: [
        { step: 1, title: 'Traditional Subs', description: 'High fixed costs, locked-in.' },
        { step: 2, title: 'Pay-Per-Query', description: 'Flexible, low-cost model. You only pay for what you use.' },
        { step: 3, title: 'Added ML Analytics', description: 'Unlock deeper insights with our built-in machine learning tools.' }
      ]
    },
    useCases: {
      title: "Industry Use Cases",
      type: 'tabs',
      items: [
        { title: 'Security', description: 'Monitor critical infrastructure and borders with on-demand imagery.' },
        { title: 'Renewables', description: 'Conduct site surveys for wind and solar farms efficiently.' },
        { title: 'Disasters', description: 'Assess damage and coordinate response efforts after natural disasters.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Formats", content: "GeoTIFF, COG, PNG, JPEG." },
        { title: "Limits", content: "10,000 queries/day on the free tier." },
        { title: "Engine", content: "Custom-built STAC-compliant ingestion and processing engine." }
      ]
    },
    ctaFooter: {
      text: "Start querying the globe.",
      linkText: "Get API Key",
      link: "#"
    }
  },
  // 2: Orbital Insights Module
  {
    id: 2,
    slug: 'orbital-insights-module',
    name: 'Orbital Insights Module',
    hero: {
      title: "Orbital Insights Module: Hybrid Space Alerts",
      subtitle: "Open SDA fusion—lower costs than BlackSky for agencies.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(LayersIcon), text: "HEO Partners" },
        { icon: React.createElement(ZapIcon), text: "Auto Alerts" },
        { icon: React.createElement(CodeIcon), text: "Entry Pricing" }
      ],
      ctas: [
        { text: "Sim Alerts", type: "primary", link: "#" },
        { text: "Space Demo", type: "secondary", link: "#" }
      ],
      backgroundStyle: "Orbital Track Video",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=2')]"
    },
    features: {
      title: "Core Features",
      grid: [
        { title: "Path Visualization", description: "Interactive 3D globe to visualize satellite paths and potential conjunctions." },
        { title: "Notification Dashboard", description: "A unified dashboard for all space-related alerts and notifications." },
        { title: "Partnership Carousel", description: "Showcasing our growing network of HEO and LEO data partners." }
      ]
    },
    competitiveEdge: {
      type: 'barchart',
      title: "Democratizing Space Domain Awareness",
      description: "We make critical space alerts accessible to emerging users by drastically reducing costs.",
      data: {
        labels: ['BlackSky', 'GeoHub'],
        datasets: [{ label: 'Cost per Alert ($)', values: [1, 0.10] }]
      }
    },
    useCases: {
      title: "Applications",
      type: 'stack',
      items: [
        { title: 'Agencies', description: 'Track space debris and prevent collisions.' },
        { title: 'Defense', description: 'Monitor adversary satellites and space assets.' },
        { title: 'Research', description: 'Run simulations and analyze orbital mechanics.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Sources", content: "QSV Proprietary data + Public TLEs." },
        { title: "Thresholds", content: "User-configurable alert thresholds for conjunctions." },
        { title: "Pricing", content: "Free basic access, with premium tiers for advanced features." }
      ]
    },
    ctaFooter: {
      text: "Interested in a partnership?",
      linkText: "Partnership Form",
      link: "#"
    }
  },
  // 3: Data Fusion Portal
  {
    id: 3,
    slug: 'data-fusion-portal',
    name: 'Data Fusion Portal',
    hero: {
      title: "Data Fusion Portal: Secure, Open Geospatial Hub",
      subtitle: "GDPR serverless—40% NGO savings vs. Vantor.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(LayersIcon), text: "COG Support" },
        { icon: React.createElement(ZapIcon), text: "Free Tiers" },
        { icon: React.createElement(GlobeLockIcon), text: "No Prop Lock" }
      ],
      ctas: [
        { text: "Upload Secure", type: "primary", link: "#" },
        { text: "Fusion Demo", type: "secondary", link: "#" }
      ],
      backgroundStyle: "Flow Diagram Anim",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=3')]"
    },
    features: {
      title: "Portal Features",
      grid: [
        { title: "Streaming UI", description: "Real-time data streaming and processing interface." },
        { title: "Format Converter", description: "On-the-fly conversion between popular geospatial formats." },
        { title: "Access Matrix", description: "Granular, role-based access control for your data." }
      ]
    },
    competitiveEdge: {
      type: 'pros_cons',
      title: "Open vs. Closed: GeoHub vs. Vantor",
      description: "Our open approach provides flexibility and avoids vendor lock-in.",
      data: {
        us: { title: 'GeoHub (QSV)', pros: ['Open Standards', 'No Lock-In', 'Community Support'] },
        them: { title: 'Vantor', cons: ['Proprietary Formats', 'Vendor Lock-In', 'High Costs'] }
      }
    },
    useCases: {
      title: "Diverse Applications",
      type: 'carousel',
      items: [
        { title: 'NGOs', description: 'Humanitarian mapping and crisis response.' },
        { title: 'Enterprise', description: '3D modeling and asset management.' },
        { title: 'Researchers', description: 'Elevation studies and climate modeling.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Cloud", content: "Multi-cloud support (AWS, GCP, Azure)." },
        { title: "Security", content: "OAuth 2.0, end-to-end encryption." },
        { title: "Limits", content: "Unlimited free storage for public data." }
      ]
    },
    ctaFooter: {
      text: "Secure your geospatial data.",
      linkText: "Login",
      link: "#"
    }
  },
  // 4: Smart Search Engine
  {
    id: 4,
    slug: 'smart-search-engine',
    name: 'Smart Search Engine',
    hero: {
      title: "Smart Search Engine: LLM for Effortless Discovery",
      subtitle: "2x faster NL queries vs. Vantor—'Mumbai changes' in secs.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(LayersIcon), text: "GIS Previews" },
        { icon: React.createElement(ZapIcon), text: "Non-Expert" },
        { icon: React.createElement(GlobeLockIcon), text: "10+ Langs" }
      ],
      ctas: [
        { text: "Search Live", type: "primary", link: "#" },
        { text: "Query Examples", type: "secondary", link: "#" }
      ],
      backgroundStyle: "Live Search Bar",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=4')]"
    },
    features: {
      title: "Search Features",
      grid: [
        { title: "NL Inputs/Outputs", description: "Ask questions in plain language and get clear, concise answers." },
        { title: "Thumbnail Generation", description: "Instant map thumbnails for search results." },
        { title: "Faceted Filters", description: "Powerful filtering options to refine your search." }
      ]
    },
    competitiveEdge: {
      type: 'speedometer',
      title: "Speed and Usability",
      description: "Find what you need in seconds, not minutes.",
      data: {
        us: { label: 'GeoHub', value: 5, unit: 's' },
        them: { label: 'Vantor', value: 10, unit: 's' }
      }
    },
    useCases: {
      title: "Example Walkthroughs",
      type: 'walkthroughs',
      items: [
        { title: 'Ports', description: 'Detect new vessel arrivals and departures.' },
        { title: 'Cities', description: 'Track urban growth and infrastructure trends.' },
        { title: 'Environment', description: 'Monitor deforestation and land use change.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Backend", content: "Proprietary LLM combined with a powerful GIS engine." },
        { title: "Languages", content: "Support for 10+ languages and growing." },
        { title: "Pricing", content: "100 free queries per day." }
      ]
    },
    ctaFooter: {
      text: "Ready to search smarter?",
      linkText: "API Docs",
      link: "#"
    }
  },
  // 5: Edge ML Toolkit
  {
    id: 5,
    slug: 'edge-ml-toolkit',
    name: 'Edge ML Toolkit',
    hero: {
      title: "Edge ML Toolkit: Self-Service Geospatial AI",
      subtitle: "Explainable PyTorch at half Vantor price—mining focus.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(CpuIcon), text: "SHAP AI" },
        { icon: React.createElement(LayersIcon), text: "AR/VR" },
        { icon: "Pipelines", text: "Open Pipelines" }
      ],
      ctas: [
        { text: "Build Model", type: "primary", link: "#" },
        { text: "Mineral Demo", type: "secondary", link: "#" }
      ],
      backgroundStyle: "3D Model Spin",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=5')]"
    },
    features: {
      title: "Toolkit Features",
      grid: [
        { title: "No-Code Flow", description: "Build and train ML models with a drag-and-drop interface." },
        { title: "Detection Outputs", description: "Visualize model outputs and performance metrics." },
        { title: "3D Tools", description: "Integrate with AR/VR for immersive 3D analysis." }
      ]
    },
    competitiveEdge: {
      type: 'price_icons',
      title: "Tailored for Mining at Half the Price",
      description: "",
      data: {
        us: { price: '$50/mo', label: 'GeoHub' },
        them: { price: '$100/mo', label: 'Vantor' }
      }
    },
    useCases: {
      title: "Industry Applications",
      type: 'tabs',
      items: [
        { title: 'Mining', description: 'Identify ore deposits and optimize extraction.' },
        { title: 'Urban Planning', description: 'Analyze urban heat islands and green spaces.' },
        { title: 'Maritime', description: 'Track vessels and detect illegal fishing.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Frameworks", content: "PyTorch, TensorFlow." },
        { title: "Deployment", content: "Edge devices, on-premise servers, cloud." },
        { title: "Cost", content: "Freemium model with paid tiers for advanced features." }
      ]
    },
    ctaFooter: {
      text: "Build your own geospatial AI.",
      linkText: "Download Pack",
      link: "#"
    }
  },
  // 6: Insights Ecosystem
  {
    id: 6,
    slug: 'insights-ecosystem',
    name: 'Insights Ecosystem',
    hero: {
      title: "Insights Ecosystem: Modular Hyperspectral SaaS",
      subtitle: "Freemium SDKs vs. Planet—open for all.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(CodeIcon), text: "No-Code" },
        { icon: React.createElement(CodeIcon), text: "Python/Rust" },
        { icon: React.createElement(CpuIcon), text: "Tanager Edge" }
      ],
      ctas: [
        { text: "Edit Workflow", type: "primary", link: "#" },
        { text: "Hyperspectral Viz", type: "secondary", link: "#" }
      ],
      backgroundStyle: "Workflow Diagram",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=6')]"
    },
    features: {
      title: "Ecosystem Features",
      grid: [
        { title: "Drag-Drop Editor", description: "Visually construct complex analysis workflows." },
        { title: "SDK Snippets", description: "Integrate with your existing code using Python and Rust SDKs." },
        { title: "Spectral Analysis", description: "Advanced tools for hyperspectral data analysis." }
      ]
    },
    competitiveEdge: {
      type: 'ecosystem_map',
      title: "Open Graph vs. Closed System",
      description: "Our open ecosystem fosters collaboration and rapid innovation.",
      data: {}
    },
    useCases: {
      title: "Key Use Cases",
      type: 'grid',
      items: [
        { title: 'Trends', description: 'Analyze global environmental and economic trends.' },
        { title: 'Disasters', description: 'Assess the impact of natural disasters in detail.' },
        { title: 'Resources', description: 'Identify and manage natural resources.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Integrations", content: "Seamless integration with QGIS, ArcGIS, and other GIS tools." },
        { title: "Depth", content: "Analyze petabyte-scale datasets." },
        { title: "Pricing", content: "Modular pricing with a free tier for all SDKs." }
      ]
    },
    ctaFooter: {
      text: "Join the open insights ecosystem.",
      linkText: "SDK Download",
      link: "#"
    }
  },
  // 7: Persistent Monitor
  {
    id: 7,
    slug: 'persistent-monitor',
    name: 'Persistent Monitor',
    hero: {
      title: "Persistent Monitor: Intraday Global AI Watch",
      subtitle: "3-5m hybrids 30% cheaper than Planet—renewables ready.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(LayersIcon), text: "Drone Boost" },
        { icon: React.createElement(ZapIcon), text: "Trend AI" },
        { icon: React.createElement(SearchIcon), text: "Niche Res" }
      ],
      ctas: [
        { text: "View Time-Series", type: "primary", link: "#" },
        { text: "Site Demo", type: "secondary", link: "#" }
      ],
      backgroundStyle: "Time-Series Stack",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=7')]"
    },
    features: {
      title: "Monitoring Features",
      grid: [
        { title: "Hybrid Res Compare", description: "Compare different resolutions to find the best fit for your needs." },
        { title: "Analytics Chart", description: "Embeddable charts to visualize trends over time." },
        { title: "Savings Calculator", description: "Estimate your savings compared to traditional monitoring solutions." }
      ]
    },
    competitiveEdge: {
      type: 'res_timeline',
      title: "QSV Niche Lead in Hybrid Resolution",
      description: "Delivering the right resolution at the right price.",
      data: {}
    },
    useCases: {
      title: "Industry Applications",
      type: 'carousel',
      items: [
        { title: 'Renewables', description: 'Monitor solar and wind farms for performance and maintenance.' },
        { title: 'Agriculture', description: 'Track crop growth and predict yields.' },
        { title: 'Disasters', description: 'Monitor floodplains and wildfire risk areas.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Resolution", content: "3-5m hybrid resolution." },
        { title: "Frequency", content: "Intraday revisit rates." },
        { title: "Pricing", content: "$0.03/km²." }
      ]
    },
    ctaFooter: {
      text: "Start monitoring your assets.",
      linkText: "Monitor Area",
      link: "#"
    }
  },
  // 8: Real-Time Sentinel
  {
    id: 8,
    slug: 'real-time-sentinel',
    name: 'Real-Time Sentinel',
    hero: {
      title: "Real-Time Sentinel: Ethical Edge AI Onboard",
      subtitle: "TF Lite vs. Planet Owl—EU privacy wins.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(GlobeLockIcon), text: "Multilingual" },
        { icon: React.createElement(ShieldCheckIcon), text: "Privacy First" },
        { icon: React.createElement(CpuIcon), text: "Fleet Ready" }
      ],
      ctas: [
        { text: "Deploy Demo", type: "primary", link: "#" },
        { text: "Alert Video", type: "secondary", link: "#" }
      ],
      backgroundStyle: "Onboard Proc Video",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=8')]"
    },
    features: {
      title: "Sentinel Features",
      grid: [
        { title: "Lite Model", description: "Deploy lightweight ML models on edge devices." },
        { title: "Privacy Dashboard", description: "Monitor and manage data privacy compliance." },
        { title: "Partner Icons", description: "Our ecosystem of drone and satellite hardware partners." }
      ]
    },
    competitiveEdge: {
      type: 'checklist',
      title: "EU Privacy Compliance",
      description: "Our privacy-first approach ensures compliance with GDPR and other regulations.",
      data: [
        { item: 'Data Anonymization', checked: true },
        { item: 'On-Device Processing', checked: true },
        { item: 'GDPR Compliant', checked: true },
        { item: 'No Data Transfer Outside EU', checked: true }
      ]
    },
    useCases: {
      title: "Key Applications",
      type: 'stack',
      items: [
        { title: 'Maritime', description: 'Detect and identify vessels in real-time.' },
        { title: 'Security', description: 'Monitor borders and critical infrastructure.' },
        { title: 'Environment', description: 'Track wildlife and detect poaching.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Framework", content: "TensorFlow Lite." },
        { title: "Alerts", content: "Push notifications, API webhooks." },
        { title: "Pricing", content: "Per-device licensing model." }
      ]
    },
    ctaFooter: {
      text: "Deploy ethical AI to your fleet.",
      linkText: "Fleet Signup",
      link: "#"
    }
  },
  // 9: RadarEye Fusion
  {
    id: 9,
    slug: 'radareye-fusion',
    name: 'RadarEye Fusion',
    hero: {
      title: "RadarEye Fusion: All-Weather SAR Hybrids",
      subtitle: "Sub-20cm upscale vs. ICEYE—$0.04/scan open access.",
      stats: [
        // FIX: Replaced JSX with React.createElement
        { icon: React.createElement(RadarIcon), text: "PolSAR Open" },
        { icon: React.createElement(ClockIcon), text: "15-Min Alerts" },
        { icon: React.createElement(ZapIcon), text: "Disaster Flex" }
      ],
      ctas: [
        { text: "Scan Map", type: "primary", link: "#" },
        { text: "SAR Compare Video", type: "secondary", link: "#" }
      ],
      backgroundStyle: "SAR Overlay Anim",
      backgroundClass: "bg-cover bg-center bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2&random=9')]"
    },
    features: {
      title: "Fusion Features",
      grid: [
        { title: "Hybrid Toggle", description: "Switch between SAR, optical, and fused views." },
        { title: "ISR Dashboard", description: "Monitor changes and anomalies with our ISR dashboard." },
        { title: "Swath Simulator", description: "Simulate SAR swaths to plan data collection." }
      ]
    },
    competitiveEdge: {
      type: 'dual_infographic',
      title: "Superior Resolution and Revisit vs. ICEYE",
      description: "Get higher resolution data, faster, and at a lower cost, without vendor lock-in.",
      data: {
        bars: {
          labels: ['ICEYE', 'RadarEye'],
          datasets: [
            { label: 'Resolution (cm)', values: [25, 20] },
            { label: 'Cost/Scan ($)', values: [0.10, 0.04] }
          ]
        },
        revisit: '2x Faster Revisit Times',
        lockIn: 'No Vendor Lock-In'
      }
    },
    useCases: {
      title: "All-Weather Use Cases",
      type: 'carousel',
      items: [
        { title: 'Maritime', description: 'Track vessels through fog and clouds.' },
        { title: 'Disaster', description: 'Assess damage after hurricanes and floods.' },
        { title: 'Energy', description: 'Monitor pipelines and infrastructure for leaks.' },
        { title: 'Code Fusion', description: 'Fuse SAR and optical data in your Python scripts.' }
      ]
    },
    techSpecs: {
      title: "Technical Specifications",
      type: 'accordion',
      items: [
        { title: "Inputs", content: "Public and commercial SAR data." },
        { title: "Models", content: "PolSARPy+CNN for advanced analysis." },
        { title: "Pricing", content: "5 free scans per day." }
      ]
    },
    ctaFooter: {
      text: "See through the clouds.",
      linkText: "Add-On Form",
      link: "#"
    }
  }
];
