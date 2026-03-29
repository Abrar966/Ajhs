import React, { useState, useEffect } from "react";
import { 
  Phone, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  Users, 
  Stethoscope, 
  Calendar, 
  ArrowRight, 
  Menu, 
  X, 
  Mail, 
  ShieldCheck, 
  HeartPulse, 
  Activity,
  UserCheck,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";

const Reveal = ({ children, delay = 0, y = 20, className }: { children: React.ReactNode, delay?: number, y?: number, key?: React.Key, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={className}
  >
    {children}
  </motion.div>
);

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleProgress = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  const logoUrl = "https://files.manuscdn.com/user_upload_by_module/session_file/310519663059653367/WUJXtvYfiYVPwLtN.png";

  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#0FA47A]/30 selection:text-[#0FA47A]">
      {/* Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "py-4 bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-b border-slate-100" 
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.a 
            href="#home" 
            className="flex items-center gap-3 group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-12 h-12 bg-white rounded-2xl shadow-lg shadow-slate-200/50 flex items-center justify-center p-2 group-hover:rotate-6 transition-transform">
              <img src={logoUrl} alt="BSRV Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-slate-900 tracking-tight leading-none">BSRV</span>
              <span className="text-[10px] font-bold text-[#0FA47A] tracking-[0.2em] uppercase">Medical & Dental</span>
            </div>
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-bold text-slate-600 hover:text-[#0FA47A] transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0FA47A] transition-all group-hover:w-full" />
              </a>
            ))}
            <motion.button 
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#0FA47A] text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-xl shadow-[#0FA47A]/20 hover:bg-[#0D8E69] transition-all"
            >
              Book Appointment
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-slate-900"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    className="text-lg font-bold text-slate-900"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                <button className="bg-[#0FA47A] text-white w-full py-5 rounded-2xl font-bold text-lg">
                  Book Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-24 md:pt-48 md:pb-40 overflow-hidden">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 -z-10 bg-slate-50">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 50, 0],
              y: [0, 30, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-[-10%] right-[-5%] w-[60%] h-[60%] bg-[#0FA47A]/5 blur-[120px] rounded-full" 
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              x: [0, -40, 0],
              y: [0, 20, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-[#0FA47A]/10 blur-[100px] rounded-full" 
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative z-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0FA47A]/10 rounded-full text-[#0FA47A] font-bold text-xs uppercase tracking-widest mb-8 border border-[#0FA47A]/20">
                <Activity className="w-4 h-4" /> Toronto's Trusted Healthcare
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8">
                Your Family’s <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0FA47A] to-[#0D8E69] animate-gradient">Health Starts</span> <br />
                Here.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-xl text-slate-600 mb-12 max-w-xl leading-relaxed">
                Experience premium medical and dental care tailored for your family. Professional, compassionate, and accessible healthcare in the heart of Toronto.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-5">
                <motion.button 
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-[#0FA47A] text-white px-10 py-5 rounded-[2rem] font-bold text-lg shadow-2xl shadow-[#0FA47A]/30 hover:bg-[#0D8E69] transition-all flex items-center justify-center gap-3 group"
                >
                  Book Appointment <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
                <motion.button 
                  whileHover={{ scale: 1.05, bg: "rgba(15, 164, 122, 0.05)" }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white text-slate-900 px-10 py-5 rounded-[2rem] font-bold text-lg border-2 border-slate-100 hover:border-[#0FA47A]/30 transition-all flex items-center justify-center gap-3"
                >
                  Walk-in Today
                </motion.button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.4} y={40}>
            <div className="relative">
              <motion.div 
                style={{ scale: scaleProgress }}
                className="relative rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] border-[12px] border-white"
              >
                <img 
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663059653367/NzUTbemgrYxSvxBq.jpg" 
                  alt="Modern Clinic Interior" 
                  className="w-full h-[600px] object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              </motion.div>
              
              {/* Floating Stats Card */}
              <motion.div 
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border border-slate-50 hidden md:block"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#0FA47A]/10 rounded-2xl flex items-center justify-center text-[#0FA47A]">
                    <UserCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-3xl font-black text-slate-900">99.9%</p>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Satisfaction</p>
                  </div>
                </div>
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#0FA47A] flex items-center justify-center text-white text-[10px] font-bold">
                    +2k
                  </div>
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <Reveal className="flex-1">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#0FA47A]/20 to-emerald-400/20 rounded-[4rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                <div className="relative bg-slate-50 rounded-[4rem] p-16 border border-slate-100 shadow-2xl shadow-slate-200/50 flex items-center justify-center">
                  <motion.img 
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotate: [0, 2, -2, 0]
                    }}
                    transition={{ 
                      duration: 6, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    src={logoUrl} 
                    alt="BSRV Logo" 
                    className="w-64 h-64 object-contain drop-shadow-2xl" 
                    referrerPolicy="no-referrer" 
                  />
                </div>
              </div>
            </Reveal>
            <div className="flex-1">
              <Reveal delay={0.2}>
                <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight leading-none">
                  Our Mission is <span className="text-[#0FA47A]">Your Health</span>
                </h2>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
                  At BSRV Medical & Dental, we are dedicated to providing compassionate, comprehensive healthcare to the Scarborough community. Our state-of-the-art facility is designed with your comfort and well-being in mind.
                </p>
                <div className="grid grid-cols-2 gap-8">
                  <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <p className="text-4xl font-black text-[#0FA47A] mb-2">15+</p>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Years Experience</p>
                  </div>
                  <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100">
                    <p className="text-4xl font-black text-[#0FA47A] mb-2">10k+</p>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">Happy Patients</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Call Section */}
      <section className="py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <motion.div 
              whileHover={{ scale: 1.01 }}
              className="bg-slate-900 rounded-[3rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#0FA47A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-20 h-20 bg-[#0FA47A] rounded-3xl flex items-center justify-center text-white shadow-lg shadow-[#0FA47A]/40 animate-pulse">
                  <Phone className="w-10 h-10" />
                </div>
                <div>
                  <h2 className="text-3xl md:text-5xl font-black text-white mb-2 tracking-tighter">Call us today</h2>
                  <p className="text-slate-400 text-lg font-medium">Speak with our friendly medical staff now</p>
                </div>
              </div>
              <motion.a 
                href="tel:4166496388" 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="text-4xl md:text-7xl font-black text-[#0FA47A] tracking-tighter hover:text-white transition-colors relative z-10"
              >
                416-649-6388
              </motion.a>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Clock />, title: "Open 7 Days", desc: "8:00 AM - 8:00 PM", color: "bg-blue-50 text-blue-600" },
              { icon: <Users />, title: "Walk-ins Welcome", desc: "No appointment needed", color: "bg-emerald-50 text-[#0FA47A]" },
              { icon: <Activity />, title: "Multilingual Staff", desc: "English, Tamil, Hindi & more", color: "bg-purple-50 text-purple-600" },
              { icon: <ShieldCheck />, title: "Professional Care", desc: "Experienced doctors", color: "bg-orange-50 text-orange-600" }
            ].map((feature, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <motion.div 
                  whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.05)" }}
                  className="p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 group transition-all"
                >
                  <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                    {React.cloneElement(feature.icon as React.ReactElement, { className: "w-8 h-8" })}
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">{feature.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Walk-in Clinic Section */}
      <section id="services" className="py-24 md:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <Reveal y={40}>
              <div className="relative group">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="relative rounded-[3rem] overflow-hidden shadow-2xl z-10"
                >
                  <img 
                    src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663059653367/oTfCTBxuXjZsAZkL.jpg" 
                    alt="Clinic Exam Room" 
                    className="w-full h-[550px] object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0FA47A]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#0FA47A]/10 rounded-full blur-3xl" />
                <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-[#0FA47A]/5 rounded-full blur-3xl" />
              </div>
            </Reveal>

            <div>
              <Reveal>
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#0FA47A]/10 rounded-full text-[#0FA47A] font-bold text-xs uppercase tracking-widest mb-6">
                  <Activity className="w-4 h-4" /> Comprehensive Services
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight mb-8 tracking-tighter">
                  Walk-in Clinic <br />
                  <span className="text-[#0FA47A]">Services</span>
                </h2>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                  Our walk-in clinic provides immediate medical attention for non-life-threatening conditions. We are committed to providing high-quality care with minimal wait times.
                </p>
                <ul className="grid sm:grid-cols-2 gap-6 mb-12">
                  {[
                    "Minor injuries & illnesses",
                    "Prescription renewals",
                    "Flu shots & vaccinations",
                    "Blood work & lab tests",
                    "Physical examinations",
                    "Specialist referrals"
                  ].map((item, idx) => (
                    <motion.li 
                      key={idx} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center gap-3 text-slate-700 font-bold"
                    >
                      <div className="w-6 h-6 bg-[#0FA47A]/10 rounded-full flex items-center justify-center text-[#0FA47A]">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      {item}
                    </motion.li>
                  ))}
                </ul>
                <motion.button 
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center gap-3 group"
                >
                  Learn More <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* What We Have Section */}
      <section className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Our Commitment to You</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                We believe in a holistic approach to healthcare, combining modern technology with compassionate, personalized attention.
              </p>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <HeartPulse />, title: "Comprehensive Care", desc: "Full range of medical and dental services for all ages." },
              { icon: <ShieldCheck />, title: "Preventive Health", desc: "Focus on patient satisfaction and excellent outcomes." },
              { icon: <Stethoscope />, title: "Professional Staff", desc: "Highly qualified doctors and medical professionals at your service." },
              { icon: <Activity />, title: "Personalized Treatment", desc: "Care plans tailored to your unique health needs and goals." }
            ].map((item, idx) => (
              <Reveal key={idx} delay={idx * 0.1}>
                <motion.div 
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 h-full group transition-all"
                >
                  <div className="w-16 h-16 bg-[#0FA47A]/10 rounded-2xl flex items-center justify-center text-[#0FA47A] mb-8 group-hover:rotate-12 transition-transform">
                    {React.cloneElement(item.icon as React.ReactElement, { className: "w-8 h-8" })}
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{item.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">Modern Facility</h2>
              <p className="text-xl text-slate-600 max-w-xl mt-4">
                Our clinic is equipped with the latest medical technology to ensure accurate diagnosis and effective treatment.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                className="text-[#0FA47A] font-black text-lg flex items-center gap-2 group"
              >
                View Gallery <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
              </motion.button>
            </Reveal>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              "https://files.manuscdn.com/user_upload_by_module/session_file/310519663059653367/oTfCTBxuXjZsAZkL.jpg",
              "https://files.manuscdn.com/user_upload_by_module/session_file/310519663059653367/NzUTbemgrYxSvxBq.jpg",
              "https://files.manuscdn.com/user_upload_by_module/session_file/310519663059653367/fKVzgFOcirAqrhsD.jpg"
            ].map((img, idx) => (
              <Reveal key={idx} delay={idx * 0.1} y={30}>
                <motion.div 
                  whileHover={{ scale: 1.03, y: -5 }}
                  className="rounded-[2.5rem] overflow-hidden shadow-xl h-[400px] group relative"
                >
                  <img 
                    src={img} 
                    alt={`Facility ${idx + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                    <p className="text-white font-bold text-xl">Our Modern Space</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-[#0FA47A] relative overflow-hidden">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -right-24 w-96 h-96 border-[40px] border-white/5 rounded-full" 
        />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <Reveal>
            <h2 className="text-4xl md:text-7xl font-black text-white mb-8 tracking-tighter">Visit Us Today</h2>
            <p className="text-2xl text-white/80 mb-12 max-w-2xl mx-auto font-medium">
              100-2425 Eglinton Ave E, Scarborough, ON M1K 5G8
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#0FA47A] px-12 py-6 rounded-[2rem] font-black text-xl shadow-2xl hover:bg-slate-50 transition-all flex items-center gap-3"
              >
                Get Directions <MapPin className="w-6 h-6" />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent text-white border-2 border-white/30 px-12 py-6 rounded-[2rem] font-black text-xl hover:bg-white/10 transition-all"
              >
                Call Now
              </motion.button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight">Get in Touch</h2>
              <p className="text-xl text-slate-600 mb-16 leading-relaxed">
                Have questions about our services or want to book an appointment? Reach out to our friendly team through any of the channels below.
              </p>
            </Reveal>
            <div className="grid sm:grid-cols-2 gap-10">
              <Reveal delay={0.1}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="flex flex-col items-center p-12 bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 group"
                >
                  <div className="w-20 h-20 bg-[#0FA47A]/10 rounded-[2rem] flex items-center justify-center text-[#0FA47A] mb-8 group-hover:scale-110 transition-transform">
                    <Mail className="w-10 h-10" />
                  </div>
                  <p className="text-xs text-slate-400 font-black uppercase tracking-[0.2em] mb-3">Email Us</p>
                  <p className="text-2xl text-slate-900 font-black tracking-tight">info@bsrvmedical.ca</p>
                </motion.div>
              </Reveal>
              <Reveal delay={0.2}>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="flex flex-col items-center p-12 bg-white rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 group"
                >
                  <div className="w-20 h-20 bg-[#0FA47A]/10 rounded-[2rem] flex items-center justify-center text-[#0FA47A] mb-8 group-hover:scale-110 transition-transform">
                    <Phone className="w-10 h-10" />
                  </div>
                  <p className="text-xs text-slate-400 font-black uppercase tracking-[0.2em] mb-3">Call Us</p>
                  <p className="text-2xl text-slate-900 font-black tracking-tight">416-649-6388</p>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-xl shadow-md flex items-center justify-center p-1.5 border border-slate-50">
              <img src={logoUrl} alt="BSRV Logo" className="w-full h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            <p className="text-slate-900 font-black tracking-tight">BSRV Medical & Dental</p>
          </div>
          <p className="text-slate-400 font-bold text-sm">
            © {new Date().getFullYear()} BSRV Medical & Dental Office. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Privacy Policy", "Terms of Service"].map(link => (
              <a key={link} href="#" className="text-slate-400 font-bold text-sm hover:text-[#0FA47A] transition-colors">{link}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
