import React from 'react';
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from './Icons';

const Contact: React.FC = () => {
  return (
    <footer className="py-8 text-center relative z-10 border-t border-slate-200 mt-8">
      <h2 className="text-3xl font-bold text-slate-900 mb-4">Get In Touch</h2>
      <p className="text-slate-800 mb-8 max-w-lg mx-auto">
        I'm currently open to new opportunities. Feel free to reach out if you have a project in mind or just want to connect.
      </p>
      <a 
        href="mailto:bijinbiju968@gmail.com"
        className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300"
      >
        Say Hello
      </a>
      <div className="mt-12 flex justify-center items-center space-x-8 text-slate-500">
        <a href="https://github.com/biiijn" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors duration-300">
          <GitHubIcon className="w-8 h-8" />
        </a>
        <a href="https://www.linkedin.com/in/bijin-b-" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500 transition-colors duration-300">
          <LinkedInIcon className="w-8 h-8" />
        </a>
        <a href="mailto:bijinbiju968@gmail.com" className="hover:text-blue-500 transition-colors duration-300">
          <MailIcon className="w-8 h-8" />
        </a>
        <a href="tel:8590637798" className="hover:text-blue-500 transition-colors duration-300">
          <PhoneIcon className="w-8 h-8" />
        </a>
      </div>
       <div className="mt-16 text-slate-500 text-sm">
        <p>Designed & Built by Bijin B</p>
      </div>
    </footer>
  );
};

export default Contact;