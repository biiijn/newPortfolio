import React, { useRef, useEffect, useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import Section from './Section';
import { GitHubIcon, SparklesIcon } from './Icons';

// Fallback data in case GitHub API/AI fails or hits rate limits
const FALLBACK_PROJECTS = [
  {
    title: "PetCare and Rescue",
    platform: "Flutter",
    description: "Developed a Flutter-based Pet Care & Rescue mobile application enabling users to report, adopt, and track rescued animals with integrated maps and real-time updates.",
    tools: ["Flutter", "Firebase", "Maps API"],
    link: "https://github.com/biiijn"
  },
  {
    title: "Chat Application",
    platform: "Flutter",
    description: "Developed a real-time 1-to-1 chat application with Google Sign-In, Firebase Authentication, and Cloud Firestore, featuring instant messaging, contacts integration, and a responsive UI.",
    tools: ["Flutter", "Firebase", "Google Auth", "Cloud Firestore"],
    link: "https://github.com/biiijn"
  },
  {
    title: "Saint Connect",
    platform: "Python Django",
    description: "Built a Django-powered Church Management System that streamlined event scheduling, auditorium booking, donation tracking, and member record management.",
    tools: ["Django", "Python", "HTML", "CSS", "SQLite"],
    link: "https://github.com/biiijn"
  }
];

interface Project {
  title: string;
  platform: string;
  description: string;
  tools: string[];
  link: string;
}

const ProjectCard: React.FC<Project & { index: number }> = ({ title, platform, description, tools, link, index }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }, { threshold: 0.1 }
      );

      if (ref.current) observer.observe(ref.current);
      return () => {
        if (ref.current) observer.unobserve(ref.current);
      };
  }, []);

  return (
    <div 
      ref={ref}
      style={{transitionDelay: `${index * 100}ms`}}
      className={`bg-white border border-slate-200/80 rounded-lg shadow-md overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-2 flex flex-col ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
    >
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 line-clamp-1" title={title}>{title}</h3>
            <p className="text-sm text-blue-500 font-medium">{platform}</p>
          </div>
          <a href={link} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-500 transition-colors">
            <GitHubIcon className="w-6 h-6" />
          </a>
        </div>
        
        <p className="text-slate-700 text-sm leading-relaxed">{description}</p>
      </div>
      <div className="p-6 bg-slate-50 mt-auto border-t border-slate-100">
          <div className="flex flex-wrap gap-2">
              {tools.map((tool, index) => (
                  <span key={index} className="bg-white border border-slate-200 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">{tool}</span>
              ))}
          </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS);
  const [isLoading, setIsLoading] = useState(true);
  const [usedFallback, setUsedFallback] = useState(false);

  useEffect(() => {
    const fetchAndSummarizeProjects = async () => {
      try {
        // 1. Fetch latest repos from GitHub
        const githubResponse = await fetch('https://api.github.com/users/biiijn/repos?sort=pushed&direction=desc&per_page=10');
        if (!githubResponse.ok) throw new Error("GitHub API failed");
        
        const repos = await githubResponse.json();
        
        // Filter out forks or empty repos if needed
        const validRepos = repos.filter((r: any) => !r.fork).slice(0, 6); // Take top 6 updated

        if (validRepos.length === 0) throw new Error("No public repos found");

        // 2. Use Gemini to curate and summarize
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        const prompt = `
          You are a Senior Technical Recruiter optimizing a portfolio.
          I have a list of GitHub repositories. Select the top 3-4 most impressive projects suitable for a Senior Flutter Developer portfolio.
          
          For each selected project:
          1. 'title': Clean up the repo name (remove dashes, capitalize).
          2. 'platform': Infer the main technology (e.g., "Flutter", "Python", "React").
          3. 'description': Write a compelling, professional 1-sentence summary (max 30 words) based on the repo description and topics. It must sound like a resume bullet point.
          4. 'tools': Infer 3-4 key tech tags (e.g., "Firebase", "Bloc", "Django") based on the language and topics.
          5. 'link': The html_url.

          Return JSON format.

          Repositories Data:
          ${JSON.stringify(validRepos.map((r: any) => ({
            name: r.name,
            description: r.description,
            language: r.language,
            topics: r.topics,
            html_url: r.html_url
          })))}
        `;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                projects: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      platform: { type: Type.STRING },
                      description: { type: Type.STRING },
                      tools: { type: Type.ARRAY, items: { type: Type.STRING } },
                      link: { type: Type.STRING }
                    }
                  }
                }
              }
            }
          }
        });

        const jsonText = response.text;
        if (jsonText) {
          const data = JSON.parse(jsonText);
          if (data.projects && data.projects.length > 0) {
            setProjects(data.projects);
          } else {
            setUsedFallback(true);
          }
        } else {
          setUsedFallback(true);
        }

      } catch (error) {
        console.error("Auto-summary failed:", error);
        setUsedFallback(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAndSummarizeProjects();
  }, []);

  return (
    <Section title="Projects">
      <div className="mb-6 flex items-center space-x-2">
        {isLoading ? (
          <div className="flex items-center space-x-2 text-blue-600 bg-blue-50 px-4 py-2 rounded-full text-sm font-medium animate-pulse">
            <SparklesIcon className="w-5 h-5 animate-spin-slow" />
            <span>AI is syncing & summarizing latest GitHub activity...</span>
          </div>
        ) : !usedFallback ? (
          <div className="flex items-center space-x-2 text-green-700 bg-green-50 px-3 py-1 rounded-full text-xs font-medium border border-green-100">
             <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
            <span>Live from GitHub • AI Summarized</span>
          </div>
        ) : null}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} index={index} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;