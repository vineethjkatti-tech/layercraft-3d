import React from 'react';
import { LogOut, Plus, RotateCcw, Trash2, User } from 'lucide-react';
import { useShop } from '../store/ShopContext.jsx';

const PROFILE_FIELDS = [
  { key: 'firstName', label: 'First Name', type: 'text', placeholder: 'First name' },
  { key: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Last name' },
  { key: 'email', label: 'Email', type: 'email', placeholder: 'you@example.com' },
  { key: 'altEmail', label: 'Alternate Email', type: 'email', placeholder: 'Optional' },
  { key: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98450 00000' },
  { key: 'altPhone', label: 'Alternate Phone', type: 'tel', placeholder: 'Optional' },
];

const ADDRESS_FIELDS = [
  { key: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Recipient name', colSpan: true },
  { key: 'phone', label: 'Phone', type: 'tel', placeholder: '+91 98450 00000', colSpan: true },
  { key: 'line1', label: 'Address Line', type: 'text', placeholder: 'House / Street / Area', colSpan: true },
  { key: 'city', label: 'City', type: 'text', placeholder: 'Bengaluru' },
  { key: 'state', label: 'State', type: 'text', placeholder: 'Karnataka' },
  { key: 'pincode', label: 'Pincode', type: 'text', placeholder: '560010' },
];

export default function LoginView() {
  const {
    surface,
    isDark,
    inputCls,
    authMode,
    setAuthMode,
    authError,
    authForm,
    setAuthForm,
    currentUser,
    profileForm,
    setProfileForm,
    shippingAddresses,
    newAddress,
    setNewAddress,
    showAddAddress,
    setShowAddAddress,
    captchaCode,
    captchaInput,
    setCaptchaInput,
    captchaError,
    refreshCaptcha,
    handleAuthSubmit,
    logout,
    saveProfile,
    addAddress,
    removeAddress,
  } = useShop();

  const cardCls = `rounded-xl border p-5 space-y-4 ${isDark ? 'bg-slate-950/60 border-slate-800' : 'bg-slate-50 border-slate-200'}`;
  const subtleText = isDark ? 'text-slate-400' : 'text-slate-600';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';
  const secondaryButton = `px-4 py-2.5 rounded-xl border text-sm font-semibold transition ${
    isDark ? 'border-slate-700 hover:bg-slate-800 text-slate-200' : 'border-slate-300 hover:bg-slate-100 text-slate-700'
  }`;

  if (!currentUser) {
    return (
      <section className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${surface}`}>
        <div className="space-y-2 max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-400 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" /> Customer Account
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {authMode === 'login' ? 'Customer Login' : 'Create an Account'}
          </h1>
          <p className={`text-sm ${subtleText}`}>
            Sign in to manage your profile, shipping addresses, and orders at LayerCraft 3D.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <form onSubmit={handleAuthSubmit} className={cardCls}>
            <div className={`grid grid-cols-2 gap-1 rounded-xl border p-1 ${isDark ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'}`}>
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className={`py-2 rounded-lg text-xs font-bold transition ${
                  authMode === 'login'
                    ? 'bg-cyan-500 text-slate-950'
                    : isDark
                      ? 'text-slate-300 hover:bg-slate-800'
                      : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className={`py-2 rounded-lg text-xs font-bold transition ${
                  authMode === 'signup'
                    ? 'bg-cyan-500 text-slate-950'
                    : isDark
                      ? 'text-slate-300 hover:bg-slate-800'
                      : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Sign Up
              </button>
            </div>

            {authMode === 'signup' && (
              <label className="block">
                <span className="text-xs font-semibold block mb-1">Full Name</span>
                <input
                  type="text"
                  value={authForm.name}
                  onChange={(e) => setAuthForm((form) => ({ ...form, name: e.target.value }))}
                  placeholder="Your full name"
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                />
              </label>
            )}

            <label className="block">
              <span className="text-xs font-semibold block mb-1">Email</span>
              <input
                type="email"
                required
                value={authForm.email}
                onChange={(e) => setAuthForm((form) => ({ ...form, email: e.target.value }))}
                placeholder="you@example.com"
                className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold block mb-1">Password</span>
              <input
                type="password"
                required
                value={authForm.password}
                onChange={(e) => setAuthForm((form) => ({ ...form, password: e.target.value }))}
                placeholder="Enter your password"
                className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold block mb-1">Captcha Verification</span>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  placeholder="Enter code"
                  className={`flex-1 min-w-0 rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                />
                <span
                  className={`px-3.5 py-2 rounded-xl border font-mono text-base font-bold tracking-[0.25em] select-none ${
                    isDark
                      ? 'border-slate-700 bg-slate-900 text-cyan-400'
                      : 'border-slate-300 bg-slate-100 text-cyan-700'
                  }`}
                >
                  {captchaCode}
                </span>
                <button
                  type="button"
                  onClick={refreshCaptcha}
                  title="Refresh captcha"
                  aria-label="Refresh captcha"
                  className={`p-2.5 rounded-xl border transition ${
                    isDark
                      ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                      : 'border-slate-300 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </label>

            {captchaError && <p className="text-xs font-medium text-red-400">{captchaError}</p>}
            {authError && <p className="text-xs font-medium text-red-400">{authError}</p>}

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
            >
              {authMode === 'login' ? 'Login' : 'Create Account'}
            </button>
          </form>

          <div className={`${cardCls} text-sm`}>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Why create an account?
            </h3>
            <ul className={`space-y-2 list-disc list-inside ${subtleText}`}>
              <li>Save shipping addresses for faster checkout.</li>
              <li>Keep your contact details ready for custom print quotes.</li>
              <li>Track your catalogue and custom .STL orders in one place.</li>
            </ul>
            <div className={`pt-3 border-t space-y-1 text-xs ${isDark ? 'border-slate-800' : 'border-slate-200'} ${mutedText}`}>
              <div className="font-semibold text-cyan-400 uppercase tracking-wider">Need help?</div>
              <div>support@layercraft3d.in</div>
              <div>+91 98450 00000</div>
              <div>Rajajinagar, Bengaluru, Karnataka</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${surface}`}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-400 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" /> My Account
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {currentUser.name}
          </h1>
          <p className={`text-sm ${subtleText}`}>
            Manage your profile details and shipping addresses below.
          </p>
        </div>
        <button type="button" onClick={logout} className={secondaryButton}>
          <span className="inline-flex items-center gap-1.5">
            <LogOut className="w-4 h-4" /> Sign Out
          </span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <form onSubmit={saveProfile} className={cardCls}>
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400">
            Profile Details
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROFILE_FIELDS.map((field) => (
              <label key={field.key} className="block">
                <span className="text-xs font-semibold block mb-1">{field.label}</span>
                <input
                  type={field.type}
                  value={profileForm[field.key]}
                  onChange={(e) =>
                    setProfileForm((form) => ({ ...form, [field.key]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                />
              </label>
            ))}
          </div>
          <button
            type="submit"
            className="w-full py-2.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
          >
            Save Profile
          </button>
        </form>

        <div className={`${cardCls} space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Shipping Addresses
            </h3>
            <button
              type="button"
              onClick={() => setShowAddAddress((value) => !value)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${
                isDark
                  ? 'border-slate-700 hover:bg-slate-800 text-slate-200'
                  : 'border-slate-300 hover:bg-slate-100 text-slate-700'
              }`}
            >
              <Plus className="w-3.5 h-3.5" /> Add New Address
            </button>
          </div>

          {shippingAddresses.length === 0 && !showAddAddress && (
            <p className={`text-sm ${mutedText}`}>
              No shipping addresses saved yet. Add one to speed up future orders.
            </p>
          )}

          {shippingAddresses.map((address) => (
            <div
              key={address.id}
              className={`rounded-xl border p-4 space-y-1 text-sm ${
                isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                  {address.label}
                </span>
                <button
                  type="button"
                  onClick={() => removeAddress(address.id)}
                  title="Remove address"
                  aria-label="Remove address"
                  className={`p-1.5 rounded-lg border transition ${
                    isDark
                      ? 'border-slate-700 text-slate-400 hover:text-red-400 hover:border-red-500/40'
                      : 'border-slate-300 text-slate-500 hover:text-red-600 hover:border-red-400'
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="font-semibold">{address.fullName}</div>
              <div className={subtleText}>{address.line1}</div>
              <div className={subtleText}>
                {address.city}, {address.state} — {address.pincode}
              </div>
              <div className={subtleText}>{address.phone}</div>
            </div>
          ))}

          {showAddAddress && (
            <form onSubmit={addAddress} className="space-y-3">
              <label className="block">
                <span className="text-xs font-semibold block mb-1">Address Label</span>
                <select
                  value={newAddress.label}
                  onChange={(e) =>
                    setNewAddress((address) => ({ ...address, label: e.target.value }))
                  }
                  className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                >
                  <option value="Home">Home</option>
                  <option value="Work">Work</option>
                  <option value="Other">Other</option>
                </select>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ADDRESS_FIELDS.map((field) => (
                  <label
                    key={field.key}
                    className={`block ${field.colSpan ? 'sm:col-span-2' : ''}`}
                  >
                    <span className="text-xs font-semibold block mb-1">{field.label}</span>
                    <input
                      type={field.type}
                      required
                      value={newAddress[field.key]}
                      onChange={(e) =>
                        setNewAddress((address) => ({
                          ...address,
                          [field.key]: e.target.value,
                        }))
                      }
                      placeholder={field.placeholder}
                      className={`w-full rounded-xl border px-3.5 py-2 text-sm outline-none focus:ring-2 focus:ring-cyan-500 ${inputCls}`}
                    />
                  </label>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-amber-500 via-teal-500 to-cyan-500 hover:opacity-95 shadow-lg transition"
                >
                  Save Address
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowAddAddress(false);
                    setNewAddress({
                      label: 'Home',
                      fullName: '',
                      phone: '',
                      line1: '',
                      city: '',
                      state: '',
                      pincode: '',
                    });
                  }}
                  className={secondaryButton}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
