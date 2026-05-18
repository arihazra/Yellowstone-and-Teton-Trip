'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, Zap, TreePine, Tent, Hotel, Camera, Utensils, Car, Mountain, Star } from 'lucide-react';
import { type DayData, type TimelineEvent } from '@/lib/trip-data';
import { motion, AnimatePresence } from 'framer-motion';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  charging: <Zap className="w-3.5 h-3.5 text-amber-500" />,
  wildlife: <TreePine className="w-3.5 h-3.5 text-emerald-600" />,
  activity: <Mountain className="w-3.5 h-3.5 text-teal-600" />,
  meal: <Utensils className="w-3.5 h-3.5 text-orange-600" />,
  overnight: <Star className="w-3.5 h-3.5 text-purple-600" />,
  driving: <Car className="w-3.5 h-3.5 text-stone-500" />,
  photo: <Camera className="w-3.5 h-3.5 text-rose-500" />,
};

const TYPE_COLORS: Record<string, string> = {
  charging: 'bg-amber-50 border-amber-200 text-amber-800',
  wildlife: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  activity: 'bg-teal-50 border-teal-200 text-teal-800',
  meal: 'bg-orange-50 border-orange-200 text-orange-800',
  overnight: 'bg-purple-50 border-purple-200 text-purple-800',
  driving: 'bg-stone-50 border-stone-200 text-stone-700',
  photo: 'bg-rose-50 border-rose-200 text-rose-800',
};

const TYPE_DOT_COLORS: Record<string, string> = {
  charging: 'bg-amber-500',
  wildlife: 'bg-emerald-500',
  activity: 'bg-teal-500',
  meal: 'bg-orange-500',
  overnight: 'bg-purple-500',
  driving: 'bg-stone-400',
  photo: 'bg-rose-500',
};

export default function DayCard({ day, defaultOpen = false }: { day: DayData; defaultOpen?: boolean }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const overnightIcon = day.overnightType === 'camping'
    ? <Tent className="w-3.5 h-3.5" />
    : <Hotel className="w-3.5 h-3.5" />;

  return (
    <Card className="overflow-hidden border-stone-200 hover:shadow-md transition-shadow">
      {/* Header — always visible */}
      <CardHeader
        className="cursor-pointer p-4 sm:p-5"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-start gap-3 sm:gap-4">
          {/* Day number badge */}
          <div
            className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex flex-col items-center justify-center text-white font-bold shadow-md"
            style={{ backgroundColor: day.color }}
          >
            <span className="text-[10px] font-medium uppercase leading-none">Day</span>
            <span className="text-lg sm:text-xl leading-none">{day.day}</span>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs text-stone-500 font-medium mb-0.5">{day.date}</p>
                <h3 className="text-base sm:text-lg font-bold text-stone-900 leading-snug">
                  {day.title}
                </h3>
              </div>
              <Button variant="ghost" size="icon" className="flex-shrink-0 h-8 w-8 -mr-2 -mt-1">
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-2">
              {day.distance && (
                <Badge variant="secondary" className="text-xs font-normal">
                  <Car className="w-3 h-3 mr-1" />
                  {day.distance}
                </Badge>
              )}
              <Badge variant="outline" className="text-xs font-normal">
                {overnightIcon}
                <span className="ml-1">{day.overnight}</span>
              </Badge>
              {day.highlights.slice(0, 2).map((h, i) => (
                <Badge key={i} variant="secondary" className="text-xs font-normal bg-emerald-50 text-emerald-700">
                  {h}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardHeader>

      {/* Expandable content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <CardContent className="px-4 sm:px-5 pb-5 pt-0">
              {/* Timeline */}
              <div className="relative ml-6 sm:ml-7">
                {/* Vertical line */}
                <div className="absolute left-0 top-0 bottom-0 w-px bg-stone-200" />

                {day.events.map((event, i) => (
                  <TimelineItem key={i} event={event} isLast={i === day.events.length - 1} />
                ))}
              </div>

              {/* Highlights */}
              {day.highlights.length > 0 && (
                <div className="mt-4 pt-4 border-t border-stone-100">
                  <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-2">
                    Highlights
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {day.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100"
                      >
                        <Star className="w-3 h-3" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
}

function TimelineItem({ event, isLast }: { event: TimelineEvent; isLast: boolean }) {
  const type = event.type || 'activity';
  const icon = TYPE_ICONS[type];
  const dotColor = TYPE_DOT_COLORS[type] || 'bg-stone-400';

  return (
    <div className={`relative flex gap-3 sm:gap-4 pb-4 ${isLast ? 'pb-0' : ''}`}>
      {/* Dot */}
      <div className="absolute -left-6 sm:-left-7 top-1 flex items-center justify-center" style={{ width: '12px' }}>
        <div className={`w-2.5 h-2.5 rounded-full ${dotColor} ring-2 ring-white shadow-sm`} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 ml-1">
        <div className="flex items-start gap-2">
          <span className="flex-shrink-0 text-xs font-mono text-stone-400 min-w-[52px] pt-0.5">
            {event.time}
          </span>
          <div className="flex-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              {icon}
              <span className="font-semibold text-sm text-stone-900">{event.title}</span>
              {event.icon && (
                <span className="text-sm">{event.icon}</span>
              )}
              {type === 'charging' && (
                <Badge className="bg-amber-100 text-amber-700 border-amber-200 text-[10px] px-1.5 py-0 h-4">
                  ⚡ CHARGE
                </Badge>
              )}
              {type === 'wildlife' && (
                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 text-[10px] px-1.5 py-0 h-4">
                  WILDLIFE
                </Badge>
              )}
              {type === 'photo' && (
                <Badge className="bg-rose-100 text-rose-700 border-rose-200 text-[10px] px-1.5 py-0 h-4">
                  📸 PHOTO OP
                </Badge>
              )}
            </div>
            <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">
              {event.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
