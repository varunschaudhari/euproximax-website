import type { ConsultationSlot } from '../services/consultationService'

/**
 * Consultation slots are created by the team in India Standard Time.
 * The API stores `date` as UTC midnight of the calendar day and `startTime`/`endTime` as "HH:MM" IST.
 * These helpers keep every visitor (India, US, UK…) on the right day and time.
 */

export const IST_OFFSET = '+05:30'
export const IST_LABEL = 'IST'

/** Calendar day of a slot, "YYYY-MM-DD" (taken from the UTC date, never shifted by the visitor's time zone). */
export function slotDay(slot: Pick<ConsultationSlot, 'date'>): string {
  return String(slot.date).slice(0, 10)
}

/** A visitor's local calendar day as "YYYY-MM-DD" (no UTC conversion). */
export function localDay(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** "YYYY-MM-DD" → a Date at local midnight, for calendar maths and display. */
export function dayToDate(day: string): Date {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export function formatDay(day: string, style: 'long' | 'short' = 'long'): string {
  return dayToDate(day).toLocaleDateString('en-GB', style === 'long'
    ? { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }
    : { weekday: 'short', day: 'numeric', month: 'short' })
}

/** "14:30" → "2:30 PM" */
export function formatClock(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h >= 12 ? 'PM' : 'AM'}`
}

/** The real instant a slot time refers to. */
export function slotInstant(slot: Pick<ConsultationSlot, 'date'>, hhmm: string): Date {
  return new Date(`${slotDay(slot)}T${hhmm}:00${IST_OFFSET}`)
}

/** True when the visitor's clock is on IST at that moment, so no conversion needs showing. */
export function visitorOnIST(at: Date = new Date()): boolean {
  return at.getTimezoneOffset() === -330
}

/**
 * The slot start in the visitor's own time zone, e.g. "11:30 PM GMT-5" or "Sun 14 Dec, 11:30 PM EST".
 * Returns null for visitors already on IST.
 */
export function visitorTime(slot: Pick<ConsultationSlot, 'date'>, hhmm: string): string | null {
  const at = slotInstant(slot, hhmm)
  if (visitorOnIST(at)) return null
  const sameDay = localDay(at) === slotDay(slot)
  return at.toLocaleString(undefined, {
    ...(sameDay ? {} : { weekday: 'short', day: 'numeric', month: 'short' }),
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
  })
}

export function visitorTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || ''
  } catch {
    return ''
  }
}

/** Minutes, if every slot shares one duration (otherwise null). */
export function commonDuration(slots: Pick<ConsultationSlot, 'duration'>[]): number | null {
  const set = new Set(slots.map((s) => s.duration).filter(Boolean))
  return set.size === 1 ? [...set][0] : null
}

const icsStamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

/** Google Calendar "add event" link for a booked slot. */
export function googleCalendarUrl(slot: ConsultationSlot, meetingLink?: string | null): string {
  const start = slotInstant(slot, slot.startTime)
  const end = slotInstant(slot, slot.endTime)
  if (end <= start) end.setDate(end.getDate() + 1)
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'EuProximaX consultation',
    dates: `${icsStamp(start)}/${icsStamp(end)}`,
    details: meetingLink ? `Join the video call: ${meetingLink}` : 'EuProximaX consultation',
    ...(meetingLink ? { location: meetingLink } : {}),
  })
  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

/** An .ics file (Outlook, Apple Calendar) for a booked slot. */
export function icsDataUrl(slot: ConsultationSlot, bookingId: string, meetingLink?: string | null): string {
  const start = slotInstant(slot, slot.startTime)
  const end = slotInstant(slot, slot.endTime)
  if (end <= start) end.setDate(end.getDate() + 1)
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//EuProximaX//Consultation//EN',
    'BEGIN:VEVENT',
    `UID:${bookingId}@euproximax.com`,
    `DTSTAMP:${icsStamp(new Date())}`,
    `DTSTART:${icsStamp(start)}`,
    `DTEND:${icsStamp(end)}`,
    'SUMMARY:EuProximaX consultation',
    meetingLink ? `DESCRIPTION:Join the video call: ${meetingLink}` : 'DESCRIPTION:EuProximaX consultation',
    meetingLink ? `LOCATION:${meetingLink}` : '',
    'END:VEVENT',
    'END:VCALENDAR',
  ].filter(Boolean)
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`
}
