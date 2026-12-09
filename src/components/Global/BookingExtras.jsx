import { demo } from "@/data/site";
import { money } from "@/lib/booking";
import { Cake, Utensils, Gift, Plus, Minus, Check } from "lucide-react";
const categories = {
  cake: ["Celebration cakes", Cake],
  food: ["Food & beverages", Utensils],
  addon: ["Celebration extras", Gift],
};
export default function BookingExtras({
  groups,
  state,
  dispatch,
  included = [],
}) {
  return (
    <div className="cc-collections">
      {groups.map((group) => {
        const [title, Icon] = categories[group];
        const items = demo.extras.filter((e) => e.group === group);
        return (
          <section key={group}>
            <div className="cc-collection-title">
              <Icon size={23} />
              <h2>{title}</h2>
              <span>
                {items.reduce((n, e) => n + (state.extras[e.id] || 0), 0)}{" "}
                selected
              </span>
            </div>
            <div className="cc-product-grid">
              {items.map((e) => {
                const q = state.extras[e.id] || 0;
                const set = (quantity) =>
                  dispatch({ type: "extra", id: e.id, quantity });
                return (
                  <article
                    key={e.id}
                    className="cc-product"
                    data-selected={q > 0}
                  >
                    <div className={`cc-product-art cc-art-${group}`}>
                      <Icon size={48} strokeWidth={1.3} />
                      {q > 0 && (
                        <span className="cc-selected">
                          <Check size={15} />
                        </span>
                      )}
                    </div>
                    <div className="cc-product-info">
                      <h3>{e.name}</h3>
                      <strong>{money(e.price)}</strong>
                      <small>
                        {included.includes(e.id)
                          ? "Package includes one; add extra quantities only"
                          : "Estimated price"}
                      </small>
                      {q > 0 ? (
                        <div className="cc-quantity">
                          <button
                            type="button"
                            aria-label={"Remove " + e.name}
                            onClick={() => set(q - 1)}
                          >
                            <Minus size={17} />
                          </button>
                          <span aria-live="polite">{q}</span>
                          <button
                            type="button"
                            aria-label={"Add " + e.name}
                            disabled={q >= 10}
                            onClick={() => set(q + 1)}
                          >
                            <Plus size={17} />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className="cc-add"
                          onClick={() => set(1)}
                          aria-label={"Add " + e.name}
                        >
                          <Plus size={17} /> Add
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
