import { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion, AnimatePresence } from "motion/react";
import {
  HashRouter as Router,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { Textarea } from "./components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./components/ui/dialog";
import { DonationPayment } from "./components/DonationPayment";
import {
  BookOpen,
  Code,
  Users,
  Award,
  Lightbulb,
  Heart,
  Globe,
  Mail,
  MessageCircle,
  Play,
  ArrowRight,
  Target,
  Sparkles,
  GraduationCap,
  Laptop,
  ShieldCheck,
  Rocket,
  Phone,
  MapPin,
} from "lucide-react";
import {
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaTiktok,
  FaYoutube,
  FaTwitter,
} from "react-icons/fa";
import AboutPage from "./pages/AboutPage";
import ProgramsPage from "./pages/ProgramsPage";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import TeamPage from "./pages/TeamPage";
import GalleryPage from "./pages/GalleryPage";
import GalleryDetailPage from "./pages/GalleryDetailPage";
import DonatePage from "./pages/DonatePage";
import ContactPage from "./pages/ContactPage";
import RegisterPage from "./pages/RegisterPage";
import VolunteerPage from "./pages/VolunteerPage";
import PartnerPage from "./pages/PartnerPage";
import NotFoundPage from "./pages/NotFoundPage";
import { projects } from "./pages/pageData";
import logoImage from "../imports/Qaadatul-Ghad_Logo_(2).png";

// NavLink component with unique transitions
const NavLink = ({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 600);
  };

  return (
    <motion.div
      className="relative py-2 px-1 font-medium overflow-hidden cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link to={to} className="relative z-10 inline-block">
        <motion.span
          animate={{
            color: isHovered ? "#a7f3d0" : "#ffffff",
            textShadow: isHovered
              ? "0 0 8px rgba(167, 243, 208, 0.5)"
              : "0 0 0px rgba(255, 255, 255, 0)",
          }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          {children}
        </motion.span>
      </Link>

      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-emerald-200 via-white to-emerald-200"
        initial={{ width: "0%", opacity: 0 }}
        animate={{
          width: isHovered ? "100%" : "0%",
          opacity: isHovered ? 1 : 0,
        }}
        transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
      />

      {isClicked && (
        <motion.div
          className="absolute inset-0 bg-white rounded-full"
          initial={{ scale: 0, opacity: 0.6 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      )}

      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-300/20 to-transparent blur-sm"
        initial={{ opacity: 0, x: "-100%" }}
        animate={{
          opacity: isHovered ? 1 : 0,
          x: isHovered ? "100%" : "-100%",
        }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      />
    </motion.div>
  );
};

function HomePage() {
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [customAmount, setCustomAmount] = useState("");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [youthCount, setYouthCount] = useState(0);
  const [activeTab, setActiveTab] = useState("donate");
  const [isMonthlyDonation, setIsMonthlyDonation] = useState(false);
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [showSponsoredPopup, setShowSponsoredPopup] = useState(false);

  // Animated counter for youth sponsored
  useEffect(() => {
    const target = 500;
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setYouthCount(target);
        clearInterval(timer);
      } else {
        setYouthCount(Math.floor(current));
      }
    }, 16);

    return () => clearInterval(timer);
  }, []);

  // Show sponsored program popup on load
  useEffect(() => {
    setShowSponsoredPopup(true);
  }, []);

  const currencySymbols = {
    USD: "$",
    NGN: "₦",
    GBP: "£",
    EUR: "€",
  };

  const donationAmounts = {
    USD: [50, 250, 1000],
    NGN: [25000, 125000, 500000],
    GBP: [40, 200, 800],
    EUR: [45, 225, 900],
  };

  const programs = [
    {
      icon: <Code className="w-12 h-12 text-emerald-600" />,
      title: "Software Development Training",
      description:
        "Comprehensive bootcamps in web development, mobile apps, and software engineering fundamentals.",
      details:
        "Learn modern programming languages, frameworks, and industry best practices from experienced mentors.",
    },
    {
      icon: <Lightbulb className="w-12 h-12 text-emerald-600" />,
      title: "Innovation Labs",
      description:
        "Hands-on workshops where students build real-world projects solving community challenges.",
      details:
        "Collaborate on innovative solutions that address social, educational, and humanitarian needs.",
    },
    {
      icon: <Users className="w-12 h-12 text-emerald-600" />,
      title: "Mentorship Program",
      description:
        "One-on-one guidance from industry professionals to accelerate career growth.",
      details:
        "Connect with experienced tech professionals who provide personalized career coaching and technical guidance.",
    },
    {
      icon: <Award className="w-12 h-12 text-emerald-600" />,
      title: "Tech Scholarships",
      description:
        "Financial support for courses, certifications, and educational resources.",
      details:
        "Receive funding for online courses, bootcamps, certifications, and necessary tech equipment.",
    },
  ];

  const currentSponsoredProgram = projects[0]; // QuranLearn App

  const team = [
    {
      name: "Dr. Ahmed Hassan",
      role: "Founder & Director",
      bio: "20+ years in tech education, passionate about building opportunities for Muslim youth.",
      image:
        "https://images.unsplash.com/photo-1758873268631-fa944fc5cad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVtYmVycyUyMGRpdmVyc2UlMjB3b3JrcGxhY2UlMjBwb3J0cmFpdHN8ZW58MXx8fHwxNzc3MjgzMjk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      social: {
        linkedin: "https://linkedin.com/in/dr-ahmed-hassan",
        facebook: "https://facebook.com/dr.ahmed.hassan",
        instagram: "https://instagram.com/dr.ahmed.hassan",
        tiktok: "https://tiktok.com/@dr.ahmed.hassan",
        youtube: "https://youtube.com/@dr.ahmedhassan",
        x: "https://x.com/drahmedhassan",
      },
    },
    {
      name: "Maryam Al-Rashid",
      role: "Program Director",
      bio: "Former Google engineer, dedicated to creating impactful education programs.",
      image:
        "https://images.unsplash.com/photo-1573496129783-779a090a72f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVtYmVycyUyMGRpdmVyc2UlMjB3b3JrcGxhY2UlMjBwb3J0cmFpdHN8ZW58MXx8fHwxNzc3MjgzMjk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      social: {
        linkedin: "https://linkedin.com/in/maryam-al-rashid",
        facebook: "https://facebook.com/maryam.al.rashid",
        instagram: "https://instagram.com/maryam.al.rashid",
        tiktok: "https://tiktok.com/@maryam.al.rashid",
        youtube: "https://youtube.com/@maryamalrashid",
        x: "https://x.com/maryamalrashid",
      },
    },
    {
      name: "Ibrahim Khan",
      role: "Technical Lead",
      bio: "Software architect specializing in mentoring young developers and code reviews.",
      image:
        "https://images.unsplash.com/photo-1758518731468-98e90ffd7430?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVtYmVycyUyMGRpdmVyc2UlMjB3b3JrcGxhY2UlMjBwb3J0cmFpdHN8ZW58MXx8fHwxNzc3MjgzMjk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      social: {
        linkedin: "https://linkedin.com/in/ibrahim-khan",
        facebook: "https://facebook.com/ibrahim.khan",
        instagram: "https://instagram.com/ibrahim.khan",
        tiktok: "https://tiktok.com/@ibrahim.khan",
        youtube: "https://youtube.com/@ibrahimkhan",
        x: "https://x.com/ibrahimkhan",
      },
    },
    {
      name: "Zainab Omar",
      role: "Community Manager",
      bio: "Building and nurturing our global community of Muslim tech enthusiasts.",
      image:
        "https://images.unsplash.com/photo-1573497701240-345a300b8d36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxwcm9mZXNzaW9uYWwlMjB0ZWFtJTIwbWVtYmVycyUyMGRpdmVyc2UlMjB3b3JrcGxhY2UlMjBwb3J0cmFpdHN8ZW58MXx8fHwxNzc3MjgzMjk4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      social: {
        linkedin: "https://linkedin.com/in/zainab-omar",
        facebook: "https://facebook.com/zainab.omar",
        instagram: "https://instagram.com/zainab.omar",
        tiktok: "https://tiktok.com/@zainab.omar",
        youtube: "https://youtube.com/@zainabomar",
        x: "https://x.com/zainabomar",
      },
    },
  ];

  const advisors = [
    {
      name: "Sheikh Dr. Yusuf Abdullah",
      role: "Islamic Ethics Advisor",
      expertise: "Ensuring programs align with Islamic values and principles",
    },
    {
      name: "Dr. Mariam Osman",
      role: "Education Consultant",
      expertise: "Curriculum design and pedagogical excellence",
    },
    {
      name: "Omar Farooq",
      role: "Tech Industry Advisor",
      expertise: "Former Microsoft VP, career pathway guidance",
    },
  ];

  const galleryCollections = [
    {
      id: "sensitisation",
      title: "Sensitisation Images",
      description:
        "Awareness events and outreach activities that promote ethical technology use in our communities.",
      cover:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      images: [
        {
          url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Community awareness session",
        },
        {
          url: "https://images.unsplash.com/photo-1515165562835-c219a7176205?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Youth seminar for technology ethics",
        },
        {
          url: "https://images.unsplash.com/photo-1485217988980-11786ced9454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Public engagement meeting",
        },
        {
          url: "https://images.unsplash.com/photo-1485217988980-11786ced9454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Educators discussing outreach",
        },
      ],
    },
    {
      id: "workshop",
      title: "Workshop Images",
      description:
        "Hands-on workshops where learners build digital skills through real projects and collaboration.",
      cover:
        "https://images.unsplash.com/photo-1557804506-669a67965ba0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      images: [
        {
          url: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Workshop participants coding together",
        },
        {
          url: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Instructor guiding students",
        },
        {
          url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Team collaboration in the lab",
        },
        {
          url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Practical coding session",
        },
      ],
    },
    {
      id: "dawah",
      title: "Da’wah Program Images",
      description:
        "Capturing the spirit of spiritual guidance and community learning through our Da’wah programs.",
      cover:
        "https://images.unsplash.com/photo-1518976024611-0d4cb4a5f71b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      images: [
        {
          url: "https://images.unsplash.com/photo-1500534623283-312aade485b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Spiritual discussion session",
        },
        {
          url: "https://images.unsplash.com/photo-1513438554505-101c9d5c9567?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Community circle for dawah",
        },
        {
          url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Focused learning in a mosque hall",
        },
        {
          url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Inspirational group session",
        },
      ],
    },
    {
      id: "ict",
      title: "ICT Training Images",
      description:
        "Classroom-based ICT training improving digital fluency for young Muslim learners.",
      cover:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      images: [
        {
          url: "https://images.unsplash.com/photo-1518770660439-4636190af475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Students learning ICT skills",
        },
        {
          url: "https://images.unsplash.com/photo-1515263487990-61c83b6f79c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Laptop-based training",
        },
        {
          url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Digital learning environment",
        },
        {
          url: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "ICT lab session",
        },
      ],
    },
    {
      id: "outreach",
      title: "Community Outreach Images",
      description:
        "Photos from our outreach activities and events that connect technology with social impact.",
      cover:
        "https://images.unsplash.com/photo-1509099836639-18ba6e97d6c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      images: [
        {
          url: "https://images.unsplash.com/photo-1472220625704-91e1462799b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Volunteers supporting local youth",
        },
        {
          url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Mobile learning outreach",
        },
        {
          url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Community collaboration event",
        },
        {
          url: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Supporting neighborhood programs",
        },
      ],
    },
    {
      id: "seminar",
      title: "Seminar & Conference Images",
      description:
        "Highlights from conferences, seminars, and leadership events hosted by Qaadatul-Ghad.",
      cover:
        "https://images.unsplash.com/photo-1488998527040-85054a85150d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1200",
      images: [
        {
          url: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Conference keynote session",
        },
        {
          url: "https://images.unsplash.com/photo-1495020689067-958852a7765e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Audience engaged in discussion",
        },
        {
          url: "https://images.unsplash.com/photo-1521747116042-5a810fda9664?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Networking after the seminar",
        },
        {
          url: "https://images.unsplash.com/photo-1533658925628-5dc4f2c8891d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
          caption: "Panel discussion on technology",
        },
      ],
    },
  ];

  const programInterests = [
    "Software Development Training",
    "Innovation Labs",
    "Mentorship Program",
    "Tech Scholarships",
    "Web Development Bootcamp",
    "Mobile App Development",
    "Data Science & AI",
    "Cybersecurity Training",
    "Cloud Computing",
    "UI/UX Design",
    "Digital Marketing",
    "Blockchain Technology",
    "Game Development",
    "DevOps Engineering",
    "Network Administration",
    "Other (Please specify)",
  ];

  const objectives = [
    {
      icon: <GraduationCap className="w-10 h-10 text-emerald-600" />,
      title: "Promote Digital Literacy",
      description:
        "Empowering Muslim youths with essential digital skills and technology knowledge to thrive in the modern world.",
    },
    {
      icon: <Users className="w-10 h-10 text-emerald-600" />,
      title: "Build Supportive Network",
      description:
        "Creating a strong community of young Muslim technologists who support and inspire each other.",
    },
    {
      icon: <Laptop className="w-10 h-10 text-emerald-600" />,
      title: "Provide Tools & Resources",
      description:
        "Equipping Muslim youths with necessary hardware, software tools, and learning resources.",
    },
    {
      icon: <Sparkles className="w-10 h-10 text-emerald-600" />,
      title: "Empower Women in Tech",
      description:
        "Establishing initiatives specifically designed to empower Muslim girls and women in technology.",
    },
    {
      icon: <Rocket className="w-10 h-10 text-emerald-600" />,
      title: "Startup Mentorship",
      description:
        "Providing guidance, training, and resources for Muslim youths launching tech startups or projects.",
    },
    {
      icon: <Code className="w-10 h-10 text-emerald-600" />,
      title: "Foster Coding Skills",
      description:
        "Developing strong coding and programming foundations among Muslim youth through hands-on training.",
    },
    {
      icon: <Award className="w-10 h-10 text-emerald-600" />,
      title: "Improve STEM Education",
      description:
        "Enhancing STEM education programs tailored to the needs of Muslim communities.",
    },
    {
      icon: <ShieldCheck className="w-10 h-10 text-emerald-600" />,
      title: "Guide Ethical Technology Use",
      description:
        "Teaching responsible technology use to reduce social vices and promote positive digital citizenship.",
    },
  ];

  const whatWeDo = [
    {
      icon: <BookOpen className="w-12 h-12 text-white" />,
      title: "Technology & Da'wah",
      description:
        "We blend technology education with Islamic values, guiding Muslim youth to use digital tools for good while staying true to their faith.",
      color: "bg-emerald-600",
    },
    {
      icon: <Users className="w-12 h-12 text-white" />,
      title: "Workshops & Training",
      description:
        "Hands-on workshops teaching coding, app development, cybersecurity, and other essential tech skills in a halal environment.",
      color: "bg-emerald-700",
    },
    {
      icon: <Lightbulb className="w-12 h-12 text-white" />,
      title: "Sensitization Programs",
      description:
        "Awareness programs educating Muslim youth about the right use of technology, digital ethics, and online safety from an Islamic perspective.",
      color: "bg-emerald-600",
    },
    {
      icon: <GraduationCap className="w-12 h-12 text-white" />,
      title: "Orientation Sessions",
      description:
        "Comprehensive orientation programs introducing Muslim youth to technology careers, opportunities, and pathways aligned with Islamic principles.",
      color: "bg-emerald-700",
    },
  ];

  const heroImages = [
    "https://images.unsplash.com/photo-1756273343749-63f7d6ea0cda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1632835256083-f044d6a859ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1531498860502-7c67cf02f657?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1699495592088-f63b5d1b1e83?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1528901166007-3784c7dd3653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1653669487404-09c3617c2b6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw2fHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1531497082986-2422f7b87330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1663507898277-e4f94adc9333?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1622675273018-0d0bbb4a7d99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    "https://images.unsplash.com/photo-1571391756721-0e5caf1d8f80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8ZGl2ZXJzZSUyMHN0dWRlbnRzJTIwY29kaW5nJTIwdGVjaG5vbG9neSUyMHdvcmtzaG9wJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NzcyODI1MzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    fade: true,
    cssEase: "ease-in-out",
    arrows: false,
  };

  return (
    <div className="size-full bg-white overflow-y-auto">
      {/* Navigation */}
      <nav className="bg-emerald-600 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3">
              <div className="w-20 h-20 flex items-center justify-center p-1 bg-white rounded-lg shadow-md">
                <img
                  src={logoImage}
                  alt="Qaadatul-Ghad Logo"
                  className="w-full h-full object-contain filter drop-shadow-sm"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-bold text-xl tracking-tight">
                    Qaadatul-Ghad
                  </h1>
                  <span
                    className="text-sm font-semibold text-emerald-100"
                    dir="rtl"
                  >
                    قادة الغد
                  </span>
                </div>
                <p className="text-xs font-medium text-emerald-100">
                  Empowering Muslim Youth Through Technology
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/about">About</NavLink>
              <NavLink to="/about">What We Do</NavLink>
              <NavLink to="/programs">Programs</NavLink>
              <NavLink to="/projects">Projects</NavLink>
              <NavLink to="/team">Team</NavLink>
              <NavLink to="/gallery">Gallery</NavLink>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link to="/donate">
                  <Button className="bg-white text-emerald-600 hover:bg-emerald-50 font-bold shadow-lg hover:shadow-xl transition-shadow">
                    Donate
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Qaadatul-Ghad
                <br />
                <span className="text-emerald-600">
                  Islamic Foundation for Technology
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed border-l-4 border-emerald-600 pl-4">
                Building tomorrow's leaders by sponsoring Muslim youth in
                technological skills and innovation. We believe in nurturing
                talent with Islamic values at the core.
              </p>
              <div className="flex items-center gap-4 pt-4">
                <Users className="w-12 h-12 text-emerald-600" />
                <div>
                  <div className="text-3xl font-bold text-emerald-600">
                    {youthCount}+
                  </div>
                  <p className="text-gray-600">Youth Sponsored</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link to="/programs">
                  <Button
                    size="lg"
                    className="bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    Explore Programs
                  </Button>
                </Link>
                <Link to="/register">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
                  >
                    Apply Now
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right Image Carousel */}
            <div className="relative">
              <Slider {...sliderSettings}>
                {heroImages.map((image, index) => (
                  <div key={index} className="outline-none">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                      <img
                        src={image}
                        alt={`Students learning technology ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                        <p className="text-white text-sm">
                          Empowering the next generation
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              About Our Foundation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Qaadatul-Ghad means "Leaders of Tomorrow" - a name that reflects
              our commitment to preparing the next generation of Muslim tech
              leaders.
            </p>
            <Link to="/about">
              <Button
                variant="outline"
                className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
              >
                Read More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1531497082986-2422f7b87330?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Students collaborating"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Our Mission
                </h3>
                <p className="text-gray-700">
                  To empower Muslim youth with cutting-edge technological skills
                  while maintaining Islamic values and ethics (Da'wah). We
                  provide sponsorship, mentorship, and guidance on using
                  technology in the right manner to reduce social vices and
                  build a positive digital future.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Our Vision
                </h3>
                <p className="text-gray-700">
                  A world where Muslim youth are at the forefront of
                  technological innovation, creating ethical solutions that
                  benefit humanity while upholding Islamic principles of
                  justice, compassion, and excellence through proper technology
                  use.
                </p>
              </div>
              <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-r-lg">
                <p className="italic text-gray-800">
                  "The best of people are those who bring most benefit to the
                  rest of mankind."
                </p>
                <p className="text-sm text-emerald-700 mt-2">
                  - Prophet Muhammad (ﷺ)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section id="what-we-do" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What We Do
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine technology education with Islamic values (Da'wah),
              guiding Muslim youth to use technology responsibly and ethically
              while building their skills for the digital future.
            </p>
          </div>

          {/* Main Activities */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {whatWeDo.map((activity, index) => (
              <Card
                key={index}
                className={`${activity.color} text-white border-none hover:shadow-2xl transition-shadow`}
              >
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="flex justify-center mb-4">
                    {activity.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{activity.title}</h3>
                  <p className="text-emerald-50">{activity.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Our Objectives */}
          <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Our Objectives
              </h3>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Comprehensive goals driving our mission to empower Muslim youth
                through technology and Islamic guidance
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {objectives.map((objective, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="mb-4">{objective.icon}</div>
                  <h4 className="font-bold text-lg mb-2 text-gray-900">
                    {objective.title}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {objective.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* How Technology Meets Da'wah */}
          <div className="mt-16 bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-8 md:p-12 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">
                  Technology Meets Da'wah
                </h3>
                <p className="text-emerald-100 mb-6">
                  Our unique approach integrates Islamic teachings with modern
                  technology education. We don't just teach coding and tech
                  skills—we guide our youth to use these tools for positive
                  impact, ethical innovation, and serving their communities
                  while staying true to Islamic values.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <Target className="w-5 h-5 text-emerald-300 mt-1 flex-shrink-0" />
                    <span>
                      Teaching ethical technology use from an Islamic
                      perspective
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-300 mt-1 flex-shrink-0" />
                    <span>
                      Protecting youth from digital harm and social vices
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-emerald-300 mt-1 flex-shrink-0" />
                    <span>
                      Building tech solutions that benefit the Muslim community
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Heart className="w-5 h-5 text-emerald-300 mt-1 flex-shrink-0" />
                    <span>
                      Nurturing character alongside technical competence
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1528901166007-3784c7dd3653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxkaXZlcnNlJTIwc3R1ZGVudHMlMjBjb2RpbmclMjB0ZWNobm9sb2d5JTIwd29ya3Nob3AlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc3NzI4MjUzM3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Technology and Da'wah"
                  className="rounded-lg shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section id="impact" className="py-16 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl md:text-5xl font-bold mb-2">
                {youthCount}+
              </div>
              <p className="text-emerald-100">Youth Sponsored</p>
            </div>
            <div className="p-6">
              <div className="text-4xl md:text-5xl font-bold mb-2">25+</div>
              <p className="text-emerald-100">Countries Reached</p>
            </div>
            <div className="p-6">
              <div className="text-4xl md:text-5xl font-bold mb-2">150+</div>
              <p className="text-emerald-100">Tech Mentors</p>
            </div>
            <div className="p-6">
              <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
              <p className="text-emerald-100">Job Placement Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Programs
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive pathways to tech excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-shadow duration-300"
              >
                <CardHeader>
                  <div className="mb-4">{program.icon}</div>
                  <CardTitle className="text-2xl">{program.title}</CardTitle>
                  <CardDescription className="text-base">
                    {program.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 mb-4">{program.details}</p>
                  <Link to="/register">
                    <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                      Apply Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/programs">
              <Button
                size="lg"
                variant="outline"
                className="border-emerald-600 text-emerald-600 hover:bg-emerald-50"
              >
                Explore More <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600">
              Transforming lives through technology
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4 italic">
                  "The mentorship program changed my life. I went from knowing
                  nothing about coding to landing a job at a top tech company in
                  just 8 months."
                </p>
                <p className="font-semibold text-emerald-600">
                  - Zaynab M., Software Engineer
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4 italic">
                  "The scholarship helped me afford the certifications I needed.
                  Now I'm building apps that serve my community."
                </p>
                <p className="font-semibold text-emerald-600">
                  - Abdullah K., Mobile Developer
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4 italic">
                  "Innovation Labs taught me to think creatively and solve real
                  problems. My project now helps thousands of Muslims daily."
                </p>
                <p className="font-semibold text-emerald-600">
                  - Maryam S., Tech Entrepreneur
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Student Projects
            </h2>
            <p className="text-xl text-gray-600">
              Innovative solutions built by our students
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500">
                    <strong>Tech Stack:</strong> {project.tech}
                  </p>
                  <Link
                    to={`/projects/${project.id}`}
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive text-primary-foreground h-9 px-4 py-2 mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    View Project
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-xl text-gray-600">
              Dedicated professionals driving our mission
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {team.map((member, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-xl transition-shadow overflow-hidden"
              >
                <div className="relative h-56 bg-gray-100 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-emerald-600 mb-3">{member.role}</p>
                  <p className="text-sm text-gray-600 mb-4">{member.bio}</p>
                  <div className="flex flex-wrap justify-center gap-3">
                    {Object.entries(member.social).map(([platform, url]) => {
                      const iconMap: Record<string, React.ElementType> = {
                        linkedin: FaLinkedin,
                        facebook: FaFacebook,
                        instagram: FaInstagram,
                        tiktok: FaTiktok,
                        youtube: FaYoutube,
                        x: FaTwitter,
                      };
                      const Icon = iconMap[platform];

                      return (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noreferrer"
                          className="w-9 h-9 rounded-full border border-gray-200 bg-white text-gray-600 shadow-sm flex items-center justify-center transition duration-300 hover:border-emerald-500 hover:bg-emerald-600 hover:text-white"
                          aria-label={platform}
                          title={platform}
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Advisory Board
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {advisors.map((advisor, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <h4 className="font-bold text-lg mb-1">{advisor.name}</h4>
                  <p className="text-emerald-600 mb-2">{advisor.role}</p>
                  <p className="text-sm text-gray-600">{advisor.expertise}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Gallery Collections
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our program photo albums by category — each collection
              opens into a responsive, modern image gallery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {galleryCollections.map((collection) => (
              <Link
                key={collection.id}
                to={`/gallery/${collection.id}`}
                className="group overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={collection.cover}
                    alt={collection.title}
                    loading="lazy"
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 to-transparent opacity-90"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-2xl font-semibold">
                      {collection.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-100">
                      {collection.description}
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-emerald-600 font-semibold">
                      {collection.images.length} photos
                    </span>
                    <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                      View album
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Story</h2>
          <p className="text-xl mb-8 text-gray-300">
            Watch how we're making a difference
          </p>
          <div className="relative bg-black rounded-lg overflow-hidden aspect-video flex items-center justify-center mb-8">
            <Button
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 rounded-full p-8"
            >
              <Play className="w-12 h-12" />
            </Button>
          </div>
          <Link to="/about">
            <Button
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-gray-900"
            >
              Read More <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Get Involved Section */}
      <section id="get-involved" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Get Involved
            </h2>
            <p className="text-lg text-gray-600">
              Join us in empowering Muslim youth. There are many ways to make a
              difference.
            </p>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/donate">
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Heart className="w-5 h-5 mr-2" />
                Donate
              </Button>
            </Link>
            <Link to="/volunteer">
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Users className="w-5 h-5 mr-2" />
                Volunteer as Tutor
              </Button>
            </Link>
            <Link to="/partner">
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <Globe className="w-5 h-5 mr-2" />
                Become a Partner
              </Button>
            </Link>
          </div>

          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="hidden">
              <TabsTrigger value="donate">Donate</TabsTrigger>
              <TabsTrigger value="volunteer">Volunteer as Tutor</TabsTrigger>
              <TabsTrigger value="partner">Partner</TabsTrigger>
            </TabsList>

            <TabsContent value="donate" className="mt-6">
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
                  Support Our Mission
                </h3>
                <p className="text-center text-gray-600 mb-8">
                  Your donations help us provide scholarships, mentorship, and
                  resources to Muslim youth worldwide. Every contribution makes
                  a difference in transforming lives.
                </p>

                <div className="max-w-2xl mx-auto bg-white rounded-lg border border-gray-200 p-8 shadow-sm">
                  {/* Currency Selector */}
                  <div className="mb-6">
                    <Label
                      htmlFor="currency-select"
                      className="mb-3 block text-center"
                    >
                      Select Currency
                    </Label>
                    <div className="grid grid-cols-4 gap-3">
                      {Object.keys(currencySymbols).map((currency) => (
                        <button
                          key={currency}
                          onClick={() => {
                            setSelectedCurrency(currency);
                            setSelectedAmount(null);
                            setCustomAmount("");
                          }}
                          className={`py-3 px-4 rounded-lg border-2 font-semibold transition ${
                            selectedCurrency === currency
                              ? "border-emerald-600 bg-emerald-600 text-white"
                              : "border-gray-300 bg-white text-gray-700 hover:border-emerald-600"
                          }`}
                        >
                          {
                            currencySymbols[
                              currency as keyof typeof currencySymbols
                            ]
                          }{" "}
                          {currency}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Preset Amounts */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {donationAmounts[
                      selectedCurrency as keyof typeof donationAmounts
                    ].map((amount, index) => {
                      const labels = [
                        "Sponsor books & materials",
                        "Fund a course",
                        "Full sponsorship",
                      ];
                      return (
                        <div
                          key={amount}
                          className={`border-2 rounded-lg p-6 text-center cursor-pointer transition ${
                            selectedAmount === amount
                              ? "border-emerald-600 bg-emerald-50"
                              : "border-emerald-600 hover:bg-emerald-50"
                          }`}
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount(amount.toString());
                          }}
                        >
                          <div className="text-2xl font-bold text-emerald-600 mb-2">
                            {
                              currencySymbols[
                                selectedCurrency as keyof typeof currencySymbols
                              ]
                            }
                            {amount.toLocaleString()}
                          </div>
                          <div className="text-sm text-gray-600">
                            {labels[index]}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="donor-name">Full Name</Label>
                        <Input
                          id="donor-name"
                          placeholder="Your name"
                          className="border-gray-300"
                          value={donorName}
                          onChange={(e) => setDonorName(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="donor-email">Email</Label>
                        <Input
                          id="donor-email"
                          type="email"
                          placeholder="your.email@example.com"
                          className="border-gray-300"
                          value={donorEmail}
                          onChange={(e) => setDonorEmail(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="donation-amount">
                        Donation Amount ({selectedCurrency})
                      </Label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                          {
                            currencySymbols[
                              selectedCurrency as keyof typeof currencySymbols
                            ]
                          }
                        </span>
                        <Input
                          id="donation-amount"
                          type="number"
                          placeholder="Enter custom amount or select above"
                          className="pl-10 border-gray-300"
                          value={customAmount}
                          onChange={(e) => {
                            setCustomAmount(e.target.value);
                            setSelectedAmount(null);
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 py-2">
                      <input
                        type="checkbox"
                        id="monthly-donation"
                        className="w-4 h-4 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
                        checked={isMonthlyDonation}
                        onChange={(e) => setIsMonthlyDonation(e.target.checked)}
                      />
                      <Label
                        htmlFor="monthly-donation"
                        className="cursor-pointer"
                      >
                        Make this a monthly donation
                      </Label>
                    </div>

                    {/* Payment Component */}
                    <DonationPayment
                      amount={customAmount}
                      currency={selectedCurrency}
                      donorName={donorName}
                      donorEmail={donorEmail}
                      isMonthly={isMonthlyDonation}
                      onSuccess={() => {
                        alert("Thank you for your generous donation!");
                        setCustomAmount("");
                        setDonorName("");
                        setDonorEmail("");
                        setSelectedAmount(null);
                        setIsMonthlyDonation(false);
                      }}
                      onError={(error) => alert(error)}
                    />
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="volunteer" className="mt-6">
              <Card className="border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle>Become a Tech Tutor</CardTitle>
                  <CardDescription>
                    Share your expertise and mentor the next generation
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="tutor-name">Full Name</Label>
                    <Input
                      id="tutor-name"
                      placeholder="Your name"
                      className="border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tutor-email">Email</Label>
                    <Input
                      id="tutor-email"
                      type="email"
                      placeholder="your.email@example.com"
                      className="border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="expertise">Area of Expertise</Label>
                    <Input
                      id="expertise"
                      placeholder="e.g., Web Development, Data Science"
                      className="border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experience">Years of Experience</Label>
                    <Input
                      id="experience"
                      type="number"
                      placeholder="0"
                      className="border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="availability">
                      Weekly Availability (hours)
                    </Label>
                    <Input
                      id="availability"
                      type="number"
                      placeholder="0"
                      className="border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tutor-message">
                      Why do you want to volunteer?
                    </Label>
                    <Textarea
                      id="tutor-message"
                      placeholder="Tell us about your motivation..."
                      rows={4}
                      className="border-gray-300"
                    />
                  </div>

                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 py-6">
                    Submit Application
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="partner" className="mt-6">
              <Card className="border-gray-200 shadow-sm">
                <CardHeader>
                  <CardTitle>Partnership Opportunities</CardTitle>
                  <CardDescription>
                    Collaborate with us to amplify our impact
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="org-name">Organization Name</Label>
                    <Input
                      id="org-name"
                      placeholder="Your organization"
                      className="border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Contact Person</Label>
                    <Input
                      id="contact-name"
                      placeholder="Your name"
                      className="border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      placeholder="contact@organization.com"
                      className="border-gray-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="partnership-type">Partnership Type</Label>
                    <Select>
                      <SelectTrigger
                        id="partnership-type"
                        className="border-gray-300"
                      >
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sponsor">
                          Corporate Sponsorship
                        </SelectItem>
                        <SelectItem value="training">
                          Training Partnership
                        </SelectItem>
                        <SelectItem value="hiring">
                          Hiring Partnership
                        </SelectItem>
                        <SelectItem value="tech">
                          Technology Partnership
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="partner-message">
                      Tell us about your organization and partnership ideas
                    </Label>
                    <Textarea
                      id="partner-message"
                      placeholder="Describe your proposal..."
                      rows={5}
                      className="border-gray-300"
                    />
                  </div>

                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700 py-6">
                    Submit Inquiry
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Get in Touch & Apply for Sponsorship */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Get in Touch */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Get in Touch
              </h2>
              <p className="text-gray-600 mb-8">
                Ready to make a difference? We're here to help Muslim youth
                achieve their dreams. Reach out to learn more about our programs
                and opportunities for sponsorship.
              </p>

              <div className="space-y-6">
                <Card className="border-l-4 border-emerald-600">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                        <p className="text-gray-600">info@qaadatulghad.org</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-emerald-600">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">Phone</h3>
                        <p className="text-gray-600">+234 (0) 123 456 7890</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-emerald-600">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">
                          Location
                        </h3>
                        <p className="text-gray-600">
                          Lagos - Serving Muslim youth worldwide
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Apply for Sponsorship */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Apply for Sponsorship
              </h2>
              <Card className="shadow-lg">
                <CardContent className="pt-6 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="full-name">Full Name</Label>
                    <Input id="full-name" placeholder="Your full name" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email-address">Email Address</Label>
                    <Input
                      id="email-address"
                      type="email"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" placeholder="Your country" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="program-interest">Program Interest</Label>
                    <Select>
                      <SelectTrigger id="program-interest">
                        <SelectValue placeholder="Select a program" />
                      </SelectTrigger>
                      <SelectContent>
                        {programInterests.map((program) => (
                          <SelectItem
                            key={program}
                            value={program.toLowerCase().replace(/\s+/g, "-")}
                          >
                            {program}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="other-program">
                      If Other, please specify
                    </Label>
                    <Input
                      id="other-program"
                      placeholder="Specify program interest"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="background">
                      Educational Background & Tech Experience
                    </Label>
                    <Textarea
                      id="background"
                      placeholder="Tell us about your background..."
                      rows={3}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="why-sponsor">
                      Why should we sponsor you?
                    </Label>
                    <Textarea
                      id="why-sponsor"
                      placeholder="Tell us your story..."
                      rows={3}
                    />
                  </div>

                  <Button className="w-full bg-emerald-600 hover:bg-emerald-700">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Submit Application
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-16 h-16 flex items-center justify-center p-1.5 bg-gray-800 rounded-lg border-2 border-emerald-600/30 shadow-lg">
                  <img
                    src={logoImage}
                    alt="Qaadatul-Ghad Logo"
                    className="w-full h-full object-contain filter brightness-110"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-lg tracking-tight">
                    Qaadatul-Ghad
                  </h3>
                  <p
                    className="text-xs font-semibold text-emerald-400"
                    dir="rtl"
                  >
                    قادة الغد
                  </p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Islamic Foundation for Technology - Empowering Muslim youth
                through tech education and mentorship.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <Link to="/" className="hover:text-emerald-400 transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="hover:text-emerald-400 transition"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="hover:text-emerald-400 transition"
                  >
                    What We Do
                  </Link>
                </li>
                <li>
                  <Link
                    to="/programs"
                    className="hover:text-emerald-400 transition"
                  >
                    Programs
                  </Link>
                </li>
                <li>
                  <Link
                    to="/projects"
                    className="hover:text-emerald-400 transition"
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link
                    to="/team"
                    className="hover:text-emerald-400 transition"
                  >
                    Team
                  </Link>
                </li>
                <li>
                  <Link
                    to="/gallery"
                    className="hover:text-emerald-400 transition"
                  >
                    Gallery
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Get Involved</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <Link
                    to="/donate"
                    className="hover:text-emerald-400 transition"
                  >
                    Donate
                  </Link>
                </li>
                <li>
                  <Link
                    to="/volunteer"
                    className="hover:text-emerald-400 transition"
                  >
                    Volunteer
                  </Link>
                </li>
                <li>
                  <Link
                    to="/partner"
                    className="hover:text-emerald-400 transition"
                  >
                    Partner With Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/gallery"
                    className="hover:text-emerald-400 transition"
                  >
                    Gallery
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>info@qaadatulghad.org</span>
                </li>
                <li className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span>www.qaadatulghad.org</span>
                </li>
              </ul>
              <div className="mt-4">
                <p className="text-sm text-gray-400 mb-2">Follow Us</p>
                <div className="flex gap-3">
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition"
                  >
                    <span className="text-xs">fb</span>
                  </a>
                  <a
                    href="https://www.twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition"
                  >
                    <span className="text-xs">tw</span>
                  </a>
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-emerald-600 transition"
                  >
                    <span className="text-xs">in</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>
              &copy; 2026 Qaadatul-Ghad Islamic Foundation for Technology. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Sponsored Program Popup */}
      <Dialog open={showSponsoredPopup} onOpenChange={setShowSponsoredPopup}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Current Sponsored Program</DialogTitle>
            <DialogDescription>
              This program is currently being sponsored by our generous donors.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center space-y-4">
            <img
              src={currentSponsoredProgram.image}
              alt={currentSponsoredProgram.title}
              className="w-full h-32 object-cover rounded-lg"
            />
            <div className="text-center">
              <h3 className="text-lg font-semibold">
                {currentSponsoredProgram.title}
              </h3>
              <p className="text-sm text-gray-600">
                {currentSponsoredProgram.description}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                <strong>Tech Stack:</strong> {currentSponsoredProgram.tech}
              </p>
            </div>
            <Button
              onClick={() => {
                setShowSponsoredPopup(false);
                setActiveTab("donate");
              }}
              className="w-full bg-emerald-600 hover:bg-emerald-700"
            >
              Apply
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function RouterContent() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/programs" element={<ProgramsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/gallery/:collectionId" element={<GalleryDetailPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/volunteer" element={<VolunteerPage />} />
        <Route path="/partner" element={<PartnerPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <RouterContent />
    </Router>
  );
}
