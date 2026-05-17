import {
  Cpu,
  Monitor,
  Network,
  Wrench,
  Radio,
  Wifi,
  TerminalSquare,
  Activity,
  Code,
  Users,
  Award,
  BookOpen,
} from "lucide-react";

export const skills = [
  { name: "Python", category: "Programming", icon: Code },
  { name: "MATLAB", category: "Tools", icon: Activity },
  { name: "IoT", category: "Domain", icon: Wifi },
  { name: "Embedded Systems", category: "Domain", icon: Cpu },
  { name: "Sensor Integration", category: "Hardware", icon: Radio },
  { name: "Analog Circuit Designing", category: "Hardware", icon: Monitor },
  { name: "Problem Solving", category: "Soft Skills", icon: Wrench },
  { name: "Teamwork", category: "Soft Skills", icon: Users },
];

export const projects = [
  {
    title: "Gesture Based Wheelchair",
    description: "A gesture-controlled wheelchair system utilizing sensor-based movement control and real-time embedded systems interfacing.",
    tags: ["Embedded Systems", "Sensors", "Real-time Control"],
    icon: Activity,
  },
  {
    title: "IoT Based Smart Medical Dispenser",
    description: "Automated medicine dispenser using IoT with sensors, communication modules, and a monitoring and alert system.",
    tags: ["IoT", "Sensors", "Automation"],
    icon: Wifi,
  },
];

export const experience = [
  {
    role: "Hardware and Networking Intern",
    company: "KELTRON",
    description: "Configured LAN, DNS, DHCP, FTP, ADDS. Worked with Windows Server 2022 and Red Hat Linux. Gained hands-on experience in troubleshooting, hardware maintenance, networking setup, and cable crimping.",
    icon: Network,
  },
  {
    role: "IoT Intern",
    company: "IEEE ComSoc & IEEE Sensors Council Kerala",
    description: "Explored IoT architecture and embedded systems. Developed sensor integration projects and gained exposure to real-world automation.",
    icon: Cpu,
  },
];

export const certifications = [
  { title: "NPTEL Certification", issuer: "NPTEL", icon: BookOpen },
  { title: "KELTRON Internship Certification", issuer: "KELTRON", icon: Award },
  { title: "IEEE IoT Internship Certification", issuer: "IEEE", icon: Award },
  { title: "Google Cloud Trust and Security Course", issuer: "Google", icon: TerminalSquare },
];
