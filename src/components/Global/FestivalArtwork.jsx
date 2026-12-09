"use client";
import { useFestival } from "@/context/FestivalContext";
// Original, local vector artwork for festive architectural and decorative UI.
function Lamp({ x = 0, y = 0, lit = true }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M0 26 Q32 62 64 26Z"
        fill="#D7B64B"
        stroke="#EBD58A"
        strokeWidth="2"
      />
      <path
        d="M8 31Q32 40 56 31"
        fill="none"
        stroke="#510A68"
        strokeWidth="2"
      />
      {lit && (
        <g>
          <path d="M32 0Q13 22 32 28Q50 22 32 0" fill="#FFBA4D" />
          <path d="M32 10Q24 22 32 24Q40 22 32 10" fill="#FFF2B9" />
        </g>
      )}
    </g>
  );
}
function Bell({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -60V0" stroke="#D7B64B" strokeWidth="2" />
      <path
        d="M-15 23Q-10 18 -10 9Q-10 -4 0 -4Q10 -4 10 9Q10 18 15 23Z"
        fill="#D7B64B"
        stroke="#EBD58A"
      />
      <circle cy="27" r="3" fill="#EBD58A" />
    </g>
  );
}
function Lantern({ x, y, lit = true }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 -65V0" stroke="#D7B64B" strokeWidth="1.5" />
      <path
        d="M-15 11 0 0 15 11V43L0 55-15 43Z"
        fill="#510A68"
        stroke="#EBD58A"
        strokeWidth="2"
      />
      <path d="M-8 15H8V40H-8Z" fill={lit ? "#EBD58A" : "#806D58"} />
      <path d="M0 12v31" stroke="#26083F" />
    </g>
  );
}
function Garland({ pine = false }) {
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => (
        <g key={i} transform={`translate(${i * 80} 0)`}>
          <path
            d="M0 0Q40 27 80 0"
            stroke={pine ? "#437052" : "#78944C"}
            strokeWidth="3"
            fill="none"
          />
          {[12, 30, 48, 66].map((x, j) => (
            <path
              key={x}
              d={`M${x} 8q-15 17 1 ${pine ? 24 : 34}q15 -20 -1 -${pine ? 24 : 34}`}
              fill={j % 2 ? "#567E40" : "#8BAE53"}
            />
          ))}
          {!pine && <circle cx="40" cy="24" r="6" fill="#FFB044" />}
          {pine && <circle cx="40" cy="28" r="7" fill="#D7B64B" />}
        </g>
      ))}
    </g>
  );
}
export function FestivalTrim({ compact = false, lit = true }) {
  const { active, festive } = useFestival();
  if (!festive) return null;
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1200 100"
      preserveAspectRatio="xMidYMin slice"
      className={
        "pointer-events-none absolute inset-x-0 top-0 w-full " +
        (compact ? "h-full opacity-25" : "h-20 opacity-85")
      }
    >
      {["ugadi", "ganesh"].includes(active) && <Garland />}
      {active === "christmas" && <Garland pine />}
      {active === "dussehra" && (
        <>
          {[60, 220, 980, 1140].map((x, i) => (
            <Bell key={x} x={x} y={i % 2 ? 12 : 22} />
          ))}
          <path
            d="M0 48Q100 -40 200 48M1000 48Q1100 -40 1200 48"
            fill="none"
            stroke="#EBD58A"
            strokeWidth="3"
          />
        </>
      )}
      {["diwali", "eid"].includes(active) &&
        [40, 155, 1045, 1160].map((x, i) => (
          <Lantern key={x} x={x} y={i % 2 ? 12 : 30} lit={lit} />
        ))}
      {active === "diwali" && (
        <g>
          {Array.from({ length: 35 }, (_, i) => (
            <circle
              key={i}
              cx={i * 35}
              cy={8 + (i % 2) * 6}
              r="3"
              fill="#EBD58A"
            />
          ))}
        </g>
      )}
      {active === "holi" && (
        <g opacity=".65">
          {["#F64C89", "#F9C846", "#49D9C0", "#A886FF"].map((c, i) => (
            <g key={c} fill={c}>
              <circle cx={i * 40 + 10} cy={8} r={20 + i * 3} />
              <circle cx={1190 - i * 40} cy={8} r={20 + i * 3} />
            </g>
          ))}
        </g>
      )}
      {active === "sankranti" &&
        [70, 180, 1020, 1130].map((x, i) => (
          <g
            key={x}
            transform={`translate(${x} 20) rotate(${i % 2 ? 15 : -15})`}
          >
            <path
              d="M0 -20 22 5 0 30-22 5Z"
              fill={i % 2 ? "#D7B64B" : "#EBD58A"}
              stroke="#510A68"
            />
            <path
              d="M0 -20V30M-22 5H22M0 30q-15 15 0 29"
              fill="none"
              stroke="#D7B64B"
            />
          </g>
        ))}
      {active === "rakhi" && (
        <g stroke="#D7B64B" strokeWidth="2">
          <path d="M0 24Q150 70 300 24M900 24q150 46 300 0" fill="none" />
          {[100, 200, 1000, 1100].map((x) => (
            <circle key={x} cx={x} cy="40" r="12" fill="#EBD58A" />
          ))}
        </g>
      )}
      {active === "valentines" &&
        [60, 180, 1020, 1140].map((x) => (
          <path
            key={x}
            transform={`translate(${x} 12)`}
            d="M0 30-18 12C-32 -6 -8 -16 0 0 8 -16 32 -6 18 12Z"
            fill="#D675A5"
          />
        ))}
      {active === "newyear" &&
        [60, 160, 1040, 1140].map((x) => (
          <g
            key={x}
            transform={`translate(${x} 24)`}
            stroke="#EBD58A"
            strokeWidth="2"
          >
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} transform={`rotate(${i * 36})`} d="M0 8V25" />
            ))}
          </g>
        ))}
    </svg>
  );
}
export function FestivalStage({ lit = true }) {
  const { active, festive } = useFestival();
  if (!festive) return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <FestivalTrim lit={lit} />
      <svg
        viewBox="0 0 1200 620"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full opacity-55"
      >
        {active === "ugadi" && (
          <g transform="translate(1010 500)">
            <path
              d="M-56 24Q0 104 56 24Z"
              fill="#D7B64B"
              stroke="#EBD58A"
              strokeWidth="2"
            />
            <ellipse
              cy="24"
              rx="56"
              ry="15"
              fill="#B47B3E"
              stroke="#EBD58A"
              strokeWidth="2"
            />
            {[-30, -12, 8, 28].map((x, i) => (
              <ellipse
                key={x}
                cx={x}
                cy={22 + (i % 2) * 5}
                rx="7"
                ry="3"
                fill={i % 2 ? "#8BAE53" : "#EBD58A"}
              />
            ))}
            <path d="M0 65v8m-20 0h40" stroke="#EBD58A" strokeWidth="3" />
          </g>
        )}
        {active === "dussehra" && (
          <g fill="none" stroke="#D7B64B">
            <path
              d="M20 620V240Q20 185 90 150L600 22 1110 150Q1180 185 1180 240V620"
              strokeWidth="4"
            />
            <path
              d="M40 620V250Q40 205 110 170L600 47 1090 170Q1160 205 1160 250V620"
              strokeWidth="1.5"
            />
            {[55, 1145].map((x) => (
              <g key={x} transform={`translate(${x} 0)`}>
                <path d="M0 200V580M-9 200V580M9 200V580" strokeWidth="3" />
                <path d="M-26 205h52M-26 580h52" strokeWidth="5" />
              </g>
            ))}
          </g>
        )}
        {["dussehra", "diwali", "ganesh"].includes(active) && (
          <>
            <Lamp x={32} y={548} lit={lit} />
            <Lamp x={1104} y={548} lit={lit} />
            <Lamp x={120} y={568} lit={lit} />
            <Lamp x={1016} y={568} lit={lit} />
          </>
        )}
        {active === "eid" && (
          <g fill="none" stroke="#EBD58A" strokeWidth="2">
            <path d="M10 620V230Q60 110 140 45Q220 110 270 230V620M930 620V230Q980 110 1060 45Q1140 110 1190 230V620" />
            <path
              d="M1090 140A55 55 0 1 0 1125 230A59 59 0 0 1 1090 140Z"
              fill="#EBD58A"
            />
          </g>
        )}
        {["ugadi", "sankranti"].includes(active) &&
          [60, 1140].map((x) => (
            <g
              key={x}
              transform={`translate(${x} 560)`}
              fill="none"
              stroke="#EBD58A"
              strokeWidth="2"
            >
              {Array.from({ length: 12 }, (_, i) => (
                <ellipse
                  key={i}
                  rx="9"
                  ry="31"
                  transform={`rotate(${i * 30}) translate(0 -26)`}
                />
              ))}
              <circle r="13" />
            </g>
          ))}
        {active === "christmas" &&
          [40, 1160].map((x) => (
            <g
              key={x}
              transform={`translate(${x} 480)`}
              fill="#437052"
              stroke="#D7B64B"
            >
              <path d="M0 -85-35 -25h18l-35 45h28l-39 48H63L24 20H52L17 -25H35Z" />
              <path
                d="M0 -100 4 -89 16 -89 7 -82 10 -70 0 -77-10 -70-7 -82-16 -89-4 -89Z"
                fill="#EBD58A"
              />
            </g>
          ))}
      </svg>
    </div>
  );
}
