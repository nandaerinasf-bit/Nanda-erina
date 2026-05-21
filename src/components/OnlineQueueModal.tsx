import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Hospital, CreditCard, ShieldCheck, Ticket, CalendarClock, Briefcase, FileSignature, X } from 'lucide-react';
import { specialtyList } from '../doctorsData';

interface OnlineQueueModalProps {
  isOpen: boolean;
  onClose: () => void;
  onQueueSuccess: () => void;
}

export default function OnlineQueueModal({ isOpen, onClose, onQueueSuccess }: OnlineQueueModalProps) {
  const [step, setStep] = useState(1);
  const [paymentType, setPaymentType] = useState<'BPJS' | 'MANDIRI' | 'ASURANSI'>('BPJS');
  const [patientName, setPatientName] = useState('');
  const [bpjsNumber, setBpjsNumber] = useState('');
  const [rujukanNumber, setRujukanNumber] = useState('');
  const [insuranceName, setInsuranceName] = useState('');
  const [selectedPoli, setSelectedPoli] = useState(specialtyList[0]);
  const [queueDate, setQueueDate] = useState('');
  const [ticketResult, setTicketResult] = useState<any>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (!patientName.trim()) {
        alert('Mohon isi nama lengkap pasien.');
        return;
      }
      if (paymentType === 'BPJS' && !bpjsNumber) {
        alert('Mohon isi nomor BPJS Kesehatan Anda.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!queueDate) {
        alert('Mohon tentukan tanggal lapor/kunjungan.');
        return;
      }

      const ticketNum = 'Q-' + selectedPoli.substring(0,2).toUpperCase() + '-' + Math.floor(Math.random() * 80 + 10);
      const randomAhead = Math.floor(Math.random() * 8 + 3);
      const estTime = ['08:30 WIB', '09:45 WIB', '10:15 WIB', '13:00 WIB'][Math.floor(Math.random() * 4)];

      const ticketObj = {
        ticketNumber: ticketNum,
        patientName,
        paymentType,
        bpjsNumber: paymentType === 'BPJS' ? bpjsNumber : undefined,
        rujukanNumber: paymentType === 'BPJS' ? rujukanNumber : undefined,
        insuranceName: paymentType === 'ASURANSI' ? insuranceName : undefined,
        poliName: selectedPoli,
        date: queueDate,
        patientsAhead: randomAhead,
        estimatedTime: estTime,
        status: 'Active'
      };

      // Store in localStorage
      const existing = localStorage.getItem('rscm_queues');
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(ticketObj);
      localStorage.setItem('rscm_queues', JSON.stringify(list));

      setTicketResult(ticketObj);
      setStep(3);
    }
  };

  const handleFinish = () => {
    setStep(1);
    setPatientName('');
    setBpjsNumber('');
    setRujukanNumber('');
    setInsuranceName('');
    setTicketResult(null);
    onQueueSuccess();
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

        {/* Modal body */}
        <motion.div
          initial={{ scale: 0.95, y: 15, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 15, opacity: 0 }}
          className="relative bg-white dark:bg-[#191c1f] rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden z-10 border border-outline-variant/30"
        >
          {/* Header */}
          <div className="p-6 border-b border-outline-variant/40 flex justify-between items-center bg-gray-50 dark:bg-black/20">
            <div>
              <h3 className="text-headline-sm font-bold text-primary dark:text-primary-fixed">Pendaftaran Online (Antrean)</h3>
              <p className="text-xs text-on-surface-variant">Registrasi Antrean &amp; Laporan Rujukan SatuSehat</p>
            </div>
            <button 
              onClick={onClose}
              className="p-1 rounded-full hover:bg-surface-container transition-colors text-on-surface"
              id="close-queue-modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper */}
          <div className="px-6 py-3 bg-secondary/5 border-b border-outline-variant/20 flex items-center justify-around text-xs font-semibold">
            <span className={`flex items-center gap-1 ${step >= 1 ? 'text-secondary dark:text-secondary-fixed' : 'text-on-surface-variant'}`}>
              <span className={`w-5 h-5 flex items-center justify-center rounded-full border ${step > 1 ? 'bg-secondary text-white border-secondary' : 'border-secondary'}`}>1</span>
              Metode &amp; Identitas
            </span>
            <div className="w-10 h-[1.5px] bg-outline-variant/50" />
            <span className={`flex items-center gap-1 ${step >= 2 ? 'text-secondary dark:text-secondary-fixed' : 'text-on-surface-variant'}`}>
              <span className={`w-5 h-5 flex items-center justify-center rounded-full border ${step > 2 ? 'bg-secondary text-white border-secondary' : step === 2 ? 'border-secondary' : 'border-outline-variant'}`}>2</span>
              Pilih Poliklinik
            </span>
            <div className="w-10 h-[1.5px] bg-outline-variant/50" />
            <span className={`flex items-center gap-1 ${step >= 3 ? 'text-secondary dark:text-secondary-fixed' : 'text-on-surface-variant'}`}>
              <span className={`w-5 h-5 flex items-center justify-center rounded-full border ${step === 3 ? 'bg-secondary text-white border-secondary' : 'border-outline-variant'}`}>3</span>
              Nomor Antrean
            </span>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            {step === 1 && (
              <div className="space-y-4">
                {/* Method selector */}
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-2">Penjamin Layanan Kesehatan</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentType('BPJS')}
                      className={`py-2 px-3 border rounded-xl font-bold text-xs flex flex-col items-center gap-1 ${paymentType === 'BPJS' ? 'bg-kemenkes-green/10 text-kemenkes-green border-kemenkes-green' : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-low'}`}
                    >
                      <ShieldCheck className="w-4 h-4" />
                      <span>BPJS Kesehatan</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentType('MANDIRI')}
                      className={`py-2 px-3 border rounded-xl font-bold text-xs flex flex-col items-center gap-1 ${paymentType === 'MANDIRI' ? 'bg-primary/10 text-primary border-primary' : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-low'}`}
                    >
                      <Hospital className="w-4 h-4" />
                      <span>Umum (Mandiri)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentType('ASURANSI')}
                      className={`py-2 px-3 border rounded-xl font-bold text-xs flex flex-col items-center gap-1 ${paymentType === 'ASURANSI' ? 'bg-secondary/10 text-secondary border-secondary' : 'border-outline-variant text-on-surface-variant hover:bg-surface-container-low'}`}
                    >
                      <CreditCard className="w-4 h-4" />
                      <span>Asuransi Swasta</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Nama Pasien Sesuai Kartu Identitas *</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary text-sm bg-white dark:bg-black/10 dark:text-white"
                    placeholder="Contoh: Siti Nurhaliza"
                    value={patientName}
                    onChange={e => setPatientName(e.target.value)}
                    required
                  />
                </div>

                {paymentType === 'BPJS' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="space-y-3"
                  >
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1">Nomor Kartu BPJS (13-Digit) *</label>
                      <input
                        type="text"
                        maxLength={13}
                        className="w-full px-3 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary text-sm bg-white dark:bg-black/10 dark:text-white"
                        placeholder="0002XXXXXXXXX"
                        value={bpjsNumber}
                        onChange={e => setBpjsNumber(e.target.value.replace(/\D/g, ''))}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant mb-1">Nomor Rujukan FKTP / Puskesmas (Opsional)</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm bg-white dark:bg-black/10 dark:text-white"
                        placeholder="Contoh: 0904R010XXXXXXXX"
                        value={rujukanNumber}
                        onChange={e => setRujukanNumber(e.target.value)}
                      />
                    </div>
                  </motion.div>
                )}

                {paymentType === 'ASURANSI' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <label className="block text-xs font-bold text-on-surface-variant mb-1">Nama Provider Asuransi Swasta *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm bg-white dark:bg-black/10 dark:text-white"
                      placeholder="Contoh: Allianz / Prudential / Berdikari"
                      value={insuranceName}
                      onChange={e => setInsuranceName(e.target.value)}
                      required
                    />
                  </motion.div>
                )}

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-secondary hover:bg-secondary-container text-on-primary font-bold rounded-lg text-sm transition-all shadow-md"
                  >
                    Pilih Poliklinik &amp; Tanggal
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Pilih Poliklinik Tujuan *</label>
                  <select
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm bg-white dark:bg-black/10 dark:text-white"
                    value={selectedPoli}
                    onChange={e => setSelectedPoli(e.target.value)}
                  >
                    {specialtyList.map(item => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Tanggal Rencana Kunjungan Poli *</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className="w-full px-3 py-2 border border-outline-variant rounded-lg text-sm bg-white dark:bg-black/10 dark:text-white"
                    value={queueDate}
                    onChange={e => setQueueDate(e.target.value)}
                  />
                </div>

                <div className="p-3 bg-secondary/5 border border-secondary/20 rounded-xl text-xs space-y-2">
                  <div className="flex gap-2 text-on-surface font-semibold">
                    <CalendarClock className="w-5 h-5 text-secondary shrink-0" />
                    <span>Konfirmasi Integrasi BPJS SatuSehat</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant">Sistem RSCM akan langsung berkoordinasi dengan BPJS Kesehatan secara real-time untuk menerbitkan rujukan digital Anda.</p>
                </div>

                <div className="pt-4 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="w-full py-2 bg-slate-150 border border-outline-variant text-sm dark:bg-black/10 dark:text-white rounded-lg hover:bg-slate-250 transition-all"
                  >
                    Kembali
                  </button>
                  <button
                    type="submit"
                    className="w-full py-2 bg-secondary hover:bg-secondary-container text-on-primary font-bold rounded-lg text-sm transition-all shadow-md"
                    id="submit-queue"
                  >
                    Daftar Online &amp; Ambil Antrean
                  </button>
                </div>
              </div>
            )}

            {step === 3 && ticketResult && (
              <div className="space-y-4">
                <div className="flex flex-col items-center text-center py-2">
                  <div className="w-12 h-12 bg-secondary text-white rounded-full flex items-center justify-center mb-2 shadow-lg">
                    <Ticket className="w-6 h-6" />
                  </div>
                  <h4 className="text-body-lg font-bold text-secondary dark:text-secondary-fixed">Nomor Antrean Anda Terbit!</h4>
                  <p className="text-xs text-on-surface-variant">Reg. ID: RM-{Math.floor(Math.random()*90000+10000)}</p>
                </div>

                {/* Indonesian Style Queue ticket representation */}
                <div className="border border-outline border-dashed rounded-2xl bg-[#f2f6fc] dark:bg-black/20 p-5 text-center space-y-3 relative">
                  <span className="text-[10px] font-bold tracking-wider block text-on-surface-variant">RUMAH SAKIT CIPTO MANGUNKUSUMO</span>
                  <div className="py-2">
                    <span className="text-xs text-on-surface-variant block">NOMOR ANTREAN</span>
                    <span className="text-4xl font-extrabold text-secondary dark:text-secondary-fixed tracking-tight">{ticketResult.ticketNumber}</span>
                  </div>
                  <div className="grid grid-cols-2 text-left gap-2 text-xs border-t border-dashed border-outline/30 pt-3">
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">POLIKLINIK</span>
                      <span className="font-semibold dark:text-white">{ticketResult.poliName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">PASIEN SANGKUTAN</span>
                      <span className="font-semibold dark:text-white">{ticketResult.patientName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">TANGGAL ANTRIAN</span>
                      <span className="font-semibold dark:text-white">{ticketResult.date}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">PREDIKSI LAYANAN</span>
                      <span className="font-black text-primary dark:text-primary-fixed">{ticketResult.estimatedTime}</span>
                    </div>
                  </div>
                  <div className="border-t border-dashed border-outline/30 pt-2 text-[10px] text-on-surface-variant font-bold">
                    🚀 Jumlah antrean di depan Anda: {ticketResult.patientsAhead} orang.
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleFinish}
                    className="w-full py-2.5 bg-secondary hover:bg-secondary-container text-on-primary font-bold rounded-lg text-sm transition-all shadow-md"
                    id="queue-done"
                  >
                    Diterima &amp; Kembali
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
