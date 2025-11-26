import { jsPDF } from "jspdf";

export const generateResumePDF = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let cursorY = 20;

  const checkPageBreak = (heightNeeded: number) => {
      if (cursorY + heightNeeded > doc.internal.pageSize.getHeight() - margin) {
          doc.addPage();
          cursorY = 20;
      }
  }

  // --- HEADER ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("BIJIN B", pageWidth / 2, cursorY, { align: "center" });
  cursorY += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(14);
  doc.setTextColor(100);
  doc.text("Flutter Developer", pageWidth / 2, cursorY, { align: "center" });
  cursorY += 8;

  doc.setFontSize(10);
  doc.setTextColor(50);
  const contact = "Kochi | bijinbiju968@gmail.com | 8590637798";
  const links = "Portfolio | LinkedIn | GitHub";
  doc.text(contact, pageWidth / 2, cursorY, { align: "center" });
  cursorY += 5;
  doc.text(links, pageWidth / 2, cursorY, { align: "center" });
  cursorY += 10;

  doc.setDrawColor(200);
  doc.setLineWidth(0.5);
  doc.line(margin, cursorY, pageWidth - margin, cursorY);
  cursorY += 10;

  // --- HELPER FUNCTIONS ---
  const addSectionTitle = (title: string) => {
      checkPageBreak(15);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(0);
      doc.text(title.toUpperCase(), margin, cursorY);
      cursorY += 2;
      doc.setDrawColor(0);
      doc.setLineWidth(0.2);
      doc.line(margin, cursorY, pageWidth - margin, cursorY);
      cursorY += 8;
  };

  const addBodyText = (text: string) => {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(50);
      const lines = doc.splitTextToSize(text, contentWidth);
      checkPageBreak(lines.length * 5);
      doc.text(lines, margin, cursorY);
      cursorY += lines.length * 5 + 5;
  };

  const addJob = (role: string, company: string, date: string, bullets: string[]) => {
      checkPageBreak(20);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(0);
      
      // Role & Company
      const title = `${role} - ${company}`;
      doc.text(title, margin, cursorY);
      
      // Date
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(date, pageWidth - margin, cursorY, { align: "right" });
      cursorY += 6;
      
      // Bullets
      doc.setFontSize(10);
      doc.setTextColor(50);
      bullets.forEach(bullet => {
          const bulletText = `• ${bullet}`;
          const lines = doc.splitTextToSize(bulletText, contentWidth - 5);
          checkPageBreak(lines.length * 5);
          doc.text(lines, margin + 5, cursorY);
          cursorY += lines.length * 5;
      });
      cursorY += 4;
  };

  // --- CONTENT ---

  // OBJECTIVE
  addSectionTitle("Career Objective");
  addBodyText("MCA graduate and results-driven Flutter Developer with hands-on experience in designing, architecting, and deploying cross-platform mobile applications. Skilled in Dart, Flutter, state management (Bloc, Provider, GetX), and RESTful API integration. Adept at Firebase, Sqflite, and performance optimization. Strong foundation in Git-based collaboration and Agile methodologies.");

  // SKILLS
  addSectionTitle("Skills");
  checkPageBreak(25);
  doc.setFontSize(10);
  
  const skillSets = [
    { label: "Technical Skills:", val: "Flutter, Dart, Python, Django, HTML, CSS, JavaScript, Sqflite, Bloc, Provider, GetX, REST API's, Firebase, Git, GitHub, Postman, Figma." },
    { label: "Other Skills:", val: "Teamwork, Time Management, Leadership, Listening, Multitasking, Adaptability." },
    { label: "Languages:", val: "English (Fluent), Malayalam (Fluent), Hindi (Basic), Tamil (Conversational)" }
  ];

  skillSets.forEach(skill => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text(skill.label, margin, cursorY);
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(50);
    const valLines = doc.splitTextToSize(skill.val, contentWidth - 35);
    doc.text(valLines, margin + 35, cursorY);
    cursorY += valLines.length * 5 + 2;
  });
  cursorY += 5;

  // EXPERIENCE
  addSectionTitle("Experience");
  addJob(
      "Flutter Developer (Intern)", 
      "Global Health Opinion Inc", 
      "Nov 2023 - Present",
      [
          "Developed and maintained Flutter-based enterprise mobile applications for Android and iOS.",
          "Integrated RESTful APIs with backend services for seamless data exchange.",
          "Utilized Flutter, Dart, Bloc, GetX, Dio, and Figma."
      ]
  );
  addJob(
      "Flutter Developer (Intern)", 
      "Luminar TechnoLab", 
      "Feb 2023 - July 2023",
      [
          "Completed extensive six-month training on Flutter development.",
          "Gained hands-on experience with Bloc, Provider, Riverpod, REST APIs, Firebase, and SQflite."
      ]
  );

  // PROJECTS
  addSectionTitle("Projects");
  
  checkPageBreak(20);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(0);
  doc.text("PetCare and Rescue - Flutter", margin, cursorY);
  cursorY += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(50);
  const p1 = doc.splitTextToSize("• Developed a mobile application enabling users to report, adopt, and track rescued animals with integrated maps.", contentWidth - 5);
  doc.text(p1, margin + 5, cursorY);
  cursorY += p1.length * 5 + 4;

  checkPageBreak(20);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(0);
  doc.text("Chat Application - Flutter", margin, cursorY);
  cursorY += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(50);
  const p2 = doc.splitTextToSize("• Real-time chat app with Google Sign-In, Firebase Auth, and Firestore featuring instant messaging.", contentWidth - 5);
  doc.text(p2, margin + 5, cursorY);
  cursorY += p2.length * 5 + 4;

  checkPageBreak(20);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(0);
  doc.text("Saint Connect - Python Django", margin, cursorY);
  cursorY += 6;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(50);
  const p3 = doc.splitTextToSize("• Built a Church Management System for event scheduling, donation tracking, and member record management.", contentWidth - 5);
  doc.text(p3, margin + 5, cursorY);
  cursorY += p3.length * 5 + 5;

  // EDUCATION
  addSectionTitle("Education");
  
  checkPageBreak(15);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(0);
  doc.text("Master of Computer Application", margin, cursorY);
  doc.setFont("helvetica", "normal");
  doc.text("2023 - 2025", pageWidth - margin, cursorY, { align: "right" });
  cursorY += 5;
  doc.setFontSize(10);
  doc.setTextColor(50);
  doc.text("Mar Athanasios College For Advanced Studies, Thiruvalla | MG University", margin, cursorY);
  cursorY += 10;

  checkPageBreak(15);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.setTextColor(0);
  doc.text("Bachelor of Computer Application", margin, cursorY);
  doc.setFont("helvetica", "normal");
  doc.text("2020 - 2023", pageWidth - margin, cursorY, { align: "right" });
  cursorY += 5;
  doc.setFontSize(10);
  doc.setTextColor(50);
  doc.text("SAS SNDP YOGAM COLLEGE KONNI | MG University", margin, cursorY);

  doc.save("Bijin_B_Resume.pdf");
};