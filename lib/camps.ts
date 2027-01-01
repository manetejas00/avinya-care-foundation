import type { HealthCamp } from '@/content/camps';

export type CampComputedStatus = 'registration-open' | 'upcoming' | 'ongoing' | 'completed' | 'registration-closed' | 'cancelled';

export interface CampStatusInfo {
  status: CampComputedStatus;
  label: string;
  tone: 'green' | 'blue' | 'orange' | 'grey' | 'red';
  canRegister: boolean;
}

const IST_OFFSET = '+05:30';

export function campStartDate(camp: HealthCamp): Date {
  return new Date(`${camp.startDate}T${camp.startTime || '09:00'}:00${IST_OFFSET}`);
}

export function campEndDate(camp: HealthCamp): Date {
  return new Date(`${camp.endDate || camp.startDate}T${camp.endTime || '16:00'}:00${IST_OFFSET}`);
}

export function campStatus(camp: HealthCamp, now: Date = new Date()): CampStatusInfo {
  const override = camp.statusOverride;
  if (override === 'cancelled') return { status: 'cancelled', label: 'Cancelled', tone: 'grey', canRegister: false };
  if (override === 'completed') return { status: 'completed', label: 'Completed', tone: 'grey', canRegister: false };
  if (override === 'ongoing') return { status: 'ongoing', label: 'Ongoing', tone: 'orange', canRegister: false };

  const start = campStartDate(camp);
  const end = campEndDate(camp);
  const deadline = camp.registrationDeadline ? new Date(camp.registrationDeadline) : start;

  if (now >= end) return { status: 'completed', label: 'Completed', tone: 'grey', canRegister: false };
  if (now >= start && now < end) return { status: 'ongoing', label: 'Ongoing', tone: 'orange', canRegister: false };

  const registrationClosed = camp.registrationOpen === false || now > deadline || override === 'registration-closed';
  if (!camp.formUrl || registrationClosed) {
    return { status: 'registration-closed', label: 'Registration closed', tone: 'red', canRegister: false };
  }
  if (override === 'upcoming') return { status: 'upcoming', label: 'Upcoming', tone: 'blue', canRegister: true };
  return { status: 'registration-open', label: 'Registration open', tone: 'green', canRegister: true };
}

export const CAMP_STATUS_CLASSES: Record<CampStatusInfo['tone'], string> = {
  green: 'border-[#abefc6] bg-[#123c2a] text-[#7ee2a8]',
  blue: 'border-blue-400/40 bg-blue-500/15 text-blue-200',
  orange: 'border-orange-400/40 bg-orange-500/15 text-orange-200',
  grey: 'border-white/15 bg-white/10 text-white/70',
  red: 'border-red-400/40 bg-red-500/15 text-red-200',
};

export function upcomingCamps(camps: HealthCamp[], now: Date = new Date()): HealthCamp[] {
  return camps
    .filter((camp) => {
      const status = campStatus(camp, now).status;
      return status === 'upcoming' || status === 'registration-open' || status === 'ongoing';
    })
    .sort((a, b) => campStartDate(a).getTime() - campStartDate(b).getTime());
}

export function pastCamps(camps: HealthCamp[], now: Date = new Date()): HealthCamp[] {
  return camps
    .filter((camp) => campStatus(camp, now).status === 'completed' || campStatus(camp, now).status === 'cancelled')
    .sort((a, b) => campStartDate(b).getTime() - campStartDate(a).getTime());
}

export function campDateTimeLabel(camp: HealthCamp): string {
  const start = campStartDate(camp);
  const end = campEndDate(camp);
  const date = start.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  return `${date} · ${camp.timeLabel}${end.getTime() > start.getTime() ? '' : ''}`;
}
