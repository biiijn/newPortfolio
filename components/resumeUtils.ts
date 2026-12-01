export const RESUME_PDF_URL = '/assets/aistudio/Bijin_B_resume-1_f892bc6b.pdf';

export const generateResumePDF = () => {
  const link = document.createElement('a');
  link.href = RESUME_PDF_URL;
  link.download = 'Bijin_B_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};