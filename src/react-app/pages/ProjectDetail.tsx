import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, ExternalLink, Github, Calendar, Tag } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  detailedDescription: string;
  image: string;
  tags: string[];
  liveLink: string;
  codeLink: string;
  category: string;
  duration: string;
  challenges: string[];
  outcomes: string[];
  technologies: string[];
}

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "VorniQ – Full Stack ERP SaaS Platform",
      description: "Built an end-to-end, modular ERP platform covering CRM, HRM, Sales & Inventory, Accounting, Access Control, Analytics, and Subscription Management. Architected a fully responsive frontend and developed a scalable serverless backend with secure authentication and Razorpay integration.",
      detailedDescription: "VorniQ represents a comprehensive enterprise resource planning solution designed to streamline business operations across multiple domains. This ambitious project showcases my ability to architect and develop complex, scalable software systems from the ground up.\n\nThe platform features a modular architecture that allows businesses to customize their ERP experience based on their specific needs. Each module is independently developed yet seamlessly integrated, demonstrating advanced software engineering principles and user-centered design.\n\nThe frontend leverages modern React patterns with TypeScript for type safety and maintainability. The responsive design ensures optimal user experience across all devices, from desktop workstations to mobile tablets used on factory floors.\n\nThe backend infrastructure utilizes Cloudflare Workers for edge computing capabilities, ensuring low latency and high availability globally. The database architecture is optimized for multi-tenant scenarios while maintaining data integrity and security.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["React", "TypeScript", "Cloudflare Workers", "D1 SQL", "Razorpay", "Full Stack"],
      liveLink: "#",
      codeLink: "#",
      category: "Solo Project",
      duration: "May 2025 – Present",
      challenges: [
        "Designing a scalable multi-tenant architecture",
        "Implementing secure payment processing with Razorpay",
        "Creating intuitive UX for complex business workflows",
        "Optimizing database queries for large datasets",
        "Ensuring data security and compliance"
      ],
      outcomes: [
        "Fully functional ERP platform with 7 integrated modules",
        "Responsive design supporting all device types",
        "Secure authentication and authorization system",
        "Real-time analytics and reporting capabilities",
        "Scalable serverless architecture"
      ],
      technologies: ["React 19", "TypeScript", "Cloudflare Workers", "D1 SQL Database", "Razorpay API", "Tailwind CSS", "Zod Validation", "Hono Framework"]
    },
    {
      id: 2,
      title: "Real-Time Energy Monitoring Dashboard",
      description: "Engineered a complete IoT-based energy monitoring solution using NodeMCU to track real-time voltage, current, and consumption data. Utilized MQTT protocol for lightweight messaging and developed a responsive web dashboard with live metrics visualization and alert systems.",
      detailedDescription: "This IoT project demonstrates my expertise in connecting physical hardware with digital interfaces to solve real-world energy management challenges. The system provides businesses and homeowners with actionable insights into their energy consumption patterns.\n\nThe hardware component features custom-designed PCB layouts incorporating current transformers, voltage dividers, and the NodeMCU microcontroller. The firmware is optimized for continuous operation with automatic reconnection capabilities and efficient power management.\n\nThe MQTT protocol implementation ensures reliable, low-latency communication between devices and the central dashboard. Message queuing and persistence mechanisms handle network interruptions gracefully.\n\nThe web dashboard presents complex energy data through intuitive visualizations, making it easy for non-technical users to understand their consumption patterns and identify optimization opportunities.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["NodeMCU", "MQTT", "SQL", "IoT", "Real-time Dashboard", "JavaScript"],
      liveLink: "#",
      codeLink: "#",
      category: "IoT Project",
      duration: "Jan 2025 – Apr 2025",
      challenges: [
        "Ensuring accurate sensor calibration for reliable measurements",
        "Implementing robust MQTT communication with auto-reconnection",
        "Creating real-time data visualization with smooth updates",
        "Optimizing power consumption for continuous operation",
        "Designing user-friendly alerts and notification system"
      ],
      outcomes: [
        "Real-time energy monitoring with 99.5% uptime",
        "Interactive dashboard with live data visualization",
        "Automated alert system for unusual consumption patterns",
        "Historical data analysis and trend reporting",
        "Mobile-responsive interface for remote monitoring"
      ],
      technologies: ["NodeMCU ESP8266", "MQTT Protocol", "MySQL Database", "Chart.js", "WebSocket", "Arduino IDE", "Current Transformers", "Voltage Sensors"]
    },
    {
      id: 3,
      title: "4x4 Line Following & Obstacle Avoiding Robot",
      description: "Built a four-wheel autonomous robot programmed to follow a path and avoid dynamic obstacles using IR and ultrasonic sensors. Wrote custom firmware in Embedded C to manage real-time navigation and control logic with complete hardware assembly and field testing.",
      detailedDescription: "This robotics project showcases my ability to integrate mechanical design, electronics, and software programming to create an intelligent autonomous system. The robot demonstrates advanced pathfinding algorithms and real-time decision making.\n\nThe mechanical design features a robust 4-wheel drive system with differential steering capabilities. The chassis is optimized for stability while maintaining agility for quick directional changes. Custom motor driver circuits provide precise speed control and torque management.\n\nThe sensor fusion algorithm combines data from multiple IR sensors and ultrasonic rangefinders to create a comprehensive environmental map. The embedded software implements PID control loops for smooth path following and obstacle avoidance behaviors.\n\nExtensive field testing in various environments validated the robot's ability to navigate complex paths while maintaining safety and efficiency standards.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["Arduino", "IR Sensors", "Ultrasonic Sensors", "Embedded C", "Robotics"],
      liveLink: "#",
      codeLink: "#",
      category: "Robotics Project",
      duration: "Jan 2025 – Apr 2025",
      challenges: [
        "Implementing reliable sensor fusion for environmental mapping",
        "Developing smooth PID control algorithms for path following",
        "Creating robust obstacle detection and avoidance logic",
        "Optimizing battery life for extended operation",
        "Ensuring mechanical stability during high-speed maneuvers"
      ],
      outcomes: [
        "Autonomous navigation with 95% path accuracy",
        "Dynamic obstacle avoidance with zero collisions in testing",
        "Smooth motion control with minimal oscillation",
        "Modular firmware architecture for easy expansion",
        "Successful demonstration in multiple test environments"
      ],
      technologies: ["Arduino Uno", "IR Proximity Sensors", "HC-SR04 Ultrasonic Sensors", "L298N Motor Driver", "Li-Po Battery Pack", "Embedded C Programming", "PID Control Algorithms"]
    },
    {
      id: 4,
      title: "Company Website with Backend Integration",
      description: "Developed a dynamic company website with backend support using PHP and SQL, featuring user-friendly navigation and optimized SEO. Engineered backend logic to securely store user data and manage service requests with full frontend-backend synchronization.",
      detailedDescription: "This full-stack web development project demonstrates my proficiency in creating professional business websites with robust backend functionality. The project emphasizes user experience design while maintaining strong technical architecture.\n\nThe frontend design follows modern web standards with responsive layouts that adapt seamlessly across devices. The user interface prioritizes accessibility and intuitive navigation, ensuring visitors can easily find information and engage with the company's services.\n\nThe PHP backend implements secure user authentication, form processing, and data management systems. Database optimization techniques ensure fast query performance even with large datasets. Input validation and sanitization protect against common security vulnerabilities.\n\nSEO optimization includes semantic HTML structure, meta tag management, and performance optimization techniques that improve search engine rankings and user experience simultaneously.",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["PHP", "SQL", "HTML", "CSS", "JavaScript", "SEO"],
      liveLink: "#",
      codeLink: "#",
      category: "Web Development",
      duration: "May 2025 – Jun 2025",
      challenges: [
        "Implementing secure user authentication and session management",
        "Optimizing database queries for improved performance",
        "Creating responsive design that works across all devices",
        "Implementing comprehensive SEO strategies",
        "Ensuring cross-browser compatibility and accessibility"
      ],
      outcomes: [
        "Fully functional business website with CMS capabilities",
        "Secure user registration and login system",
        "Optimized page load times under 3 seconds",
        "Mobile-responsive design with 100% accessibility score",
        "SEO-optimized content management system"
      ],
      technologies: ["PHP 8", "MySQL Database", "HTML5", "CSS3", "JavaScript ES6", "Bootstrap Framework", "Apache Server", "Google Analytics"]
    },
    {
      id: 5,
      title: "4-Bit Ripple Carry Adder (CMOS Design)",
      description: "Designed and simulated a 4-bit ripple carry adder using CMOS logic in Cadence Virtuoso, focusing on performance metrics like propagation delay and power consumption. Performed schematic creation, layout implementation, and functional verification in VLSI design flow.",
      detailedDescription: "This VLSI design project showcases my expertise in digital circuit design and semiconductor technology. The project follows industry-standard design methodologies and demonstrates deep understanding of CMOS logic principles.\n\nThe schematic design optimizes transistor sizing for balanced performance between speed and power consumption. Each full adder cell is carefully designed to minimize propagation delay while maintaining noise margins and reliability standards.\n\nThe layout phase implements advanced techniques for parasitic extraction and design rule compliance. Metal routing optimization reduces interconnect delays and ensures signal integrity across process variations.\n\nExtensive simulation and verification validate the design across multiple process corners and operating conditions, ensuring robust performance in manufactured silicon.",
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["Cadence Virtuoso", "CMOS", "VLSI Design", "Digital Logic", "EDA Tools"],
      liveLink: "#",
      codeLink: "#",
      category: "VLSI Project",
      duration: "Aug 2024 – Nov 2024",
      challenges: [
        "Optimizing transistor sizing for speed-power tradeoffs",
        "Meeting strict design rule requirements for layout",
        "Minimizing parasitic effects in interconnect routing",
        "Ensuring functionality across process-voltage-temperature variations",
        "Achieving target performance specifications"
      ],
      outcomes: [
        "Functional 4-bit adder with optimized performance metrics",
        "Layout passing all design rule checks",
        "Propagation delay under 2ns at nominal conditions",
        "Power consumption optimized for target applications",
        "Complete verification across multiple operating conditions"
      ],
      technologies: ["Cadence Virtuoso", "CMOS 180nm Technology", "Spectre Simulator", "Layout vs Schematic (LVS)", "Design Rule Check (DRC)", "Parasitic Extraction"]
    },
    {
      id: 6,
      title: "Triple Band Filter Fabrication (RF Circuit Design)",
      description: "Developed and simulated a triple-band microwave filter for RF communication using grounded stepped-impedance resonators (SIRs). Tuned design for minimal insertion loss and optimized return loss to support telecom and radar frequencies.",
      detailedDescription: "This RF engineering project demonstrates my expertise in high-frequency circuit design and electromagnetic simulation. The filter design addresses modern communication system requirements for multi-band operation.\n\nThe stepped-impedance resonator (SIR) topology provides compact size while maintaining excellent filtering characteristics. Advanced electromagnetic simulation techniques validate the design performance and guide optimization processes.\n\nThe filter design process involves complex impedance matching networks and coupling mechanisms. Fabrication considerations include substrate selection, metallization patterns, and packaging effects on performance.\n\nExtensive performance analysis across frequency, temperature, and fabrication tolerances ensures robust operation in real-world applications. The design meets stringent specifications for modern RF communication systems.",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["CST Studio Suite", "RF Design", "Microwave Engineering", "Filter Design"],
      liveLink: "#",
      codeLink: "#",
      category: "RF Engineering",
      duration: "Aug 2024 – Nov 2024",
      challenges: [
        "Achieving precise frequency response across three bands",
        "Minimizing insertion loss while maintaining selectivity",
        "Optimizing physical dimensions for compact implementation",
        "Managing electromagnetic coupling effects",
        "Ensuring fabrication tolerance compatibility"
      ],
      outcomes: [
        "Triple-band filter meeting all specification requirements",
        "Insertion loss under 1dB across all operating bands",
        "Return loss better than 20dB at center frequencies",
        "Compact design suitable for modern communication systems",
        "Validated performance through electromagnetic simulation"
      ],
      technologies: ["CST Studio Suite", "Microstrip Technology", "Stepped Impedance Resonators", "S-Parameter Analysis", "Rogers PCB Substrate", "Vector Network Analyzer"]
    },
    {
      id: 7,
      title: "Virtual Bass Enhancement via Music De-Mixing",
      description: "Created a MATLAB-based audio DSP algorithm to isolate and enhance low-frequency (bass) components from stereo audio tracks. Applied FFT-based de-mixing and spectral reconstruction for rich bass output suitable for multimedia devices.",
      detailedDescription: "This digital signal processing project showcases my expertise in audio engineering and algorithm development. The system addresses the challenge of bass enhancement in consumer audio devices with limited low-frequency response.\n\nThe de-mixing algorithm employs advanced spectral analysis techniques to separate bass components from complex musical arrangements. Machine learning principles guide the separation process for optimal audio quality.\n\nThe enhancement algorithms apply psychoacoustic principles to create virtual bass effects that are perceptually convincing while maintaining computational efficiency. Real-time processing capabilities make the system suitable for embedded applications.\n\nExtensive testing with diverse musical genres validates the algorithm's effectiveness across different audio content types. The system maintains audio quality while significantly improving bass perception.",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["MATLAB", "FFT", "DSP", "Audio Processing", "Signal Processing"],
      liveLink: "#",
      codeLink: "#",
      category: "Signal Processing",
      duration: "Aug 2024 – Nov 2024",
      challenges: [
        "Developing accurate source separation algorithms",
        "Implementing real-time processing with low latency",
        "Maintaining audio quality during enhancement process",
        "Optimizing algorithms for computational efficiency",
        "Creating perceptually convincing virtual bass effects"
      ],
      outcomes: [
        "Effective bass enhancement across diverse music genres",
        "Real-time processing capability with minimal latency",
        "Preserved audio quality with enhanced low-frequency content",
        "MATLAB implementation suitable for further development",
        "Validated performance through subjective listening tests"
      ],
      technologies: ["MATLAB", "Fast Fourier Transform (FFT)", "Short-Time Fourier Transform (STFT)", "Psychoacoustic Modeling", "Digital Filter Design", "Audio Signal Processing"]
    },
    {
      id: 8,
      title: "Educational Website Development",
      description: "Designed and implemented a clean, responsive educational website for students, ensuring clarity, structured content layout, and mobile compatibility. Focused on building a seamless UX through intuitive navigation and interactive elements.",
      detailedDescription: "This educational web development project demonstrates my ability to create user-centered digital learning experiences. The design prioritizes accessibility and usability for diverse student populations.\n\nThe information architecture organizes complex educational content into logical, easy-to-navigate structures. Interactive elements engage students while supporting different learning styles and preferences.\n\nResponsive design principles ensure optimal functionality across devices commonly used in educational settings. Performance optimization techniques minimize loading times even on slower internet connections.\n\nAccessibility features comply with WCAG guidelines, ensuring the platform serves students with diverse abilities and requirements. User testing with actual students validates the design decisions and guides iterative improvements.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["HTML", "CSS", "JavaScript", "Responsive Design", "UX Design"],
      liveLink: "#",
      codeLink: "#",
      category: "Web Design",
      duration: "Jun 2025 – Jul 2025",
      challenges: [
        "Creating intuitive navigation for complex content structures",
        "Ensuring accessibility compliance for diverse student needs",
        "Optimizing performance for various device capabilities",
        "Designing engaging interactive elements that support learning",
        "Implementing responsive design that works across all screen sizes"
      ],
      outcomes: [
        "Fully responsive educational website with intuitive navigation",
        "WCAG 2.1 AA accessibility compliance",
        "Interactive elements that enhance student engagement",
        "Optimized performance with fast loading times",
        "Positive user feedback from student testing groups"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript ES6", "Responsive Web Design", "Web Accessibility Standards", "Performance Optimization", "Cross-browser Testing"]
    },
    {
      id: 9,
      title: "WordPress Business Website",
      description: "Built a professional, client-ready business site using WordPress, leveraging customized themes and plugins for service showcases and lead generation. Optimized for fast loading times, SEO readiness, and future scalability.",
      detailedDescription: "This WordPress development project showcases my ability to create professional business websites using content management systems. The project balances customization with maintainability for long-term client success.\n\nCustom theme development incorporates brand-specific design elements while maintaining WordPress best practices. Plugin integration adds functionality without compromising performance or security.\n\nThe lead generation system includes optimized forms, conversion tracking, and automated workflows that help businesses capture and nurture potential customers effectively.\n\nSEO optimization techniques ensure strong search engine visibility from launch. Performance optimization delivers fast loading times that improve user experience and search rankings simultaneously.",
      image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["WordPress", "Elementor", "SEO Optimization", "Content Management"],
      liveLink: "#",
      codeLink: "#",
      category: "CMS Development",
      duration: "May 2025 – Jul 2025",
      challenges: [
        "Creating custom functionality within WordPress framework",
        "Optimizing site performance with multiple plugins",
        "Implementing effective lead generation and tracking systems",
        "Ensuring mobile responsiveness across all content types",
        "Balancing customization with long-term maintainability"
      ],
      outcomes: [
        "Professional business website with custom branding",
        "Effective lead generation system with conversion tracking",
        "SEO-optimized content structure and technical implementation",
        "Fast loading times under 3 seconds across all pages",
        "Scalable architecture for future growth and expansion"
      ],
      technologies: ["WordPress CMS", "Elementor Page Builder", "Custom PHP Development", "MySQL Database", "Google Analytics", "Yoast SEO", "WooCommerce Integration"]
    },
    {
      id: 10,
      title: "Air Quality Monitor using STM32",
      description: "Co-developed a real-time air quality monitoring system using STM32 and sensors (PM2.5, PM10, CO2, VOC). Programmed microcontroller for accurate data acquisition and built an intuitive user interface with complete hardware-software integration.",
      detailedDescription: "This embedded systems project demonstrates my expertise in environmental monitoring technology and embedded software development. The system provides accurate, real-time air quality data for health and safety applications.\n\nThe STM32 microcontroller implementation features optimized sensor interfacing, data acquisition, and processing algorithms. Low-power design techniques extend battery life for portable applications.\n\nMultiple sensor integration requires careful calibration and data fusion algorithms to provide accurate environmental measurements. The system compensates for sensor drift and environmental factors automatically.\n\nThe user interface presents complex environmental data in easily understood formats. Alert systems notify users of potentially harmful air quality conditions, supporting health and safety decisions.",
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["STM32", "Embedded C", "Environmental Sensors", "Microcontroller"],
      liveLink: "#",
      codeLink: "#",
      category: "Embedded Systems",
      duration: "Nov 2023",
      challenges: [
        "Integrating multiple sensor types with different interfaces",
        "Implementing accurate calibration and compensation algorithms",
        "Designing low-power operation for battery-powered use",
        "Creating intuitive display of complex environmental data",
        "Ensuring measurement accuracy across varying conditions"
      ],
      outcomes: [
        "Real-time air quality monitoring with multiple parameters",
        "Accurate sensor measurements with automatic calibration",
        "Low-power design enabling portable operation",
        "User-friendly interface with clear health indicators",
        "Reliable operation in diverse environmental conditions"
      ],
      technologies: ["STM32 Microcontroller", "PM2.5/PM10 Sensors", "CO2 Sensors", "VOC Sensors", "I2C/SPI Communication", "Embedded C Programming", "Real-time Operating System"]
    },
    {
      id: 11,
      title: "Light Intensity Monitoring System",
      description: "Built an IoT solution to measure and log ambient light intensity using Bolt WiFi module and cloud-based dashboard. Enabled real-time data collection, visualization, and remote monitoring via IoT mobile/web interface.",
      detailedDescription: "This IoT project showcases my ability to create connected environmental monitoring solutions. The system demonstrates integration between edge devices, cloud platforms, and user interfaces for comprehensive data insights.\n\nThe Bolt WiFi module implementation includes optimized sensor interfacing and efficient data transmission protocols. Power management techniques ensure reliable operation in various deployment scenarios.\n\nCloud-based data storage and processing enable historical analysis and trend identification. The system scales easily to support multiple monitoring locations and large datasets.\n\nThe web and mobile interfaces provide real-time data access and visualization tools. Users can monitor conditions remotely and receive alerts when light levels fall outside specified ranges.",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=1200&h=800&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["Bolt IoT", "Cloud Dashboard", "IoT Protocols", "Data Visualization"],
      liveLink: "#",
      codeLink: "#",
      category: "IoT Project",
      duration: "Jun 2023",
      challenges: [
        "Implementing reliable WiFi connectivity and data transmission",
        "Creating scalable cloud-based data storage and processing",
        "Designing intuitive data visualization for various user types",
        "Ensuring system reliability for continuous monitoring",
        "Optimizing power consumption for long-term deployment"
      ],
      outcomes: [
        "Real-time light intensity monitoring with cloud connectivity",
        "Scalable IoT platform supporting multiple monitoring locations",
        "Interactive web dashboard with historical data analysis",
        "Mobile-compatible interface for remote monitoring",
        "Reliable data collection with 99% uptime"
      ],
      technologies: ["Bolt WiFi Module", "Light Intensity Sensors", "Cloud Database", "RESTful APIs", "JavaScript Visualization", "Mobile-responsive Design", "IoT Protocols"]
    }
  ];

  useEffect(() => {
    const projectId = parseInt(id || '0');
    const foundProject = projects.find(p => p.id === projectId);
    setProject(foundProject || null);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h1>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Return to Portfolio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <button
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back to Portfolio</span>
            </button>
            <div className="text-xl font-bold text-gray-900 font-playfair">Kushagra Mehrishiy</div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center space-x-2 text-indigo-200">
                <Tag size={16} />
                <span className="text-sm font-medium">{project.category}</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-playfair leading-tight">
                {project.title}
              </h1>
              <div className="flex items-center space-x-2 text-indigo-200">
                <Calendar size={16} />
                <span>{project.duration}</span>
              </div>
              <p className="text-xl text-indigo-100 leading-relaxed">
                {project.description}
              </p>
              <div className="flex space-x-4">
                <a
                  href={project.liveLink}
                  className="flex items-center space-x-2 px-6 py-3 bg-white text-indigo-600 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
                >
                  <ExternalLink size={18} />
                  <span>View Live</span>
                </a>
                <a
                  href={project.codeLink}
                  className="flex items-center space-x-2 px-6 py-3 border border-white text-white rounded-lg hover:bg-white hover:text-indigo-600 transition-colors font-semibold"
                >
                  <Github size={18} />
                  <span>Source Code</span>
                </a>
              </div>
            </div>
            <div className="relative">
              <img
                src={project.image}
                alt={project.title}
                className="rounded-2xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Project Overview */}
            <section className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-playfair">Project Overview</h2>
              <div className="prose prose-lg text-gray-600 leading-relaxed">
                {project.detailedDescription.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </section>

            {/* Challenges */}
            <section className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-playfair">Challenges & Solutions</h2>
              <div className="space-y-4">
                {project.challenges.map((challenge, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{challenge}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Outcomes */}
            <section className="bg-white rounded-2xl p-8 shadow-lg">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 font-playfair">Key Outcomes</h2>
              <div className="space-y-4">
                {project.outcomes.map((outcome, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{outcome}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Technologies */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Technologies Used</h3>
              <div className="space-y-2">
                {project.technologies.map((tech, index) => (
                  <div key={index} className="px-3 py-2 bg-gray-100 rounded-lg text-sm text-gray-700">
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Skills Demonstrated</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Project Info */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Project Details</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Category</span>
                  <p className="font-medium text-gray-900">{project.category}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Duration</span>
                  <p className="font-medium text-gray-900">{project.duration}</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Explore This Project</h3>
              <div className="space-y-3">
                <a
                  href={project.liveLink}
                  className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
                >
                  <ExternalLink size={18} />
                  <span>View Live Project</span>
                </a>
                <a
                  href={project.codeLink}
                  className="flex items-center justify-center space-x-2 w-full px-4 py-3 border border-indigo-300 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-semibold"
                >
                  <Github size={18} />
                  <span>View Source Code</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-playfair">
            Interested in Working Together?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            I'm always excited to take on new challenges and create impactful solutions. 
            Let's discuss how we can bring your ideas to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/#contact')}
              className="px-8 py-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transform hover:scale-105 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl"
            >
              Get In Touch
            </button>
            <button
              onClick={() => navigate('/')}
              className="px-8 py-4 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-800 hover:text-white transition-all duration-200 font-semibold"
            >
              View All Projects
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
