import React from 'react';
import { Link } from 'react-router-dom';
import { Vehicle } from '../types';
import { resolveVehicleImage } from '../constants';
import { CheckCircle2, IndianRupee, ArrowRight, Users, Snowflake } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  vehicle: Vehicle;
  onSelect?: (v: Vehicle) => void;
  selected?: boolean;
  darkSurface?: boolean;
}

function getBestForLabel(vehicle: Vehicle): string {
  const lower = vehicle.name.toLowerCase();
  if (lower.includes('baleno')) return 'City Rides & Small Families';
  if (lower.includes('dzire')) return 'City & Outstation Sedans';
  if (lower.includes('ertiga')) return 'Family & Group Outings';
  if (lower.includes('innova')) return 'Luxury Outstation & Airport';
  if (lower.includes('scorpio')) return 'Pilgrimage & Highway Trips';
  if (lower.includes('traveller')) return 'Weddings & Large Groups';
  return vehicle.seats >= 7 ? 'Group & Outstation Travel' : 'City & Inter-city Rides';
}

const VehicleCard: React.FC<Props> = ({ vehicle, onSelect, selected, darkSurface = false }) => {
  const imageSrc = resolveVehicleImage(vehicle);
  const bestFor = getBestForLabel(vehicle);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect && onSelect(vehicle)}
      className={`group relative rounded-[1.75rem] p-[1px] transition-all duration-300 h-full ${
        onSelect ? 'cursor-pointer' : ''
      } ${
        selected
          ? 'bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 shadow-2xl shadow-amber-500/20'
          : darkSurface
            ? 'bg-gradient-to-b from-white/15 via-white/8 to-white/5 hover:from-amber-400/70 hover:via-amber-500/25 hover:to-white/10 shadow-[0_24px_56px_-18px_rgba(0,0,0,0.65)]'
            : 'bg-slate-200/90 hover:bg-gradient-to-br hover:from-amber-400 hover:to-slate-200 shadow-sm hover:shadow-xl'
      }`}
    >
      <div
        className={`relative rounded-[calc(1.75rem-1px)] overflow-hidden flex flex-col h-full ${
          selected
            ? 'bg-white'
            : darkSurface
              ? 'bg-[#0B1120]'
              : 'bg-white'
        }`}
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#050811]">
          <img
            src={imageSrc}
            alt={`${vehicle.name} ${vehicle.seats}-seater ${vehicle.ac ? 'AC ' : ''}for taxi and car rental booking in Giridih – Arihant Cabs`}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050811] via-[#050811]/45 to-transparent pointer-events-none" />

          <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
            <div className="bg-[#050811]/85 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-amber-400/35 shadow-xl inline-flex items-baseline gap-0.5 tabular-nums">
              <IndianRupee className="w-3.5 h-3.5 text-amber-400 self-center" />
              <span className="font-display text-xl font-extrabold text-white">
                {vehicle.price_per_km}
              </span>
              <span className="text-xs font-medium text-slate-300 ml-0.5">/ km</span>
            </div>

            {selected && (
              <div className="bg-amber-500 p-2 rounded-xl text-slate-950 shadow-lg">
                <CheckCircle2 size={20} />
              </div>
            )}
          </div>
        </div>

        <div className="p-6 flex-grow flex flex-col gap-4">
          <div className="space-y-2">
            <p
              className={`text-[11px] font-bold uppercase tracking-[0.14em] ${
                darkSurface && !selected ? 'text-amber-400' : 'text-amber-700'
              }`}
            >
              {bestFor}
            </p>
            <h3
              className={`font-display text-xl sm:text-2xl font-extrabold tracking-tight leading-snug ${
                darkSurface && !selected ? 'text-white' : 'text-slate-900'
              }`}
            >
              {vehicle.name}
            </h3>
            <div
              className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold tabular-nums ${
                darkSurface && !selected ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <Users size={13} className="text-amber-400" />
                {vehicle.seats} Seater
              </span>
              <span aria-hidden="true" className="opacity-40">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Snowflake size={13} className="text-amber-400" />
                {vehicle.ac ? 'Air Conditioned' : 'Non-AC'}
              </span>
            </div>
          </div>

          <p
            className={`text-sm leading-relaxed line-clamp-2 ${
              darkSurface && !selected ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {vehicle.description}
          </p>

          <div className="mt-auto pt-2">
            {onSelect ? (
              <div
                className={`w-full py-3.5 px-5 rounded-xl font-extrabold text-xs tracking-wide flex items-center justify-center gap-2 transition-all whitespace-nowrap ${
                  selected
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950'
                    : 'bg-[#0B1120] text-white hover:bg-amber-500 hover:text-slate-950'
                }`}
              >
                <span>{selected ? 'Selected for Trip' : 'Select This Car'}</span>
                <ArrowRight size={15} />
              </div>
            ) : (
              <Link
                to="/book"
                aria-label={`Book ${vehicle.name} in Giridih`}
                className={`w-full py-3.5 px-5 rounded-xl font-extrabold text-xs tracking-wide transition-all flex items-center justify-center gap-2 whitespace-nowrap ${
                  darkSurface
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 hover:from-amber-300 hover:to-amber-400 shadow-lg shadow-amber-500/20'
                    : 'bg-[#0B1120] text-white hover:bg-amber-500 hover:text-slate-950'
                }`}
              >
                <span>Book This Car</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default VehicleCard;
