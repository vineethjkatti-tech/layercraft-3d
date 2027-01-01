import React from 'react';
import { Mail } from 'lucide-react';
import { useShop } from '../store/ShopContext.jsx';

export default function ContactView() {
  const { surface, isDark, inputCls, showToast } = useShop();

  return (
    <section className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${surface}`}>
      <div className="space-y-2 max-w-2xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-amber-400 flex items-center gap-1.5">
          <Mail className="w-3.5 h-3.5" /> Get In Touch
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Contact LayerCraft 3D
        </h1>
        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Have questions about a custom .STL print, bulk orders, or material selection? Reach out to our Bengaluru team.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className={`rounded-xl border p-5 space-y-4 text-sm ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">Workshop &amp; Support</h3>
          <div className="space-y-3">
            <div>
              <div className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Email</div>
              <div className="font-medium">support@layercraft3d.in</div>
            </div>
            <div>
              <div className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Phone / WhatsApp</div>
              <div className="font-medium">+91 98450 00000</div>
            </div>
            <div>
              <div className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Location</div>
              <div className="font-medium">Rajajinagar, Bengaluru, Karnataka, India</div>
            </div>
            <div>
              <div className={`text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Working Hours</div>
              <div className="font-medium">Monday – Saturday, 9:30 AM – 7:00 PM IST</div>
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.currentTarget.reset();
            showToast('Thank you! Your message has been sent.');
          }}
          className={`rounded-xl border p-5 space-y-3.5 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`}
        >
          <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">Send a Message</h3>
          <label className="block">
            <span className="text-xs font-semibold block mb-1">Your Name</span>
            <input
              type="text"
              name="name"
              required
              placeholder="Full Name"
              className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold block mb-1">Email or Phone</span>
            <input
              type="text"
              name="contact"
              required
              placeholder="you@example.com or +91 98450 00000"
              className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
            />
          </label>
          <label className="block">
            <span className="text-xs font-semibold block mb-1">Message</span>
            <textarea
              name="message"
              rows={3}
              required
              placeholder="Tell us about your part, material, or quantity..."
              className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
            />
          </label>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
