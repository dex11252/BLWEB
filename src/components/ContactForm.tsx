// src/components/ContactForm.tsx
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X, ArrowRight, ShieldCheck, Zap, AlertCircle } from "lucide-react"; 

// ⚠️ PASTE YOUR GOOGLE SCRIPT URL HERE
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwok4tGeOfcJ_8XamfXpqdMrdMsZuhPtpycJVP2A5W7_3UXUE5Q0tE9q8Vvx75CCVJ_5A/exec";

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactForm = ({ isOpen, onClose }: ContactFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({ Email: "", Contact: "", Budget: "" });
  const [formState, setFormState] = useState({ Identity: "", Email: "", Contact: "", Entity: "", Website: "", Budget: "", Brief: "" });

  const validateForm = () => {
    let isValid = true;
    const newErrors = { Email: "", Contact: "", Budget: "" };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.Email)) { newErrors.Email = "INVALID EMAIL PROTOCOL DETECTED"; isValid = false; }
    const phoneClean = formState.Contact.replace(/[^0-9]/g, '');
    if (phoneClean.length < 10) { newErrors.Contact = "INVALID SIGNAL. 10+ DIGITS REQUIRED."; isValid = false; }
    const budgetNumber = parseInt(formState.Budget.replace(/[^0-9]/g, '')) || 0;
    if (budgetNumber < 1500) { newErrors.Budget = "BUDGET BELOW MINIMUM THRESHOLD ($1,500)"; isValid = false; }
    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);
    const formData = new FormData();
    formData.append("Date", new Date().toLocaleString());
    formData.append("Identity", formState.Identity);
    formData.append("Email", formState.Email);
    formData.append("Contact", formState.Contact);
    formData.append("Entity", formState.Entity);
    formData.append("Website", formState.Website);
    formData.append("Budget", formState.Budget);
    formData.append("Brief", formState.Brief);

    fetch(GOOGLE_SCRIPT_URL, { method: "POST", body: formData, mode: "no-cors" })
      .then(() => {
        alert("TRANSMISSION SECURED. WE ARE ANALYZING YOUR DATA.");
        setFormState({ Identity: "", Email: "", Contact: "", Entity: "", Website: "", Budget: "", Brief: "" });
        setErrors({ Email: "", Contact: "", Budget: "" });
        setIsSubmitting(false);
        onClose();
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("TRANSMISSION FAILED. CHECK NETWORK.");
        setIsSubmitting(false);
      });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 md:p-8">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-black/90 backdrop-blur-md" />
          
          {/* RESPONSIVE MODAL CONTAINER */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className="relative w-full max-w-4xl bg-zinc-950 border border-white/10 shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[95vh] rounded-lg md:rounded-none"
          >
            {/* LEFT SIDEBAR - HIDDEN ON MOBILE */}
            <div className="hidden md:flex flex-col justify-between w-1/3 bg-zinc-900/50 p-8 border-r border-white/10 relative overflow-hidden">
               <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
               <div>
                 <span className="font-mono text-xs text-accent-yellow border border-accent-yellow px-2 py-1 tracking-widest">// SECURE_UPLINK</span>
                 <h2 className="text-4xl font-bold text-white mt-6 tracking-tighter leading-none">INITIATE<br/>PARTNERSHIP<br/>PROTOCOL</h2>
                 <p className="font-mono text-xs text-muted-foreground mt-4 leading-relaxed">Blackleef accepts a limited number of partners per quarter. Ensure your brief is precise.</p>
               </div>
               <div className="space-y-6">
                 <div className="flex items-center gap-3 text-white/80"><ShieldCheck size={18} className="text-accent-yellow" /><span className="text-xs font-mono uppercase tracking-wider">NDA COMPLIANT</span></div>
                 <div className="flex items-center gap-3 text-white/80"><Zap size={18} className="text-accent-yellow" /><span className="text-xs font-mono uppercase tracking-wider">24H RESPONSE TIME</span></div>
               </div>
            </div>

            {/* RIGHT FORM AREA */}
            <div className="flex-1 p-6 md:p-12 overflow-y-auto bg-black relative">
              <button onClick={onClose} className="absolute top-4 right-4 md:top-6 md:right-6 p-2 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-all">
                <X size={24} />
              </button>

              <form onSubmit={handleSubmit} className="space-y-6 mt-6 md:mt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-accent-yellow uppercase tracking-widest">01. Identity Protocol (Name)</label>
                    <input type="text" required placeholder="ENTER FULL DESIGNATION" className="w-full bg-zinc-900/50 border-b border-white/20 p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent-yellow transition-all font-mono text-sm" value={formState.Identity} onChange={(e) => setFormState({ ...formState, Identity: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-accent-yellow uppercase tracking-widest">02. Digital Frequency (Email)</label>
                    <input type="email" required placeholder="NAME@DOMAIN.COM" className={`w-full bg-zinc-900/50 border-b p-3 text-white placeholder:text-white/20 focus:outline-none transition-all font-mono text-sm ${errors.Email ? 'border-red-500 text-red-100' : 'border-white/20 focus:border-accent-yellow'}`} value={formState.Email} onChange={(e) => setFormState({ ...formState, Email: e.target.value })} />
                    {errors.Email && <p className="text-[10px] text-red-500 font-mono flex items-center gap-1"><AlertCircle size={10} /> {errors.Email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-accent-yellow uppercase tracking-widest">03. Entity Designation (Company)</label>
                    <input type="text" placeholder="ENTER ORGANIZATION NAME" className="w-full bg-zinc-900/50 border-b border-white/20 p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent-yellow transition-all font-mono text-sm" value={formState.Entity} onChange={(e) => setFormState({ ...formState, Entity: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-accent-yellow uppercase tracking-widest">04. Digital HQ (Website URL)</label>
                    <input type="text" placeholder="HTTPS://WWW.EXAMPLE.COM" className="w-full bg-zinc-900/50 border-b border-white/20 p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent-yellow transition-all font-mono text-sm" value={formState.Website} onChange={(e) => setFormState({ ...formState, Website: e.target.value })} />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-accent-yellow uppercase tracking-widest">05. Secure Uplink (Phone)</label>
                    <input type="tel" required placeholder="+1 (000) 000-0000" className={`w-full bg-zinc-900/50 border-b p-3 text-white placeholder:text-white/20 focus:outline-none transition-all font-mono text-sm ${errors.Contact ? 'border-red-500 text-red-100' : 'border-white/20 focus:border-accent-yellow'}`} value={formState.Contact} onChange={(e) => setFormState({ ...formState, Contact: e.target.value })} />
                    {errors.Contact && <p className="text-[10px] text-red-500 font-mono flex items-center gap-1"><AlertCircle size={10} /> {errors.Contact}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-accent-yellow uppercase tracking-widest">06. Resource Allocation (Budget)</label>
                    <input type="text" required placeholder="MIN. $1,500 ENGAGEMENT" className={`w-full bg-zinc-900/50 border-b p-3 text-white placeholder:text-white/20 focus:outline-none transition-all font-mono text-sm ${errors.Budget ? 'border-red-500 text-red-100' : 'border-white/20 focus:border-accent-yellow'}`} value={formState.Budget} onChange={(e) => setFormState({ ...formState, Budget: e.target.value })} />
                     {errors.Budget && <p className="text-[10px] text-red-500 font-mono flex items-center gap-1"><AlertCircle size={10} /> {errors.Budget}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-mono text-[10px] text-accent-yellow uppercase tracking-widest">07. Mission Parameters (Challenge & Goals)</label>
                  <textarea rows={3} placeholder="DEFINE THE OBJECTIVE..." className="w-full bg-zinc-900/50 border-b border-white/20 p-3 text-white placeholder:text-white/20 focus:outline-none focus:border-accent-yellow transition-all font-mono text-sm resize-none" value={formState.Brief} onChange={(e) => setFormState({ ...formState, Brief: e.target.value })} />
                </div>

                <button type="submit" disabled={isSubmitting} className="w-full group bg-white hover:bg-accent-yellow text-black font-bold uppercase tracking-widest py-4 mt-2 transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed text-sm md:text-base">
                  {isSubmitting ? <span>[ ENCRYPTING & SENDING... ]</span> : <><span>TRANSMIT REQUEST</span><ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ContactForm;