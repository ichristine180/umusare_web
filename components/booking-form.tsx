"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { MAX_HOURS, rwf, totalFor, whatsappLink, type Lang } from "@/lib/site";
import type { Content } from "@/lib/content";

type Props = {
  lang: Lang;
  text: Content["form"];
  /** Heading of the event version of the form. */
  title: string;
  isEvent: boolean;
  eventHref: string;
};

export function BookingForm({ lang, text, title, isEvent, eventHref }: Props) {
  const [hours, setHours] = useState(1);
  const [minDate, setMinDate] = useState<string>();
  const total = rwf(totalFor(hours));

  // Set after load so the date is the visitor's, not the build date (Kigali time, YYYY-MM-DD).
  useEffect(() => {
    setMinDate(new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Kigali" }).format(new Date()));
  }, []);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const details = isEvent
      ? [`${text.drivers}: ${get("drivers")}`]
      : [
          `${text.destination}: ${get("destination")}`,
          `${text.carLabel}: ${get("car")}`,
          `${text.hours} ${hours}`,
          `${text.total}: ${total}`,
        ];
    const notes = get("notes");
    const message = [
      text.greeting,
      "",
      ...(isEvent ? [title] : []),
      `${text.date}: ${get("date")}`,
      `${text.time}: ${get("time")}`,
      `${text.pickup}: ${get("pickup")}`,
      ...details,
      ...(notes ? [notes] : []),
    ].join("\n");

    // Count bookings started, without any personal details.
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "booking_whatsapp", {
      type: isEvent ? "event" : "hourly",
      lang,
    });
    window.open(whatsappLink(message), "_blank", "noopener");
  }

  const step = "flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-field text-2xl disabled:opacity-40";

  return (
    <form id="book" onSubmit={submit} className="scroll-mt-6 rounded-lg bg-white p-5 text-ink sm:p-7">
      <h2 className="text-xl font-bold">{isEvent ? title : text.title}</h2>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <label className="label">{text.date}<input className="field" type="date" name="date" min={minDate} required /></label>
        <label className="label">{text.time}<input className="field" type="time" name="time" required /></label>
      </div>
      <label className="label mt-4">{text.pickup}
        <input className="field" name="pickup" placeholder={text.pickupHint} maxLength={120} required />
      </label>
      {isEvent ? (
        <label className="label mt-4">{text.drivers}
          <input className="field" type="number" name="drivers" min={1} max={50} defaultValue={2} inputMode="numeric" required />
        </label>
      ) : (
        <>
          <label className="label mt-4">{text.destination}
            <input className="field" name="destination" placeholder={text.destinationHint} maxLength={120} required />
          </label>
          <label className="label mt-4">{text.car}
            <select className="field" name="car" defaultValue="" required>
              <option value="" disabled>{text.carChoose}</option>
              <option>{text.manual}</option>
              <option>{text.automatic}</option>
            </select>
          </label>
        </>
      )}
      <label className="label mt-4">{text.notes}
        <input className="field" name="notes" placeholder={text.notesHint} maxLength={200} />
      </label>

      {!isEvent && (
        <>
          <fieldset className="mt-4">
            <legend className="label">{text.hours}</legend>
            <div className="mt-1 flex items-center gap-3">
              <button type="button" className={step} aria-label={text.fewer} disabled={hours <= 1} onClick={() => setHours((h) => h - 1)}>−</button>
              <output aria-live="polite" className="w-10 text-center text-xl font-bold tabular-nums" data-testid="hours">{hours}</output>
              <button type="button" className={step} aria-label={text.more} disabled={hours >= MAX_HOURS} onClick={() => setHours((h) => h + 1)}>+</button>
            </div>
            {hours >= MAX_HOURS && <p className="mt-2 text-sm">{text.hoursHelp}</p>}
          </fieldset>
          <div className="mt-5 rounded-md bg-tint p-4">
            <p className="flex items-baseline justify-between gap-4">
              <span className="font-semibold">{text.total}</span>
              <output aria-live="polite" className="text-2xl font-bold tabular-nums" data-testid="total">{total}</output>
            </p>
            <p className="mt-1 text-sm">{text.deposit}</p>
          </div>
        </>
      )}

      <button type="submit" className="btn mt-5 w-full">{text.submit}</button>
      <p className="mt-3 text-sm text-soft">{text.after}</p>
      {!isEvent && (
        <p className="mt-3 text-sm">
          {text.eventAsk} <Link href={eventHref} className="font-semibold underline underline-offset-4">{text.eventLink}</Link>
        </p>
      )}
    </form>
  );
}
