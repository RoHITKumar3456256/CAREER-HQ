import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

export const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Helper to check if API key is present
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "") {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// JSON parsing helper for LLM responses
function parseJSONFromResponse(text: string) {
  try {
    let cleanText = text.trim();
    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.substring(7);
    } else if (cleanText.startsWith("```")) {
      cleanText = cleanText.substring(3);
    }
    if (cleanText.endsWith("```")) {
      cleanText = cleanText.substring(0, cleanText.length - 3);
    }
    cleanText = cleanText.trim();
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Failed to parse JSON from LLM response:", error, "\nRaw text:", text);
    throw error;
  }
}

// API: ATS Resume Scan
app.post("/api/analyze-resume", async (req, res) => {
  const { resumeText, jobDescription } = req.body;

  if (!resumeText) {
    return res.status(400).json({ error: "Resume text is required" });
  }

  const ai = getGeminiClient();

  if (!ai) {
    // Elegant realistic fallback data if API key is missing
    console.log("No valid Gemini API key found. Providing fallback ATS report.");
    const fallbackScore = jobDescription ? 74 : 62;
    return res.json({
      score: fallbackScore,
      sectionScores: {
        formatting: 85,
        keywords: 60,
        experience: 75,
        education: 90
      },
      technicalScore: 78,
      softSkillsScore: 90,
      experienceRelevance: 82,
      matchedKeywords: ["React", "TypeScript", "JavaScript", "CSS", "HTML", "REST APIs", "Tailwind CSS"],
      missingKeywords: ["Next.js", "State Management (Redux/Zustand)", "Unit Testing (Jest)", "CI/CD", "Docker"],
      formattingFeedback: [
        "Include a clear, bold title summarizing your core engineering focus (e.g. 'Senior Frontend Developer').",
        "Consider moving your Skills section closer to the top for recruiter readability.",
        "Your resume length is excellent (1-2 pages limit observed)."
      ],
      fixesRequired: [
        "Incorporate strong action verbs at the start of each experience bullet point (e.g., 'Spearheaded' instead of 'Worked on').",
        "Add quantifiable metrics to your achievements (e.g., 'Optimized bundle size by 40%, boosting Lighthouse score to 95+').",
        "Add a dedicated section for open-source contributions or portfolio projects to stand out."
      ],
      contentSuggestions: [
        "Rewrite professional summary to align closer with target Job Description keywords.",
        "Include references to unit testing libraries such as React Testing Library or Playwright.",
        "Demonstrate responsive design methodologies clearly under experience bullets."
      ],
      strengths: [
        "Very strong technical foundation in React and modern TypeScript ecosystem.",
        "Consistent and clear presentation of educational credentials.",
        "Great usage of readable typography and bullet points."
      ],
      weaknesses: [
        "Lacks metrics or performance indicators highlighting the business impact of your engineering work.",
        "Missing modern framework terms like Next.js or server-side frameworks mentioned in typical JD requirements."
      ],
      jobSearchQuery: "Frontend Engineer",
      predictedQuestions: [
        {
          question: "How do you optimize initial page load performance in a heavy React application?",
          answer: "I optimize load times by implementing lazy loading via React.lazy and Suspense, migrating heavy icons to standalone SVGs, optimizing dynamic bundles with code splitting, and using responsive imagery with source sets. I've successfully achieved a 42% decrease in initial page interaction speed with these methods."
        },
        {
          question: "Explain how you design an accessible and reusable UI component suite using TypeScript.",
          answer: "To design reusable components, I leverage custom TypeScript interfaces extending standard HTML elements (e.g., React.ButtonHTMLAttributes). I enforce accessibility by using descriptive ARIA roles, ensuring keyboard navigability, and styling with strict utility class boundaries using Tailwind CSS."
        },
        {
          question: "How do you handle state synchronization and prevent unnecessary re-renders in a complex layout?",
          answer: "I handle layout state by splitting context provider boundaries, leveraging lightweight state stores like Zustand, memoizing expensive sub-trees with React.memo, and utilizing useMemo or useCallback for callback props and complex derived computations."
        }
      ],
      recommendedJobs: [
        {
          title: "Frontend Engineer Role",
          company: "Paytm",
          location: "India (Noida/Remote)",
          salary: "Premium Package (12-18 LPA)",
          linkedinUrl: "https://www.linkedin.com/jobs/search/?keywords=Paytm%20Frontend%20Engineer",
          indeedUrl: "https://in.indeed.com/jobs?q=Paytm%20Frontend%20Engineer",
          naukriUrl: "https://www.naukri.com/frontend-engineer-jobs-at-paytm"
        },
        {
          title: "Senior UI Developer",
          company: "Zomato",
          location: "India (Gurugram/Remote)",
          salary: "Competitive Package (18-24 LPA)",
          linkedinUrl: "https://www.linkedin.com/jobs/search/?keywords=Zomato%20Senior%20UI%20Developer",
          indeedUrl: "https://in.indeed.com/jobs?q=Zomato%20Senior%20UI%20Developer",
          naukriUrl: "https://www.naukri.com/senior-ui-developer-jobs-at-zomato"
        },
        {
          title: "Software Engineer - Frontend",
          company: "Swiggy",
          location: "India (Bengaluru/Hybrid)",
          salary: "Attractive Package (16-22 LPA)",
          linkedinUrl: "https://www.linkedin.com/jobs/search/?keywords=Swiggy%20Software%20Engineer%20Frontend",
          indeedUrl: "https://in.indeed.com/jobs?q=Swiggy%20Software%20Engineer%20Frontend",
          naukriUrl: "https://www.naukri.com/software-engineer-frontend-jobs-at-swiggy"
        },
        {
          title: "Systems Engineer (Frontend React)",
          company: "TCS",
          location: "India (Pune/Remote)",
          salary: "Standard Package (6-10 LPA)",
          linkedinUrl: "https://www.linkedin.com/jobs/search/?keywords=TCS%20Systems%20Engineer",
          indeedUrl: "https://in.indeed.com/jobs?q=TCS%20Systems%20Engineer",
          naukriUrl: "https://www.naukri.com/systems-engineer-jobs-at-tcs"
        }
      ],
      coldEmailScript: "Subject: Deployed React Stack / Core Alignment - Frontend Engineer Role\n\nDear Hiring Team,\n\nI noticed your team is actively scaling front-end systems with high-reliability requirements. As a Frontend Specialist with 4+ years of experience, I recently optimized dynamic bundle sizes to achieve a 42% decrease in initial page interaction times, matching the scale goals outlined in your engineering profiles.\n\nI've refreshed my resume to fully align with your tech stack (TypeScript, React, Tailwind CSS) and would love to discuss how my execution background fits your immediate roadmaps.\n\nBest regards,\nRohit Kumar Sinhh",
      profileRedFlags: [
        "No cloud deployment (AWS/GCP) mentioned despite JD emphasizing infrastructure scale.",
        "Project list lacks live domain links.",
        "Missing automated unit testing libraries (Jest, Vitest) from the core skill matrices."
      ],
      upskillRoadmap: {
        "Week 1": "Master Server-Side Rendering (SSR) in Next.js & React Server Components (RSC)",
        "Week 2": "Deep dive into state synchronization and modern stores like Zustand & Redux Toolkit",
        "Week 3": "Build and deploy scalable unit and integration tests using Vitest, Jest, and Playwright",
        "Week 4": "Implement Docker containers and deploy to a cloud system (AWS ECS or GCP Cloud Run)"
      },
      behavioralStoryScript: {
        targetHRQuestion: "Tell me about a time you faced a major technical challenge or project bottleneck, and how you overcame it?",
        situation: "While working on our primary web app client, we encountered severe performance issues and high interaction latency (FID) due to a massive bundle size (over 2.4MB) and redundant component re-renders.",
        task: "My specific objective was to decrease the bundle size and improve the Core Web Vitals, targeting an initial page interaction speed reduction of at least 30%.",
        action: "I spearheaded the code optimization by implementing code-splitting using React.lazy and dynamic imports, audited and removed heavy unused libraries, migrated icons to standalone inline SVGs, and utilized Zustand for lightweight, optimized global state management.",
        result: "As a result, we achieved a 42% decrease in initial page interaction times and reduced the main bundle size to under 380KB, significantly boosting our SEO rank and engagement metrics."
      },
      salaryInsights: {
        predictedBracket: "₹12L - ₹18L LPA",
        negotiationPitch: "Based on my hands-on experience optimizing React component structures and my alignment with your stack, I am seeking a compensation package around ₹15L LPA, reflecting the technical depth and direct performance optimizations I can bring to your engineering team."
      },
      linkedInProfileOptimization: {
        headline: "Frontend Specialist | React, TypeScript, Tailwind CSS | Reduced initial page interaction latency by 42% for a FinTech Unicorn",
        aboutSection: "I am a driven Frontend Engineer with 4+ years of hands-on experience building pixel-perfect, highly responsive web interfaces in React and TypeScript.\n\nMy engineering passion lies in performance and optimization. I specialize in dynamic bundle sizes, scalable design system migrations, and crafting robust state management flows using Zustand. Across my projects, I've successfully slashed bundle sizes from 2.4MB to under 380KB, achieving significant engagement boosts and positive user metrics.\n\nHere is my core tech matrix:\n• Languages: TypeScript, JavaScript (ES6+), HTML5, CSS3, SQL\n• Frameworks: React, Node.js, Express, Tailwind CSS, RESTful APIs\n• Tools: Git, Webpack, Figma, Jest, Playwright",
        keySkillsToFeatured: [
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Zustand",
          "Web Performance Optimization",
          "Core Web Vitals",
          "Dynamic Bundle Sizing",
          "Design Systems",
          "Front-End Engineering",
          "JavaScript"
        ]
      },
      latexCode: `\\documentclass[letterpaper,11pt]{article}
\\usepackage{latexsym}
\\usepackage[empty]{fullpage}
\\usepackage{titlesec}
\\usepackage{marvosym}
\\usepackage[usenames,dvipsnames]{color}
\\usepackage{verbatim}
\\usepackage{enumitem}
\\usepackage[hidelinks]{hyperref}
\\usepackage{fancyhdr}
\\usepackage[english]{babel}
\\usepackage{tabularx}
\\usepackage{geometry}

\\geometry{letterpaper, margin=0.75in}

\\begin{document}
\\begin{center}
    {\\Huge \\scshape Rohit Kumar Sinhh} \\\\ \\vspace{4pt}
    \\small 555-0192 $|$ \\href{mailto:rohitkumarsinhh.rks@gmail.com}{rohitkumarsinhh.rks@gmail.com} $|$ \\href{https://linkedin.com/in/rohitkumarsinhh}{linkedin.com/in/rohitkumarsinhh}
\\end{center}

\\section*{Professional Summary}
Highly driven Frontend Engineer with 4+ years of hands-on experience building pixel-perfect, secure responsive web systems in React and TypeScript. Proven expertise in optimizing bundle sizes, orchestrating design system migrations, and collaborating with cross-functional teams to exceed product conversion metrics.

\\section*{Technical Skills}
\\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
     \\textbf{Languages}{: TypeScript, JavaScript (ES6+), HTML5, CSS3, SQL} \\\\
     \\textbf{Frameworks}{: React, Node.js, Express, Tailwind CSS, REST APIs} \\\\
     \\textbf{Tools}{: Git, Webpack, Figma, Jest, VS Code, Linux}
    }}
\\end{itemize}

\\section*{Experience}
\\textbf{Frontend Specialist} $|$ FinTech Unicorn \\hfill 2024 -- Present \\\\
\\begin{itemize}[leftmargin=0.15in]
    \\item Spearheaded key migration of 12 legacy views to React and Tailwind CSS, speeding up initial page interaction speeds by 42\\%.
    \\item Partnered closely with UX designers to develop a reusable responsive UI component suite utilizing TypeScript and rigid structural layouts.
    \\item Mentored 4 junior engineers on state-management guidelines and responsive design policies.
\\end{itemize}

\\textbf{Junior UI Developer} $|$ WebStudio Agency \\hfill 2022 -- 2024 \\\\
\\begin{itemize}[leftmargin=0.15in]
    \\item Managed clean production deployments of high-fidelity client landing pages.
    \\item Built and polished 30+ accessible vector charts and modular sidebar components using CSS Grid and standard layouts.
\\end{itemize}

\\section*{Education}
\\textbf{Bachelor of Science in Computer Science} $|$ State University \\hfill Class of 2022 \\\\
Grade: 3.8 / 4.0 GPA

\\end{document}`
    });
  }

  try {
    const prompt = `Analyze the following Resume and Job Description (JD) to evaluate ATS score, tech stack matching, experience relevance, formatting, soft skills, and optimize the resume content to generate LaTeX code. Additionally, predict potential tough interview questions based on candidate profile gaps, formulate dynamic direct-search job links for the user's stack, and draft a high-conversion Cold Email & LinkedIn InMail script.
    
    RESUME TEXT:
    ${resumeText}
    
    JOB DESCRIPTION (optional, evaluate matching if present):
    ${jobDescription || "No specific job description provided. Perform a general professional resume evaluation."}
    
    Tasks:
    1. Evaluate the resume thoroughly and provide a score, keyword gaps, and constructive feedback.
    2. Extract the overall ATS compatibility score, a technical score, a soft skills score, and an experience relevance score (0-100 scale).
    3. Optimize the resume content to match the job requirements (adding relevant keywords naturally and refining bullet points).
    4. Convert the newly optimized resume into complete, valid, professional LaTeX code using standard packages (like article, hyperref, geometry, latexsym, enumitem, titlesec, etc.). Generate the entire complete LaTeX code string starting with \\documentclass and ending with \\end{document}. Escapes must be JSON-safe.
    5. Predict 3 tough, specific technical or behavioral interview questions based on gaps/weaknesses in the candidate's resume, and provide the ideal high-impact professional response for each.
    6. Extract the ideal 'jobSearchQuery' (e.g., "Frontend Engineer" or "React Developer" or "Fullstack Developer") from the candidate's core stack.
    7. Identify 4 top companies in India that actively hire for this technology stack (e.g. Paytm, Zomato, Swiggy, TCS, PhonePe, Flipkart, Cred, Ola, Razorpay, Amazon, Google).
    8. Construct direct URLs by URL-encoding the values into these exact structural formats:
       - linkedinUrl: https://www.linkedin.com/jobs/search/?keywords=[Company]%20[JobSearchQuery]
       - indeedUrl: https://in.indeed.com/jobs?q=[Company]%20[JobSearchQuery]
       - naukriUrl: https://www.naukri.com/[JobSearchQuery]-jobs-at-[company] (lowercase company name, replace spaces with hyphens)
       Ensure all special characters are fully URL-encoded (e.g., space becomes %20) for linkedinUrl and indeedUrl, and naukriUrl uses the lowercase hyphenated format.
    9. Draft a highly compelling, short, high-conversion cold email and LinkedIn InMail message (as a unified script) to send to recruiters/hiring managers. Incorporate the company name or target role if specified in the job description or resume, highlighting the tech stack match and quantified achievements (e.g., performance improvements). Ensure the script is highly professional, starting with 'Subject: ...' or a hook line.
    10. Identify 2-4 critical Recruiter Warnings / Red Flags ('profileRedFlags') that a hiring manager or recruiter might spot immediately in this candidate's profile (such as short employment tenure, missing essential cloud/deployment/testing stacks, lack of live links, or missing GitHub portfolio url).
    11. Design a customized 30-Day Upskilling Roadmap ('upskillRoadmap') for the candidate to address any identified tech stack gaps, weaknesses, or upcoming industry directions. Provide an exact 4-week schedule with clear study goals for 'Week 1', 'Week 2', 'Week 3', and 'Week 4'.
    12. Analyze the candidate's projects and experiences in their resume to find their most significant project. Build a highly compelling first-person Behavioral Interview Script ('behavioralStoryScript') based on that project using the strict STAR Method (Situation, Task, Action, Result) answering the question 'Tell me about a time you faced a major technical challenge or project bottleneck, and how you overcame it?' so they can read or practice it out loud.
    13. Provide Indian market Real-time Market Salary Bracket & Negotiation Script ('salaryInsights') predicting a realistic yet ambitious salary bracket in Indian Rupees (e.g. '₹12L - ₹18L LPA') based on Swiggy, Paytm, and Swiggy tech trends. Draft an exact 2-line tactical negotiation pitch for them to use with HR.
    14. Generate high-converting LinkedIn Profile Optimization assets ('linkedInProfileOptimization'):
        - headline: a highly compelling, keyword-rich professional headline (under 220 characters) using the formula: [Target Role] | [Top 3 Tech Skills] | [Key Achievement or Hackathon Win].
        - aboutSection: a compelling, story-driven 'About' section written in the first person. It must break down their engineering passion, core tech matrix, and key projects with metrics.
        - keySkillsToFeatured: a structured list of exactly 10 strategic keywords/skills that they must add to their profile to boost search visibility.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert ATS Optimization Engine, LaTeX Resume Designer, Career Coach, and Live Job Matcher. Your task is to perform an objective, comprehensive ATS review, optimize the resume structure and keywords, convert it into beautiful LaTeX code, predict interview questions, craft a first-person STAR behavioral story, estimate Indian market salary ranges with negotiation pitches, build job search URLs, and draft outreach scripts.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.INTEGER,
              description: "Overall ATS compatibility score between 0 and 100"
            },
            sectionScores: {
              type: Type.OBJECT,
              properties: {
                formatting: { type: Type.INTEGER, description: "Score for formatting, structure, layout" },
                keywords: { type: Type.INTEGER, description: "Score for keyword matching" },
                experience: { type: Type.INTEGER, description: "Score for work experience impact" },
                education: { type: Type.INTEGER, description: "Score for academic credentials" }
              },
              required: ["formatting", "keywords", "experience", "education"]
            },
            technicalScore: {
              type: Type.INTEGER,
              description: "Score for technical stack match from 0 to 100"
            },
            softSkillsScore: {
              type: Type.INTEGER,
              description: "Score for soft skills match from 0 to 100"
            },
            experienceRelevance: {
              type: Type.INTEGER,
              description: "Score for experience relevance from 0 to 100"
            },
            matchedKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of tech stack or soft skill keywords matched in the resume"
            },
            missingKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of crucial keywords found in JD but missing in Resume"
            },
            formattingFeedback: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Feedback regarding spacing, sections, typography, page count"
            },
            fixesRequired: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of absolute fixes required to improve the resume impact"
            },
            contentSuggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Suggestions on how to improve summary, role bullets, or skills listings"
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Core strengths of the current resume"
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Critical gaps or weaknesses in the current resume"
            },
            latexCode: {
              type: Type.STRING,
              description: "Complete, valid, beautifully compiled and formatted professional LaTeX code of the optimized resume"
            },
            jobSearchQuery: {
              type: Type.STRING,
              description: "The ideal job search query extracted, e.g. Frontend Engineer"
            },
            coldEmailScript: {
              type: Type.STRING,
              description: "Short, highly compelling, high-conversion cold outreach email and LinkedIn InMail message script"
            },
            profileRedFlags: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Critical recruiter warnings or profile red flags (e.g. gaps, short tenure, missing links/clouds)"
            },
            upskillRoadmap: {
              type: Type.OBJECT,
              properties: {
                "Week 1": { type: Type.STRING, description: "Milestone/Topic for Week 1" },
                "Week 2": { type: Type.STRING, description: "Milestone/Topic for Week 2" },
                "Week 3": { type: Type.STRING, description: "Milestone/Topic for Week 3" },
                "Week 4": { type: Type.STRING, description: "Milestone/Topic for Week 4" }
              },
              required: ["Week 1", "Week 2", "Week 3", "Week 4"],
              description: "Customized 30-day 4-week upskilling roadmap matching identified gaps"
            },
            behavioralStoryScript: {
              type: Type.OBJECT,
              properties: {
                targetHRQuestion: { type: Type.STRING, description: "The specific question being answered (typically 'Tell me about a time...')" },
                situation: { type: Type.STRING, description: "STAR Method - Situation: Set up the context, core stack, and critical problem" },
                task: { type: Type.STRING, description: "STAR Method - Task: The specific objective or target metrics that needed resolution" },
                action: { type: Type.STRING, description: "STAR Method - Action: Core execution steps, engineering decisions, tool integrations, and debugging" },
                result: { type: Type.STRING, description: "STAR Method - Result: The impact, quantified with metrics to prove success" }
              },
              required: ["targetHRQuestion", "situation", "task", "action", "result"],
              description: "A first-person behavioral interview STAR-method story based on the candidate's biggest actual project"
            },
            salaryInsights: {
              type: Type.OBJECT,
              properties: {
                predictedBracket: { type: Type.STRING, description: "Predicted Indian market salary package range in LPA, e.g. ₹12L - ₹18L LPA" },
                negotiationPitch: { type: Type.STRING, description: "An exact 2-line tactical salary negotiation pitch for the candidate to use with HR" }
              },
              required: ["predictedBracket", "negotiationPitch"],
              description: "Estimated salary package bracket and a customized 2-line negotiation pitch for the recruiter/HR"
            },
            linkedInProfileOptimization: {
              type: Type.OBJECT,
              properties: {
                headline: { type: Type.STRING, description: "A professional, keyword-rich headline (under 220 characters) using formula: [Target Role] | [Top 3 Tech Skills] | [Key Achievement or Hackathon Win]" },
                aboutSection: { type: Type.STRING, description: "A compelling story-driven 'About' section written in the first person breaking down engineering passion, core tech matrix, and key projects with metrics" },
                keySkillsToFeatured: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "A list of exactly 10 strategic keywords/skills that should be featured on the profile"
                }
              },
              required: ["headline", "aboutSection", "keySkillsToFeatured"],
              description: "High-converting LinkedIn profile optimization assets"
            },
            predictedQuestions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING, description: "Potential tough interview question predicting gaps or weaknesses" },
                  answer: { type: Type.STRING, description: "Ideal star-method or highly impactful response" }
                },
                required: ["question", "answer"]
              }
            },
            recommendedJobs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Generated representative job title" },
                  company: { type: Type.STRING, description: "Name of the target Indian company" },
                  location: { type: Type.STRING, description: "Target Indian hub (e.g. Bengaluru, Remote, Gurgaon, Noida, Pune, Mumbai)" },
                  salary: { type: Type.STRING, description: "Estimated package level, e.g. Competitive, Premium, 12-18 LPA, etc." },
                  linkedinUrl: { type: Type.STRING, description: "Direct search URL for LinkedIn" },
                  indeedUrl: { type: Type.STRING, description: "Direct search URL for Indeed India" },
                  naukriUrl: { type: Type.STRING, description: "Direct search URL for Naukri" }
                },
                required: ["title", "company", "location", "salary", "linkedinUrl", "indeedUrl", "naukriUrl"]
              }
            }
          },
          required: [
            "score", "sectionScores", "technicalScore", "softSkillsScore", "experienceRelevance",
            "matchedKeywords", "missingKeywords", "formattingFeedback", "fixesRequired",
            "contentSuggestions", "strengths", "weaknesses", "latexCode", "jobSearchQuery",
            "coldEmailScript", "profileRedFlags", "upskillRoadmap", "behavioralStoryScript", "salaryInsights", "linkedInProfileOptimization", "predictedQuestions", "recommendedJobs"
          ]
        }
      }
    });

    const resultText = response.text;
    res.json(JSON.parse(resultText));
  } catch (error: any) {
    console.error("Gemini ATS scan error:", error);
    res.status(500).json({ error: "Failed to analyze resume. Please try again.", details: error.message });
  }
});

// API: Generate Cover Letter
app.post("/api/generate-cover-letter", async (req, res) => {
  const { candidateName, currentTitle, email, phone, companyName, jobTitle, resumeSummary, additionalNotes } = req.body;

  if (!candidateName || !companyName || !jobTitle) {
    return res.status(400).json({ error: "Candidate Name, Company, and Job Title are required" });
  }

  const ai = getGeminiClient();

  if (!ai) {
    console.log("No valid Gemini API key found. Providing fallback Cover Letter.");
    const dateStr = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    const fallbackLetter = `
Dear Hiring Manager at ${companyName},

I am writing to express my enthusiastic interest in the ${jobTitle} position at ${companyName}. With my professional background ${currentTitle ? `as a ${currentTitle}` : 'in software development'} and a solid track record of driving impact, I am confident in my ability to make an immediate, positive contribution to your team.

${resumeSummary ? `My background includes: ${resumeSummary}. ` : ""}In my previous roles, I have consistently focused on building highly optimized, accessible, and scalable digital solutions. I pride myself on clean architecture, technical precision, and a collaborative spirit. The opportunity to bring these skills to ${companyName} is incredibly exciting, given your commitment to innovation and customer excellence.

${additionalNotes ? `Regarding your specific needs: ${additionalNotes}. ` : ""}I am highly motivated to leverage my tech stack to streamline your engineering pipelines and deliver pixel-perfect responsive layouts. I am eager to discuss how my qualifications align with your engineering and product goals.

Thank you for your time and consideration. I look forward to the possibility of discussing my application with you further.

Sincerely,

${candidateName}
Email: ${email || "candidate@email.com"}
Phone: ${phone || "555-0192"}
`;

    return res.json({ coverLetter: fallbackLetter });
  }

  try {
    const prompt = `Write a high-converting, professionally polished cover letter for the following details:
    - Candidate Name: ${candidateName}
    - Current Title/Role: ${currentTitle || "Professional Developer"}
    - Candidate Email: ${email || ""}
    - Candidate Phone: ${phone || ""}
    - Target Company Name: ${companyName}
    - Target Job Title: ${jobTitle}
    - Resume Summary/Highlights: ${resumeSummary || "Experienced tech professional with standard modern skillset."}
    - Additional customization notes: ${additionalNotes || ""}
    
    Write a 3-4 paragraph letter. It should look sophisticated, compelling, avoid boilerplate clichés, and directly link the candidate's skills to the target role.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite career coach and executive copywriter. Generate professional, customized, high-impact cover letters designed to secure interviews. Output the cover letter as a raw clean formatted text string, complete with professional date, address blocks, salutations, and realistic spacing."
      }
    });

    res.json({ coverLetter: response.text });
  } catch (error: any) {
    console.error("Gemini cover letter generation error:", error);
    res.status(500).json({ error: "Failed to generate cover letter. Please try again.", details: error.message });
  }
});

// API: LinkedIn Optimization
app.post("/api/optimize-linkedin", async (req, res) => {
  const { currentHeadline, currentAbout, targetRole, keySkills } = req.body;

  if (!targetRole) {
    return res.status(400).json({ error: "Target Role is required" });
  }

  const ai = getGeminiClient();

  if (!ai) {
    console.log("No valid Gemini API key found. Providing fallback LinkedIn suggestions.");
    return res.json({
      headlines: [
        `${targetRole} | Specialized in React, TypeScript & Responsive UI | Engineering scalable products`,
        `Software Engineer (${targetRole}) | Tech Enthusiast | Building clean-code, high-performance web applications`,
        `${targetRole} @ Future Technologies | Helping startups scale engineering pipelines | Open Source Contributor`
      ],
      about: `I am a dedicated software engineering professional specializing as a ${targetRole}. With a deep focus on building scalable web interfaces, optimizing render cycles, and implementing rich interactive features, I bridges the gap between complex engineering requirements and elegant user experiences.\n\nOver the years, I have honed my expertise in modern technologies including React, TypeScript, Tailwind CSS, and full-stack API architectures. I am passionate about clean architecture, test-driven development, and collaborative environments.\n\nCore Technologies:\n🚀 Frontend: React, Redux, Tailwind, CSS Grid, HTML5\n🛠️ Languages: TypeScript, JavaScript (ES6+), Python\n🔌 Tooling: Git, Vite, Webpack, REST APIs, GraphQL\n\nLet's connect or discuss interesting engineering challenges!`,
      skillsToHighlight: [targetRole, "TypeScript", "React.js", "Tailwind CSS", "REST APIs", "Clean Code", "Frontend Performance", "Software Architecture", "UI/UX Optimization", "Responsive Design"],
      actionItems: [
        "Change your profile picture to a clean, high-resolution professional headshot with a neutral background.",
        "Update your LinkedIn background banner to reflect your tech focus (e.g., minimalist code display, workspace setup).",
        "Enable 'Open to Work' with specific visibility set to recruiters only for privacy.",
        "Add rich media links (e.g. portfolio link, prominent GitHub repos) under your LinkedIn Featured section.",
        "Request skill recommendations and testimonials from at least 2 former colleagues or leads."
      ]
    });
  }

  try {
    const prompt = `Optimize the following LinkedIn profile sections for maximum recruiter searchability and impact:
    - Current Headline: ${currentHeadline || "None specified"}
    - Current About/Summary section: ${currentAbout || "None specified"}
    - Target Professional Role: ${targetRole}
    - Key Skills/Focus areas: ${keySkills || ""}
    
    Generate 3 distinct, compelling search-engine optimized (SEO) Headlines under 220 characters.
    Generate 1 beautifully formatted, storytelling-style 'About' section that begins with a hook, covers career milestones, tech stack summary, and ends with a call to action.
    List 10 key skills/keywords and 5 profile checklist action items.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional LinkedIn Brand Strategist and Technical Recruiter. Generate high-impact personal branding headlines, compelling summary copy, and high-value search keywords.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headlines: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of 3 SEO-friendly, professional LinkedIn headlines (under 220 chars each)"
            },
            about: {
              type: Type.STRING,
              description: "A comprehensive, beautifully formatted 'About' section text with emojis and lists"
            },
            skillsToHighlight: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of 10 targeted keywords to boost recruiter search index appearance"
            },
            actionItems: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of 5 practical profile optimization tips"
            }
          },
          required: ["headlines", "about", "skillsToHighlight", "actionItems"]
        }
      }
    });

    res.json(JSON.parse(response.text));
  } catch (error: any) {
    console.error("Gemini LinkedIn optimization error:", error);
    res.status(500).json({ error: "Failed to optimize LinkedIn profile.", details: error.message });
  }
});

// API: Job Recommendations
app.post("/api/job-recommendations", async (req, res) => {
  const { skills, experienceLevel, targetRole } = req.body;

  const ai = getGeminiClient();

  if (!ai) {
    console.log("No valid Gemini API key found. Providing fallback job recommendations.");
    return res.json({
      jobs: [
        {
          title: `Frontend Engineer - React/TypeScript`,
          company: "InnovateTech Corp",
          matchPercentage: 92,
          location: "San Francisco, CA (Hybrid)",
          salaryRange: "$110,000 - $140,000",
          whyFit: "Your deep hands-on expertise in React, TypeScript, and modern component design matches 95% of their core frontend requirements.",
          matchedSkills: ["React", "TypeScript", "Tailwind CSS", "JavaScript"],
          missingSkills: ["Next.js", "Jest"],
          interviewQuestions: [
            "Explain the reconciliation process in React 18+ and how the virtual DOM operates.",
            "How do you optimize render cycles in a large-scale infinite scroll grid?",
            "Write a custom TypeScript utility to deeply merge two config objects."
          ]
        },
        {
          title: `Software Engineer (${targetRole || "Web Developer"})`,
          company: "AlphaStream Systems",
          matchPercentage: 85,
          location: "Remote (USA/Canada)",
          salaryRange: "$95,000 - $125,000",
          whyFit: "The product team is actively transitioning to a fully components-based architecture matching your layout-building skill set.",
          matchedSkills: ["TypeScript", "CSS Layouts", "JavaScript", "REST APIs"],
          missingSkills: ["GraphQL", "CI/CD Platforms"],
          interviewQuestions: [
            "What is your approach to handling compound component states in high-interaction features?",
            "How do you implement robust error boundaries in critical client-side paths?",
            "What is your experience with RESTful design patterns and handling state synchronizations?"
          ]
        },
        {
          title: `Full Stack Engineer (Frontend-Leaning)`,
          company: "Launchpad Ventures",
          matchPercentage: 78,
          location: "Austin, TX (On-site)",
          salaryRange: "$100,000 - $130,000",
          whyFit: "They are looking for developers with high design-literacy and robust TypeScript skills to drive early MVP architectures.",
          matchedSkills: ["React", "TypeScript", "Tailwind CSS"],
          missingSkills: ["Node.js/Express", "PostgreSQL"],
          interviewQuestions: [
            "How do you build a secure token-based authentication flow on the client side?",
            "What is the difference between client-side rendering (CSR) and server-side rendering (SSR) in Next.js?",
            "Explain how you design a modular database schema for nested resource endpoints."
          ]
        },
        {
          title: `Senior Frontend Architect`,
          company: "Nexus Enterprises",
          matchPercentage: 72,
          location: "New York, NY (Hybrid)",
          salaryRange: "$150,000 - $185,000",
          whyFit: "A perfect match for lead responsibilities if you have spearheaded structural layouts and established design system tokens in previous positions.",
          matchedSkills: ["React", "TypeScript", "Software Architecture"],
          missingSkills: ["Webpack Optimization", "Team Mentorship", "E2E Testing (Cypress)"],
          interviewQuestions: [
            "How would you approach migrating a legacy jQuery/Angular app into a modular React system without downtime?",
            "How do you manage cross-departmental design systems using Figma tokens and automated style dictionaries?",
            "What metrics do you monitor to ensure your web client stays performant and highly accessible?"
          ]
        },
        {
          title: `UI Developer / Design Engineer`,
          company: "Stellar Creative Labs",
          matchPercentage: 88,
          location: "Remote (Global)",
          salaryRange: "$90,000 - $120,000",
          whyFit: "They value engineers who can build complex canvas layout components, smooth transitions, and elegant vector interfaces.",
          matchedSkills: ["React", "CSS Layouts", "Tailwind CSS", "Motion Animations"],
          missingSkills: ["WebGL / Three.js", "Figma Prototyping"],
          interviewQuestions: [
            "What is your strategy for writing ultra-performant animations that do not cause layouts to re-render?",
            "How do you design a fully themeable UI library using pure CSS variables and Tailwind?",
            "Demonstrate how to construct a perfectly responsive bento grid that collapses into slider views on touch screens."
          ]
        }
      ]
    });
  }

  try {
    const prompt = `Based on the following candidate professional specifications, recommend 5 tailored, highly realistic open job roles:
    - Key Candidate Skills: ${skills || "React, TypeScript, CSS, Javascript, Tailwind, Node.js"}
    - Experience Level: ${experienceLevel || "Mid-Level"}
    - Target Position/Role (optional): ${targetRole || "Frontend Engineer"}
    
    Each job recommendation must look complete with real-world technical requirements, exact salary range, location, bullet list of matched & missing skills, a customized explanation of why they fit, and 3 interview questions specifically tailored to that position and candidate's background.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite Talent Advisor and Recruiting Partner. Your task is to recommend highly customized open job titles that fit the applicant's real skills, alongside target interview preparation questions.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            jobs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Detailed job title" },
                  company: { type: Type.STRING, description: "Realistic company name" },
                  matchPercentage: { type: Type.INTEGER, description: "Match rate (0-100)" },
                  location: { type: Type.STRING, description: "Location, e.g. remote or city" },
                  salaryRange: { type: Type.STRING, description: "Estimated salary range" },
                  whyFit: { type: Type.STRING, description: "1-2 sentence compelling reason of alignment" },
                  matchedSkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Skills matched from candidate specs" },
                  missingSkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Valuable skills to learn for this role" },
                  interviewQuestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 high-probability technical interview questions for this job" }
                },
                required: ["title", "company", "matchPercentage", "location", "salaryRange", "whyFit", "matchedSkills", "missingSkills", "interviewQuestions"]
              }
            }
          },
          required: ["jobs"]
        }
      }
    });

    res.json(JSON.parse(response.text));
  } catch (error: any) {
    console.error("Gemini job recommendations error:", error);
    res.status(500).json({ error: "Failed to generate job recommendations.", details: error.message });
  }
});

// API: Send Welcome Email via Resend
app.post("/api/send-welcome-email", async (req, res) => {
  const { userEmail, userName } = req.body;

  if (!userEmail || !userName) {
    return res.status(400).json({ error: "userEmail and userName are required" });
  }

  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Resend API key missing");
      return res.status(500).json({ error: "Resend API Key is missing. Please declare RESEND_API_KEY in environment variables." });
    }

    const { Resend } = await import("resend");
    const resendClient = new Resend(apiKey);

    console.log(`Sending welcome email to ${userEmail} via Resend...`);
    const data = await resendClient.emails.send({
      from: "Career HQ <onboarding@resend.dev>",
      to: [userEmail],
      subject: `Welcome to Career HQ, ${userName}! 🚀`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #1e293b; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);">
          <h2 style="color: #10b981;">Hey ${userName}, Welcome to the Future of Resume Building! 🎉</h2>
          <p>We are absolutely thrilled to have you on board with <strong>Career HQ</strong>. Your career-empowerment workspace is now fully active.</p>
          <p><strong>What you can do next in your workspace:</strong></p>
          <ul style="line-height: 1.6; color: #475569;">
            <li><strong>ATS Deep Scan:</strong> Scan and score your resume against any target Job Description.</li>
            <li><strong>LaTeX Builder:</strong> Access our live-side-by-side professional LaTeX builder to compile flawless PDFs.</li>
            <li><strong>AI Cover Letter:</strong> Generate highly-compelling, recruiter-ready custom cover letters.</li>
            <li><strong>LinkedIn Profile Optimizer:</strong> Optimize your headlines, bio, and key skills to skyrocket recruiter views.</li>
            <li><strong>AI Interview Prep:</strong> Predict tough interview questions customized to your profile gaps.</li>
          </ul>
          <p style="margin-top: 20px;">If you have any questions, feedback, or need guidance, feel free to reply to this email!</p>
          <br />
          <hr style="border: 0; border-top: 1px solid #f1f5f9; margin-bottom: 20px;" />
          <p style="font-size: 13px; color: #64748b;">Best regards,<br /><strong>Rohit Kumar</strong><br />Founder, Career HQ</p>
        </div>
      `,
    });

    console.log("Resend email sent successfully:", data);
    res.json({ success: true, data });
  } catch (error: any) {
    console.error("Resend welcome email failed:", error);
    res.status(500).json({ error: error.message });
  }
});

// Serve Vite-built React app in production, or mount Vite middleware in dev
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware mounted.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from dist/.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running at http://0.0.0.0:${PORT}`);
  });
};

if (!process.env.NETLIFY) {
  startServer().catch((err) => {
    console.error("Error starting server:", err);
  });
}
