import React from "react";

function ContentArea({ activeTab }) {
  return (
    <div className="mt-4 w-[90%] mx-auto custom-scrollbar-container">
      <div className="max-h-[200px] overflow-y-auto custom-scrollbar">
        {activeTab === "about" && (
          <div className="text-[#969696] pr-2">
            <p className="text-[20px] font-normal">
              I’m Anshika Pandey, a final-year Computer Science (Data Science) student passionate about 
              bridging the gap between AI innovation and real-world usability. 
              My work combines machine learning, full-stack iOS development, and ethical AI design, 
              focusing on scalable systems that create measurable social impact.Over the past few years, 
              I’ve built end-to-end applications — from AI-powered prediction models to user-centric iOS 
              experiences integrating CoreML and Supabase. As an Apple iOS Student Developer, 
              I’ve collaborated with global peers to develop inclusive, data-driven apps for 
              financial awareness and disaster resilience.I’m driven by curiosity and a belief that 
              technology should empower communities — whether that means helping farmers gain fair 
              access to markets or connecting underrepresented artists with investors. I thrive 
              in agile environments, where creativity meets technical precision, and I’m always 
              eager to explore how AI, cloud, and design thinking can shape the next generation of 
              digital experiences.
               <div className="h-48"></div>
            </p>
          </div>
        )}
        
        {activeTab === "experiences" && (
          <div className="text-[#969696] pr-2">
            <p className="text-[20px] font-normal">During my internship at Infosys, 
              I worked on developing internal iOS applications using Swift, focusing 
              on scalable design and efficient database integration. I actively applied 
              principles of systems analysis and SDLC best practices to deliver clean, 
              well-structured solutions. As the Scrum Master for my team, I led agile sprints,
               managed Jira boards, and coordinated efforts across developers and designers to 
               ensure smooth project delivery. This experience strengthened my ability to balance 
              technical precision with leadership, 
              while improving collaboration in a high-performance, agile environment.</p>
            <div className="h-48"></div>
          </div>
        )}
        
        {activeTab === "recommended" && (
          <div className="text-[#969696] pr-2">
            <p className="text-[20px] font-normal">Anshika is a developer who combines creativity
               with clear technical thinking. Her peers appreciate how she simplifies complex data 
               problems into smooth, user-friendly app experiences. Mentors often note her steady 
               leadership during agile sprints, her thoughtful approach to design, and her attention
              to user needs. Whether she’s contributing to a hackathon project, building an ML-based 
              iOS app, or improving backend systems, she brings focus, curiosity, and consistency to 
              her work.</p>
            <div className="h-48"></div>
          </div>
        )}
      </div>

      {/* Custom scrollbar*/}
      <style jsx>{`
        .custom-scrollbar-container {
          position: relative;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
          margin: 2px 0;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #888989 0%, #4A4E54 100%);
          border-radius: 8px;
          min-height: 30px; /* Minimum height */
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #989999 0%, #5A5E64 100%);
        }
      `}</style>
    </div>
  );
}

export default ContentArea;

