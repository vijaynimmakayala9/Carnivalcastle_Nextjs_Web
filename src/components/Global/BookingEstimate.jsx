import { totals, money, slotLabel } from "@/lib/booking";
import { demo, theaters } from "@/data/site";
import { Ticket, MapPin, CalendarDays, Users } from "lucide-react";
export default function BookingEstimate({ state }) {
  const t = totals(state);
  const items = demo.extras.filter((e) => state.extras[e.id]);
  return (
    <aside className="cc-estimate">
      <div className="cc-estimate-head">
        <Ticket size={24} />
        <span>YOUR CELEBRATION</span>
        <h2>Booking estimate</h2>
        <strong>{money(t.total)}</strong>
        <small>Illustrative total</small>
      </div>
      <div className="cc-estimate-body">
        <div className="cc-details">
          <span>
            <MapPin size={16} />
            {state.location || "Choose a venue"}
          </span>
          <span>
            <CalendarDays size={16} />
            <span className="cc-estimate-date">
              {state.date || "Choose a date"}
              {state.slot && (
                <small>{slotLabel(state.slot, state.offerId)}</small>
              )}
            </span>
          </span>
          <span>
            <Users size={16} />
            {state.guests} guests
          </span>
          <b>
            {theaters.find((x) => x.slug === state.theatre)?.name ||
              "Choose a theatre"}
          </b>
        </div>
        <details className="cc-breakdown" open>
          <summary>Price breakdown</summary>
          <dl>
            {[
              ["Theatre", t.base],
              ["Package", t.plan],
              ["Extra guests", t.guests],
              ["Extras", t.extras],
              ["Coupon", -t.couponDiscount],
              ["Reward points", -t.rewardDiscount],
              ["Referral", -t.referralDiscount],
            ].map(([l, v]) => (
              <div key={l}>
                <dt>{l}</dt>
                <dd>{money(v)}</dd>
              </div>
            ))}
          </dl>
          {items.map((e) => (
            <div className="cc-line" key={e.id}>
              <span>
                {e.name} × {state.extras[e.id]}
              </span>
              <b>{money(e.price * state.extras[e.id])}</b>
            </div>
          ))}
        </details>
        <p className="text-xs text-secondary-text">
          Illustrative estimate. No real reservation or payment.
        </p>
      </div>
    </aside>
  );
}
