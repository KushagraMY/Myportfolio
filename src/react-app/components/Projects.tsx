import { ExternalLink, Github } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function Projects() {
  const navigate = useNavigate();
  const projects = [
    {
      id: 1,
      title: "VorniQ – Full Stack ERP SaaS Platform",
      description: "Built an end-to-end, modular ERP platform covering CRM, HRM, Sales & Inventory, Accounting, Access Control, Analytics, and Subscription Management. Architected a fully responsive frontend and developed a scalable serverless backend with secure authentication and Razorpay integration.",
      image: "images/vorniq_frontpage.png",
      tags: ["React", "TypeScript", "Cloudflare Workers", "D1 SQL", "Razorpay", "Full Stack"],
      liveLink: "#",
      codeLink: "#",
      category: "Solo Project",
      duration: "May 2025 – Present"
    },
    {
      id: 2,
      title: "Real-Time Energy Monitoring Dashboard",
      description: "Engineered a complete IoT-based energy monitoring solution using NodeMCU to track real-time voltage, current, and consumption data. Utilized MQTT protocol for lightweight messaging and developed a responsive web dashboard with live metrics visualization and alert systems.",
      image: "images/iot_project_dashboard.png",
      tags: ["NodeMCU", "MQTT", "SQL", "IoT", "Real-time Dashboard", "JavaScript"],
      liveLink: "#",
      codeLink: "#",
      category: "IoT Project",
      duration: "Jan 2025 – Apr 2025"
    },
    {
      id: 3,
      title: "4x4 Line Following & Obstacle Avoiding Robot",
      description: "Built a four-wheel autonomous robot programmed to follow a path and avoid dynamic obstacles using IR and ultrasonic sensors. Wrote custom firmware in Embedded C to manage real-time navigation and control logic with complete hardware assembly and field testing.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["Arduino", "IR Sensors", "Ultrasonic Sensors", "Embedded C", "Robotics"],
      liveLink: "#",
      codeLink: "#",
      category: "Robotics Project",
      duration: "Jan 2025 – Apr 2025"
    },
    {
      id: 4,
      title: "Company Website with Backend Integration",
      description: "Developed a dynamic company website with backend support using PHP and SQL, featuring user-friendly navigation and optimized SEO. Engineered backend logic to securely store user data and manage service requests with full frontend-backend synchronization.",
      image: "images/Screenshot 2025-08-04 150209.png",
      tags: ["PHP", "SQL", "HTML", "CSS", "JavaScript", "SEO"],
      liveLink: "#",
      codeLink: "#",
      category: "Web Development",
      duration: "May 2025 – Jun 2025"
    },
    {
      id: 5,
      title: "4-Bit Ripple Carry Adder (CMOS Design)",
      description: "Designed and simulated a 4-bit ripple carry adder using CMOS logic in Cadence Virtuoso, focusing on performance metrics like propagation delay and power consumption. Performed schematic creation, layout implementation, and functional verification in VLSI design flow.",
      image: "images/vlsi_project_1.jpg",
      tags: ["Cadence Virtuoso", "CMOS", "VLSI Design", "Digital Logic", "EDA Tools"],
      liveLink: "#",
      codeLink: "#",
      category: "VLSI Project",
      duration: "Aug 2024 – Nov 2024"
    },
    {
      id: 6,
      title: "Triple Band Filter Fabrication (RF Circuit Design)",
      description: "Developed and simulated a triple-band microwave filter for RF communication using grounded stepped-impedance resonators (SIRs). Tuned design for minimal insertion loss and optimized return loss to support telecom and radar frequencies.",
      image: "images/cst_project.jpg",
      tags: ["CST Studio Suite", "RF Design", "Microwave Engineering", "Filter Design"],
      liveLink: "#",
      codeLink: "#",
      category: "RF Engineering",
      duration: "Aug 2024 – Nov 2024"
    },
    {
      id: 7,
      title: "Virtual Bass Enhancement via Music De-Mixing",
      description: "Created a MATLAB-based audio DSP algorithm to isolate and enhance low-frequency (bass) components from stereo audio tracks. Applied FFT-based de-mixing and spectral reconstruction for rich bass output suitable for multimedia devices.",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["MATLAB", "FFT", "DSP", "Audio Processing", "Signal Processing"],
      liveLink: "#",
      codeLink: "#",
      category: "Signal Processing",
      duration: "Aug 2024 – Nov 2024"
    },
    {
      id: 8,
      title: "Educational Website Development",
      description: "Designed and implemented a clean, responsive educational website for students, ensuring clarity, structured content layout, and mobile compatibility. Focused on building a seamless UX through intuitive navigation and interactive elements.",
      image: "images/Screenshot 2025-08-04 150409.png",
      tags: ["HTML", "CSS", "JavaScript", "Responsive Design", "UX Design"],
      liveLink: "#",
      codeLink: "#",
      category: "Web Design",
      duration: "Jun 2025 – Jul 2025"
    },
    {
      id: 9,
      title: "WordPress Business Website",
      description: "Built a professional, client-ready business site using WordPress, leveraging customized themes and plugins for service showcases and lead generation. Optimized for fast loading times, SEO readiness, and future scalability.",
      image: "images/Screenshot 2025-08-04 150640.png",
      tags: ["WordPress", "Elementor", "SEO Optimization", "Content Management"],
      liveLink: "#",
      codeLink: "#",
      category: "CMS Development",
      duration: "May 2025 – Jul 2025"
    },
    {
      id: 10,
      title: "Air Quality Monitor using STM32",
      description: "Co-developed a real-time air quality monitoring system using STM32 and sensors (PM2.5, PM10, CO2, VOC). Programmed microcontroller for accurate data acquisition and built an intuitive user interface with complete hardware-software integration.",
      image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["STM32", "Embedded C", "Environmental Sensors", "Microcontroller"],
      liveLink: "#",
      codeLink: "#",
      category: "Embedded Systems",
      duration: "Nov 2023"
    },
    {
      id: 11,
      title: "Light Intensity Monitoring System",
      description: "Built an IoT solution to measure and log ambient light intensity using Bolt WiFi module and cloud-based dashboard. Enabled real-time data collection, visualization, and remote monitoring via IoT mobile/web interface.",
      image: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=800&h=600&fit=crop&crop=entropy&cs=tinysrgb",
      tags: ["Bolt IoT", "Cloud Dashboard", "IoT Protocols", "Data Visualization"],
      liveLink: "#",
      codeLink: "#",
      category: "IoT Project",
      duration: "Jun 2023"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-playfair">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A showcase of academic and personal projects that demonstrate design thinking, 
            creativity, and the ability to create impactful user experiences.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-64 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-sm font-medium text-gray-700 rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                  {project.duration && (
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {project.duration}
                    </span>
                  )}
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.description}</p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex space-x-4">
                  <button 
                    onClick={() => navigate(`/project/${project.id}`)}
                    className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium"
                  >
                    <ExternalLink size={16} />
                    <span>View Project</span>
                  </button>
                  <a 
                    href={project.codeLink}
                    className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    <Github size={16} />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Statistics */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-8 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600 mb-2">11+</div>
                <p className="text-gray-700 font-medium">Technical Projects</p>
                <p className="text-gray-600 text-sm">Across multiple domains</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">15+</div>
                <p className="text-gray-700 font-medium">Technologies</p>
                <p className="text-gray-600 text-sm">From web to embedded systems</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-pink-600 mb-2">2+</div>
                <p className="text-gray-700 font-medium">Years Experience</p>
                <p className="text-gray-600 text-sm">Building innovative solutions</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
