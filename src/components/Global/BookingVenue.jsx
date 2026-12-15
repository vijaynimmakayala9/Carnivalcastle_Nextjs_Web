import { findOffer } from "@/data/bookingOffers";
import { demo, locations, theaters } from "@/data/site";
import { today, getSlotDetails } from "@/lib/booking";
import {
  MapPin,
  Check,
  Minus,
  Plus,
  CalendarDays,
  Clapperboard,
  Clock,
} from "lucide-react";
import { getTheatreArtwork } from "@/data/theatreArtwork";
function Guests({ state, patch }) {
  return (
    <div id="guests" className="cc-guest">
      <div>
        <b>Guests</b>
        <small>Maximum 20</small>
      </div>
      <div className="cc-quantity">
        <button
          type="button"
          aria-label="Remove guest"
          disabled={state.guests <= 1}
          onClick={() => patch({ guests: state.guests - 1 })}
        >
          <Minus size={18} />
        </button>
        <span aria-live="polite">{state.guests}</span>
        <button
          type="button"
          aria-label="Add guest"
          disabled={state.guests >= 20}
          onClick={() => patch({ guests: state.guests + 1 })}
        >
          <Plus size={18} />
        </button>
      </div>
    </div>
  );
}
export function Theatre({ state, patch, locked = [] }) {
  const offerSlot = findOffer(state.offerId)?.fields.slot;
  const slots = [
    ...new Set([
      ...demo.slots,
      ...(offerSlot &&
      getSlotDetails(offerSlot, state.offerId)?.duration === 180
        ? [offerSlot]
        : []),
    ]),
  ];
  return (
    <div className="cc-collections">
      <h2 id="theatre" className="cc-step-heading">
        Choose your private theatre
      </h2>
      <p className="text-xs text-secondary-text">
        Theatre-to-branch assignments and availability are not verified.
        Availability must be confirmed.
      </p>
      <div className="cc-theatre-grid">
        {theaters.map((t) => {
          const a = getTheatreArtwork(t.name);
          return (
            <button
              type="button"
              key={t.slug}
              aria-pressed={state.theatre === t.slug}
              disabled={locked.includes("theatre") && state.theatre !== t.slug}
              className="cc-theatre"
              onClick={() =>
                patch(
                  {
                    theatre: t.slug,
                    slot: state.theatre === t.slug ? state.slot : "",
                  },
                  "slot",
                )
              }
            >
              {a ? (
                <img src={a.img} alt="" loading="lazy" />
              ) : (
                <Clapperboard size={40} />
              )}
              <span className="cc-theatre-caption">
                <b>{t.name}</b>
                <small>{a?.tags.join(" · ")}</small>
              </span>
              {state.theatre === t.slug && (
                <span className="cc-selected">
                  <Check size={16} />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <fieldset
        id="slot"
        className="cc-slot-picker"
        aria-describedby="cc-slot-note"
      >
        <legend className="cc-step-heading">
          Choose your 3-hour time slot
        </legend>
        <p id="cc-slot-note" className="cc-slot-note">
          Standard slots include three hours, with a 30-minute gap between
          sessions.
        </p>
        <div className="cc-slot-grid">
          {slots.map((slot) => {
            const { start, end, overnight } = getSlotDetails(
              slot,
              state.offerId,
            );
            const selected = state.slot === slot;
            return (
              <button
                type="button"
                key={slot}
                aria-pressed={selected}
                disabled={locked.includes("slot") && !selected}
                onClick={() => patch({ slot }, "guests")}
              >
                <span className="cc-slot-meta">
                  <Clock size={15} aria-hidden="true" />
                  <span>3 hours</span>
                  {selected && (
                    <Check
                      size={16}
                      className="cc-slot-check"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span className="cc-slot-time">
                  <span>{start}</span>
                  <span aria-hidden="true">–</span>
                  <span>{end}</span>
                </span>
                <span className="cc-slot-caption">
                  {overnight
                    ? "Ends next day"
                    : demo.slots.includes(slot)
                      ? "Same day"
                      : "Offer slot"}
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>
      <Guests state={state} patch={patch} />
    </div>
  );
}
export function Venue({ state, patch, includeTheatre = false, locked = [] }) {
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today() + "T12:00:00");
    d.setDate(d.getDate() + i);
    return {
      value: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
      day: d.toLocaleDateString("en-IN", { weekday: "short" }),
      number: d.getDate(),
      month: d.toLocaleDateString("en-IN", { month: "short" }),
    };
  });
  return (
    <div className="cc-collections">
      <h2 id="location" className="cc-step-heading">
        Choose your location
      </h2>
      <div className="cc-location-grid">
        {locations.map((l) => (
          <button
            type="button"
            key={l.name}
            aria-pressed={state.location === l.name}
            onClick={() =>
              patch(
                {
                  location: l.name,
                  slot: state.location === l.name ? state.slot : "",
                },
                "date",
              )
            }
          >
            <MapPin size={27} />
            <b>{l.name}</b>
            <small>Hyderabad</small>
            {state.location === l.name && (
              <span className="cc-selected">
                <Check size={15} />
              </span>
            )}
          </button>
        ))}
      </div>
      <h2 id="date" className="cc-step-heading">
        Celebration date
      </h2>
      <div className="cc-dates">
        {dates.map((d) => (
          <button
            type="button"
            key={d.value}
            aria-pressed={state.date === d.value}
            disabled={locked.includes("date") && state.date !== d.value}
            onClick={() =>
              patch({
                date: d.value,
                slot: state.date === d.value ? state.slot : "",
              })
            }
          >
            <small>{d.day}</small>
            <b>{d.number}</b>
            <small>{d.month}</small>
          </button>
        ))}
      </div>
      <label className="cc-calendar">
        <CalendarDays size={20} /> Choose another date
        <input
          type="date"
          min={today()}
          disabled={locked.includes("date")}
          value={state.date}
          onChange={(e) =>
            patch({
              date: e.target.value,
              slot: state.date === e.target.value ? state.slot : "",
            })
          }
        />
      </label>
      {includeTheatre ? <Theatre state={state} patch={patch} /> : null}
    </div>
  );
}
