import TextType from "./TextType";

const professionMappings = [
  {
    profession: "Content Writer",
    course: "AI Power User",
    link: "/courses/ai-power-user",
    description: "Transform your writing with AI tools and automation"
  },
  {
    profession: "Engineering Student",
    course: "AI Engineer",
    link: "/courses/ai-engineer",
    description: "Become a production-ready AI engineer"
  },
  {
    profession: "Doctor",
    course: "AI Engineer in Healthcare",
    link: "/courses/ai-engineer#healthcare",
    description: "Build AI systems for healthcare innovation"
  },
  {
    profession: "Marketing Professional",
    course: "AI Digital Marketing Analyst",
    link: "/courses/ai-digital-marketing-analyst",
    description: "Master AI-powered marketing strategies"
  },
  {
    profession: "Data Analyst",
    course: "AI Data Analytics",
    link: "/courses/ai-data-analytics",
    description: "Transform data into actionable insights with AI"
  },
  {
    profession: "Business Professional",
    course: "AI Power User",
    link: "/courses/ai-power-user",
    description: "Leverage AI to boost productivity and efficiency"
  },
  {
    profession: "E-commerce Manager",
    course: "AI Engineer in E-commerce",
    link: "/courses/ai-engineer#ecommerce",
    description: "Build AI solutions for online retail"
  },
  {
    profession: "Banking Professional",
    course: "AI Engineer in Banking",
    link: "/courses/ai-engineer#banking",
    description: "Develop AI systems for financial services"
  },
  {
    profession: "Teacher",
    course: "AI Engineer in Education",
    link: "/courses/ai-engineer#education",
    description: "Create AI-powered educational solutions"
  },
  {
    profession: "Software Developer",
    course: "Full Stack Development",
    link: "/courses/full-stack-vibe-coding",
    description: "Build production-ready web and mobile apps"
  },
  {
    profession: "Operations Manager",
    course: "Agentic AI & Automation",
    link: "/courses/agentic-ai-automation",
    description: "Automate workflows with intelligent AI agents"
  },
  {
    profession: "Data Scientist",
    course: "AI Data Science",
    link: "/courses/applied-data-science-genai",
    description: "Master advanced ML and deep learning"
  }
];

const ProfessionBanner = () => {
  const professionTexts = professionMappings.map(
    (item) => `If you are a ${item.profession}, you can be an ${item.course}`
  );

  return (
    <div 
      className="relative w-full flex justify-center pointer-events-none px-4 pt-0 pb-0 mt-[95px] sm:mt-[100px] md:mt-[105px] lg:mt-[110px] z-[199]"
    >
      <div className="w-full max-w-6xl mx-auto">
        <div className="px-4 sm:px-6 py-0.5 pointer-events-auto">
          <div className="flex items-center justify-center">
            <div className="text-center sm:text-left min-h-[2.5rem] sm:min-h-[3rem] flex items-center justify-center sm:justify-start">
              {/* Terminal-like container with robotic styling */}
              <div className="relative inline-block">
                {/* Terminal prompt indicator */}
                <span className="font-['Roboto_Mono',monospace] text-[#00FF00] text-base sm:text-lg md:text-xl font-bold mr-2 drop-shadow-[0_0_8px_rgba(0,255,0,0.6)]">
                  {'>'}
                </span>
                <TextType
                  text={professionTexts}
                  typingSpeed={80}
                  pauseDuration={3000}
                  deletingSpeed={40}
                  showCursor={true}
                  cursorCharacter="█"
                  initialDelay={800}
                  loop={true}
                  variableSpeed={{ min: 60, max: 120 }}
                  className="text-base sm:text-lg md:text-xl font-['Roboto_Mono',monospace] tracking-wider"
                  gradient={false}
                  textClassName="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] font-medium"
                  cursorClassName="text-[#00FF00] drop-shadow-[0_0_12px_rgba(0,255,0,0.8)] font-bold animate-pulse"
                  cursorBlinkDuration={0.8}
                />
                {/* Terminal glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00FF00]/5 to-transparent pointer-events-none blur-sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionBanner;

