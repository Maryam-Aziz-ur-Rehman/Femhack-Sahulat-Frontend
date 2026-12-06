import React from 'react';
import { motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  ClipboardList,
  Navigation,
  Sparkles,
  Wrench,
  XCircle,
} from 'lucide-react';
import { BookingStatus, BookingTimelineStep } from '../types/sahulat';

interface BookingTimelineProps {
  status: BookingStatus;
  timeline: BookingTimelineStep[];
}

const STEP_META: Record<
  Exclude<BookingStatus, 'Cancelled'>,
  { label: string; subtitle: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Requested: {
    label: 'Requested',
    subtitle: 'Booking sent to your Sahulat specialist',
    icon: ClipboardList,
  },
  Accepted: {
    label: 'Accepted',
    subtitle: 'Specialist confirmed your time slot',
    icon: CheckCircle2,
  },
  'On the way': {
    label: 'On the way',
    subtitle: 'Technician is travelling to your neighbourhood',
    icon: Navigation,
  },
  'In Progress': {
    label: 'In Progress',
    subtitle: 'Work has started at your doorstep',
    icon: Wrench,
  },
  Completed: {
    label: 'Completed',
    subtitle: 'Service finished and verified',
    icon: Sparkles,
  },
};

export const BookingTimeline: React.FC<BookingTimelineProps> = ({ status, timeline }) => {
  if (status === 'Cancelled') {
    return (
      <div className="p-5 rounded-3xl bg-red-50 border border-red-200 flex items-center gap-3 text-red-800">
        <XCircle className="w-6 h-6 shrink-0 text-red-600" />
        <div>
          <p className="font-bold text-sm">Booking Cancelled</p>
          <p className="text-xs text-red-700/80">
            This booking was cancelled before dispatch. You can book another provider anytime.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {timeline.map((step, index) => {
        const meta = STEP_META[step.status];
        const Icon = meta.icon;
        const isCurrent = step.status === status;
        const isLast = index === timeline.length - 1;

        return (
          <div key={step.status} className="flex items-stretch gap-4">
            {/* Step indicator & vertical connector */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={false}
                animate={{
                  scale: step.completed ? 1 : 0.94,
                  backgroundColor: step.completed
                    ? isCurrent
                      ? '#FF6B35'
                      : '#0A2E1F'
                    : '#F6EAD5',
                }}
                transition={{ duration: 0.22 }}
                className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border ${
                  step.completed
                    ? 'text-white border-transparent shadow-[0_8px_18px_rgba(10,46,31,0.2)]'
                    : 'text-[#0A2E1F]/45 border-[#0A2E1F]/10'
                }`}
              >
                {step.completed && !isCurrent ? (
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  >
                    <Check className="w-5 h-5 text-[#FFC857]" />
                  </motion.div>
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </motion.div>
              {!isLast && (
                <div
                  className={`w-0.5 flex-1 my-1.5 rounded-full transition-colors duration-300 ${
                    step.completed && timeline[index + 1]?.completed
                      ? 'bg-[#0A2E1F]'
                      : 'bg-[#0A2E1F]/12'
                  }`}
                />
              )}
            </div>

            {/* Step prose */}
            <div className={`pb-5 pt-1 flex-1 min-w-0 ${isLast ? 'pb-1' : ''}`}>
              <div className="flex items-center justify-between gap-2">
                <p
                  className={`text-sm font-bold ${
                    step.completed ? 'text-[#0A2E1F]' : 'text-[#0A2E1F]/45'
                  }`}
                >
                  {meta.label}
                </p>
                {step.timestamp && (
                  <span className="text-xs font-mono text-[#0A2E1F]/60 tabular-nums shrink-0">
                    {step.timestamp}
                  </span>
                )}
              </div>
              <p
                className={`text-xs mt-0.5 ${
                  step.completed ? 'text-[#0A2E1F]/70' : 'text-[#0A2E1F]/40'
                }`}
              >
                {meta.subtitle}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
