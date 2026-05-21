import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, User, FileText, Check, Clock, X, BadgeCheck } from 'lucide-react';
import { Doctor } from '../types';
import { doctorsList, specialtyList } from '../doctorsData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSpecialty?: string;
  onBookingSuccess: () => void;
}

export default function BookingModal({ isOpen, onClose, initialSpecialty = '', onBookingSuccess }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [patientName, setPatientName] = useState('');
  const [nik, setNik] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState(initialSpecialty || specialtyList[0]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('09:00 - 10:00');
  const [activeSpecialtyDoctors, setActiveSpecialtyDoctors] = useState<Doctor[]>([]);
  const [generatedTicket, setGeneratedTicket] = useState<any>(null);

  // Filter doctors based on selected specialty
  useEffect(() => {
    const list = doctorsList.filter(d => d.specialty === selectedSpecialty);
    setActiveSpecialtyDoctors(list);
    if (list.length > 0) {
      setSelectedDoctor(list[0]);
    } else {
      setSelectedDoctor(null);
    }
  }, [selectedSpecialty]);

  // Set initial specialty if change from parent
  useEffect(() => {
    if (initialSpecialty) {
      setSelectedSpecialty(initialSpecialty);
    }
  }, [initialSpecialty]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!patientName.trim() || !nik.trim() || !phone.trim()) {
        alert('Mohon lengkapi data diri pasien.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!selectedDoctor || !bookingDate) {
        alert('Mohon lengkapi rincian jadwal kunjungan.');
        return;
      }
      
      // Calculate ticket
      const ticketId = 'RSCM-' + Math.floor(Math.random() * 900000 + 100000);
      const queueNum = (selectedSpecialty === 'Pusat Jantung Terpadu' ? 'A-' : 'B-') + Math.floor(Math.random() * 40 + 1);
      
      const sessionObj = {
        id: ticketId,
        doctorName: selectedDoctor.name,
        specialty: selectedSpecialty,
        patientName,
        nik,
        date: bookingDate,
        timeSlot: bookingTime,
        queueNumber: queueNum,
        status: 'Scheduled'
      };

      // Save to localStorage
      const existing = localStorage.getItem('rscm_appointments');
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(sessionObj);
      localStorage.setItem('rscm_appointments', JSON.stringify(list));

      setGeneratedTicket(sessionObj);
      setStep(3);
    }
  };

  const handleFinish = () => {
    // Reset state & close
    setStep(1);
    setPatientName('');
    setNik('');
    setPhone('');
    setGeneratedTicket(null);
    onBookingSuccess();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Overlay backdrop */}
        <motion.div 
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 15, opacity: 0 }}
          className="relative bg-white dark:bg-[#191c1f] rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden z-10 border border-outline-variant/30"
        >
          {/* Header */}
          <div className="p-6 border-b border-outline-variant/40 flex justify-between items-center bg-gray-50 dark:bg-black/20">
            <div>
              <h3 className="text-headline-sm font-bold text-primary dark:text-primary-fixed">Buat Janji Dokter</h3>
              <p className="text-xs text-on-surface-variant">Layanan Janji Pasien Poliklinik RSCM</p>
            </div>
            <button 
              onClick={onClose}
              className="p-1 rounded-full hover:bg-surface-container transition-colors text-on-surface"
              id="close-booking-modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper progress indicator */}
          <div className="px-6 py-3 bg-primary/5 border-b border-outline-variant/20 flex items-center justify-around text-xs font-semibold">
            <span className={`flex items-center gap-1 ${step >= 1 ? 'text-primary dark:text-primary-fixed' : 'text-on-surface-variant'}`}>
              <span className={`w-5 h-5 flex items-center justify-center rounded-full border ${step > 1 ? 'bg-primary text-white border-primary' : 'border-primary'}`}>1</span>
              Data Pasien
            </span>
            <div className="w-10 h-[1.5px] bg-outline-variant/50" />
            <span className={`flex items-center gap-1 ${step >= 2 ? 'text-primary dark:text-primary-fixed' : 'text-on-surface-variant'}`}>
              <span className={`w-5 h-5 flex items-center justify-center rounded-full border ${step > 2 ? 'bg-primary text-white border-primary' : step === 2 ? 'border-primary' : 'border-outline-variant'}`}>2</span>
              Pilih Jadwal
            </span>
            <div className="w-10 h-[1.5px] bg-outline-variant/50" />
            <span className={`flex items-center gap-1 ${step >= 3 ? 'text-primary dark:text-primary-fixed' : 'text-on-surface-variant'}`}>
              <span className={`w-5 h-5 flex items-center justify-center rounded-full border ${step === 3 ? 'bg-primary text-white border-primary border-none' : 'border-outline-variant'}`}>3</span>
              E-Tiket
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            {step === 1 && (
              <div className="space-y-4">
                <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-800 dark:text-amber-300 rounded-xl text-xs flex gap-2 border border-amber-200/50">
                  <FileText className="w-5 h-5 shrink-0" />
                  <span>Sesuai instruksi Kementerian Kesehatan, harap masukkan data diri yang valid dan sesuai dengan nomor identitas (NIK/KTP/SatuSehat).</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Nama Pasien Sesuai KTP *</label>
                  <div className="relative">
                    <User className="absolute left-3 top-2.5 w-4 h-4 text-on-surface-variant" />
                    <input 
                      type="text"
                      className="w-full pl-9 pr-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:outline-none text-sm bg-white dark:bg-black/10 dark:text-white"
                      placeholder="Contoh: Nanda Erina Safitri"
                      value={patientName}
                      onChange={e => setPatientName(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">NIK (Nomor Induk Kependudukan) KTP *</label>
                  <input 
                    type="text"
                    maxLength={16}
                    className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:outline-none text-sm bg-white dark:bg-black/10 dark:text-white"
                    placeholder="Masukkan 16 digit NIK"
                    value={nik}
                    onChange={e => setNik(e.target.value.replace(/\D/g, ''))}
                    required
                  />
                  <p className="text-[10px] text-on-surface-variant mt-1">NIK diperlukan untuk mendaftarkan resep digital terpadu.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Nomor Telepon aktif *</label>
                  <input 
                    type="tel"
                    className="w-full px-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:outline-none text-sm bg-white dark:bg-black/10 dark:text-white"
                    placeholder="Contoh: 0812XXXXXXXX"
                    value={phone}
                    onChange={e => setPhone(e.target.value.replace(/\D/g, ''))}
                    required
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-primary hover:bg-primary-container text-on-primary font-bold rounded-lg text-sm transition-all shadow-md active:scale-95"
                    id="submit-step-1"
                  >
                    Lanjutkan ke Pilih Jadwal
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Poli/Layanan Kesehatan *</label>
                  <select
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:outline-none text-sm bg-white dark:bg-black/10 dark:text-white"
                    value={selectedSpecialty}
                    onChange={e => setSelectedSpecialty(e.target.value)}
                  >
                    {specialtyList.map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Pilih Dokter Spesialis *</label>
                  {activeSpecialtyDoctors.length > 0 ? (
                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {activeSpecialtyDoctors.map(doctor => (
                        <div 
                          key={doctor.id}
                          onClick={() => setSelectedDoctor(doctor)}
                          className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-all ${selectedDoctor?.id === doctor.id ? 'border-primary bg-primary/5 text-primary dark:text-primary-fixed dark:border-primary-fixed' : 'border-outline-variant hover:bg-surface-container-low'}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="text-xl">{doctor.avatar}</span>
                            <div>
                              <div className="text-xs font-bold dark:text-white">{doctor.name}</div>
                              <div className="text-[10px] text-on-surface-variant">Dokter Spesialis • Alumnus: {doctor.alumnus}</div>
                            </div>
                          </div>
                          {selectedDoctor?.id === doctor.id && (
                            <Clock className="w-4 h-4 text-primary dark:text-primary-fixed" />
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 text-center bg-gray-100 rounded-lg text-xs text-on-surface-variant">
                      Tidak ada dokter spesialis terdaftar untuk poli ini.
                    </div>
                  )}
                </div>

                {selectedDoctor && (
                  <div className="p-2.5 bg-surface-container rounded-xl text-[10px] text-on-surface-variant">
                    <span className="font-bold text-primary dark:text-primary-fixed block mb-1">🩺 Jadwal Praktik Terpilih:</span>
                    <div className="flex flex-wrap gap-2 text-[10px]">
                      {selectedDoctor.schedule.map((sch, i) => (
                        <span key={i} className="bg-white dark:bg-black/30 px-2 py-0.5 rounded border border-outline-variant/40">{sch}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1">Tanggal Kunjungan *</label>
                    <input 
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      required
                      className="w-full px-3 py-1.5 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:outline-none text-sm bg-white dark:bg-black/10 dark:text-white"
                      value={bookingDate}
                      onChange={e => setBookingDate(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1">Sesi Waktu *</label>
                    <select
                      className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary focus:outline-none text-sm bg-white dark:bg-black/10 dark:text-white"
                      value={bookingTime}
                      onChange={e => setBookingTime(e.target.value)}
                    >
                      <option value="09:00 - 10:00">Pagi (09:00 - 10:00)</option>
                      <option value="10:00 - 11:00">Pagi (10:00 - 11:00)</option>
                      <option value="13:00 - 14:00">Siang (13:00 - 14:00)</option>
                      <option value="14:00 - 15:00">Siang (14:00 - 15:00)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-4 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full py-2 bg-slate-150 border border-outline-variant hover:bg-slate-200 dark:bg-black/10 dark:text-white rounded-lg text-sm transition-all"
                  >
                    Kembali
                  </button>
                  <button
                    type="submit"
                    className="w-full py-2 bg-primary hover:bg-primary-container text-on-primary font-bold rounded-lg text-sm transition-all shadow-md active:scale-95"
                    id="submit-booking"
                  >
                    Konfirmasi Janji Dokter
                  </button>
                </div>
              </div>
            )}

            {step === 3 && generatedTicket && (
              <div className="space-y-4">
                <div className="flex flex-col items-center text-center py-2">
                  <div className="w-12 h-12 bg-kemenkes-green text-white rounded-full flex items-center justify-center mb-2 shadow-lg">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <h4 className="text-body-lg font-bold text-kemenkes-green">Pendaftaran Berhasil!</h4>
                  <p className="text-xs text-on-surface-variant">E-Tiket ini valid &amp; tersimpan di sistem RSCM</p>
                </div>

                {/* Simulated E-Ticket graphics */}
                <div className="border border-outline border-dashed rounded-2xl bg-surface-container-low p-5 relative overflow-hidden">
                  {/* Decorative Ticket Circles */}
                  <div className="w-6 h-6 bg-white dark:bg-[#191c1f] rounded-full absolute -left-3 top-1/2 -translate-y-1/2 border-r border-dashed border-outline" />
                  <div className="w-6 h-6 bg-white dark:bg-[#191c1f] rounded-full absolute -right-3 top-1/2 -translate-y-1/2 border-l border-dashed border-outline" />
                  
                  <div className="flex justify-between items-center pb-3 border-b border-outline/30 mb-3">
                    <span className="text-label-sm font-semibold tracking-wider text-on-surface-variant">KTI - RSCM ONLINE CODE</span>
                    <span className="bg-primary/10 text-primary dark:text-primary-fixed text-xs font-bold px-2 py-0.5 rounded">{generatedTicket.id}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">PASIEN SANGKUTAN</span>
                      <span className="font-bold text-on-surface dark:text-white">{generatedTicket.patientName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">POLIKLINIK</span>
                      <span className="font-bold text-on-surface dark:text-white">{generatedTicket.specialty}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">JADWAL KUNJUNGAN</span>
                      <span className="font-bold text-on-surface dark:text-white">{generatedTicket.date}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">WAKTU SESI</span>
                      <span className="font-bold text-on-surface dark:text-white">{generatedTicket.timeSlot}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-outline/30 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">DOKTER DPJP</span>
                      <span className="font-semibold text-xs text-on-surface dark:text-white">{generatedTicket.doctorName}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-on-surface-variant block font-bold">NOMOR ANTRIAN POLI</span>
                      <span className="text-xl font-black text-primary dark:text-primary-fixed">{generatedTicket.queueNumber}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-slate-light rounded-xl text-[10px] text-on-surface-variant text-center">
                  💡 Harap datang ke anjungan mandiri RSCM 15 menit sebelum sesi reservasi untuk mencetak struk fisik Anda.
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="w-full py-2.5 bg-primary hover:bg-primary-container text-on-primary font-bold rounded-lg text-sm transition-all shadow-md text-center"
                    id="booking-done"
                  >
                    Kembali ke Beranda
                  </button>
                </div>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
