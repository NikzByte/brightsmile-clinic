import { useState } from 'react';
import { BookingSheet } from './components/BookingSheet';
import { CancelAppointmentModal } from './components/CancelAppointmentModal';
import { CarePrepModal } from './components/CarePrepModal';
import { DentalInsightsSheet } from './components/DentalInsightsSheet';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { NotificationsSheet } from './components/NotificationsSheet';
import { ProfileView } from './components/ProfileView';
import { TabBar } from './components/TabBar';
import { TimelineView } from './components/TimelineView';
import { TreatmentGuideSheet } from './components/TreatmentGuideSheet';
import {
  DENTISTS,
  INITIAL_FOLLOW_UP,
  INITIAL_NEXT_VISIT,
  INITIAL_NOTIFICATIONS,
  INITIAL_TIMELINE,
  SERVICES,
} from './data/mockData';
import { downloadAppointmentIcs, formatIsoNice } from './utils/calendar';

const INITIAL_BOOKING = {
  service: null,
  dentist: DENTISTS[0].name,
  date: null,
  time: null,
  notes: '',
};

const INITIAL_CALENDAR = { year: 2026, month: 9 };

export default function App() {
  const [patientName] = useState('Sarah');
  const [demoMode, setDemoMode] = useState('patient');
  const [tab, setTab] = useState('home');
  const [sheetStep, setSheetStep] = useState(0);
  const [rescheduleMode, setRescheduleMode] = useState(false);
  const [booking, setBooking] = useState(INITIAL_BOOKING);
  const [calendar, setCalendar] = useState(INITIAL_CALENDAR);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [showCarePrep, setShowCarePrep] = useState(false);
  const [guideOpen, setGuideOpen] = useState(false);
  const [guideInitialQuery, setGuideInitialQuery] = useState('');
  const [insightsView, setInsightsView] = useState(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [remindersEnabled, setRemindersEnabled] = useState(true);

  const [nextVisit, setNextVisit] = useState(INITIAL_NEXT_VISIT);
  const [followUp] = useState(INITIAL_FOLLOW_UP);
  const [timeline, setTimeline] = useState(INITIAL_TIMELINE);

  const handleOpenBooking = () => {
    setRescheduleMode(false);
    setSheetStep(1);
    setPickerOpen(false);
  };

  const handleOpenReschedule = () => {
    if (!nextVisit) return handleOpenBooking();
    const matchedService =
      SERVICES.find(
        (s) =>
          s.dentist === nextVisit.dentist &&
          nextVisit.title.toLowerCase().includes(s.name.toLowerCase())
      ) ||
      SERVICES.find((s) => s.dentist === nextVisit.dentist) ||
      SERVICES[0];

    setBooking({
      ...INITIAL_BOOKING,
      dentist: nextVisit.dentist,
      service: matchedService.id,
    });
    setPickerOpen(false);
    setRescheduleMode(true);
    setSheetStep(2);
  };

  const handleQuickBook = (dentistName, serviceId) => {
    setGuideOpen(false);
    setRescheduleMode(false);
    setBooking({
      ...INITIAL_BOOKING,
      dentist: dentistName,
      service: serviceId,
    });
    setPickerOpen(false);
    setSheetStep(2);
  };

  const handleOpenGuide = (initial = '') => {
    setGuideInitialQuery(initial);
    setGuideOpen(true);
  };

  const handleCloseBooking = () => {
    setSheetStep(0);
    setRescheduleMode(false);
    setBooking(INITIAL_BOOKING);
    setCalendar(INITIAL_CALENDAR);
    setPickerOpen(false);
  };

  const handleSelectDentist = (name) => {
    setBooking((prev) => {
      const stillEligible = SERVICES.some(
        (s) => s.id === prev.service && s.dentist === name
      );
      return {
        ...prev,
        dentist: name,
        service: stillEligible ? prev.service : null,
        time: stillEligible ? prev.time : null,
      };
    });
    setPickerOpen(false);
  };

  const handleSelectService = (serviceId) => {
    setBooking((prev) => ({ ...prev, service: serviceId, time: null }));
  };

  const handlePrevMonth = () => {
    setCalendar(({ year, month }) =>
      month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 }
    );
    setBooking((prev) => ({ ...prev, date: null, time: null }));
  };

  const handleNextMonth = () => {
    setCalendar(({ year, month }) =>
      month === 11 ? { year: year + 1, month: 0 } : { year, month: month + 1 }
    );
    setBooking((prev) => ({ ...prev, date: null, time: null }));
  };

  const handleConfirmBooking = () => {
    const svc = SERVICES.find((s) => s.id === booking.service);
    if (!svc) return;
    setNextVisit((prev) => ({
      title: svc.name,
      dentist: booking.dentist,
      date: formatIsoNice(booking.date),
      time: booking.time,
      daysAway: 7,
      carePrep: prev?.carePrep ?? INITIAL_NEXT_VISIT.carePrep,
    }));
    setSheetStep(4);
  };

  const handleCancelAppointment = () => {
    setNextVisit(null);
    setTimeline((prev) =>
      prev.map((item) =>
        item.status === 'active'
          ? {
              ...item,
              status: 'future',
              note: 'Cancelled by patient — reschedule anytime.',
            }
          : item
      )
    );
    setCancelOpen(false);
  };

  const handleMarkCompleted = () => {
    const nextFuture = timeline.find((item) => item.status === 'future');

    setTimeline((prev) => {
      let promoted = false;
      return prev.map((item) => {
        if (item.status === 'active') {
          return {
            ...item,
            status: 'done',
            note: 'Marked completed by clinic staff.',
          };
        }
        if (item.status === 'future' && !promoted) {
          promoted = true;
          return { ...item, status: 'active' };
        }
        return item;
      });
    });

    setNextVisit((prev) => ({
      ...prev,
      title: nextFuture ? nextFuture.title : prev.title,
      daysAway: 28,
    }));
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="phone-shell">
      <Header
        patientName={patientName}
        unreadCount={unreadCount}
        onHomeClick={() => setTab('home')}
        onNotificationsClick={() => setNotificationsOpen(true)}
        onProfileClick={() => setTab('profile')}
      />
      <main>
        {tab === 'timeline' ? (
          <TimelineView timeline={timeline} />
        ) : tab === 'profile' ? (
          <ProfileView
            patientName={patientName}
            demoMode={demoMode}
            nextVisit={nextVisit}
            remindersEnabled={remindersEnabled}
            onToggleReminders={() => setRemindersEnabled((r) => !r)}
            onToggleDemo={() =>
              setDemoMode((m) => (m === 'patient' ? 'admin' : 'patient'))
            }
            onMarkCompleted={handleMarkCompleted}
            onClearVisit={() => setNextVisit(null)}
            onOpenBooking={handleOpenBooking}
          />
        ) : (
            <HomeView
              patientName={patientName}
              nextVisit={nextVisit}
              onOpenBooking={handleOpenBooking}
              onOpenReschedule={handleOpenReschedule}
              onOpenGuide={handleOpenGuide}
              onOpenInsights={(mode) => setInsightsView(mode)}
              onQuickBook={handleQuickBook}
              onAddIcs={() => downloadAppointmentIcs(nextVisit)}
              onOpenCarePrep={() => setShowCarePrep(true)}
              onGoToTimeline={() => setTab('timeline')}
            />
          )}
        </main>

      <TabBar
        activeTab={tab}
        onSelectTab={setTab}
        onOpenBooking={handleOpenBooking}
      />

      <BookingSheet
        step={sheetStep}
        booking={booking}
        calendar={calendar}
        pickerOpen={pickerOpen}
        rescheduleMode={rescheduleMode}
        rescheduleTitle={nextVisit?.title || ''}
        currentVisit={rescheduleMode ? nextVisit : null}
        onClose={handleCloseBooking}
        onSetStep={setSheetStep}
        onTogglePicker={() => setPickerOpen((o) => !o)}
        onSelectDentist={handleSelectDentist}
        onSelectService={handleSelectService}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onSelectDate={(date) => setBooking((prev) => ({ ...prev, date }))}
        onSelectTime={(time) => setBooking((prev) => ({ ...prev, time }))}
        onChangeNotes={(notes) => setBooking((prev) => ({ ...prev, notes }))}
        onConfirm={handleConfirmBooking}
        onCancelVisit={() => {
          handleCloseBooking();
          setCancelOpen(true);
        }}
      />

      <CarePrepModal
        isOpen={showCarePrep}
        carePrep={nextVisit?.carePrep ?? INITIAL_NEXT_VISIT.carePrep}
        onClose={() => setShowCarePrep(false)}
      />

      <TreatmentGuideSheet
        isOpen={guideOpen}
        initialQuery={guideInitialQuery}
        onClose={() => setGuideOpen(false)}
        onBookService={handleQuickBook}
      />

      <DentalInsightsSheet
        viewMode={insightsView}
        onClose={() => setInsightsView(null)}
        onViewAll={() => setInsightsView('all')}
      />

      <CancelAppointmentModal
        isOpen={cancelOpen}
        nextVisit={nextVisit}
        onKeep={() => setCancelOpen(false)}
        onConfirmCancel={handleCancelAppointment}
      />

      <NotificationsSheet
        isOpen={notificationsOpen}
        notifications={notifications}
        onClose={() => setNotificationsOpen(false)}
        onMarkRead={(id) =>
          setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
          )
        }
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
      />
    </div>
  );
}
