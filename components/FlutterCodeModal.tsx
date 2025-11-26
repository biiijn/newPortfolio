import React from 'react';

interface FlutterCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DART_CODE = `import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart'; // Add to pubspec.yaml

void main() {
  runApp(const BijinPortfolioApp());
}

class BijinPortfolioApp extends StatelessWidget {
  const BijinPortfolioApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Bijin B - Flutter Developer',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF3B82F6), // blue-500
          background: const Color(0xFFF8FAFC), // slate-50
        ),
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
      ),
      home: const PortfolioHomePage(),
    );
  }
}

class PortfolioHomePage extends StatefulWidget {
  const PortfolioHomePage({super.key});

  @override
  State<PortfolioHomePage> createState() => _PortfolioHomePageState();
}

class _PortfolioHomePageState extends State<PortfolioHomePage> {
  final ScrollController _scrollController = ScrollController();

  void _scrollToTop() {
    _scrollController.animateTo(0, 
      duration: const Duration(milliseconds: 500), 
      curve: Curves.easeInOut);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Stack(
        children: [
          // Background Effect
          Positioned.fill(
            child: Container(
              decoration: const BoxDecoration(
                gradient: RadialGradient(
                  center: Alignment(0, -0.2),
                  radius: 0.8,
                  colors: [
                    Color.fromRGBO(59, 130, 246, 0.05),
                    Colors.transparent,
                  ],
                ),
              ),
            ),
          ),
          CustomScrollView(
            controller: _scrollController,
            slivers: [
              SliverAppBar(
                title: RichText(
                  text: const TextSpan(
                    style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold, color: Color(0xFF0F172A)),
                    children: [
                      TextSpan(text: 'Bijin '),
                      TextSpan(text: 'B', style: TextStyle(color: Color(0xFF3B82F6))),
                    ],
                  ),
                ),
                floating: true,
                pinned: true,
                backgroundColor: const Color(0xFFF8FAFC).withOpacity(0.9),
                elevation: 0,
                bottom: PreferredSize(
                  preferredSize: const Size.fromHeight(1.0),
                  child: Container(color: Colors.grey.withOpacity(0.2), height: 1.0),
                ),
                actions: [
                  IconButton(
                    icon: const Icon(Icons.code, color: Colors.black87),
                    onPressed: () { /* Show Source Code */ },
                  ),
                ],
              ),
              SliverList(
                delegate: SliverChildListDelegate([
                  const HeroSection(),
                  const AboutSection(),
                  const SkillsSection(),
                  const ExperienceSection(),
                  const ProjectsSection(),
                  const EducationSection(),
                  const ContactSection(),
                  const SizedBox(height: 50),
                ]),
              ),
            ],
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: _scrollToTop,
        child: const Icon(Icons.arrow_upward),
      ),
    );
  }
}

class HeroSection extends StatelessWidget {
  const HeroSection({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 80),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'Bijin B',
            style: TextStyle(fontSize: 48, fontWeight: FontWeight.bold, color: Color(0xFF0F172A)),
          ),
          const SizedBox(height: 8),
          const Text(
            'Flutter Developer',
            style: TextStyle(fontSize: 32, fontWeight: FontWeight.w600, color: Color(0xFF3B82F6)),
          ),
          const SizedBox(height: 24),
          const Text(
            'I build pixel-perfect, engaging, and accessible mobile applications for Android and iOS.',
            style: TextStyle(fontSize: 18, color: Color(0xFF1E293B)),
          ),
          const SizedBox(height: 32),
          Row(
            children: [
              ElevatedButton(
                onPressed: () => launchUrl(Uri.parse('https://your-resume-link')),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF3B82F6),
                  foregroundColor: Colors.white,
                  padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                ),
                child: const Text('View Resume'),
              ),
              const SizedBox(width: 16),
              OutlinedButton(
                onPressed: () => launchUrl(Uri.parse('https://your-resume-link')),
                style: OutlinedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 16),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                ),
                child: const Text('Download Resume'),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class AboutSection extends StatelessWidget {
  const AboutSection({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(32.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildSectionTitle('About Me'),
          const SizedBox(height: 24),
          const Text(
            "Hello! I'm Bijin, a passionate Flutter Developer. My journey into mobile development began with curiosity and has grown into a career where I build seamless cross-platform experiences.",
            style: TextStyle(fontSize: 16, height: 1.6, color: Colors.black87),
          ),
          // Add more paragraphs...
        ],
      ),
    );
  }
}

class SkillsSection extends StatelessWidget {
  const SkillsSection({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(32.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildSectionTitle('Skills'),
          const SizedBox(height: 24),
          _buildSkillCategory("Technical Skills", [
            "Flutter", "Dart", "Python", "Django", "Bloc", "Provider", "GetX", "Firebase"
          ]),
          const SizedBox(height: 24),
          _buildSkillCategory("Other Skills", [
            "Teamwork", "Time Management", "Leadership", "Adaptability"
          ]),
        ],
      ),
    );
  }

  Widget _buildSkillCategory(String title, List<String> skills) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w600)),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: skills.map((skill) => Chip(
            label: Text(skill),
            backgroundColor: const Color(0xFFEFF6FF), // blue-50
            labelStyle: const TextStyle(color: Color(0xFF1D4ED8)), // blue-700
            side: BorderSide.none,
          )).toList(),
        ),
      ],
    );
  }
}

// Helper methods
Widget _buildSectionTitle(String title) {
  return Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text(title, style: const TextStyle(fontSize: 28, fontWeight: FontWeight.bold)),
      Container(
        margin: const EdgeInsets.only(top: 8),
        width: 60,
        height: 4,
        decoration: BoxDecoration(
          color: const Color(0xFF3B82F6),
          borderRadius: BorderRadius.circular(2),
        ),
      ),
    ],
  );
}

class ExperienceSection extends StatelessWidget {
  const ExperienceSection({super.key});
  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(32.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildSectionTitle('Experience'),
          const SizedBox(height: 32),
          _buildExperienceItem(
            "Flutter Developer - Intern", "Global Health Opinion Inc", "Nov 2023 - Present"
          ),
          const SizedBox(height: 24),
          _buildExperienceItem(
            "Flutter Developer - Intern", "Luminar TechnoLab", "Feb 2023 - July 2023"
          ),
        ],
      ),
    );
  }

  Widget _buildExperienceItem(String role, String company, String date) {
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Column(
          children: [
            Container(width: 12, height: 12, decoration: const BoxDecoration(color: Color(0xFF3B82F6), shape: BoxShape.circle)),
            Container(width: 2, height: 80, color: Colors.grey.shade200),
          ],
        ),
        const SizedBox(width: 16),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(role, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              Text(company, style: const TextStyle(color: Color(0xFF3B82F6))),
              Text(date, style: const TextStyle(color: Colors.grey)),
            ],
          ),
        )
      ],
    );
  }
}

class ProjectsSection extends StatelessWidget {
  const ProjectsSection({super.key});
  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(32.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildSectionTitle('Projects'),
          const SizedBox(height: 24),
          _buildProjectCard("PetCare and Rescue", "Flutter", "Developed a Pet Care app..."),
          const SizedBox(height: 16),
          _buildProjectCard("Chat Application", "Flutter", "Real-time chat with Firebase..."),
        ],
      ),
    );
  }

  Widget _buildProjectCard(String title, String subtitle, String desc) {
    return Card(
      elevation: 2,
      color: Colors.white,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            Text(subtitle, style: const TextStyle(color: Color(0xFF3B82F6), fontSize: 14)),
            const SizedBox(height: 8),
            Text(desc, style: const TextStyle(color: Colors.black87)),
          ],
        ),
      ),
    );
  }
}

class EducationSection extends StatelessWidget {
  const EducationSection({super.key});
  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.all(32.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildSectionTitle('Education'),
          const SizedBox(height: 24),
          const ListTile(
            title: Text("Master of Computer Application", style: TextStyle(fontWeight: FontWeight.bold)),
            subtitle: Text("Mar Athanasios College"),
            trailing: Text("2023-2025"),
          ),
        ],
      ),
    );
  }
}

class ContactSection extends StatelessWidget {
  const ContactSection({super.key});
  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(48),
      color: Colors.white,
      width: double.infinity,
      child: Column(
        children: [
          const Text("Get In Touch", style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
          const SizedBox(height: 24),
          ElevatedButton(
            onPressed: () => launchUrl(Uri.parse("mailto:bijinbiju968@gmail.com")),
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF3B82F6),
              foregroundColor: Colors.white,
              padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 16),
            ),
            child: const Text("Say Hello"),
          ),
        ],
      ),
    );
  }
}
`;

const FlutterCodeModal: React.FC<FlutterCodeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl h-[80vh] bg-[#1e1e1e] rounded-xl shadow-2xl overflow-hidden flex flex-col border border-slate-700">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#252526] border-b border-[#333]">
          <div className="flex items-center space-x-3">
             <div className="w-3 h-3 rounded-full bg-red-500"></div>
             <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
             <div className="w-3 h-3 rounded-full bg-green-500"></div>
             <span className="ml-4 text-sm font-mono text-slate-300">main.dart</span>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Code View */}
        <div className="flex-1 overflow-auto p-6 font-mono text-sm">
            <pre className="text-blue-100">
                {DART_CODE}
            </pre>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#252526] border-t border-[#333] flex justify-between items-center">
            <span className="text-xs text-slate-500">Generated Flutter Source Code</span>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(DART_CODE);
                alert("Code copied to clipboard!");
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded transition-colors"
            >
              Copy Code
            </button>
        </div>
      </div>
    </div>
  );
};

export default FlutterCodeModal;
