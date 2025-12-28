
import React from 'react';
import { OptionItem } from '../types';

export const Card: React.FC<{ title?: string; children: React.ReactNode; className?: string; visible?: boolean }> = ({ title, children, className = '', visible = true }) => {
  if (!visible) return null;
  return (
    <div className={`glass-panel rounded-[2.5rem] overflow-hidden flex flex-col transition-all duration-500 ${className}`}>
      {title && (
        <div className="px-8 py-5 border-b border-white/5 bg-white/[0.02]">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.35em] text-emerald-400/90 leading-none">
            {title}
          </h2>
        </div>
      )}
      <div className="p-8 flex-1">
        {children}
      </div>
    </div>
  );
};

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' | 'tertiary' }> = ({ children, variant = 'secondary', className = '', ...props }) => {
  const baseClass = "relative overflow-hidden rounded-2xl px-8 py-4 text-[12px] font-bold uppercase tracking-[0.2em] transition-all duration-300 transform active:scale-[0.97] flex items-center justify-center gap-3 backdrop-blur-xl border";
  
  const variants = {
    primary: "bg-emerald-500/10 border-emerald-400/20 text-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.08)] hover:bg-emerald-500/20 hover:border-emerald-400/40",
    secondary: "bg-white/5 border-white/10 text-emerald-50/90 hover:bg-white/10 hover:border-white/20",
    tertiary: "bg-black/20 border-white/5 text-white/50 hover:text-white/90 hover:bg-black/40",
    danger: "bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20"
  };

  return (
    <button className={`${baseClass} ${variants[variant]} ${className}`} {...props}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

export const Select: React.FC<{
  label: string;
  value: string | number;
  options?: OptionItem[];
  onChange: (val: string) => void;
  type?: 'text' | 'number';
  min?: number;
  max?: number;
}> = ({ label, value, options, onChange, type = 'text', min, max }) => {
  return (
    <div className="flex flex-col group">
      <label className="text-[11px] font-bold text-white/40 mb-3 uppercase tracking-[0.25em] group-focus-within:text-emerald-400/60 transition-colors px-1">
        {label}
      </label>
      <div className="relative">
        {options ? (
          <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl bg-black/40 border border-white/10 text-emerald-50/90 text-[13px] font-medium focus:outline-none focus:border-emerald-500/40 transition-all appearance-none cursor-pointer hover:bg-black/60"
          >
            {options.map((opt) => (
              <option key={opt.id} value={opt.id} className="bg-slate-950 text-emerald-50 py-2">
                {opt.es}
              </option>
            ))}
          </select>
        ) : (
          <input
            type={type === 'number' ? 'number' : 'text'}
            value={value}
            min={min}
            max={max}
            onChange={(e) => onChange(e.target.value)}
            className="w-full px-5 py-4 rounded-2xl bg-black/40 border border-white/10 text-emerald-50/90 text-[13px] font-medium focus:outline-none focus:border-emerald-500/40 transition-all"
          />
        )}
      </div>
    </div>
  );
};

export const ColorPicker: React.FC<{
  colors: OptionItem[];
  selected: string;
  onChange: (val: string) => void;
}> = ({ colors, selected, onChange }) => {
  return (
    <div className="flex flex-wrap gap-3 mt-2 px-1">
      {colors.map((c) => (
        <button
          key={c.id}
          title={c.es}
          onClick={() => onChange(c.id)}
          className={`w-7 h-7 rounded-full border transition-all transform hover:scale-125 ${selected === c.id ? 'border-white ring-8 ring-emerald-500/10 scale-110 shadow-lg' : 'border-white/20 opacity-50 hover:opacity-100'}`}
          style={{ backgroundColor: c.hex || '#fff' }}
        />
      ))}
    </div>
  );
};
