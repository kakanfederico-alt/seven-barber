import React, { useState, useEffect } from 'react';
import { Service, TimeSlot, User } from '../types';
import { fetchServices, fetchAvailableSlots, createAppointment, loginUser } from '../services/mockApi';
import { Check, ChevronLeft, ChevronRight, Loader2, Calendar as CalendarIcon, User as UserIcon } from 'lucide-react';
import BusyChart from './BusyChart';

type Step = 'auth' | 'service' | 'date' | 'time' | 'confirm' | 'success';

const BookingWizard: React.FC = () => {
  const [step, setStep] = useState<Step>('auth');
  const [loading, setLoading] = useState(false);
  
  // Selection State
  const [user, setUser] = useState<User | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  
  // Data State
  const [services, setServices] = useState<Service[]>([]);
  const [slots, setSlots] = useState<TimeSlot[]>([]);

  // Load Services on mount
  useEffect(() => {
    fetchServices().then(setServices);
  }, []);

  // Load Slots when date changes
  useEffect(() => {
    if (selectedDate) {
      setLoading(true);
      fetchAvailableSlots(selectedDate).then(data => {
        setSlots(data);
        setLoading(false);
      });
    }
  }, [selectedDate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const u = await loginUser("guest@example.com");
    setUser(u);
    setLoading(false);
    setStep('service');
  };

  const handleBook = async () => {
    if (!user || !selectedService || !selectedDate || !selectedTime) return;
    setLoading(true);
    await createAppointment({
      userId: user.id,
      serviceId: selectedService.id,
      date: selectedDate,
      startTime: selectedTime
    });
    setLoading(false);
    setStep('success');
  };

  const goBack = () => {
    if(step === 'date') setStep('service');
    if(step === 'time') setStep('date');
    if(step === 'confirm') setStep('time');
  }

  // Date Generator (Next 7 days)
  const getNextDays = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      days.push({
        date: d.toISOString().split('T')[0],
        label: d.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric' })
      });
    }
    return days;
  };

  const nextDays = getNextDays();

  // --- RENDER STEPS ---

  const renderAuth = () => (
    <div className="flex flex-col justify-center items-center flex-grow h-full min-h-[400px]">
      <div className="text-center space-y-6 animate-fade-in w-full max-w-sm">
        <h3 className="text-2xl font-bold text-white">ACCESO DE CLIENTE</h3>
        <p className="text-zinc-400 text-sm">Inicia sesión para gestionar tus reservas y ver el historial.</p>
        <form onSubmit={handleLogin} className="w-full space-y-4">
           <button 
            type="button" 
            onClick={(e) => handleLogin(e)} // Simulate Google Auth
            className="w-full flex items-center justify-center gap-3 bg-white text-black font-bold py-3 rounded hover:bg-zinc-200 transition-colors"
          >
            <UserIcon size={18} />
            <span>CONTINUAR COMO INVITADO</span>
          </button>
          <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-zinc-800"></div>
              <span className="flex-shrink-0 mx-4 text-zinc-600 text-xs">O</span>
              <div className="flex-grow border-t border-zinc-800"></div>
          </div>
          <button disabled className="w-full bg-zinc-800 text-zinc-500 font-bold py-3 rounded cursor-not-allowed">
              INICIAR SESIÓN CON EMAIL
          </button>
        </form>
      </div>
    </div>
  );

  const renderServices = () => (
    <div className="space-y-4 animate-fade-in">
       <h3 className="text-xl font-bold text-white mb-6">SELECCIONAR SERVICIO</h3>
       <div className="grid grid-cols-1 gap-3">
          {services.map(s => (
            <button
              key={s.id}
              onClick={() => { setSelectedService(s); setStep('date'); }}
              className={`flex justify-between items-center p-4 border rounded transition-all text-left ${
                selectedService?.id === s.id 
                  ? 'border-white bg-zinc-800' 
                  : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-600'
              }`}
            >
              <div>
                <div className="font-bold text-white">{s.name}</div>
                <div className="text-xs text-zinc-500">{s.durationMinutes} mins</div>
              </div>
              <div className="font-mono text-white">${s.price}</div>
            </button>
          ))}
       </div>
    </div>
  );

  const renderDate = () => (
    <div className="space-y-6 animate-fade-in">
       <h3 className="text-xl font-bold text-white">SELECCIONAR FECHA</h3>
       
       <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {nextDays.map((day) => (
            <button
              key={day.date}
              onClick={() => { setSelectedDate(day.date); setStep('time'); }}
              className={`py-3 rounded text-sm font-bold border transition-all ${
                selectedDate === day.date 
                  ? 'bg-white text-black border-white' 
                  : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-600'
              }`}
            >
              <span className="capitalize">{day.label}</span>
            </button>
          ))}
       </div>
       
       <div className="mt-8">
          <BusyChart />
       </div>
    </div>
  );

  const renderTime = () => (
    <div className="space-y-6 animate-fade-in">
       <h3 className="text-xl font-bold text-white">SELECCIONAR HORA</h3>
       {loading ? (
         <div className="flex justify-center py-12"><Loader2 className="animate-spin text-white" /></div>
       ) : (
         <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {slots.map((slot, idx) => (
              <button
                key={idx}
                disabled={!slot.available}
                onClick={() => { setSelectedTime(slot.time); setStep('confirm'); }}
                className={`py-2 px-1 rounded text-sm font-mono border transition-all ${
                  !slot.available 
                    ? 'bg-zinc-900/30 text-zinc-700 border-transparent line-through cursor-not-allowed' 
                    : selectedTime === slot.time
                      ? 'bg-white text-black border-white'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-800 hover:border-zinc-500'
                }`}
              >
                {slot.time}
              </button>
            ))}
         </div>
       )}
       <div className="text-center text-xs text-zinc-500 mt-4">
         Horas mostradas en tu zona horaria local.
       </div>
    </div>
  );

  const renderConfirm = () => (
    <div className="space-y-6 animate-fade-in">
       <h3 className="text-xl font-bold text-white">CONFIRMACIÓN</h3>
       <div className="bg-zinc-900 p-6 rounded border border-zinc-800 space-y-4">
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-500">Servicio</span>
            <span className="text-white font-bold">{selectedService?.name}</span>
          </div>
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-500">Fecha</span>
            <span className="text-white font-bold">{selectedDate}</span>
          </div>
          <div className="flex justify-between border-b border-zinc-800 pb-2">
            <span className="text-zinc-500">Hora</span>
            <span className="text-white font-bold">{selectedTime}</span>
          </div>
          <div className="flex justify-between pt-2">
            <span className="text-zinc-500">Total</span>
            <span className="text-amber-500 font-bold text-xl">${selectedService?.price}</span>
          </div>
       </div>
       <button 
         onClick={handleBook}
         disabled={loading}
         className="w-full bg-white text-black font-bold py-4 rounded hover:bg-zinc-200 transition-colors flex justify-center items-center gap-2"
       >
         {loading ? <Loader2 className="animate-spin" /> : <Check />}
         CONFIRMAR RESERVA
       </button>
    </div>
  );

  const renderSuccess = () => (
    <div className="flex flex-col justify-center items-center h-full min-h-[400px] animate-fade-in text-center">
       <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
         <Check className="w-10 h-10 text-green-500" />
       </div>
       <h3 className="text-3xl font-bold text-white mb-2">RESERVA CONFIRMADA</h3>
       <p className="text-zinc-400 mb-8">Se ha enviado una confirmación a tu correo.</p>
       <button 
         onClick={() => {
            setStep('service');
            setSelectedDate('');
            setSelectedTime('');
            setSelectedService(null);
         }}
         className="text-white underline hover:text-zinc-300"
       >
         Reservar otro servicio
       </button>
    </div>
  );

  // --- MAIN RENDER ---

  const canGoBack = step !== 'auth' && step !== 'success' && step !== 'service';

  return (
    <section id="booking" className="py-24 bg-black text-white border-t border-zinc-800">
       <div className="max-w-2xl mx-auto px-4">
         
         {/* Header */}
         <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">RESERVA TU LUGAR</h2>
            <p className="text-zinc-500">Asegura tu cita fácilmente.</p>
         </div>

         {/* Wizard Container */}
         <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 md:p-8 shadow-2xl relative min-h-[550px] flex flex-col">
            
            {/* Progress Bar */}
            {step !== 'success' && step !== 'auth' && (
               <div className="flex items-center justify-between mb-4 px-2">
                  <button onClick={() => setStep('service')} className={`h-2 w-full rounded mr-2 ${['service', 'date', 'time', 'confirm'].includes(step) ? 'bg-white' : 'bg-zinc-800'}`}></button>
                  <button onClick={() => selectedService && setStep('date')} className={`h-2 w-full rounded mr-2 ${['date', 'time', 'confirm'].includes(step) ? 'bg-white' : 'bg-zinc-800'}`}></button>
                  <button onClick={() => selectedDate && setStep('time')} className={`h-2 w-full rounded mr-2 ${['time', 'confirm'].includes(step) ? 'bg-white' : 'bg-zinc-800'}`}></button>
                  <button className={`h-2 w-full rounded ${step === 'confirm' ? 'bg-white' : 'bg-zinc-800'}`}></button>
               </div>
            )}

            {/* Navigation Header Row */}
            {canGoBack && (
                <div className="flex items-center mb-4 px-1">
                     <button 
                      onClick={goBack}
                      className="flex items-center text-zinc-500 hover:text-white transition-colors text-sm font-bold tracking-wide"
                    >
                        <ChevronLeft size={20} className="mr-1" />
                        VOLVER
                    </button>
                </div>
            )}

            {/* Steps Content */}
            <div className="flex-grow flex flex-col">
              {step === 'auth' && renderAuth()}
              {step === 'service' && renderServices()}
              {step === 'date' && renderDate()}
              {step === 'time' && renderTime()}
              {step === 'confirm' && renderConfirm()}
              {step === 'success' && renderSuccess()}
            </div>

         </div>
       </div>
    </section>
  );
};

export default BookingWizard;