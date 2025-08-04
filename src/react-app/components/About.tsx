import { Heart, Lightbulb, Users, Zap } from 'lucide-react';

export default function About() {
  const skills = [
    { name: 'Full Stack Development', level: 95 },
    { name: 'React & TypeScript', level: 92 },
    { name: 'IoT & Embedded Systems', level: 88 },
    { name: 'Backend Architecture', level: 90 },
    { name: 'Database Design', level: 85 },
    { name: 'VLSI & RF Design', level: 82 }
  ];

  const values = [
    {
      icon: <Heart className="text-red-500" size={24} />,
      title: "User Empathy",
      description: "Deep understanding of user needs, pain points, and motivations drives every development decision."
    },
    {
      icon: <Lightbulb className="text-yellow-500" size={24} />,
      title: "Creative Problem Solving",
      description: "Approaching challenges with innovative thinking and finding elegant solutions to complex problems."
    },
    {
      icon: <Users className="text-blue-500" size={24} />,
      title: "Collaborative Spirit",
      description: "Working closely with cross-functional teams to bring ideas to life and create impactful products."
    },
    {
      icon: <Zap className="text-purple-500" size={24} />,
      title: "Continuous Learning",
      description: "Staying curious and constantly evolving with new technologies, frameworks, and methodologies."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-playfair">
            About Me
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            I'm a passionate product designer who believes that great design is invisible – 
            it just works. My approach combines analytical thinking with creative vision to 
            create experiences that users love and businesses thrive on.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Story */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">My Development Philosophy</h3>
            <p className="text-gray-600 leading-relaxed">
              Technology is not just about writing code – it's about solving real problems 
              for real people. I believe in the power of user-centric development, where every line 
              of code serves a purpose and every interface feels natural and intuitive to use.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Through my diverse academic projects spanning from full-stack web applications to 
              IoT systems and embedded hardware, I've learned that the best solutions come from 
              deep problem understanding, iterative development, and collaborative innovation. 
              I'm passionate about creating systems that don't just function well, but that users 
              genuinely love to interact with.
            </p>
          </div>

          {/* Skills */}
          <div className="bg-gray-50 p-8 rounded-2xl">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Skills</h3>
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{skill.name}</span>
                    <span className="text-sm text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex justify-center mb-4">
                {value.icon}
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
