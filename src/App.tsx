import React, { useEffect, useState } from 'react';
import Markdown from 'react-markdown';
import { resumeData, articleData } from './data';

export default function App() {
  const [currentView, setCurrentView] = useState<'resume' | 'article'>('resume');

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="font-sans text-[#a0a0a0] bg-[#0a0a0a] min-h-screen selection:bg-[#00ff9d] selection:text-black relative overflow-hidden">
      {/* Background Layers */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[#0a0a0a]">
        {/* Ambient Glows - Using inline styles to guarantee rendering */}
        <div 
          className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[800px]"
          style={{ background: 'radial-gradient(ellipse at top, rgba(0,255,157,0.35) 0%, transparent 70%)' }}
        ></div>
        <div 
          className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px]"
          style={{ background: 'radial-gradient(circle at bottom right, rgba(255,255,255,0.1) 0%, transparent 60%)' }}
        ></div>
        
        {/* Subtle Tech Dot Pattern */}
        <div 
          className="absolute inset-0"
          style={{ 
            backgroundImage: 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
            maskImage: 'radial-gradient(ellipse 80% 80% at 50% 0%, #000 35%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 0%, #000 25%, transparent 100%)'
          }}
        ></div>
      </div>

      <div className="relative z-10">
        {currentView === 'resume' ? (
          <ResumeView onNavigateToArticle={() => {
            setCurrentView('article');
            window.scrollTo(0, 0);
          }} />
        ) : (
          <ArticleView 
            onNavigateBack={() => {
              setCurrentView('resume');
              window.scrollTo(0, 0);
            }} 
          />
        )}
      </div>
    </div>
  );
}

function ResumeView({ onNavigateToArticle }: { onNavigateToArticle: () => void }) {
  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-12 lg:px-24 py-12 md:py-20 max-w-[1600px] mx-auto">
        
        {/* Top Info Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6 md:gap-8">
          <div className="w-full md:w-auto">
            <h1 className="text-[15vw] sm:text-[12vw] md:text-[8vw] font-black tracking-tighter leading-[0.85] text-[#f5f5f5] uppercase mb-4 break-words">
              {resumeData.name}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-[#f5f5f5] font-medium tracking-wide">
              {resumeData.title}
            </p>
          </div>
          
          <div className="text-xs sm:text-sm font-mono text-[#a0a0a0] space-y-1 text-left md:text-right border-l md:border-l-0 md:border-r border-[#00ff9d] pl-4 md:pl-0 md:pr-4 shrink-0">
            <p>{resumeData.contact.wechat}</p>
            <p>{resumeData.contact.email}</p>
          </div>
        </div>

        {/* Mission Profile above Bento */}
        <div className="mb-12 max-w-3xl">
          <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-[#00ff9d]">Mission Profile</h3>
          <p className="text-[15px] leading-[1.8] text-[#f5f5f5]">
            {resumeData.missionProfile}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
          {/* Card 1: Experience */}
          <div className="col-span-1 bg-[#111111] hover:bg-[#1a1a1a] transition-colors p-6 md:p-8 border border-[#333333] flex flex-col justify-between min-h-[200px] md:min-h-[240px]">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-6 text-[#a0a0a0]">Experience / Timeline</h2>
            <ul className="space-y-4 text-sm font-medium">
              {resumeData.experience.map((exp, i) => (
                <li key={i} className="flex justify-between border-b border-[#333333] pb-2 last:border-0 gap-4">
                  <span className="text-[#f5f5f5] truncate">{exp.company}</span>
                  <span className="text-[#a0a0a0] font-mono shrink-0">{exp.year.split(' - ')[0]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Skillset */}
          <div className="col-span-1 bg-[#111111] hover:bg-[#1a1a1a] transition-colors p-6 md:p-8 border border-[#333333] flex flex-col justify-between min-h-[200px] md:min-h-[240px]">
            <h2 className="text-xs font-bold uppercase tracking-widest mb-6 text-[#a0a0a0]">Skillset</h2>
            <div className="flex flex-wrap gap-2">
              {resumeData.techSpecs.flatMap(ts => ts.items).map(skill => (
                <span key={skill} className="text-[11px] sm:text-xs border border-[#333333] text-[#f5f5f5] px-2 sm:px-3 py-1 bg-[#0a0a0a]">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3: Case Study */}
          <div 
            className="col-span-1 md:col-span-2 bg-[#111111] p-6 md:p-8 border border-[#333333] flex flex-col justify-center min-h-[200px] md:min-h-[240px] group cursor-pointer hover:border-[#00ff9d] transition-colors duration-300 relative overflow-hidden" 
            onClick={onNavigateToArticle}
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-[#00ff9d] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight mb-2 text-[#f5f5f5] leading-tight">
              DECONSTRUCTING ARC RAIDERS
            </h2>
            <p className="text-xs sm:text-sm text-[#a0a0a0] font-medium flex items-center gap-2 mt-2">
              A 5500-word deep dive into systemic subtraction. <span className="text-[#00ff9d] group-hover:translate-x-2 transition-transform">→</span>
            </p>
          </div>
        </div>
      </section>

      {/* Full Resume Section */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12 lg:px-24 pb-20 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
          {/* Left Column: Profile & Education */}
          <div className="lg:col-span-4 space-y-16">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest mb-6 text-[#00ff9d] border-b border-[#333333] pb-2">Education</h3>
              <div className="space-y-6">
                {resumeData.education.map((edu, i) => (
                  <div key={i}>
                    <h4 className="font-bold text-sm text-[#f5f5f5]">{edu.school}</h4>
                    <p className="text-sm text-[#a0a0a0]">{edu.degree}</p>
                    <p className="text-xs text-[#a0a0a0] font-mono mt-1">{edu.year}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Experience Logs */}
          <div className="lg:col-span-8">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-8 text-[#00ff9d] border-b border-[#333333] pb-2">Experience Logs</h3>
            
            <div className="space-y-16">
              {resumeData.experience.map((exp, i) => (
                <div key={i} className="relative">
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-2 gap-2">
                    <h4 className="text-xl md:text-2xl font-black tracking-tight text-[#f5f5f5] leading-tight">
                      {exp.company} <span className="text-[#333333] mx-1 md:mx-2">—</span> <span className="font-medium text-lg md:text-xl">{exp.project}</span>
                    </h4>
                    <span className="text-xs sm:text-sm font-bold text-[#a0a0a0] font-mono shrink-0">{exp.year}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#00ff9d] uppercase tracking-widest mb-6 md:mb-8">{exp.role}</p>
                  
                  <div className="space-y-6 md:space-y-8">
                    {exp.details.map((detail, j) => (
                      <div key={j}>
                        <h5 className="text-sm font-bold mb-3 md:mb-4 flex items-start md:items-center gap-2 text-[#f5f5f5] leading-snug">
                          <span className="w-2 h-2 bg-[#00ff9d] inline-block shrink-0 mt-1.5 md:mt-0"></span>
                          {detail.title}
                        </h5>
                        <ul className="space-y-3 pl-3 md:pl-4 border-l border-[#333333] ml-1 md:ml-0">
                          {detail.items.map((item, k) => {
                            const parts = item.split('：');
                            if (parts.length > 1) {
                              const boldPart = parts[0];
                              const rest = parts.slice(1).join('：');
                              return (
                                <li key={k} className="text-sm md:text-[15px] leading-[1.7] md:leading-[1.8] text-[#a0a0a0] relative before:content-['•'] before:absolute before:-left-3 md:before:-left-4 before:text-[#333333]">
                                  <span className="font-bold text-[#f5f5f5]">{boldPart}：</span>
                                  {rest}
                                </li>
                              );
                            }
                            return (
                              <li key={k} className="text-sm md:text-[15px] leading-[1.7] md:leading-[1.8] text-[#a0a0a0] relative before:content-['•'] before:absolute before:-left-3 md:before:-left-4 before:text-[#333333]">
                                {item}
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ArticleView({ onNavigateBack }: { onNavigateBack: () => void }) {
  const [activePartId, setActivePartId] = useState<string>(articleData.parts[0].id);

  const currentIndex = articleData.parts.findIndex(p => p.id === activePartId);
  const prevPart = currentIndex > 0 ? articleData.parts[currentIndex - 1] : null;
  const nextPart = currentIndex < articleData.parts.length - 1 ? articleData.parts[currentIndex + 1] : null;

  const scrollToContent = () => {
    const el = document.getElementById('article-content');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 40;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12 lg:px-24 py-12 md:py-20">
      <button 
        onClick={onNavigateBack}
        className="mb-8 md:mb-12 text-xs sm:text-sm font-bold uppercase tracking-widest flex items-center gap-2 text-[#a0a0a0] hover:text-[#00ff9d] transition-colors"
      >
        ← Back to Resume
      </button>

      <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter leading-[1.1] mb-10 md:mb-16 text-[#f5f5f5]">
        {articleData.title}
      </h1>

      <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-12 items-start">
        {/* Sidebar */}
        <div className="w-full lg:w-1/3 shrink-0 space-y-3 md:space-y-4 lg:sticky lg:top-8">
          {articleData.parts.map((part) => (
            <div 
              key={part.id}
              onClick={() => {
                setActivePartId(part.id);
                if (window.innerWidth < 1024) {
                  scrollToContent();
                }
              }}
              className={`p-4 md:p-6 cursor-pointer border transition-all duration-300 ${
                activePartId === part.id 
                  ? 'bg-[#1a1a1a] border-[#00ff9d] shadow-[0_0_15px_rgba(0,255,157,0.05)]' 
                  : 'bg-[#111111] border-[#333333] hover:border-[#a0a0a0]'
              }`}
            >
              <h2 className={`text-lg md:text-xl font-bold tracking-tight mb-2 ${activePartId === part.id ? 'text-[#00ff9d]' : 'text-[#f5f5f5]'}`}>
                {part.title}
              </h2>
              <p className="text-xs md:text-sm leading-[1.6] text-[#a0a0a0]">
                {part.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Content Area */}
        <div id="article-content" className="w-full lg:w-2/3 bg-[#111111] border border-[#333333] p-5 sm:p-8 md:p-12 min-h-[400px] md:min-h-[600px]">
          {articleData.parts.map((part) => (
            activePartId === part.id && (
              <div key={part.id} className="animate-fade-in">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight mb-6 md:mb-8 text-[#f5f5f5] border-b border-[#333333] pb-4 leading-snug">
                  {part.title}
                </h2>
                <div className="markdown-body text-sm md:text-[15px] leading-[1.7] md:leading-[1.8] text-[#a0a0a0]">
                  <Markdown
                    components={{
                      p: ({node, children}) => {
                        // If the paragraph only contains an image, render the image directly without a wrapping <p>
                        // This prevents <div> or <p> from being nested inside a <p>
                        if (node?.children.length === 1 && node.children[0].type === 'element' && node.children[0].tagName === 'img') {
                          return <>{children}</>;
                        }
                        return <p>{children}</p>;
                      },
                      img: ({node, ...props}) => (
                        <div className="my-8 md:my-12 border border-[#333333] bg-[#111111] p-2 md:p-4">
                          <div className="bg-[#1a1a1a] flex items-center justify-center border border-[#333333]">
                            <img {...props} className="w-full h-auto object-contain" />
                          </div>
                          {props.alt && (
                            <div className="text-[10px] md:text-xs text-center mt-3 md:mt-4 text-[#a0a0a0] font-mono leading-relaxed px-2">{props.alt}</div>
                          )}
                        </div>
                      )
                    }}
                  >
                    {part.content}
                  </Markdown>
                </div>

                {/* Article Navigation (Next/Prev) */}
                <div className="mt-12 md:mt-16 pt-8 border-t border-[#333333] flex flex-col sm:flex-row justify-between gap-6">
                  {prevPart ? (
                    <button
                      onClick={() => {
                        setActivePartId(prevPart.id);
                        scrollToContent();
                      }}
                      className="text-left group flex flex-col w-full sm:w-[48%]"
                    >
                      <span className="text-[10px] md:text-xs text-[#a0a0a0] mb-2 uppercase tracking-widest font-bold">← Previous Part</span>
                      <span className="text-sm md:text-base font-bold text-[#f5f5f5] group-hover:text-[#00ff9d] transition-colors line-clamp-2">{prevPart.title}</span>
                    </button>
                  ) : <div className="hidden sm:block w-[48%]"></div>}

                  {nextPart ? (
                    <button
                      onClick={() => {
                        setActivePartId(nextPart.id);
                        scrollToContent();
                      }}
                      className="text-left sm:text-right group flex flex-col sm:items-end w-full sm:w-[48%]"
                    >
                      <span className="text-[10px] md:text-xs text-[#a0a0a0] mb-2 uppercase tracking-widest font-bold">Next Part →</span>
                      <span className="text-sm md:text-base font-bold text-[#f5f5f5] group-hover:text-[#00ff9d] transition-colors line-clamp-2">{nextPart.title}</span>
                    </button>
                  ) : <div className="hidden sm:block w-[48%]"></div>}
                </div>
              </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}
