import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PhoneCall, 
  MapPin, 
  Search, 
  Menu, 
  X, 
  Calendar, 
  CalendarPlus, 
  Heart, 
  HeartPulse, 
  Award, 
  ShieldAlert, 
  ChevronRight, 
  Star, 
  FileText, 
  MessageSquare, 
  Verified, 
  ArrowUp, 
  Share2, 
  Globe, 
  Video, 
  CheckCircle, 
  Ticket,
  Clock,
  User,
  Activity,
  UserCheck,
  Zap,
  Check,
  Trash2,
  Stethoscope,
  ChevronDown
} from 'lucide-react';
import { doctorsList, specialtyList } from './doctorsData';
import { Doctor, Appointment, OnlineQueueTicket } from './types';
import BookingModal from './components/BookingModal';
import OnlineQueueModal from './components/OnlineQueueModal';
import FeedbackModal from './components/FeedbackModal';

export default function App() {
  // Modal Open States
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isQueueOpen, setIsQueueOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [selectedSpecialtyFilter, setSelectedSpecialtyFilter] = useState('');

  // Search States
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);

  // Local Storage Data States (Appointments & Queues)
  const [myAppointments, setMyAppointments] = useState<Appointment[]>([]);
  const [myQueues, setMyQueues] = useState<any[]>([]);
  const [myFeedbacks, setMyFeedbacks] = useState<any[]>([]);

  // News & Articles states
  const [activeArticleTab, setActiveArticleTab] = useState<'Berita' | 'Artikel' | 'Pengumuman'>('Berita');

  // Mobile navigation drawer state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Load existing data from localStorage on mount
  useEffect(() => {
    loadLocalData();
  }, []);

  const loadLocalData = () => {
    const list = localStorage.getItem('rscm_appointments');
    if (list) {
      setMyAppointments(JSON.parse(list));
    }
    const queueList = localStorage.getItem('rscm_queues');
    if (queueList) {
      setMyQueues(JSON.parse(queueList));
    }
    const feedbackList = localStorage.getItem('rscm_feedback');
    if (feedbackList) {
      setMyFeedbacks(JSON.parse(feedbackList));
    }
  };

  // Filter doctors list dynamically on search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredDoctors([]);
      return;
    }
    const lowerQuery = searchQuery.toLowerCase();
    const matched = doctorsList.filter(d => 
      d.name.toLowerCase().includes(lowerQuery) || 
      d.specialty.toLowerCase().includes(lowerQuery)
    );
    setFilteredDoctors(matched);
  }, [searchQuery]);

  // Handle direct specialty action clicks
  const handleSpecialtyClick = (specialtyName: string) => {
    setSelectedSpecialtyFilter(specialtyName);
    setIsBookingOpen(true);
  };

  // Delete an appointment
  const cancelAppointment = (id: string) => {
    if (confirm('Apakah Anda yakin ingin membatalkan jadwal konsultasi ini?')) {
      const existing = localStorage.getItem('rscm_appointments');
      if (existing) {
        const list: Appointment[] = JSON.parse(existing);
        const updated = list.filter(item => item.id !== id);
        localStorage.setItem('rscm_appointments', JSON.stringify(updated));
        setMyAppointments(updated);
      }
    }
  };

  // Delete a queue ticket
  const cancelQueue = (ticketNumber: string) => {
    if (confirm('Batal lapor antrean online ini?')) {
      const existing = localStorage.getItem('rscm_queues');
      if (existing) {
        const list = JSON.parse(existing);
        const updated = list.filter((item: any) => item.ticketNumber !== ticketNumber);
        localStorage.setItem('rscm_queues', JSON.stringify(updated));
        setMyQueues(updated);
      }
    }
  };

  return (
    <div className="bg-background text-on-surface font-sans min-h-screen selection:bg-primary/20 overflow-x-hidden">
      
      {/* Top Warning Banner / Emergency Line */}
      <div className="bg-gradient-to-r from-primary-container to-primary text-white text-xs font-semibold py-1.5 px-padding-mobile">
        <div className="max-w-[1240px] mx-auto flex justify-between items-center flex-wrap gap-2 text-[11px] md:text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-400 animate-ping"></span>
            <span>🚨 COVID-19 &amp; Standardized Medical Center Updates: Layanan Terintegrasi SatuSehat Kemenkes RI.</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hover:underline cursor-pointer">Telemedicine On-Call 24 Jam</span>
            <span className="hover:underline cursor-pointer">E-Resep Digital</span>
          </div>
        </div>
      </div>

      {/* Top Institutional Bar Header */}
      <header className="bg-surface sticky top-0 z-50 border-b border-outline-variant shadow-sm transition-all duration-300">
        <div className="max-w-[1240px] mx-auto px-padding-mobile flex flex-col">
          
          {/* Institutional Branding Container */}
          <div className="flex justify-between items-center py-2.5 border-b border-outline-variant/30">
            <div className="flex items-center gap-4">
              {/* Kemenkes Logo and Divider matching Stitch visual */}
              <img 
                alt="Kemenkes RI Logo" 
                className="h-9 md:h-11 object-contain" 
                src="https://lh3.googleusercontent.com/aida/ADBb0uikO4naVdRTnWyYu0i_iFmhBzEb4r_z4P6dZ2vynLG2A6agmVEv3NUEUqeg8Dsi3hINDVPqRtyWbebDPHIWCpK3-fFy13uI-juCmES81sKexLxCm1cVPMhQNqYjelMoIl3UZVA3nPqFbe_bhpJ8muk7TwuMi-g_az9U_8yEgEFggMD5vqTJQXUI8zenAtSvFWHMU9X1J7I1vJigrXDLp0XxytPCTx-itI_dO6jV_2V_zoE8hA-42aAsKiRm"
              />
              <div className="w-[1px] h-8 bg-outline-variant/70"></div>
              <img 
                alt="RSCM Logo" 
                className="h-9 md:h-11 object-contain" 
                src="https://lh3.googleusercontent.com/aida/ADBb0ujpYgTca2xZwCQ6fxediJxxnVz1nDlnsw4_gTvXVFF9IWNq3QO2aT-mqXwNY1HEI3FsmY06DytIcT7MIBfwBIQvY9bVafKWgdr5HiTmLw62MzJok9bZjh_Xj7P1Y2t5q6Unpbc4dVOdQIZBWQc7Sf-5WViYO--ksaSTn42gngT8VdFl_MdGZqT5WVlJFcYrh_WY5tX-Qsyd4vOx1DR2xEXp9CdFMocZn_aP2t82vIYsoG7pojBQa79ydQni"
              />
            </div>
            
            {/* Quick Contacts Header Panel */}
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-2 text-primary font-bold text-xs">
                <PhoneCall className="w-4 h-4 text-primary" />
                <div>
                  <span className="text-[10px] text-on-surface-variant block font-normal leading-tight">Emergensi Nasional</span>
                  <a href="tel:1500135" className="hover:underline transition-all">1500-135</a>
                </div>
              </div>
              <div className="flex items-center gap-2 text-on-surface-variant font-medium text-xs">
                <MapPin className="w-4 h-4 text-rscm-blue" />
                <div>
                  <span className="text-[10px] text-on-surface-variant block font-normal leading-tight">Peta Lokasi</span>
                  <span className="text-on-surface font-semibold">Jakarta Pusat, DKI</span>
                </div>
              </div>
            </div>
          </div>

          {/* Core Interactive Nav Links Header */}
          <nav className="flex justify-between items-center py-2 h-16 relative">
            
            {/* Direct Search Bar with Autofocus dropdown matching high UX standards */}
            <div className="flex items-center gap-stack-lg flex-1 mr-4">
              <div className="relative w-64 md:w-80 group max-w-md">
                <input 
                  type="text"
                  className="pl-9 pr-4 py-2 w-full bg-surface-container rounded-full border-none focus:ring-2 focus:ring-primary text-xs transition-all placeholder:text-on-surface-variant font-medium dark:bg-black/25 dark:text-white"
                  placeholder="Cari nama dokter, spesialis, atau layanan..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant group-focus-within:text-primary transition-colors" />

                {/* Live Filter Search Dropdown Overlay with animations */}
                <AnimatePresence>
                  {isSearchFocused && searchQuery.trim() && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-[#191c1f] rounded-xl shadow-2xl border border-outline-variant/50 max-h-80 overflow-y-auto z-50 p-2.5"
                    >
                      <h4 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider px-2 py-1 border-b border-outline-variant/30 mb-1">
                        Dokter / Layanan Terkait ({filteredDoctors.length})
                      </h4>
                      {filteredDoctors.length > 0 ? (
                        <div className="space-y-1">
                          {filteredDoctors.map(doc => (
                            <div
                              key={doc.id}
                              onClick={() => {
                                handleSpecialtyClick(doc.specialty);
                                setSearchQuery('');
                              }}
                              className="flex items-center justify-between p-2 hover:bg-primary/5 rounded-lg cursor-pointer transition-colors"
                            >
                              <div className="flex items-center gap-2 text-left">
                                <span className="text-lg">{doc.avatar}</span>
                                <div>
                                  <div className="text-xs font-bold text-on-surface dark:text-white">{doc.name}</div>
                                  <div className="text-[10px] text-on-surface-variant">{doc.specialty} • Alumnus: {doc.alumnus}</div>
                                </div>
                              </div>
                              <ChevronRight className="w-3.5 h-3.5 text-primary" />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-4 text-center text-xs text-on-surface-variant">
                          Tidak dapat menemukan dokter &quot;{searchQuery}&quot;. Silakan coba poli spesialis lain.
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Navigation lists (desktop) */}
              <div className="hidden lg:flex items-center gap-6 text-xs font-bold text-on-surface-variant shrink-0">
                <a href="#about-profile" className="hover:text-primary border-b-2 border-transparent hover:border-primary pb-1 transition-colors">Profil RSCM</a>
                <a href="#layanan-bento" className="hover:text-primary border-b-2 border-transparent hover:border-primary pb-1 transition-colors">Layanan Unggulan</a>
                <a href="#kencana-vip" className="hover:text-primary border-b-2 border-transparent hover:border-primary pb-1 transition-colors">Poli Kencana VIP</a>
                <a href="#news-article" className="hover:text-primary border-b-2 border-transparent hover:border-primary pb-1 transition-colors">Artikel &amp; Edukasi</a>
              </div>
            </div>

            {/* Call Action Button */}
            <div className="flex items-center gap-stack-md shrink-0">
              <button 
                onClick={() => {
                  setSelectedSpecialtyFilter(specialtyList[0]);
                  setIsBookingOpen(true);
                }}
                className="px-4 md:px-5 py-2 md:py-2 bg-primary hover:bg-primary-container text-white font-bold rounded-lg text-xs md:text-xs transition-all active:scale-95 shadow-md flex items-center gap-1.5"
                id="header-booking"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                <span>Buat Janji Online</span>
              </button>

              <button 
                onClick={() => setIsQueueOpen(true)}
                className="hidden sm:flex px-4 py-2 border border-secondary text-secondary hover:bg-secondary/5 font-bold rounded-lg text-xs transition-colors"
                id="header-queue"
              >
                Ambil Antrean Poli
              </button>

              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container"
                aria-label="Toggle Mobile Menu"
              >
                <Menu className="w-5 h-5 text-on-surface" />
              </button>
            </div>

          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              onClick={() => setIsMobileMenuOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 backdrop-blur-xs"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 bottom-0 max-w-xs w-full bg-white dark:bg-[#191c1f] p-6 shadow-2xl z-50 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-outline-variant pb-4">
                  <span className="text-sm font-bold text-primary dark:text-primary-fixed">Navigasi Dashboard</span>
                  <button onClick={() => setIsMobileMenuOpen(false)} className="p-1 rounded-full border border-outline-variant hover:bg-surface-container">
                    <X className="w-4 h-4 text-on-surface" />
                  </button>
                </div>
                <div className="flex flex-col gap-4 text-sm font-bold text-on-surface">
                  <a href="#about-profile" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary">Profil RSCM</a>
                  <a href="#layanan-bento" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary">Layanan Unggulan</a>
                  <a href="#kencana-vip" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary">Poli Kencana VIP</a>
                  <a href="#news-article" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-primary">Artikel &amp; Edukasi</a>
                </div>
              </div>
              <div className="space-y-2 border-t border-outline-variant pt-4">
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsQueueOpen(true);
                  }}
                  className="w-full py-2 bg-secondary text-white rounded-lg font-bold text-xs"
                >
                  Ambil Antrean Poli
                </button>
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsFeedbackOpen(true);
                  }}
                  className="w-full py-2 border border-outline-variant text-on-surface-variant rounded-lg font-bold text-xs hover:bg-surface-container"
                >
                  Survei Kepuasan Pasien
                </button>
                <div className="text-center text-[10px] text-on-surface-variant pt-2">
                  Emergency: <span className="text-primary font-bold">1500-135</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main Container Core */}
      <main className="pb-16">

        {/* 📋 Reactive User Appointments & Online Queues Board Ribbon */}
        {(myAppointments.length > 0 || myQueues.length > 0) && (
          <section className="bg-primary/5 border-b border-primary/20 py-4 px-padding-mobile animate-fade-in">
            <div className="max-w-[1200px] mx-auto">
              <h2 className="text-xs font-bold text-primary dark:text-primary-fixed uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Activity className="w-4 h-4" />
                <span>Status Kunjungan &amp; Reservasi Aktif Anda ({myAppointments.length + myQueues.length})</span>
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Scheduled consultations list */}
                {myAppointments.map(app => (
                  <div key={app.id} className="bg-white dark:bg-black/30 border border-primary/30 rounded-xl p-4 shadow-sm flex justify-between items-start gap-3">
                    <div className="flex gap-2.5">
                      <div className="w-9 h-9 bg-primary/10 text-primary rounded-lg flex items-center justify-center shrink-0">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded">{app.id}</span>
                          <span className="text-[10px] text-on-surface-variant font-bold">JANJI TEMU DOKTER</span>
                        </div>
                        <h4 className="text-xs font-bold text-on-surface dark:text-white mt-1">{app.patientName}</h4>
                        <p className="text-[11px] text-on-surface-variant font-semibold mt-0.5">{app.doctorName}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[10px] text-on-surface-variant font-semibold">
                          <span className="bg-surface-container px-2 py-0.5 rounded">{app.specialty}</span>
                          <span className="flex items-center gap-0.5 text-primary"><Calendar className="w-3 h-3" /> {app.date}</span>
                          <span className="flex items-center gap-0.5 text-rscm-blue"><Clock className="w-3 h-3" /> {app.timeSlot}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="text-xs font-bold text-primary">Antrean: {app.queueNumber}</span>
                      <button 
                        onClick={() => cancelAppointment(app.id)}
                        className="p-1 text-on-surface-variant hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded transition-colors"
                        title="Batalkan Janji Temu"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Online queues list */}
                {myQueues.map(q => (
                  <div key={q.ticketNumber} className="bg-[#f0f5fc] dark:bg-black/25 border border-secondary/30 rounded-xl p-4 shadow-sm flex justify-between items-start gap-3">
                    <div className="flex gap-2.5">
                      <div className="w-9 h-9 bg-secondary/10 text-secondary rounded-lg flex items-center justify-center shrink-0">
                        <Ticket className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-bold text-secondary bg-secondary/10 px-1.5 py-0.5 rounded">{q.ticketNumber}</span>
                          <span className="text-[10px] text-on-surface-variant font-bold">ANTREAN POLI ONLINE</span>
                        </div>
                        <h4 className="text-xs font-bold text-on-surface dark:text-white mt-1">{q.patientName}</h4>
                        <p className="text-[11px] text-on-surface-variant font-semibold mt-0.5">Penjamin: {q.paymentType} {q.bpjsNumber ? `(${q.bpjsNumber})` : ''}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5 text-[10px] text-on-surface-variant font-semibold">
                          <span className="bg-white dark:bg-black/30 px-2 py-0.5 rounded border border-outline-variant/30">{q.poliName}</span>
                          <span className="flex items-center gap-1.5 text-primary-container font-black">Sesi: {q.estimatedTime}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="text-[10px] text-on-surface-variant font-bold">Antrean Depan: {q.patientsAhead} pasien</span>
                      <button 
                        onClick={() => cancelQueue(q.ticketNumber)}
                        className="p-1 text-on-surface-variant hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 rounded transition-colors"
                        title="Batal Lapor "
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 🎬 Hero Section of RSCM Web Interface */}
        <section className="relative h-[560px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              alt="Modern Hospital Corridor" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ugTAoJNYSFGo_o3J-WEHqMU9bAUmYym7D1j21LwIUl-XmywxZ0ohD2nI2G7qBErRd5KCJwwhSMLwOt1yhAEWz_RhDXL9cDEe0I-p25GbPt4JxzJPqst2Y4IwEOcXCRYq-nCOgCPhpQB9i_ewM9pPl1buFOb2xEw31Yf-oDNwpG7Xd9_bD4dtZusZyTgc9giE3fNkZMQ6Rznc5bYbJlf2K9_ck4zaRlM8OVkzwjn4VZ3BY5OvAdkiO6wbmE"
            />
            <div className="absolute inset-0 hero-gradient"></div>
          </div>
          
          <div className="relative z-10 max-w-[1200px] mx-auto px-padding-mobile w-full">
            <div className="max-w-2xl animate-fade-in space-y-5">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary dark:text-primary-fixed border border-primary/20 font-bold rounded-full text-[11px]">
                🏥 Rumah Sakit Rujukan Nasional Terakreditasi JCI
              </span>
              <h1 className="text-3xl md:text-5xl font-black text-on-surface tracking-tight leading-[1.1]">
                Inovasi Terdepan untuk <br/>
                <span className="text-primary dark:text-primary-container">Kesehatan Indonesia</span>
              </h1>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed max-w-lg font-medium">
                Pelayanan kesehatan rujukan nasional terpadu berkualitas internasional dengan sentuhan humanis, didukung oleh tim utama dokter spesialis &amp; robotika modern di jantung Ibukota.
              </p>
              
              {/* Custom interactive dashboard quick buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
                <button 
                  onClick={() => {
                    setSelectedSpecialtyFilter(specialtyList[0]);
                    setIsBookingOpen(true);
                  }}
                  className="flex flex-col items-center justify-center p-3.5 glass-card rounded-xl hover:bg-primary hover:text-white dark:hover:bg-primary transition-all group shadow-xs text-center cursor-pointer border border-outline-variant/30 active:scale-95"
                  id="hero-btn-booking"
                >
                  <CalendarPlus className="w-7 h-7 mb-2 text-primary group-hover:text-white" />
                  <span className="text-xs font-bold">Buat Janji Dokter</span>
                </button>

                <button 
                  onClick={() => setIsQueueOpen(true)}
                  className="flex flex-col items-center justify-center p-3.5 glass-card rounded-xl hover:bg-primary hover:text-white dark:hover:bg-primary transition-all group shadow-xs text-center cursor-pointer border border-outline-variant/30 active:scale-95"
                  id="hero-btn-queue"
                >
                  <Activity className="w-7 h-7 mb-2 text-primary group-hover:text-white" />
                  <span className="text-xs font-bold">Lapor Antrean</span>
                </button>

                <button 
                  onClick={() => handleSpecialtyClick('Pusat Jantung Terpadu')}
                  className="flex flex-col items-center justify-center p-3.5 glass-card rounded-xl hover:bg-primary hover:text-white dark:hover:bg-primary transition-all group shadow-xs text-center cursor-pointer border border-outline-variant/30 active:scale-95"
                  id="hero-btn-kencana"
                >
                  <Award className="w-7 h-7 mb-2 text-primary group-hover:text-white" />
                  <span className="text-xs font-bold">Layanan Kencana</span>
                </button>

                <button 
                  onClick={() => setIsFeedbackOpen(true)}
                  className="flex flex-col items-center justify-center p-3.5 glass-card rounded-xl hover:bg-primary hover:text-white dark:hover:bg-primary transition-all group shadow-xs text-center cursor-pointer border border-outline-variant/30 active:scale-95"
                  id="hero-btn-support"
                >
                  <MessageSquare className="w-7 h-7 mb-2 text-primary group-hover:text-white" />
                  <span className="text-xs font-bold">Lapor Pengaduan</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 🏥 RSCM Profile Brief Section */}
        <section id="about-profile" className="py-section-gap bg-surface-container-lowest border-y border-outline-variant/30">
          <div className="max-w-[1200px] mx-auto px-padding-mobile flex flex-col md:flex-row gap-8 items-center">
            
            {/* Visual Medical Suite Image card */}
            <div className="w-full md:w-1/2 relative group">
              <img 
                className="rounded-2xl shadow-lg border border-outline-variant/20 object-cover aspect-video w-full transition-transform duration-500 group-hover:scale-[1.01]" 
                alt="A clean, minimalist shot of a modern medical facility with clinical precision."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAg7gQXnaNNV2NyPePugzfQJK4pSiGHlT2NDqHYKEtQKgl85jCSNxySmde8hqTWxGqoJN_4QQ9cCCiCgS3HjuPi3N0CZbrTl0OCerppRVSm0T7N_q6n4BQyHMoIIrOqHGkYHw5BTtG1JwqtMa3G_LizPyxJQWk7rRe1b_POESZoIQ-24nDm-qEUM2UMxMeFTeHvAwY05OnobAILk2IgrGZLI6ocL9V7EA6-uo-HKgXcOc383k36wQ6TZoAhMeU2YVGBD8rypOm1EXnU"
              />
              <div className="absolute top-3 right-3 bg-primary text-white font-bold text-[10px] px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                <Verified className="w-3.5 h-3.5" />
                <span>Pelayanan Paripurna JCI</span>
              </div>
            </div>

            {/* Content info */}
            <div className="w-full md:w-1/2 space-y-4">
              <span className="text-xs font-bold text-primary dark:text-primary-fixed tracking-widest uppercase block">PROFIL REFERENSI UTAMA</span>
              <h2 className="text-2xl md:text-3xl font-black text-primary leading-tight">
                UPT Rumah Sakit Umum Pusat Nasional Cipto Mangunkusumo
              </h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Sebagai pusat rujukan nasional dan rumah sakit pendidikan utama Universitas Indonesia, RSCM berkomitmen untuk memberikan pelayanan kesehatan paripurna terpadu berkualitas dunia. Kami mempelopori inovasi riset biomedis terapan klinis tingkat dunia serta program spesialisasi unggulan untuk meningkatkan tarap hidup bangsa.
              </p>
              
              {/* Interactive clinical achievements grid metrics */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 border-l-4 border-primary bg-background rounded-r-xl transition-all hover:translate-x-1 shadow-xs">
                  <div className="text-2xl font-black text-primary">1,100+</div>
                  <div className="text-[11px] font-bold text-on-surface">Dokter Spesialis &amp; Subspesialis</div>
                  <p className="text-[10px] text-on-surface-variant leading-normal mt-0.5">Ahli medis profesional lintas departemen terpadu.</p>
                </div>
                <div className="p-4 border-l-4 border-rscm-blue bg-background rounded-r-xl transition-all hover:translate-x-1 shadow-xs">
                  <div className="text-2xl font-black text-secondary">Tipe A</div>
                  <div className="text-[11px] font-bold text-on-surface">Akreditasi KARS &amp; JCI</div>
                  <p className="text-[10px] text-on-surface-variant leading-normal mt-0.5">Sertifikasi kualitas keselamatan pasien internasional.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 🎗 Layanan Unggulan - Bento Grid Section */}
        <section id="layanan-bento" className="py-section-gap bg-white dark:bg-[#191c1f]">
          <div className="max-w-[1200px] mx-auto px-padding-mobile">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
              <div>
                <span className="text-xs font-bold text-primary dark:text-primary-fixed tracking-widest uppercase block">STANDAR TEKNOLOGI KESEHATAN</span>
                <h2 className="text-2xl md:text-3xl font-black text-on-surface">Layanan Unggulan Terpadu</h2>
                <p className="text-xs md:text-sm text-on-surface-variant max-w-lg mt-1 leading-normal font-medium">
                  Modul bento dari pusat keunggulan rujukan nasional yang didukung peralatan diagnostik terapan mutakhir. Klik ubin untuk langsung mendaftar.
                </p>
              </div>
              <button 
                onClick={() => {
                  setSelectedSpecialtyFilter(specialtyList[0]);
                  setIsBookingOpen(true);
                }}
                className="flex items-center gap-1 text-xs font-bold text-primary dark:text-primary-container hover:underline hover:gap-2 transition-all leading-none"
              >
                <span>Lihat Semua Jadwal Dokter</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Bento Layout Grid strictly aligned to mockups */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 h-auto md:h-[620px]">
              
              {/* Card 1: Pusat Jantung Terpadu (Colspan 2, Rowspan 2) */}
              <div 
                onClick={() => handleSpecialtyClick('Pusat Jantung Terpadu')}
                className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-2xl border border-outline-variant/30 cursor-pointer shadow-sm hover:shadow-lg transition-all"
              >
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  alt="Robotic Cardiac Care Theater"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9wqW-fJz6tw7O-s19nbqkZNeCQwaStuSS912w3m7mUsi2R8NND4y-hRSrRXgKP_WsRSVq9fdQMR7-xu6x8R8Ye8QkoUaWo9YeMY1FZQ52YdehiVjwJn5j3y2-5VIpINdudmW3TLq86s9s1Um9h8sShFVKDEq3NgBafRtO-YyL0WnbvOsaQgTCy-MdAmdpIddSfexi6XogB0y0iChTMTD6UyYXSmOnnkghwKCZI_vUpfqJmyQeyK8_69hArEFvVcRuIqi9Jj0RU9iB"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent"></div>
                
                <div className="absolute top-4 left-4 bg-red-600 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                  <HeartPulse className="w-3.5 h-3.5" />
                  <span>Pusat Unggulan Jantung</span>
                </div>

                <div className="absolute bottom-6 left-6 text-white pr-6">
                  <h3 className="text-lg md:text-xl font-black">Pusat Jantung Terpadu (PJT)</h3>
                  <p className="text-xs text-white/80 mt-1 leading-relaxed max-w-md">
                    Layanan terpadu diagnosis komprehensif, kateterisasi intervensi koroner, serta bedah kardiovaskular bypass minimal invasif.
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs text-primary-fixed font-bold mt-3 group-hover:underline">
                    Daftar Poli Jantung Sekarang <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Card 2: Neuroscience */}
              <div 
                onClick={() => handleSpecialtyClick('Neuroscience (Saraf)')}
                className="group relative overflow-hidden rounded-2xl border border-outline-variant/30 cursor-pointer h-60 md:h-auto shadow-sm hover:shadow-lg transition-all"
              >
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  alt="Neuroscience brain scans visualization"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuEhv2A8k18AVRejhvTDpSsZQ0_Wc4lmMnTygy7TK2C2AKBFl2lVPIbtuBUFc6SAJp_xk_DFf-Pq3PxPOtIPuhuMsqW2RPQwwWXRnW_rXE6cXSJx88jPnzV1mwwiHRCjWwseHhKYmY3VEQ-UhWBcJvjfJNyp3CTSHAYPMjbH8ElSHvLIZ7yQMeGxRiDhaF-8BoFqM2sFMcrO3YM1x-RR6pdnVnP23o8D7dBHKl-3JZUSwWSbfDVeCkqeTlijBqKN1dVvxXG0zXk6GY"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                
                <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-bold text-primary-fixed uppercase tracking-wider block mb-1">Pusat Bedah Saraf</span>
                  <h3 className="text-sm font-black text-white">Stroke &amp; Neuroscience</h3>
                  <p className="text-[11px] text-white/80 mt-1 leading-normal">Penanganan stroke darurat &amp; gangguan saraf otak terintegrasi.</p>
                </div>
              </div>

              {/* Card 3: Bedah Robotik */}
              <div 
                onClick={() => handleSpecialtyClick('Bedah Robotik')}
                className="group relative overflow-hidden rounded-2xl border border-outline-variant/30 cursor-pointer h-60 md:h-auto shadow-sm hover:shadow-lg transition-all"
              >
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  alt="Robot surgery arm systems"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwjr-lR5QwvVysb1iusFVWCaUhfjA7YKBw8XPt3-1E8fgtBcMNKER2E2GQwTBOyK9BIu6ieXSy5Rhoabndl2oVzfIDuBIATjJFjNOrepvL5rrTNYhv5YdW_UjACMJ3ze5C500r3YppbEdzaoxuFRF0D8e2lPsEoFkEHycCELOAOCd3ZUJE38oAvDRAMepa7p8AffmW7ZDLua4za8aIUKgPyfqsJeeNhFETtn3gxsoaiqsz1omm0q7L1caafblSy2fw3MbDe9gEVXa7"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                
                <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-bold text-primary-fixed uppercase tracking-wider block mb-1">Teknologi Robotik</span>
                  <h3 className="text-sm font-black text-white">Bedah Robotik Minimal Invasif</h3>
                  <p className="text-[11px] text-white/80 mt-1 leading-normal">Operasi presisi ultra-tinggi untuk mempercepat pemulihan pasien.</p>
                </div>
              </div>

              {/* Card 4: Ibu & Anak (Interactive stylized) */}
              <div 
                onClick={() => handleSpecialtyClick('Kesehatan Ibu & Anak')}
                className="group relative overflow-hidden rounded-2xl border border-outline-variant/30 hover:border-primary/50 cursor-pointer h-48 md:h-auto bgsurface-container p-6 flex flex-col justify-between transition-all bg-surface-container-low shadow-xs hover:shadow-md"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Heart className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-body-lg font-black text-on-surface dark:text-white group-hover:text-primary leading-tight">Pusat Kesehatan Ibu &amp; Anak</h3>
                  <p className="text-xs text-on-surface-variant mt-1 leading-normal">Dokter spesialis anak, neonatologi, NICU modern, serta kebidanan komprehensif.</p>
                </div>
                <span className="text-[10px] font-bold text-primary dark:text-primary-container inline-flex items-center gap-1 group-hover:underline">
                  Lihat Dokter Anak <ChevronRight className="w-3 h-3" />
                </span>
              </div>

              {/* Card 5: Kanker Terpadu */}
              <div 
                onClick={() => handleSpecialtyClick('Pusat Kanker Terpadu')}
                className="group relative overflow-hidden rounded-2xl border border-outline-variant/30 cursor-pointer h-48 md:h-auto p-6 flex flex-col justify-between transition-all bg-secondary text-white shadow-xs hover:shadow-md"
              >
                <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-body-lg font-black leading-tight">Pusat Kanker Terpadu</h3>
                  <p className="text-xs text-white/80 mt-1 leading-normal">Terapi radiasi mutakhir, kemoterapi komprehensif, &amp; pendampingan terpadu.</p>
                </div>
                <span className="text-[10px] font-bold text-white/95 inline-flex items-center gap-1 group-hover:underline">
                  Buat Janji Onkologi <ChevronRight className="w-3 h-3" />
                </span>
              </div>

            </div>

          </div>
        </section>

        {/* 🌟 Layout Premium Kencana - Executive VIP Section */}
        <section id="kencana-vip" className="py-section-gap bg-inverse-surface text-surface overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.035] pointer-events-none">
            <Award className="w-[300px] h-[300px] absolute -right-10 -top-10 text-white" />
          </div>
          
          <div className="max-w-[1200px] mx-auto px-padding-mobile relative z-10">
            <div className="flex flex-col md:flex-row gap-stack-lg items-center">
              
              <div className="w-full md:w-3/5 space-y-6">
                <span className="text-xs font-bold text-primary-fixed uppercase tracking-widest block">EKSTRASI &amp; KENYAMANAN VIP</span>
                <h2 className="text-3xl md:text-4xl font-black text-primary-fixed leading-tight">
                  Layanan Premium Kencana RSCM
                </h2>
                <p className="text-sm md:text-base text-surface-variant leading-relaxed max-w-xl">
                  Eksklusivitas prima bertemu dengan keahlian klinis terpercaya. RSCM Kencana menghadirkan fasilitas rawat jalan eksekutif satu atap terpadu serta suite rawat inap VIP berstandar hotel bintang lima untuk menjaga ketenangan pemulihan keluarga Anda.
                </p>
                
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-sm font-semibold text-white/90">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4.5 h-4.5 text-primary-fixed shrink-0" />
                    <span>Sistem Layanan Satu Dokter Satu Pasien</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4.5 h-4.5 text-primary-fixed shrink-0" />
                    <span>Gedung Pelayanan Mandiri (Bebas Antrean Umum)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4.5 h-4.5 text-primary-fixed shrink-0" />
                    <span>Inpatient presidential VIP Suite Woodly Decor</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4.5 h-4.5 text-primary-fixed shrink-0" />
                    <span>Layanan Dining Kuliner Eksklusif</span>
                  </li>
                </ul>

                <div className="pt-2 flex flex-wrap gap-4">
                  <button 
                    onClick={() => {
                      setSelectedSpecialtyFilter('Pusat Jantung Terpadu');
                      setIsBookingOpen(true);
                    }}
                    className="px-6 py-3 bg-primary-fixed text-on-primary-fixed font-bold rounded-lg hover:bg-primary-fixed-dim transition-all shadow-md text-xs active:scale-95"
                    id="kencana-cta-booking"
                  >
                    Konsultasi Poli Kencana Eksekutif
                  </button>
                  <button 
                    onClick={() => setIsFeedbackOpen(true)}
                    className="px-6 py-3 border border-outline text-white hover:bg-white/5 font-bold rounded-lg text-xs transition-colors"
                  >
                    Hubungi Care Coordinator Kencana
                  </button>
                </div>
              </div>

              <div className="w-full md:w-2/5">
                <img 
                  className="rounded-2xl shadow-2xl border-4 border-primary-fixed/20 max-w-full h-auto aspect-square object-cover" 
                  alt="A luxury premium hospital suite room"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmk5ihKDD_GMq_JVZ7WXHV3pQde10hLM46b8ZroCbFGIsNXqfv39ZX8H7-6RFAc6KzYBOWNaQuHY5yle9bMdlkjG7t-0IjmLhSLp_USJEtp1njtNLD3Lme910aLnvcZIVicu16ugs9OZy9AHxx9TcCDKlrcIjrqGkSQ9WYZSnwT0F_yZVkLJfPrLNZBhOhd8Bah4nFxS6bQCuMAU1d-5y3zXI0BLoNDQ-ljl9MFls0v2anD8UhKH_4XkshSTMR-vNpTwVjKByoUm-u"
                />
              </div>

            </div>
          </div>
        </section>

        {/* 💬 Testimonial Quotes Slider Grid */}
        <section className="py-section-gap bg-surface">
          <div className="max-w-[1200px] mx-auto px-padding-mobile text-center">
            
            <span className="text-xs font-bold text-primary dark:text-primary-fixed tracking-widest uppercase block mb-1">ULASAN &amp; APRESIASI</span>
            <h2 className="text-2xl md:text-3xl font-black text-on-surface mb-10">Tanggapan Jujur Pasien RSCM</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              
              {/* Review 1 */}
              <div className="bg-white dark:bg-black/20 p-6 rounded-2xl border border-outline-variant/40 shadow-xs relative flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex gap-1 text-primary-container">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-4 h-4 fill-primary-container stroke-none" />
                    ))}
                  </div>
                  <p className="text-xs text-on-surface-variant italic leading-relaxed leading-normal">
                    &quot;Penanganan tindakan emergensi kardiologi di PJT RSCM Kencana sangat tanggap, cepat, &amp; profesional. Tim dokter senior menjelaskan setiap runtut bypass secara transparan serta sangat kooperatif.&quot;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-5 border-t border-outline-variant/20 mt-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0 text-sm">AA</div>
                  <div>
                    <div className="text-xs font-bold text-on-surface dark:text-white">Andi Ardiansyah</div>
                    <div className="text-[10px] text-on-surface-variant font-medium">Pasien Jantung Koroner (VIP Rawat Inap)</div>
                  </div>
                </div>
              </div>

              {/* Review 2 */}
              <div className="bg-white dark:bg-black/20 p-6 rounded-2xl border border-outline-variant/40 shadow-xs relative flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex gap-1 text-primary-container">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-4 h-4 fill-primary-container stroke-none" />
                    ))}
                  </div>
                  <p className="text-xs text-on-surface-variant italic leading-relaxed leading-normal">
                    &quot;Aplikasi lapor portal via mobile web bener-bener membantu menghemat waktu! Saya daftar BPJS pagi hari secara online, lalu pas mendarat di Poliklinik tidak perlu antre dari awal tinggal pindai struk saja.&quot;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-5 border-t border-outline-variant/20 mt-4">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 text-secondary font-bold flex items-center justify-center shrink-0 text-sm">SN</div>
                  <div>
                    <div className="text-xs font-bold text-on-surface dark:text-white">Siti Nurhaliza</div>
                    <div className="text-[10px] text-on-surface-variant font-medium">Pasien Rawat Jalan (Poliklinik Kemenkes)</div>
                  </div>
                </div>
              </div>

              {/* Review 3 */}
              <div className="bg-white dark:bg-black/20 p-6 rounded-2xl border border-outline-variant/40 shadow-xs relative flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex gap-1 text-primary-container">
                    {[1,2,3,4,5].map(star => (
                      <Star key={star} className="w-4 h-4 fill-primary-container stroke-none" />
                    ))}
                  </div>
                  <p className="text-xs text-on-surface-variant italic leading-relaxed leading-normal">
                    &quot;ICU anak di RSCM memiliki aneka monitor serta tim medis andal bersertifikasi tinggi. Memberikan ketenangan batin luar biasa bagi kami sekeluarga di masa kritis putra bungsu kami.&quot;
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-5 border-t border-outline-variant/20 mt-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0 text-sm">BW</div>
                  <div>
                    <div className="text-xs font-bold text-on-surface dark:text-white">Budi Wijaya</div>
                    <div className="text-[10px] text-on-surface-variant font-medium">Keluarga Pasien ICU Anak (Pediatri)</div>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* 📑 Latest Information - Feed Section with Tabs filtering */}
        <section id="news-article" className="py-section-gap bg-white dark:bg-[#191c1f]">
          <div className="max-w-[1200px] mx-auto px-padding-mobile">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div>
                <span className="text-xs font-bold text-primary dark:text-primary-fixed tracking-widest uppercase block mb-1">MEDIA EDUKASI TERPERCAYA</span>
                <h2 className="text-2xl md:text-3xl font-black text-on-surface">Informasi &amp; Artikel Kemenkes</h2>
                <p className="text-xs text-on-surface-variant leading-normal mt-0.5">Saringan rujukan kesehatan nasional terverifikasi Dokter.</p>
              </div>
              
              {/* Dynamic Interactive Tab triggers strictly modeled after Stitch specifications */}
              <div className="flex bg-surface-container dark:bg-black/30 rounded-xl p-1 border border-outline-variant/20 shrink-0">
                {(['Berita', 'Artikel', 'Pengumuman'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveArticleTab(tab)}
                    className={`px-4 py-2 hover:text-primary font-bold text-xs rounded-lg transition-all ${activeArticleTab === tab ? 'bg-white dark:bg-[#191c1f] text-primary dark:text-primary-fixed shadow-md' : 'text-on-surface-variant'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles List dynamic output */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {activeArticleTab === 'Berita' && (
                <>
                  {/* Article Card 1 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group cursor-pointer space-y-3"
                  >
                    <div className="relative overflow-hidden rounded-2xl aspect-video">
                      <img 
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" 
                        alt="A professional group of diverse healthcare providers"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDWyyQlj5lll3cJcSbbxtlbAjRemiaxuoTYL6W0JXWusV1bHzAnOLC7HnG52w05Naluv_HIF58y5F16txmqyuRem8VInDf_Cwl0RCmbc12SUPfH86XS77_0hFsSSp1v7au9VsBGFeiSEeCOeBv3GvnIhCPNS0KeBFmQTnJforkWqYtQ6jp6x_BzLOflN_LXb0QKl5qcilmNusVjcjz734UARZMZsIXfLzSbbcI2FtC-3ErPeV5t0Biz9tXNaVH8W6dX6tbLCsNwTxqA"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-primary text-white text-[10px] font-bold rounded-lg uppercase">BERITA TERKINI</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block font-bold">12 November 2024 • Kears JCI</span>
                      <h3 className="text-sm font-bold group-hover:text-primary transition-colors text-on-surface dark:text-white leading-snug mt-1">
                        RSCM Raih Penghargaan Internasional sebagai Rumah Sakit Ramah Pasien &amp; Digital Healthcare Terpadu
                      </h3>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-2.5">Direktorat Jenderal Pelayanan Kesehatan memberikan plakat emas atas efektivitas pendaftaran antrean satu pintu nasional.</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group cursor-pointer space-y-3"
                  >
                    <div className="relative overflow-hidden rounded-2xl aspect-video">
                      <img 
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" 
                        alt="Medical team seminar forum"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAg7gQXnaNNV2NyPePugzfQJK4pSiGHlT2NDqHYKEtQKgl85jCSNxySmde8hqTWxGqoJN_4QQ9cCCiCgS3HjuPi3N0CZbrTl0OCerppRVSm0T7N_q6n4BQyHMoIIrOqHGkYHw5BTtG1JwqtMa3G_LizPyxJQWk7rRe1b_POESZoIQ-24nDm-qEUM2UMxMeFTeHvAwY05OnobAILk2IgrGZLI6ocL9V7EA6-uo-HKgXcOc383k36wQ6TZoAhMeU2YVGBD8rypOm1EXnU"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-primary text-white text-[10px] font-bold rounded-lg uppercase font-bold">Inovasi Robotik</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block font-bold font-semibold">05 November 2024 • Bedah Robotik</span>
                      <h3 className="text-sm font-bold group-hover:text-primary transition-colors text-on-surface dark:text-white leading-snug mt-1">
                        Sukses Operasi Ginjal Pertama Menggunakan Lengan Robotik Presisi Tinggi Generasi V di RSCM
                      </h3>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-2.5">Prosedur pembedahan minimal perdarahan berjalan mulus dengan tingkat presisi pembedahan luar biasa terukur.</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group cursor-pointer space-y-3"
                  >
                    <div className="relative overflow-hidden rounded-2xl aspect-video">
                      <img 
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" 
                        alt="Health consultation"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmk5ihKDD_GMq_JVZ7WXHV3pQde10hLM46b8ZroCbFGIsNXqfv39ZX8H7-6RFAc6KzYBOWNaQuHY5yle9bMdlkjG7t-0IjmLhSLp_USJEtp1njtNLD3Lme910aLnvcZIVicu16ugs9OZy9AHxx9TcCDKlrcIjrqGkSQ9WYZSnwT0F_yZVkLJfPrLNZBhOhd8Bah4nFxS6bQCuMAU1d-5y3zXI0BLoNDQ-ljl9MFls0v2anD8UhKH_4XkshSTMR-vNpTwVjKByoUm-u"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-primary text-white text-[10px] font-bold rounded-lg uppercase">BPJS UPDATE</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block font-bold font-semibold">28 Oktober 2024 • Integrasi BPJS</span>
                      <h3 className="text-sm font-bold group-hover:text-primary transition-colors text-on-surface dark:text-white leading-snug mt-1">
                        Percepatan Verifikasi Rujukan Terpadu Menggunakan QR-Code Terkoneksi BPJS SatuSehat
                      </h3>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-2.5">Melalui digitalisasi anjungan mandiri, pasien rujukan darurat BPJS kini terintegrasi langsung di seluruh poliklinik RSCM.</p>
                    </div>
                  </motion.div>
                </>
              )}

              {activeArticleTab === 'Artikel' && (
                <>
                  {/* Article Card 2 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group cursor-pointer space-y-3"
                  >
                    <div className="relative overflow-hidden rounded-2xl aspect-video">
                      <img 
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" 
                        alt="Doctor showing heart metrics"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9DOVFpuXBLfA7TqHat5CdOgEd0aoNTrSYBlbBLWRdTGdaonqgqu5IQRvUo7cANwUntAwevBUpf1xOwm_xbj0r3VnEe5obHu3EKgfpjmeGtLXtumK8c5r8EaUgzlUY2vXfLVb7tg4GG0-BDK0PF-1Iqez5Z50HY27PiogMa9MOjyPkMrdmt_mNIFSE0WFuR2MvxRAemqSg8M1zzT8Z41zdDFykKa0JnXqlmqcmGcUck9zDCE8uppNWvj1d-2uOmcDpVsua73vyypWe"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-secondary text-white text-[10px] font-bold rounded-lg uppercase">EDUKASI MEDIS</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block font-bold font-semibold">10 Juni 2024 • Tim Neurologi RSCM</span>
                      <h3 className="text-sm font-bold group-hover:text-primary transition-colors text-on-surface dark:text-white leading-snug mt-1">
                        Mengenal Gejala Awal Stroke dan Pentingnya Pencegahan &apos;Golden Period&apos; Kurang dari 4.5 Jam
                      </h3>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-2.5">Membantu mengenalkan metode penanganan cepat &quot;FAST&quot; guna mereduksi risiko cacat permanen akibat stroke sumbatan.</p>
                    </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group cursor-pointer space-y-3"
                  >
                    <div className="relative overflow-hidden rounded-2xl aspect-video">
                      <img 
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" 
                        alt="Heart Care Article"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9wqW-fJz6tw7O-s19nbqkZNeCQwaStuSS912w3m7mUsi2R8NND4y-hRSrRXgKP_WsRSVq9fdQMR7-xu6x8R8Ye8QkoUaWo9YeMY1FZQ52YdehiVjwJn5j3y2-5VIpINdudmW3TLq86s9s1Um9h8sShFVKDEq3NgBafRtO-YyL0WnbvOsaQgTCy-MdAmdpIddSfexi6XogB0y0iChTMTD6UyYXSmOnnkghwKCZI_vUpfqJmyQeyK8_69hArEFvVcRuIqi9Jj0RU9iB"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-secondary text-white text-[10px] font-bold rounded-lg uppercase">Pola Hidup Sehat</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block font-bold font-semibold">15 Mei 2024 • Ahli Jantung Koroner</span>
                      <h3 className="text-sm font-bold group-hover:text-primary transition-colors text-on-surface dark:text-white leading-snug mt-1">
                        5 Kebiasaan Sederhana yang Mampu Meningkatkan Kekuatan Katup Otot Jantung Anda
                      </h3>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-2.5">Membiasakan durasi kardio ringan mingguan serta kiat diet sehat rendah sodium bagi kestabilan tekanan darah arteri.</p>
                    </div>
                  </motion.div>
                </>
              )}

              {activeArticleTab === 'Pengumuman' && (
                <>
                  {/* Article Card 3 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group cursor-pointer space-y-3"
                  >
                    <div className="relative overflow-hidden rounded-2xl aspect-video">
                      <img 
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300" 
                        alt="A clean stethoscope and clinical chart"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzRrlLGb3hnWkTcf2ji7TF5yTH71MO4ckw55KwGiy-tIOlDD2yRGyWHzhAoODkXA3HAAw_n5vyv93xjkM_9ANaRiGGijO8sGqd4MYRVWVKU6hXmyk3Wh2eBPDR4XTuTz8gXrkgmHALLfelytrAyoorer-9esXsj3u4pBJ6vc7dXBGGlNpkZCrGWxyKzDlbxxG2Jdn895X9hmkP6m7Idnzmay4BTs953mXq1wpDyeuBg_knF53Ui_J8bs5fXMYR9ykEZj6uyLTzKjsn"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-tertiary text-white text-[10px] font-bold rounded-lg uppercase">INFO RESMI</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block font-bold font-semibold">08 Juni 2024 • Layanan Humas RSCM</span>
                      <h3 className="text-sm font-bold group-hover:text-primary transition-colors text-on-surface dark:text-white leading-snug mt-1">
                        Jadwal Operasional Layanan Poliklinik Selama Libur Cuti Bersama Idul Adha 1445 H
                      </h3>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-2.5">Unit Gawat Darurat &amp; Pusat Jantung Darurat tetap beroperasi penuh 24 jam nonstop melayani pasien prioritas darurat.</p>
                    </div>
                  </motion.div>
                </>
              )}

            </div>

          </div>
        </section>

        {/* 📋 Feedback & SP4N Connection */}
        <section className="py-stack-lg bg-surface-container-high border-y border-outline-variant/30 dark:bg-black/10">
          <div className="max-w-[1200px] mx-auto px-padding-mobile">
            <div className="flex flex-wrap items-center justify-between gap-6">
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shrink-0">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-on-surface dark:text-white leading-tight">Suarakan Umpan Balik Layanan</h4>
                  <p className="text-xs text-on-surface-variant leading-normal">Bantu kami meningkatkan kualitas pelayanan anjungan terpadu Kementerian Kesehatan.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button 
                  onClick={() => setIsFeedbackOpen(true)}
                  className="px-5 py-2.5 border-2 border-primary text-primary dark:text-primary-fixed hover:bg-primary hover:text-white transition-all font-bold rounded-lg text-xs"
                >
                  Isi Survei Kepuasan Pasien
                </button>
                <button 
                  onClick={() => setIsFeedbackOpen(true)}
                  className="px-5 py-2.5 border-2 border-danger-red text-danger-red hover:bg-[#ffdad6] dark:hover:bg-red-950/20 font-bold rounded-lg text-xs transition-colors"
                >
                  Hubungi Layanan Pengaduan
                </button>
                <a 
                  href="https://lapor.go.id" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-5 py-2.5 bg-on-surface dark:bg-black text-surface font-bold rounded-lg text-xs hover:opacity-90 transition-all text-white"
                >
                  <Verified className="w-4 h-4 text-primary-fixed" />
                  <span>Integrasi SP4N-LAPOR!</span>
                </a>
              </div>

            </div>
          </div>
        </section>

      </main>

      {/* 🏛 Unified Indonesia Ministry Footer */}
      <footer className="bg-surface-container-highest border-t border-outline-variant dark:bg-black/45">
        <div className="max-w-[1200px] mx-auto px-padding-mobile py-section-gap">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            
            {/* Brief institutional */}
            <div className="space-y-4">
              <img 
                alt="RSCM Logo" 
                className="h-11 w-auto" 
                src="https://lh3.googleusercontent.com/aida/ADBb0ujpYgTca2xZwCQ6fxediJxxnVz1nDlnsw4_gTvXVFF9IWNq3QO2aT-mqXwNY1HEI3FsmY06DytIcT7MIBfwBIQvY9bVafKWgdr5HiTmLw62MzJok9bZjh_Xj7P1Y2t5q6Unpbc4dVOdQIZBWQc7Sf-5WViYO--ksaSTn42gngT8VdFl_MdGZqT5WVlJFcYrh_WY5tX-Qsyd4vOx1DR2xEXp9CdFMocZn_aP2t82vIYsoG7pojBQa79ydQni"
              />
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Jl. Diponegoro No. 71, Jakarta Pusat 10430, Indonesia.<br/>
                <strong>Email:</strong> info@rscm.co.id<br/>
                <strong>Call Center:</strong> (021) 1500-135
              </p>
              <div className="flex gap-2.5">
                <a href="#about" className="w-8 h-8 bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-full flex items-center justify-center transition-colors">
                  <Share2 className="w-4 h-4" />
                </a>
                <a href="#about" className="w-8 h-8 bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-full flex items-center justify-center transition-colors">
                  <Globe className="w-4 h-4" />
                </a>
                <a href="#about" className="w-8 h-8 bg-primary/10 hover:bg-primary hover:text-white text-primary rounded-full flex items-center justify-center transition-colors">
                  <Video className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Inpatient links */}
            <div>
              <h5 className="text-xs font-bold text-on-surface dark:text-white uppercase mb-4 tracking-wider">Layanan Pasien</h5>
              <ul className="flex flex-col gap-2.5 text-xs text-on-surface-variant font-semibold">
                <li><button onClick={() => { setSelectedSpecialtyFilter(specialtyList[0]); setIsBookingOpen(true); }} className="hover:text-primary hover:underline transition-colors text-left">Pendaftaran Online</button></li>
                <li><a href="#layanan-bento" className="hover:text-primary hover:underline transition-colors">Jadwal Dokter</a></li>
                <li><button onClick={() => setIsQueueOpen(true)} className="hover:text-primary hover:underline transition-colors text-left">Telemedicine Kemenkes</button></li>
                <li><a href="#layanan-bento" className="hover:text-primary hover:underline transition-colors">Asuransi &amp; BPJS Kesehatan</a></li>
              </ul>
            </div>

            {/* About RSCM */}
            <div>
              <h5 className="text-xs font-bold text-on-surface dark:text-white uppercase mb-4 tracking-wider">Tentang RSCM</h5>
              <ul className="flex flex-col gap-2.5 text-xs text-on-surface-variant font-semibold">
                <li><a href="#about-profile" className="hover:text-primary hover:underline transition-colors">Sejarah Pendirian</a></li>
                <li><a href="#about-profile" className="hover:text-primary hover:underline transition-colors">Visi &amp; Misi Kemenkes</a></li>
                <li><a href="#about-profile" className="hover:text-primary hover:underline transition-colors">Unit Penelitian &amp; Edukasi</a></li>
                <li><a href="#news-article" className="hover:text-primary hover:underline transition-colors">Galeri Media Center</a></li>
              </ul>
            </div>

            {/* Lokasi &amp; Navigasi Map strictly integrated */}
            <div>
              <h5 className="text-xs font-bold text-on-surface dark:text-white uppercase mb-4 tracking-wider">Lokasi Pusat Jakarta</h5>
              <div className="rounded-xl overflow-hidden border border-outline-variant h-28 relative group shadow-sm">
                <img 
                  alt="Stylized map showing Jakarta area with RSCM location" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCScZh1WVIZ6ItaRNFDFQmSUaSDxw3oXyjxpKGqnWQY8UIFcn4KEGxVHUfaMBDP9GyKKMVxrVz_VK94C2dj0oeb67X0kEiQUYM-W4_mfCFTYJa2UR1-q2oJm3z7EQ0gMFYUsGDx5e2uaZ_L3UmoP6-zRIx_ANJslamMJY1xu_LCaFWIpMZwUmYy9vN_xD_xLdnsfw_DN-2VwqAyena6u1aYx9sTqafO799yooRyNLhxZs34RJSk9xclUD3NFNImrISPbLpuddPaszRo"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-all cursor-pointer">
                  <span className="px-3.5 py-1 bg-white text-primary text-[10px] font-bold rounded-full shadow-md">Buka Google Maps</span>
                </div>
              </div>
              <span className="text-[10px] text-on-surface-variant leading-tight block mt-2 font-medium">Jl. Diponegoro No.71, Salemba, Senen, Jakarta Pusat.</span>
            </div>

          </div>

          {/* Copyright rules */}
          <div className="pt-6 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-on-surface-variant font-semibold">
            <p>© 2026 Rumah Sakit Umum Pusat Nasional Dr. Cipto Mangunkusumo. Kementerian Kesehatan Republik Indonesia.</p>
            <div className="flex gap-4">
              <span className="hover:underline cursor-pointer">Kebijakan Privasi</span>
              <span className="hover:underline cursor-pointer">Peta Situs</span>
              <span className="hover:underline cursor-pointer">SatuSehat Kemenkes</span>
            </div>
          </div>

        </div>
      </footer>

      {/* ⏰ Floating Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-11 h-11 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all z-40"
        aria-label="Back to Top"
      >
        <ArrowUp className="w-5 h-5 stroke-[2.5]" />
      </button>

      {/* Booking Modals mounting dynamically */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)}
        initialSpecialty={selectedSpecialtyFilter}
        onBookingSuccess={loadLocalData}
      />

      <OnlineQueueModal 
        isOpen={isQueueOpen} 
        onClose={() => setIsQueueOpen(false)}
        onQueueSuccess={loadLocalData}
      />

      <FeedbackModal 
        isOpen={isFeedbackOpen} 
        onClose={() => setIsFeedbackOpen(false)}
        onFeedbackSuccess={loadLocalData}
      />

    </div>
  );
}
