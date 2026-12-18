export default function CustomerDetails({ state, patch }) {
  return (
    <section className="cc-collections">
      <h2 className="cc-step-heading">Your contact details</h2>
      <p className="cc-demo-note">
        Use fictional information only. Details stay in this browser session.
      </p>
      {[
        ["name", "Customer name", "text"],
        ["phone", "WhatsApp Number (10 digits)", "tel"],
        ["email", "Email (optional)", "email"],
      ].map(([key, label, type]) => (
        <label className="cc-unified-field" key={key}>
          {label}
          <input
            id={"customer-" + key}
            type={type}
            value={state.customer[key]}
            onChange={(e) =>
              patch({ customer: { ...state.customer, [key]: e.target.value } })
            }
            autoComplete="off"
            maxLength={160}
          />
        </label>
      ))}
    </section>
  );
}
