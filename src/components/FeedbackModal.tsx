import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Check, X, ShieldAlert, BadgeInfo } from 'lucide-react';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFeedbackSuccess: () => void;
}

export default function FeedbackModal({ isOpen, onClose, onFeedbackSuccess }: FeedbackModalProps) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comments, setComments] = useState('');
  const [serviceType, setServiceType] = useState('Pelayanan Medis (Dokter/Perawat)');
  const [patientName, setPatientName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comments.trim()) {
      alert('Mohon masukkan deskripsi umpan balik Anda.');
      return;
    }

    const reviewObj = {
      rating,
      comments,
      serviceType,
      patientName: patientName || 'Anonim',
      date: new Date().toLocaleDateString('id-ID'),
    };

    // Store feedback in LocalStorage
    const existing = localStorage.getItem('rscm_feedback');
    const list = existing ? JSON.parse(existing) : [];
    list.unshift(reviewObj);
    localStorage.setItem('rscm_feedback', JSON.stringify(list));

    setIsSubmitted(true);
  };

  const handleFinish = () => {
    setIsSubmitted(false);
    setRating(5);
    setComments('');
    setPatientName('');
    onFeedbackSuccess();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal container */}
        <motion.div
          initial={{ scale: 0.95, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 15, opacity: 0 }}
          className="relative bg-white dark:bg-[#191c1f] rounded-2xl shadow-2xl max-w-md w-full overflow-hidden z-10 border border-outline-variant/30"
        >
          {/* Header */}
          <div className="p-6 border-b border-outline-variant/40 flex justify-between items-center bg-gray-50 dark:bg-black/20">
            <div>
              <h3 className="text-bold text-headline-sm text-primary dark:text-primary-fixed">Umpan Balik Layanan</h3>
              <p className="text-xs text-on-surface-variant">Survei Integrasi &amp; Kepuasan Pelanggan RSCM</p>
            </div>
            <button 
              onClick={onClose}
              className="p-1 rounded-full hover:bg-surface-container transition-colors text-on-surface"
              id="close-feedback-modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            {!isSubmitted ? (
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-800 dark:text-blue-300 rounded-xl text-xs space-y-1.5 border border-blue-200/50">
                  <div className="flex items-center gap-1 font-bold">
                    <BadgeInfo className="w-4 h-4 shrink-0" />
                    <span>Layanan Pengaduan Nasional</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant">Ulasan Anda akan dilaporkan secara mandiri ke Kementerian Kesehatan RI guna standardisasi RS tipe A.</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Pilih Kategori Layanan *</label>
                  <select
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm bg-white dark:bg-black/10 dark:text-white"
                    value={serviceType}
                    onChange={e => setServiceType(e.target.value)}
                  >
                    <option value="Pelayanan Medis (Dokter/Perawat)">Pelayanan Medis (Dokter/Perawat)</option>
                    <option value="Fasilitas Rawat Inap / Suite Kencana">Fasilitas Rawat Inap / Suite Kencana</option>
                    <option value="Antrean Online &amp; Kecepatan Loket">Antrean Online &amp; Kecepatan Loket</option>
                    <option value="Farmasi dan Pengambilan Obat">Farmasi dan Pengambilan Obat</option>
                    <option value="Kebersihan &amp; Keamanan RS">Kebersihan &amp; Keamanan RS</option>
                  </select>
                </div>

                <div className="flex flex-col items-center py-2">
                  <label className="text-xs font-bold text-on-surface-variant mb-2">Peringkat Kepuasan Anda *</label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map(starNum => (
                      <button
                        key={starNum}
                        type="button"
                        className="transition-transform hover:scale-125 focus:outline-none"
                        onClick={() => setRating(starNum)}
                        onMouseEnter={() => setHoverRating(starNum)}
                        onMouseLeave={() => setHoverRating(null)}
                      >
                        <Star 
                          className={`w-8 h-8 ${starNum <= (hoverRating ?? rating) ? 'text-amber-400 fill-amber-400' : 'text-outline-variant'}`}
                        />
                      </button>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-primary dark:text-primary-fixed mt-2">
                    {rating === 1 && 'Sangat Tidak Meremajakan (1/5)'}
                    {rating === 2 && 'Kurang Memuaskan (2/5)'}
                    {rating === 3 && 'Cukup / Standar (3/5)'}
                    {rating === 4 && 'Sangat Memuaskan (4/5)'}
                    {rating === 5 && 'Luar Biasa / Sempurna (5/5)'}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Nama Pengulas (Kosongkan bila anonim)</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm bg-white dark:bg-black/10 dark:text-white"
                    placeholder="Contoh: Andi Wijaya"
                    value={patientName}
                    onChange={e => setPatientName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Deskripsi Masukan &amp; Pengalaman Anda *</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm focus:ring-2 focus:ring-primary focus:outline-none bg-white dark:bg-black/10 dark:text-white"
                    placeholder="Harap berikan tanggapan yang konstruktif untuk peningkatan kualitas RSCM..."
                    value={comments}
                    onChange={e => setComments(e.target.value)}
                    required
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-primary hover:bg-primary-container text-on-primary font-bold rounded-lg text-sm transition-all shadow-md"
                    id="submit-feedback"
                  >
                    Kirim Ulasan &amp; Lapor Kemenkes
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-center py-4">
                <div className="w-12 h-12 bg-kemenkes-green text-white rounded-full flex items-center justify-center mx-auto shadow-lg mb-2">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h4 className="text-body-lg font-bold text-kemenkes-green">Laporan Berhasil Disampaikan!</h4>
                <p className="text-xs text-on-surface-variant max-w-sm mx-auto">Tanggapan Anda telah masuk ke database kepuasan anjungan informasi terpadu dan disinkronisasikan ke SP4N-LAPOR RI.</p>
                <div className="p-3 bg-slate-container rounded-lg text-[10px] text-on-surface-variant">
                  Terima kasih atas partisipasi aktif Anda dalam membangun pelayanan medis nasional terpercaya.
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="w-full py-2 bg-primary hover:bg-primary-container text-on-primary font-bold rounded-lg text-sm transition-all"
                  >
                    Selesai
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
