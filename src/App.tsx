import { useState, useRef, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { TeamSection } from './components/TeamSection';
import { WhyUs } from './components/WhyUs';
import { Testimonials } from './components/Testimonials';
import { ContactFooter } from './components/ContactFooter';
import { BookingModal } from './components/BookingModal';
import { PatientPortalModal } from './components/PatientPortalModal';
import { AdminDashboard } from './components/AdminDashboard';
import { PrintableReportModal } from './components/PrintableReportModal';
import { NursingService, MedicalReport } from './types';
import { CheckCircle2 } from 'lucide-react';

export function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<NursingService | null>(null);

  const [isPatientPortalOpen, setIsPatientPortalOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [activeReportToView, setActiveReportToView] = useState<MedicalReport | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 4500);
  };

  const handleSelectServiceFromList = (service: NursingService) => {
    setSelectedService(service);
    setIsBookingOpen(true);
  };

  const handleOpenGeneralBooking = () => {
    setSelectedService(null);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#08090b] text-slate-100 flex flex-col font-cairo">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#141824] border-2 border-emerald-500/60 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in text-sm font-bold print:hidden">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <div className="print:hidden">
        <Navbar
          onOpenBooking={handleOpenGeneralBooking}
          onOpenPatientPortal={() => setIsPatientPortalOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />
      </div>

      {/* Main Sections */}
      <main className="flex-1 print:hidden">
        <Hero
          onOpenBooking={handleOpenGeneralBooking}
          onOpenPatientPortal={() => setIsPatientPortalOpen(true)}
        />

        <ServicesSection onSelectService={handleSelectServiceFromList} />

        <WhyUs />

        <TeamSection />

        <Testimonials />
      </main>

      {/* Contact & Footer */}
      <div className="print:hidden">
        <ContactFooter
          onOpenBooking={handleOpenGeneralBooking}
          onOpenPatientPortal={() => setIsPatientPortalOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />
      </div>

      {/* Modals */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedService={selectedService}
        onSuccessNotification={showToast}
      />

      <PatientPortalModal
        isOpen={isPatientPortalOpen}
        onClose={() => setIsPatientPortalOpen(false)}
        onViewReport={(rep) => setActiveReportToView(rep)}
      />

      <AdminDashboard
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        onViewReport={(rep) => setActiveReportToView(rep)}
      />

      <PrintableReportModal
        report={activeReportToView}
        onClose={() => setActiveReportToView(null)}
      />

    </div>
  );
}

export default App;

