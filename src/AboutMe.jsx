import React from 'react';

const experiences = [
  {
    id: 1,
    company: "Quantum Computing Lab",
    roles: [
      { title: "Development Team", type: "Apprenticeship", date: "Mar 2026 - Present · 2 mos", location: "Hybrid", desc: "Departemen Teknik Elektro FTUI" }
    ]
  },
  {
    id: 2,
    company: "Faculty of Engineering Universitas Indonesia",
    roles: [
      { title: "Computational Thinking Teaching Assistant", date: "Feb 2026 - Present · 3 mos" },
      { title: "Introduction to Engineering Design Teaching Assistant", date: "Sep 2025 - Jan 2026 · 5 mos", location: "Depok, West Java, Indonesia", desc: "Assistant Lecturer of Introduction to Engineering Design. Project based, problem solving, and design thinking.\nAssisting Bu Siti Fauziyah Rahman, S.T., M. Eng., Ph.D." }
    ]
  },
  {
    id: 3,
    company: "EXERCISE FTUI",
    roles: [
      { title: "Vice head of Project Management", date: "Jan 2026 - Present · 4 mos", location: "Depok, West Java, Indonesia" },
      { title: "Staff of Training and Development", date: "Feb 2025 - Jan 2026 · 1 yr" }
    ]
  },
  {
    id: 4,
    company: "Ikatan Mahasiswa Elektro FTUI (IME FTUI)",
    roles: [
      { title: "Staff of Science and Technology Development", date: "Feb 2025 - Jan 2026 · 1 yr", skills: "People Management, networking skills and +3 skills" }
    ]
  },
  {
    id: 5,
    company: "Google Developer Groups on Campus Universitas Indonesia (GDGoC UI)",
    roles: [
      { title: "Member", date: "Dec 2024 - Jan 2026 · 1 yr 2 mos" }
    ]
  },
  {
    id: 6,
    company: "Exertion UI",
    roles: [
      { title: "Project Officer", type: "Part-time", date: "May 2025 - Sep 2025 · 5 mos", location: "Depok, West Java, Indonesia", desc: "As Project Officer of EXERTION UI 2025, a national technology competition organized by EXERCISE FTUI and the Department of Electrical Engineering, Faculty of Engineering, Universitas Indonesia.\n\nI led the coordination and execution of three major competitions: UI/UX Design Competition, Business Innovation, and Exermind (a logic and mathematics challenge). The event was open to both high school/vocational students and university students across Indonesia, successfully engaging 91 teams and 238 participants in total.\n\nSponsored by Pelindo Jasa Maritim, Seabank and KitaLulus", skills: "Leadership, Event Management and +3 skills" }
    ]
  },
  {
    id: 7,
    company: "OS Cendekia Serpong",
    roles: [
      { title: "Head of Spiritual Division - Student Assembly", date: "Aug 2022 - Aug 2023 · 1 yr 1 mo", desc: "Led the IMTAQ Division under the Student Representative Assembly, overseeing 18 work programs, 7 division projects, and 2 major events. Responsible for strategic planning, execution, and team coordination to enhance student's spiritual and ethical development.", skills: "Project Management, People Management, +3 skills" },
      { title: "Internal Multimedia of Student Assembly", date: "Sep 2022 - Jul 2023 · 11 mos", desc: "Designed visual content for organizational needs", skills: "Microsoft PowerPoint, Adobe Illustrator, +1 skill" }
    ]
  }
];

function AboutMe({ setCurrentPage }) {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Profil Header */}
      <section className="bg-white border border-gray-300 p-6 flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left rounded-sm shadow-sm">
        <img 
          src="https://ui-avatars.com/api/?name=Haidar+Rafif&background=333&color=fff&size=160" 
          alt="Profile" 
          className="w-32 h-32 rounded-full border-2 border-gray-200 shrink-0"
        />
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Haidar Rafif Radithya</h2>
          <p className="text-gray-600 text-sm mb-2">He/Him</p>
          <p className="text-gray-800 font-semibold mb-1">Undergraduate Computer Engineering Student at Universitas Indonesia</p>
          <p className="text-gray-600 text-sm mb-3">Departemen Teknik Elektro FTUI · Universitas Indonesia (UI)</p>
          
          <div className="inline-block bg-gray-100 text-gray-800 px-3 py-1 rounded text-sm border border-gray-300 font-medium mb-4">
            NPM: 2406408836
          </div>
          
          <div className="flex flex-wrap gap-2 mt-2 justify-center md:justify-start">
            <button 
              onClick={() => setCurrentPage('home')} 
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-1.5 rounded text-sm font-medium border border-gray-400 transition"
            >
              Kembali
            </button>
            <button 
              onClick={() => setCurrentPage('contact')} 
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded text-sm font-medium border border-blue-700 transition"
            >
              Hubungi Saya
            </button>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="bg-white border border-gray-300 p-6 rounded-sm shadow-sm">
        <h3 className="text-xl font-bold text-gray-900 mb-6 uppercase tracking-wide border-b border-gray-200 pb-2">Experience</h3>
        
        <div className="space-y-6">
          {experiences.map((exp) => (
            <div key={exp.id} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
              <h4 className="text-lg font-bold text-gray-800 mb-3">{exp.company}</h4>
              
              <div className="space-y-4">
                {exp.roles.map((role, idx) => (
                  <div key={idx} className="pl-1">
                    <h5 className="font-semibold text-gray-900">
                      {role.title} 
                      {role.type && <span className="font-normal text-gray-600 text-xs ml-2 bg-gray-100 px-1 py-0.5 border border-gray-200 rounded">{role.type}</span>}
                    </h5>
                    
                    <p className="text-gray-500 text-sm mt-1">{role.date}</p>
                    {role.location && <p className="text-gray-500 text-sm">{role.location}</p>}
                    
                    {role.desc && (
                      <p className="text-gray-700 text-sm mt-2 whitespace-pre-line leading-relaxed">
                        {role.desc}
                      </p>
                    )}
                    
                    {role.skills && (
                      <div className="mt-2">
                        <span className="font-semibold text-gray-700 text-sm mr-1">Skills:</span>
                        <span className="text-sm text-gray-600 italic">{role.skills}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AboutMe;