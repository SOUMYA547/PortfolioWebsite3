import React from 'react';
import { Github, ExternalLink } from 'lucide-react';
import { TextScramble } from './TextScramble';
import { CyberQuote } from './CyberQuote';

export const Projects = () => {
  const projects = [
    {
      title: 'Secure Linux Server Setup Hardening',
      description: 'Comprehensive Linux server hardening toolkit implementing security best practices, system configurations, and automated security measures.',
      github: 'https://github.com/SOUMYA547/Secure-Linux-Server-Setup-Hardening',
      technologies: ['Kali Linux', 'Virtual Machine', 'System Security', 'Server Hardening'],
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg'
    },
    {
      title: 'AI Fraud Detection System',
      description: 'Advanced AI-powered system for detecting and preventing fraudulent activities using machine learning algorithms and real-time analysis.',
      link: 'https://www.linkedin.com/posts/soumyakantamahapatra_cybersecurity-vulnerabilityassessment-infotactsolutions-activity-7333069356584620032-nQhl?utm_source=share&utm_medium=member_desktop&rcm=ACoAADoQ2YgBDgXIJuC2ACPV8AVPOG2J40dERrk',
      technologies: ['AI/ML', 'Fraud Detection', 'Python', 'Data Analysis'],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg'
    },
    {
      title: 'Image Encryptor',
      description: 'Secure image encryption tool that protects sensitive visual data using advanced encryption algorithms and cryptographic techniques.',
      github: 'https://github.com/SOUMYA547/Image-Encryptor',
      technologies: ['Python', 'Encryption', 'Image Processing', 'Cryptography'],
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg'
    },
    {
      title: 'Text Encryptor',
      description: 'Robust text encryption application that secures confidential messages and documents using strong encryption standards.',
      github: 'https://github.com/SOUMYA547/Text-Encryptor',
      technologies: ['Python', 'Encryption', 'Text Security', 'Cryptography'],
      image: 'https://images.pexels.com/photos/39624/padlock-lock-chain-key-39624.jpeg'
    },
    {
      title: 'AI Powered Stock Analysis System',
      description: 'Autonomous AI agent leveraging advanced LLM reasoning for real-time market analysis and intelligent trading execution.',
      github: 'https://github.com/SOUMYA547/Agentic-AI-Powered-Stock-Analysis-System',
      technologies: ['AI/ML', 'LLM', 'Finance', 'Python'],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg'
    },
    {
      title: 'Preventing Attacks on LLM',
      description: 'Architected a comprehensive defensive validation system designed to detect, intercept, and safely neutralise adversarial injection prompts, jailbreaks, and data-extraction vectors targeting LLM endpoints.',
      github: 'https://github.com/SOUMYA547/Persona-Shield-AI',
      technologies: ['Python', 'Prompt Hardening', 'Guardrails', 'Security Auditing'],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg'
    },
    {
      title: 'Software Vulnerability Detection System',
      description: 'Advanced system for detecting and identifying software vulnerabilities using machine learning and code analysis.',
      github: 'https://github.com/SOUMYA547/Software-Vulnerability-Detection-System',
      technologies: ['Python', 'ML', 'Security Analysis', 'Code Scanning'],
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg'
    },
    {
      title: 'Malware Detection using ML',
      description: 'Engineered an end-to-end classification pipeline featuring automated PE parsing and dimensionality reduction to isolate static and dynamic executable characteristics for malware classification.',
      github: 'https://github.com/SOUMYA547/Malware-Shield-AI',
      technologies: ['Python', 'Scikit-Learn', 'PE File Feature Extraction', 'Pandas', 'Docker', 'FastAPI', 'venv'],
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg'
    },
    {
      title: 'Deep learning Eye Tracker and Autism Screener',
      description: 'Developed a deep learning based eye tracking and autism screening system combining CNN based scanpath image analysis with questionnaire based machine learning, late fusion prediction, and Grad-CAM visualisation to support preliminary ASD screening.',
      github: 'https://github.com/SOUMYA547/Deep-Learning-Eye-Trackingand-Autism-Screener',
      technologies: ['Python', 'TensorFlow', 'Keras', 'MobileNetV2', 'Scikit-learn', 'CNN', 'Grad-CAM', 'Streamlit', 'Pandas', 'NumPy'],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg'
    },
    {
      title: 'Autonomous Incident Commander',
      description: 'Intelligent incident response system that autonomously manages and resolves security incidents with minimal human intervention.',
      github: 'https://github.com/SOUMYA547/Autonomous-Incident-Commander',
      technologies: ['AI', 'Incident Response', 'Automation', 'Security'],
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg'
    },
    {
      title: 'Bluetooth Chat App',
      description: 'Secure Bluetooth-based chat application enabling encrypted peer-to-peer communication for private messaging.',
      github: 'https://github.com/SOUMYA547/Bluetooth-Chat-App/tree/main/BluetoothChatApp',
      technologies: ['Android', 'Bluetooth', 'Java', 'Secure Communication'],
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg'
    },
    {
      title: 'Password Cracker',
      description: 'Advanced password cracking tool for security testing and vulnerability assessment of password-protected systems.',
      github: 'https://github.com/SOUMYA547/Password-Cracker',
      technologies: ['Python', 'Cryptography', 'Security Testing'],
      image: 'https://images.pexels.com/photos/39624/padlock-lock-chain-key-39624.jpeg'
    },
    {
      title: 'Anonymous FTP Scanner',
      description: 'Finds public FTP servers so administrators can secure exposed data and prevent unauthorized access.',
      github: 'https://github.com/SOUMYA547/Defence_Tools/blob/main/Anonymous_FTP_Scanner.py',
      technologies: ['Python', 'Network Security', 'FTP Analysis'],
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg'
    },
    {
      title: 'Brute Force FTP Accounts',
      description: 'Tests FTP passwords (with permission) to find weak credentials and improve security posture.',
      github: 'https://github.com/SOUMYA547/Defence_Tools/blob/main/Brute_Force_FTP_Accounts.py',
      technologies: ['Python', 'Brute Force', 'FTP Security'],
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg'
    },
    {
      title: 'Port Scanner',
      description: 'Discovers open ports so users can close unnecessary services and improve system security.',
      github: 'https://github.com/SOUMYA547/Defence_Tools/blob/main/Port_Scanner.py',
      technologies: ['Python', 'Network Analysis', 'Port Scanning'],
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg'
    },
    {
      title: 'Find Deleted Files',
      description: 'Restores deleted documents and photos for digital forensics and data recovery purposes.',
      github: 'https://github.com/SOUMYA547/Defence_Tools/blob/main/Find_Deleted_Files.py',
      technologies: ['Python', 'Digital Forensics', 'Data Recovery'],
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg'
    },
    {
      title: 'Keylogger',
      description: 'Logs keystrokes for consented usability testing or monitoring purposes in controlled environments.',
      github: 'https://github.com/SOUMYA547/Defence_Tools/blob/main/Keylogger.py',
      technologies: ['Python', 'System Monitoring', 'Security Testing'],
      image: 'https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg'
    },
    {
      title: 'File Password Cracker',
      description: 'Recovers access to your own password-protected files for legitimate recovery purposes.',
      github: 'https://github.com/SOUMYA547/File_Password_Cracker.py',
      technologies: ['Python', 'File Security', 'Password Recovery'],
      image: 'https://images.pexels.com/photos/39624/padlock-lock-chain-key-39624.jpeg'
    }
  ];

  return (
    <section id="projects" className="py-16 bg-black/60 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold inline-block border-b-2 border-green-400 pb-2">
            <TextScramble text="Security Projects" />
          </h2>
          <p className="text-gray-400 mt-4">
            Practical applications of cybersecurity knowledge and skills
          </p>
        </div>

        <CyberQuote />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-gray-900/80 backdrop-blur-sm rounded-lg overflow-hidden group hover:transform hover:translate-y-[-5px] transition-all duration-300 border border-green-400/30 hover:border-green-400/70 hover:shadow-lg hover:shadow-green-400/40"
            >
              <div className="h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm h-20">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="text-xs bg-black/60 text-green-400 px-2 py-1 rounded-full border border-green-400/30">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between">
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-green-400 hover:text-green-300 transition-colors"
                    >
                      <Github className="h-5 w-5 mr-1" /> Code
                    </a>
                  )}
                  {project.link && (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-green-400 hover:text-green-300 transition-colors"
                    >
                      <ExternalLink className="h-5 w-5 mr-1" /> View
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
