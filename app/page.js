"use client";

import { useEffect, useState } from "react";
import { io } from "socket.io-client";

const card =
  "rounded-2xl border border-[#E7E1D6] bg-white dark-card shadow-[0_1px_2px_rgba(31,29,26,0.04),0_10px_28px_-14px_rgba(31,29,26,0.10)]";
const btnPrimary =
  "inline-flex items-center justify-center rounded-xl bg-[#1E2A4A] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#162039] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A4A]";
const btnGhost =
  "inline-flex items-center justify-center rounded-xl border border-[#E0D9CB] bg-white px-4 py-2.5 text-sm font-semibold text-[#1F1D1A] transition hover:bg-[#F5F1E9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E2A4A]";
const serif = { fontFamily: "'Fraunces', Georgia, serif" };

const ICONS = {
  home: "M3 11l9-8 9 8M5 10v10h14V10",
  compass: "M12 21a9 9 0 100-18 9 9 0 000 18zM15.5 8.5l-2 5-5 2 2-5 5-2z",
  calendar: "M4 7h16v13H4zM4 11h16M8 3v4M16 3v4",
  wallet:
    "M3 7h16a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm0 0l12-3v3M17 14h2",
  bell: "M6 17V11a6 6 0 1112 0v6l1.5 2h-15L6 17zM10 21h4",
  help: "M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 114 2c-.9.6-1.5 1-1.5 2M12 17v.01",
  gear: "M12 15a3 3 0 100-6 3 3 0 000 6zM19 12l2-1-2-4-2 .5-1.5-1L15 4h-4l-.5 2.5-1.5 1L7 7l-2 4 2 1v2l-2 1 2 4 2-.5 1.5 1L11 20h4l.5-2.5 1.5-1 2 .5 2-4-2-1v-2z",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  snow: "M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9",
  drop: "M12 3s6 6.5 6 11a6 6 0 11-12 0c0-4.5 6-11 6-11z",
  bolt: "M13 3L5 14h6l-1 7 8-11h-6l1-7z",
  sparkle: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z",
  plug: "M9 3v5M15 3v5M7 8h10v3a5 5 0 01-10 0V8zM12 16v5",
  leaf: "M5 19c0-8 5-14 15-14 0 10-6 15-14 15M5 19c2-4 5-7 9-9",
  check: "M5 12.5l4.5 4.5L19 7.5",
  shield:
    "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3zM8.5 12l2.5 2.5L16 9.5",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z",
  pin: "M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
  users:
    "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M17 4.5a3.5 3.5 0 010 6.5M21.5 20c0-2.5-1.5-4.5-4-5.5",
  chart: "M4 20V10M10 20V4M16 20v-8M22 20H2",
  logout: "M9 4H5v16h4M16 8l4 4-4 4M20 12H9",
};
function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}

const NAV = [
  ["Dashboard", "home"],
  ["Explore Services", "compass"],
  ["My Bookings", "calendar"],
  ["Wallet", "wallet"],
  ["Providers", "users"],
  ["Notifications", "bell"],
  ["Help & Support", "help"],
  ["Settings", "gear"],
];

const SERVICES = [
  {
    name: "AC Repair",
    icon: "snow",
    desc: "Servicing, gas refill and installation.",
    price: 1500,
  },
  {
    name: "Plumbing",
    icon: "drop",
    desc: "Leaks, fittings and bathroom fixes.",
    price: 800,
  },
  {
    name: "Electrician",
    icon: "bolt",
    desc: "Wiring, switches and fault finding.",
    price: 700,
  },
  {
    name: "Home Cleaning",
    icon: "sparkle",
    desc: "Deep cleaning for homes and offices.",
    price: 2500,
  },
  {
    name: "Appliance Repair",
    icon: "plug",
    desc: "Washing machines, fridges and ovens.",
    price: 1200,
  },
  {
    name: "Beauty & Wellness",
    icon: "leaf",
    desc: "Salon and spa visits at home.",
    price: 2000,
  },
];

const STEPS = [
  { key: "requested", label: "Requested" },
  { key: "accepted", label: "Accepted" },
  { key: "on_the_way", label: "On the way" },
  { key: "in_progress", label: "In Progress" },
  { key: "completed", label: "Completed" },
];
const normalize = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

function Stat({ label, value, note }) {
  return (
    <div className={`${card} p-5`}>
      <p className="text-sm text-[#6F6A60]">{label}</p>
      <p
        className="mt-2 text-3xl font-semibold tracking-tight text-[#1F1D1A]"
        style={serif}
      >
        {value}
      </p>
      {note && <p className="mt-1 text-xs text-[#8A8478]">{note}</p>}
    </div>
  );
}


function SectionTitle({ title, action, onAction }) {
  return (
    <div className="mb-4 flex items-end justify-between">
      <h2
        className="text-lg font-semibold tracking-tight text-[#1F1D1A]"
        style={serif}
      >
        {title}
      </h2>

      {action && (
        <button
          onClick={onAction}
          className="text-sm font-medium text-[#1E2A4A] hover:underline"
        >
          {action}
        </button>
      )}
    </div>
  );
}


function StatusPill({ status }) {
  const tone =
    status === "Completed"
      ? "bg-[#EEF3EC] text-[#3F6B45]"
      : status === "Requested"
        ? "bg-[#F4EEE0] text-[#8A6A2F]"
        : status === "Cancelled"
          ? "bg-[#F0EBDF] text-[#6F6A60]"
          : "bg-[#ECEEF5] text-[#1E2A4A]";
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${tone}`}>
      {status}
    </span>
  );
}

function Timeline({ current, theme }) {
  const mainColor =
    theme === "dark" ? "#7C5CFC" : "#1E2A4A";

  const lineInactive =
    theme === "dark" ? "#29234A" : "#E0D9CB";

  const textColor =
    theme === "dark" ? "#F5F3FF" : "#1F1D1A";

  return (
    <ol className="flex w-full items-start">
      {STEPS.map((s, i) => {
        const done = i < current;
        const active = i === current;

        return (
          <li
            key={s.key}
            className="relative flex flex-1 flex-col items-center text-center"
          >
            {i > 0 && (
              <span
                className="absolute right-1/2 top-4 h-[2px] w-full -translate-y-1/2 transition-colors duration-500"
                style={{
                  backgroundColor: i <= current ? mainColor : lineInactive,
                }}
              />
            )}

            <span
              className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all duration-500"
              style={{
                borderColor: done || active ? mainColor : "#E0D9CB",
                backgroundColor: done
                  ? mainColor
                  : theme === "dark"
                    ? "#14111F"
                    : "#FFFFFF",
                color: done
                  ? "#FFFFFF"
                  : active
                    ? mainColor
                    : "#A39C8D",
                boxShadow: active
                  ? `0 0 0 4px ${
                      theme === "dark"
                        ? "rgba(124,92,252,0.12)"
                        : "rgba(30,42,74,0.10)"
                    }`
                  : "none",
              }}
            >
              {done ? <Icon name="check" className="h-4 w-4" /> : i + 1}
            </span>

            <span
              className={`mt-2 px-1 text-[11px] leading-tight sm:text-xs ${
                active ? "font-semibold" : ""
              }`}
              style={{
                color: active
                  ? textColor
                  : done
                    ? theme === "dark"
                      ? "#C9C2E8"
                      : "#4A463E"
                    : "#A39C8D",
              }}
            >
              {s.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}


const API = "https://final-heckaton-production.up.railway.app";
// const DEFAULT_PROVIDER = "6b1500158f59a8ef9659f783";
const ACTIVE = ["Requested", "Accepted", "On the way", "In Progress"];
const JOB_STEPS = ["Accepted", "On the way", "In Progress", "Completed"];
const inputCls =
  "mt-1.5 w-full rounded-xl border border-[#E0D9CB] bg-white px-3.5 py-2.5 text-sm placeholder:text-[#A39C8D] focus:border-[#1E2A4A] focus:outline-none";

const money = (n) => `PKR ${Number(n || 0).toLocaleString()}`;
const listFrom = (d, key) => (Array.isArray(d) ? d : d?.[key] || []);
const idOf = (x) => x._id || x.id;
const trackingOf = (b) => b.trackingNumber || b.trackingId || "";
const nameOf = (v, fallback) =>
  (v && typeof v === "object" ? v.name : v) || fallback;
const fmtDate = (d) =>
  d
    ? new Date(d).toLocaleString("en-PK", {
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit",
      })
    : "";
const isUnread = (n) => !(n.read || n.isRead);
const providerState = (p) => {
  const s = [p?.status, p?.verificationStatus].map((v) =>
    String(v || "").toLowerCase(),
  );
  if (p?.isVerified === true || p?.verified === true || s.includes("verified"))
    return "verified";
  if (s.includes("rejected")) return "rejected";
  return "pending";
};
const sumPrice = (list) => list.reduce((t, b) => t + Number(b.price || 0), 0);

async function api(path, options = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      ...(options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || data.error || "Request failed");
  return data;
}

function Fonts() {
  return (
    <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Manrope:wght@400;500;600;700&display=swap');`}</style>
  );
}

function Wordmark({ center }) {
  return (
    <div className={center ? "text-center" : ""}>
      <p
        className="text-2xl font-semibold tracking-[0.18em] text-[#1E2A4A]"
        style={serif}
      >
        SAHULAT
      </p>
      <p className="mt-1 text-sm text-[#6F6A60]">
        Trusted services, right at your doorstep.
      </p>
    </div>
  );
}

function ServiceGrid({ onPick }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {SERVICES.map((s) => (
        <button
          key={s.name}
          onClick={() => onPick && onPick(s)}
          disabled={!onPick}
          className={`${card} group p-6 text-left transition duration-200 hover:-translate-y-0.5 hover:border-[#D4CAB6] hover:shadow-[0_18px_36px_-18px_rgba(31,29,26,0.22)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1E2A4A] disabled:cursor-default`}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3EEE3] text-[#1E2A4A] transition group-hover:bg-[#1E2A4A] group-hover:text-white">
            <Icon name={s.icon} />
          </span>
          <p className="mt-5 font-semibold text-[#1F1D1A]">{s.name}</p>
          <p className="mt-1 text-sm text-[#6F6A60]">{s.desc}</p>
          <p className="mt-4 text-sm font-medium text-[#8A6A2F]">
            From PKR {s.price.toLocaleString()}
          </p>
        </button>
      ))}
    </div>
  );
}

function WalletCard({ balance = 0, onAddMoney, onViewTransactions }) {
  return (
    <div className={`${card} p-6`}>
      <p className="text-sm text-[#6F6A60]">Sahulat Wallet</p>

      <p className="mt-2 text-3xl font-semibold tracking-tight" style={serif}>
        PKR {Number(balance).toLocaleString()}
      </p>

      <p className="text-xs text-[#8A8478]">Available Balance</p>

      <div className="mt-5 flex gap-2">
        <button onClick={onAddMoney} className={`${btnPrimary} flex-1`}>
          Add Money
        </button>

        <button onClick={onViewTransactions} className={`${btnGhost} flex-1`}>
          View Transactions
        </button>
      </div>
    </div>
  );
}
function NotificationRow({ n, onRead }) {
  const tracking =
    n.trackingNumber ||
    (n.booking && typeof n.booking === "object" && n.booking.trackingNumber);
  return (
    <div className={`${card} flex items-center gap-4 p-5`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4EEE0] text-[#8A6A2F]">
        <Icon name="bell" className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-[#1F1D1A]">{n.message}</p>
        <p className="text-xs text-[#8A8478]">
          {[tracking, fmtDate(n.createdAt)].filter(Boolean).join(" · ")}
        </p>
      </div>
      {isUnread(n) && (
        <span
          className="h-2 w-2 shrink-0 rounded-full bg-[#B8975A]"
          aria-label="Unread"
        />
      )}
      {onRead && isUnread(n) && (
        <button
          onClick={() => onRead(idOf(n))}
          className={`${btnGhost} !px-3 !py-1.5`}
        >
          Mark as read
        </button>
      )}
    </div>
  );
}

function BookingCard({ b, onReceipt, theme }) {
  const idx = STEPS.findIndex((s) => s.key === normalize(b.status));
  const history = b.statusHistory || [];
  return (
    <div className={`${card} p-6 sm:p-8`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold tracking-tight" style={serif}>
            {b.service}
          </h3>
          <p className="mt-1 text-sm text-[#6F6A60]">
            Tracking{" "}
            <span className="font-medium text-[#1F1D1A]">{trackingOf(b)}</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onReceipt(b)}
            className={`${btnGhost} !px-3 !py-1.5`}
          >
            View receipt
          </button>
          <StatusPill status={b.status} />
        </div>
      </div>
      {b.provider &&
        typeof b.provider === "object" &&
        providerState(b.provider) === "verified" && (
          <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-[#3F6B45]">
            <Icon name="shield" className="h-3.5 w-3.5" /> Verified Provider
          </p>
        )}
      <dl className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-4">
        {[
          ["Provider", nameOf(b.provider, "Unassigned")],
          ["Area", b.area],
          ["Price", money(b.price)],
          ["Booked", fmtDate(b.createdAt)],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="text-xs text-[#8A8478]">{k}</dt>
            <dd className="mt-1 text-[15px] font-semibold text-[#1F1D1A]">
              {v || "-"}
            </dd>
          </div>
        ))}
      </dl>
     
{idx >= 0 && (
  <div
    className={`mt-6 rounded-2xl px-3 py-6 sm:px-6 ${
      theme === "dark" ? "bg-[#432e64]" : "bg-[#F5F8FC]"
    }`}
  >
    <Timeline current={idx} theme={theme} />
  </div>
)}

      {history.length > 0 && (
        <ul className="mt-5 space-y-2 border-t border-[#EFEAE0] pt-4 text-sm">
          {history.map((h, i) => (
            <li key={i} className="flex justify-between text-[#4A463E]">
              <span>{h.status}</span>
              <span className="text-[#8A8478]">
                {fmtDate(h.at || h.updatedAt || h.createdAt || h.timestamp)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function BookingModal({ service, user, onClose, onBooked, onViewBookings }) {
  const [area, setArea] = useState(user.area || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const idempotencyKey = crypto.randomUUID();

      const data = await api("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          service: service.name,
          area,
          price: service.price,
          idempotencyKey,
        }),
      });
      setDone(data.booking || data);
      onBooked();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
      <div className="absolute inset-0 bg-[#1F1D1A]/40" onClick={onClose} />
      <div className={`${card} relative w-full max-w-md p-8`}>
        {done ? (
          <div className="text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF3EC] text-[#3F6B45]">
              <Icon name="check" className="h-6 w-6" />
            </span>
            <h2
              className="mt-4 text-xl font-semibold tracking-tight"
              style={serif}
            >
              Booking confirmed
            </h2>
            <p className="mt-2 text-sm text-[#6F6A60]">
              Your tracking number is
            </p>
            <p className="mt-1 text-lg font-semibold text-[#1E2A4A]">
              {trackingOf(done) || "shown in My Bookings"}
            </p>
            <div className="mt-6 flex gap-2">
              <button onClick={onClose} className={`${btnGhost} flex-1`}>
                Close
              </button>
              <button
                onClick={onViewBookings}
                className={`${btnPrimary} flex-1`}
              >
                My Bookings
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h2 className="text-xl font-semibold tracking-tight" style={serif}>
              Book {service.name}
            </h2>
            <p className="mt-1 text-sm text-[#6F6A60]">{service.desc}</p>
            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#FAF8F4] px-4 py-3 text-sm">
              <span className="text-[#6F6A60]">Price</span>
              <span className="font-semibold">{money(service.price)}</span>
            </div>
            <label className="mt-4 block text-sm font-medium">
              Area
              <input
                required
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. DHA"
                className={inputCls}
              />
            </label>
            {error && (
              <p
                className="mt-4 rounded-xl bg-[#F8EEEA] px-3.5 py-2.5 text-sm text-[#8A3B2A]"
                role="alert"
              >
                {error}
              </p>
            )}
            <div className="mt-6 flex gap-2">
              <button
                type="button"
                onClick={onClose}
                className={`${btnGhost} flex-1`}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className={`${btnPrimary} flex-1 disabled:opacity-60`}
              >
                {loading ? "Booking..." : "Confirm booking"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function ReceiptModal({ b, onClose }) {
  const rows = [
    ["Tracking number", trackingOf(b)],
    ["Service", b.service],
    ["Provider", nameOf(b.provider, "Unassigned")],
    ["Area", b.area],
    ["Booked", fmtDate(b.createdAt)],
    ["Status", b.status],
  ];
  if (b.paymentStatus) rows.push(["Payment", b.paymentStatus]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5">
      <div className="absolute inset-0 bg-[#1F1D1A]/40" onClick={onClose} />
      <div className={`${card} relative w-full max-w-md p-8`}>
        <p
          className="text-lg font-semibold tracking-[0.18em] text-[#1E2A4A]"
          style={serif}
        >
          SAHULAT
        </p>
        <h2 className="mt-4 text-xl font-semibold tracking-tight" style={serif}>
          Receipt
        </h2>
        <dl className="mt-5 divide-y divide-[#EFEAE0] text-sm">
          {rows.map(([k, v]) => (
            <div key={k} className="flex justify-between py-2.5">
              <dt className="text-[#6F6A60]">{k}</dt>
              <dd className="font-medium text-[#1F1D1A]">{v || "-"}</dd>
            </div>
          ))}
          <div className="flex justify-between py-3 text-base">
            <dt className="font-semibold">Total</dt>
            <dd className="font-semibold text-[#1E2A4A]">{money(b.price)}</dd>
          </div>
        </dl>
        <div className="mt-4 flex gap-2">
          <button onClick={onClose} className={`${btnGhost} flex-1`}>
            Close
          </button>
          <button
            onClick={() => window.print()}
            className={`${btnPrimary} flex-1`}
          >
            Print
          </button>
        </div>
      </div>
    </div>
  );
}

function Breakdown({ title, bookings, field }) {
  const counts = {};
  bookings.forEach((b) => {
    if (b[field]) counts[b[field]] = (counts[b[field]] || 0) + 1;
  });
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  return (
    <div className={`${card} p-6`}>
      <SectionTitle title={title} />
      {entries.length === 0 && (
        <p className="text-sm text-[#6F6A60]">No bookings yet.</p>
      )}
      <div className="space-y-4">
        {entries.map(([k, n]) => (
          <div key={k} className="flex items-center gap-4">
            <span className="w-28 shrink-0 truncate text-sm text-[#4A463E]">
              {k}
            </span>
            <div className="h-2 flex-1 rounded-full bg-[#F0EBDF]">
              <div
                className="h-2 rounded-full bg-[#1E2A4A] transition-all"
                style={{ width: `${(n / bookings.length) * 100}%` }}
              />
            </div>
            <span className="w-6 text-right text-sm font-medium">{n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProviderApplication({ user }) {
  const [service, setService] = useState("");
  const [years, setYears] = useState("");
  const [areas, setAreas] = useState(user.area || "");
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const fd = new FormData();
      fd.append("service", service);
      fd.append("experience", years);
      fd.append("areas", areas);
      files.forEach((f) => fd.append("documents", f));
      await api("/api/providers/apply", { method: "POST", body: fd });
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (providerState(user) === "verified") {
    return (
      <div className={`${card} flex items-center gap-3 p-5`}>
        <Icon name="shield" className="h-5 w-5 text-[#3F6B45]" />
        <p className="text-sm font-medium">
          Your provider account is verified.
        </p>
      </div>
    );
  }
  if (sent) {
    return (
      <div className={`${card} p-5`}>
        <p className="font-semibold">Application submitted</p>
        <p className="mt-1 text-sm text-[#6F6A60]">
          An admin will review your documents. You will see a verified badge
          once approved.
        </p>
      </div>
    );
  }
  return (
    <form onSubmit={submit} className={`${card} p-6`}>
      <h2 className="text-lg font-semibold tracking-tight" style={serif}>
        Verify your provider account
      </h2>
      <p className="mt-1 text-sm text-[#6F6A60]">
        Submit your details and documents. An admin will review your
        application.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Service
          <select
            required
            value={service}
            onChange={(e) => setService(e.target.value)}
            className={inputCls}
          >
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        <Field
          label="Years of experience"
          type="number"
          min="0"
          required
          value={years}
          onChange={(e) => setYears(e.target.value)}
          placeholder="e.g. 3"
        />

        <Field
          label="Areas served"
          required
          value={areas}
          onChange={(e) => setAreas(e.target.value)}
          placeholder="e.g. DHA, Clifton"
        />
      </div>
      <label className="mt-4 block text-sm font-medium">
        Documents (ID, certificates)
        <input
          type="file"
          multiple
          required
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={(e) => setFiles([...e.target.files])}
          className={inputCls}
        />
      </label>
      {error && (
        <p
          className="mt-4 rounded-xl bg-[#F8EEEA] px-3.5 py-2.5 text-sm text-[#8A3B2A]"
          role="alert"
        >
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className={`${btnPrimary} mt-5 disabled:opacity-60`}
      >
        {loading ? "Submitting..." : "Submit application"}
      </button>
    </form>
  );
}

function CustomerView({
  bookings,
  notifications,
  connected,
  onNav,
  onPick,
  user,
  onAddMoney,
}) {
  const current =
    bookings.find((b) => ACTIVE.includes(b.status)) || bookings[0];
  const idx = current
    ? STEPS.findIndex((s) => s.key === normalize(current.status))
    : -1;
  const active = bookings.filter((b) => ACTIVE.includes(b.status)).length;
  const completed = bookings.filter((b) => b.status === "Completed").length;
  const providers = new Set(bookings.map((b) => nameOf(b.provider, ""))).size;

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-[20px] bg-[#1E2A4A] p-8 text-white shadow-[0_20px_40px_-20px_rgba(30,42,74,0.55)] sm:p-10">
        <svg
          className="pointer-events-none absolute -right-10 -top-10 h-80 w-80 opacity-[0.14]"
          viewBox="0 0 200 200"
          fill="none"
          stroke="#E9D9B4"
          strokeWidth="1"
        >
          {[30, 50, 70, 90].map((r) => (
            <circle key={r} cx="100" cy="100" r={r} />
          ))}
          <path d="M10 100h180M100 10v180" />
        </svg>
        <div className="pointer-events-none absolute -bottom-24 right-24 h-56 w-56 rounded-full border border-[#B8975A]/40" />
        <div className="relative max-w-xl">
          <h2
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
            style={serif}
          >
            Need a service?
          </h2>
          <p className="mt-3 text-[15px] text-[#C9CFE0]">
            Book a trusted professional in a few clicks.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
  onClick={() => onNav("Explore Services")}
  className="rounded-xl bg-[#F3E9D2] px-5 py-2.5 text-sm font-semibold text-[#263252] transition hover:bg-white"
>
              Explore Services
            </button>
            <button
              onClick={() => onNav("My Bookings")}
              className="rounded-xl border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Track Booking
            </button>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Active Bookings" value={String(active).padStart(2, "0")} />
        <Stat
          label="Completed Services"
          value={String(completed).padStart(2, "0")}
        />
        <Stat
          label="Saved Providers"
          value={String(providers).padStart(2, "0")}
        />
        <Stat
          label="Wallet Balance"
          value={`PKR ${Number(user?.walletBalance || 0).toLocaleString()}`}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className={`${card} p-6 sm:p-8 xl:col-span-2`}>
          {!current ? (
            <div className="py-10 text-center">
              <h2
                className="text-lg font-semibold tracking-tight"
                style={serif}
              >
                No bookings yet
              </h2>
              <p className="mt-1 text-sm text-[#6F6A60]">
                Choose a service below to place your first booking.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2
                    className="text-lg font-semibold tracking-tight"
                    style={serif}
                  >
                    Current booking
                  </h2>
                  <p className="mt-1 text-sm text-[#6F6A60]">
                    Tracking{" "}
                    <span className="font-medium text-[#1F1D1A]">
                      {trackingOf(current)}
                    </span>
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#4A463E]">
                  <span className="relative flex h-2 w-2">
                    <span
                      className={`absolute inline-flex h-full w-full rounded-full ${connected ? "animate-ping bg-[#3F8F5A] opacity-60" : "bg-[#C9C2B3]"}`}
                    />
                    <span
                      className={`relative inline-flex h-2 w-2 rounded-full ${connected ? "bg-[#3F8F5A]" : "bg-[#B5AE9F]"}`}
                    />
                  </span>
                  Live tracking
                </span>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
                {[
                  ["Service", current.service],
                  ["Provider", nameOf(current.provider, "Unassigned")],
                  ["Area", current.area],
                  ["Price", money(current.price)],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-xs text-[#8A8478]">{k}</dt>
                    <dd className="mt-1 text-[15px] font-semibold text-[#1F1D1A]">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-9 rounded-2xl bg-[#FAF8F4] px-3 py-6 sm:px-6">
                {idx >= 0 ? (
                  <Timeline current={idx} />
                ) : (
                  <p className="text-center text-sm text-[#6F6A60]">
                    This booking was cancelled.
                  </p>
                )}
              </div>
              <p className="mt-4 text-sm text-[#6F6A60]">
                Your booking status updates automatically in real time.
              </p>
            </>
          )}
        </div>

        <div className="space-y-6">
          <div className={`${card} p-6`}>
            <div className="flex items-center gap-4">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ECE5D5] text-lg font-semibold text-[#1E2A4A]"
                style={serif}
              >
                AP
              </div>
              <div>
                <p className="font-semibold text-[#1F1D1A]">Ali Provider</p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-[#3F6B45]">
                  <Icon name="shield" className="h-3.5 w-3.5" /> Verified
                  Provider
                </p>
              </div>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-[#4A463E]">
              <li className="flex items-center gap-3">
                <Icon name="snow" className="h-4 w-4 text-[#8A8478]" />
                AC Repair Specialist
              </li>
              <li className="flex items-center gap-3">
                <Icon name="calendar" className="h-4 w-4 text-[#8A8478]" />
                3+ years experience
              </li>
              <li className="flex items-center gap-3">
                <Icon name="pin" className="h-4 w-4 text-[#8A8478]" />
                DHA &amp; Clifton
              </li>
              <li className="flex items-center gap-3">
                <Icon name="star" className="h-4 w-4 text-[#B8975A]" />
                Rating 4.8
              </li>
            </ul>
            <button
              onClick={() => onNav("Providers")}
              className={`${btnPrimary} mt-6 w-full`}
            >
              View Provider
            </button>
          </div>
        
<WalletCard
  balance={user?.walletBalance || 0}
  onAddMoney={onAddMoney}
  onViewTransactions={() => onNav("Wallet")}
/>

        </div>
      </section>

      <section>
        <SectionTitle
  title="Recent notifications"
  action="View all"
  onAction={() => onNav("Notifications")}
/>
        <div className="space-y-3">
          {notifications.length === 0 && (
            <div className={`${card} p-5 text-sm text-[#6F6A60]`}>
              No notifications yet.
            </div>
          )}
          {notifications.slice(0, 3).map((n) => (
            <NotificationRow key={idOf(n)} n={n} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle
  title="Explore services"
  action="See all"
  onAction={() => onNav("Explore Services")}
/>
        <ServiceGrid onPick={onPick} />
      </section>
    </div>
  );
}

function ProviderView({ bookings, onStatus, user }) {
  const [available, setAvailable] = useState(true);
  const requests = bookings.filter((b) => b.status === "Requested");
  const jobs = bookings.filter((b) =>
    ["Accepted", "On the way", "In Progress"].includes(b.status),
  );
  const done = bookings.filter((b) => b.status === "Completed");

  return (
    <div className="space-y-8">
      <ProviderApplication user={user} />
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat
          label="New Job Requests"
          value={String(requests.length).padStart(2, "0")}
        />
        <Stat
          label="Accepted Jobs"
          value={String(
            bookings.filter((b) => b.status === "Accepted").length,
          ).padStart(2, "0")}
        />
        <Stat
          label="Active Jobs"
          value={String(jobs.length).padStart(2, "0")}
        />
        <Stat label="Earnings" value={money(sumPrice(done))} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className={`${card} p-6 xl:col-span-2`}>
          <SectionTitle title="Recent requests" />
          {requests.length === 0 && (
            <p className="py-8 text-center text-sm text-[#6F6A60]">
              No new requests. New jobs will appear here.
            </p>
          )}
          <ul className="divide-y divide-[#EFEAE0]">
            {requests.map((r) => (
              <li
                key={idOf(r)}
                className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div>
                  <p className="font-semibold text-[#1F1D1A]">
                    {r.service}{" "}
                    <span className="font-normal text-[#8A8478]">
                      for {nameOf(r.customer, "Customer")}
                    </span>
                  </p>
                  <p className="mt-0.5 text-sm text-[#6F6A60]">
                    {trackingOf(r)} · {r.area} · {money(r.price)}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onStatus(idOf(r), "Cancelled")}
                    className={btnGhost}
                  >
                    Decline
                  </button>
                  <button
                    onClick={() => onStatus(idOf(r), "Accepted")}
                    className={btnPrimary}
                  >
                    Accept
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className={`${card} p-6`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">Availability</p>
                <p className="mt-0.5 text-sm text-[#6F6A60]">
                  {available ? "Accepting new jobs" : "Not accepting jobs"}
                </p>
              </div>
              <button
                role="switch"
                aria-checked={available}
                onClick={() => setAvailable(!available)}
                className={`relative h-7 w-12 rounded-full transition-colors ${available ? "bg-[#1E2A4A]" : "bg-[#D9D2C3]"}`}
              >
                <span
                  className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${available ? "left-6" : "left-1"}`}
                />
              </button>
            </div>
          </div>

          <div className={`${card} p-6`}>
            <p className="font-semibold">Job status controls</p>
            {jobs.length === 0 && (
              <p className="mt-2 text-sm text-[#6F6A60]">
                Accepted jobs will appear here.
              </p>
            )}
            <div className="mt-3 space-y-5">
              {jobs.map((j) => (
                <div key={idOf(j)}>
                  <p className="text-sm text-[#6F6A60]">
                    {trackingOf(j)} · {j.service} · {j.area}
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {JOB_STEPS.map((s) => (
                      <button
                        key={s}
                        onClick={() => onStatus(idOf(j), s)}
                        className={`rounded-xl border px-3 py-2 text-sm font-medium transition ${j.status === s ? "border-[#1E2A4A] bg-[#1E2A4A] text-white" : "border-[#E0D9CB] bg-white text-[#4A463E] hover:bg-[#F5F1E9]"}`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`${card} p-6`}>
        <SectionTitle title="Provider earnings" />
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            ["Total earned", money(sumPrice(done))],
            ["Jobs in progress", money(sumPrice(jobs))],
            ["Jobs completed", String(done.length)],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-[#FAF8F4] p-4">
              <p className="text-sm text-[#6F6A60]">{k}</p>
              <p className="mt-1 text-xl font-semibold" style={serif}>
                {v}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AdminView({ bookings, providers = [], providerError, onProvider }) {
  const [area, setArea] = useState("All areas");
  const [category, setCategory] = useState("All categories");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [query, setQuery] = useState("");

  const pending = providers.filter((p) => providerState(p) === "pending");
  const verified = providers.filter((p) => providerState(p) === "verified");
  const rejected = providers.filter((p) => providerState(p) === "rejected");

  const areas = [
    "All areas",
    ...new Set(bookings.map((b) => b.area).filter(Boolean)),
  ];

  const rows = bookings.filter(
    (b) =>
      (area === "All areas" || b.area === area) &&
      (category === "All categories" || b.service === category) &&
      (statusFilter === "All statuses" || b.status === statusFilter) &&
      (!query ||
        [trackingOf(b), b.service, nameOf(b.customer, ""), b.area]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase())),
  );

  const waiting = bookings.filter((b) => b.status === "Requested");
  const completed = bookings.filter((b) => b.status === "Completed");

  const statuses = [
    "Requested",
    "Accepted",
    "On the way",
    "In Progress",
    "Completed",
    "Cancelled",
  ];

  const select =
    "rounded-xl border border-[#E0D9CB] bg-white px-3 py-2 text-sm text-[#1F1D1A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1E2A4A]";

  const providerInfo = (p) =>
    [
      p.service,
      p.experience && `${p.experience} yrs`,
      p.areasServed?.length
        ? p.areasServed.join(", ")
        : p.areas && String(p.areas),
    ]
      .filter(Boolean)
      .join(" · ");

  const ProviderList = ({ list, emptyText, showActions = false }) => (
    <>
      {list.length === 0 && (
        <p className="text-sm text-[#6F6A60]">{emptyText}</p>
      )}

      <ul className="divide-y divide-[#EFEAE0]">
        {list.map((p) => (
          <li
            key={idOf(p)}
            className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
          >
            <div>
              <p className="font-semibold">
                {nameOf(p.name || p.user, "Provider")}
              </p>

              <p className="mt-0.5 text-sm text-[#6F6A60]">{providerInfo(p)}</p>

              <p className="mt-1 text-xs text-[#8A8478]">
                Status: {providerState(p)}
              </p>

              <div className="mt-1 flex flex-wrap gap-3">
                {(p.documents || []).map((d, i) => (
                  <a
                    key={i}
                    href={d.url || d}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-[#1E2A4A] hover:underline"
                  >
                    Document {i + 1}
                  </a>
                ))}
              </div>
            </div>

            {showActions && (
              <div className="flex gap-2">
                <button
                  onClick={() => onProvider(idOf(p), "reject")}
                  className={btnGhost}
                >
                  Reject
                </button>

                <button
                  onClick={() => onProvider(idOf(p), "verify")}
                  className={btnPrimary}
                >
                  Verify
                </button>
              </div>
            )}
          </li>
        ))}
      </ul>
    </>
  );

  return (
    <div className="space-y-8">
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <Stat label="Total Bookings" value={bookings.length} />
        <Stat
          label="Customers"
          value={new Set(bookings.map((b) => nameOf(b.customer, ""))).size}
        />
        <Stat
          label="Providers"
          value={new Set(bookings.map((b) => nameOf(b.provider, ""))).size}
        />
        <Stat
          label="Active Bookings"
          value={bookings.filter((b) => ACTIVE.includes(b.status)).length}
        />
        <Stat label="Completed" value={completed.length} />
        <Stat label="Revenue (simulated)" value={money(sumPrice(completed))} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className={`${card} p-6 xl:col-span-2`}>
          <SectionTitle title="Booking status overview" />

          <div className="space-y-4">
            {statuses.map((s) => {
              const n = bookings.filter((b) => b.status === s).length;

              return (
                <div key={s} className="flex items-center gap-4">
                  <span className="w-24 shrink-0 text-sm text-[#4A463E]">
                    {s}
                  </span>

                  <div className="h-2 flex-1 rounded-full bg-[#F0EBDF]">
                    <div
                      className="h-2 rounded-full bg-[#1E2A4A] transition-all"
                      style={{
                        width: `${(n / (bookings.length || 1)) * 100}%`,
                      }}
                    />
                  </div>

                  <span className="w-6 text-right text-sm font-medium">
                    {n}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className={`${card} p-6`}>
          <SectionTitle title="Awaiting provider" />

          {waiting.length === 0 && (
            <p className="text-sm text-[#6F6A60]">No requests are waiting.</p>
          )}

          <ul className="space-y-4">
            {waiting.slice(0, 5).map((b) => (
              <li key={idOf(b)}>
                <p className="text-sm font-semibold">{b.service}</p>
                <p className="text-xs text-[#8A8478]">
                  {trackingOf(b)} · {b.area}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Breakdown
          title="Bookings by category"
          bookings={bookings}
          field="service"
        />

        <Breakdown title="Bookings by area" bookings={bookings} field="area" />
      </section>

      <section className={`${card} p-6`}>
        <SectionTitle title="Provider applications" />

        {providerError && (
          <p className="text-sm text-[#8A3B2A]">{providerError}</p>
        )}

        {!providerError && (
          <ProviderList
            list={pending}
            emptyText="No pending applications."
            showActions={true}
          />
        )}
      </section>

      <section className={`${card} p-6`}>
        <SectionTitle title="My Employees" />

        <ProviderList list={verified} emptyText="No verified providers yet." />
      </section>

      <section className={`${card} p-6`}>
        <SectionTitle title="Rejected Providers" />

        <ProviderList list={rejected} emptyText="No rejected providers." />
      </section>

      <section className={`${card} p-6`}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight" style={serif}>
            Recent bookings
          </h2>

          <div className="flex flex-wrap gap-2">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bookings..."
              className={`${select} w-44`}
              aria-label="Search bookings"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={select}
              aria-label="Filter by status"
            >
              {["All statuses", ...statuses].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>

            <select
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className={select}
              aria-label="Filter by area"
            >
              {areas.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={select}
              aria-label="Filter by category"
            >
              {["All categories", ...SERVICES.map((s) => s.name)].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-[#EFEAE0] text-xs text-[#8A8478]">
                {[
                  "Booking",
                  "Customer",
                  "Service",
                  "Area",
                  "Status",
                  "Amount",
                ].map((h) => (
                  <th key={h} className="pb-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#F3EFE6]">
              {rows.map((b) => (
                <tr key={idOf(b)}>
                  <td className="py-3.5 font-medium">{trackingOf(b)}</td>

                  <td className="py-3.5 text-[#4A463E]">
                    {nameOf(b.customer, "Customer")}
                  </td>

                  <td className="py-3.5 text-[#4A463E]">{b.service}</td>

                  <td className="py-3.5 text-[#4A463E]">{b.area}</td>

                  <td className="py-3.5">
                    <StatusPill status={b.status} />
                  </td>

                  <td className="py-3.5 font-medium">{money(b.price)}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {rows.length === 0 && (
            <p className="py-8 text-center text-sm text-[#6F6A60]">
              No bookings match these filters.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}

const FAQS = [
  [
    "How do I book a service?",
    "Open Explore Services, choose a service, confirm your area and place the booking. You will get a tracking number straight away.",
  ],
  [
    "How do I track my booking?",
    "My Bookings shows every booking with its status and history. Status changes appear live without refreshing.",
  ],
  [
    "What do the booking statuses mean?",
    "Requested means we are waiting for a provider. Accepted, On the way and In Progress follow the provider's work, and Completed means the job is done.",
  ],
  [
    "How do providers update a job?",
    "Providers use the job status controls on their dashboard. Customers are notified of every change.",
  ],
];

function HelpPage() {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-3">
      {FAQS.map(([q, a], i) => (
        <div key={q} className={`${card} p-5`}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            className="flex w-full items-center justify-between text-left font-semibold"
          >
            {q}
            <span className="text-[#8A8478]">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p className="mt-3 text-sm text-[#6F6A60]">{a}</p>}
        </div>
      ))}
    </div>
  );
}

function SettingsPage({ user, onLogout, theme, setTheme }) {
  return (
    <div className="space-y-6">
      <div className={`${card} max-w-2xl p-6 sm:p-8`}>
        <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {[
            ["Name", user.name],
            ["Email", user.email],
            ["Role", user.role],
            ["Phone", user.phone],
            ["Area", user.area],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs text-[#8A8478]">{k}</dt>
              <dd className="mt-1 text-[15px] font-semibold capitalize text-[#1F1D1A]">
                {v || "-"}
              </dd>
            </div>
          ))}
        </dl>

        <button onClick={onLogout} className={`${btnGhost} mt-8`}>
          Logout
        </button>
      </div>

      <div className={`${card} max-w-2xl p-6 sm:p-8`}>
        <div>
          <p className="text-sm font-medium text-[#6F6A60]">Appearance</p>

          <h2
            className="mt-1 text-xl font-semibold tracking-tight text-[#1F1D1A]"
            style={serif}
          >
            Choose your theme
          </h2>

          <p className="mt-1 text-sm text-[#8A8478]">
            Customize how Sahulat looks on your screen.
          </p>
        </div>

        <div className="mt-5 flex gap-3">
  <button
    onClick={() => setTheme("light")}
    className={`${theme === "light" ? btnPrimary : btnGhost} flex-1`}
  >
    Light
  </button>

  <button
    onClick={() => setTheme("dark")}
    className={`${theme === "dark" ? btnPrimary : btnGhost} flex-1`}
  >
    Dark
  </button>
</div>
      </div>
    </div>
  );
}

function Landing({ onStart, onLogin, theme }) {
  return (
    <div
  className={`min-h-screen antialiased ${
    theme === "dark"
      ? "bg-[#0B0910] text-[#F3EEF8]"
      : "bg-[#F7F4EE] text-[#1F1D1A]"
  }`}
  style={{
    fontFamily: "'Manrope', system-ui, sans-serif",
  }}
>
      <Fonts />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8">
        <p
          className="text-xl font-semibold tracking-[0.18em] text-[#1E2A4A]"
          style={serif}
        >
          SAHULAT
        </p>
        <button onClick={onLogin} className={btnGhost}>
          Login
        </button>
      </header>

      <main className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-8 sm:px-8 lg:grid-cols-2 lg:pt-16">
        <div>
          <h1
            className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl"
            style={serif}
          >
            Trusted services, made simple.
          </h1>
          <p className="mt-5 max-w-md text-base text-[#6F6A60]">
            Book reliable local professionals whenever you need them.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={onStart} className={`${btnPrimary} px-7 py-3`}>
              Get Started
            </button>
            <button onClick={onLogin} className={`${btnGhost} px-7 py-3`}>
              Login
            </button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#4A463E]">
            {[
              "Verified professionals",
              "Live booking tracking",
              "Clear pricing",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 text-[#B8975A]" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative overflow-hidden rounded-[20px] bg-[#1E2A4A] p-6 shadow-[0_20px_40px_-20px_rgba(30,42,74,0.55)] sm:p-10">
          <svg
            className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 opacity-[0.14]"
            viewBox="0 0 200 200"
            fill="none"
            stroke="#E9D9B4"
            strokeWidth="1"
          >
            {[30, 50, 70, 90].map((r) => (
              <circle key={r} cx="100" cy="100" r={r} />
            ))}
            <path d="M10 100h180M100 10v180" />
          </svg>
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full border border-[#B8975A]/40" />
          <div className={`${card} relative p-6`}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold" style={serif}>
                  AC Repair
                </p>
                <p className="mt-0.5 text-sm text-[#6F6A60]">
                  Ali Provider · DHA
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#4A463E]">
                <span className="h-2 w-2 rounded-full bg-[#3F8F5A]" /> Live
                tracking
              </span>
            </div>
            <div className="mt-6 rounded-2xl bg-[#FAF8F4] px-2 py-5">
              <Timeline current={2} />
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-1 font-medium text-[#3F6B45]">
                <Icon name="shield" className="h-4 w-4" />
                Verified Provider
              </span>
              <span className="inline-flex items-center gap-1 text-[#4A463E]">
                <Icon name="star" className="h-4 w-4 text-[#B8975A]" />
                4.8
              </span>
            </div>
          </div>
        </div>
      </main>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <h2 className="text-2xl font-semibold tracking-tight" style={serif}>
          Services for every part of your home
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {SERVICES.map((s) => (
            <div key={s.name} className={`${card} p-5`}>
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EEE3] text-[#1E2A4A]">
                <Icon name={s.icon} />
              </span>
              <p className="mt-4 text-sm font-semibold">{s.name}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#E7E1D6] py-6 text-center text-sm text-[#8A8478]">
        Sahulat · Trusted services, right at your doorstep.
      </footer>
    </div>
  );
}

function AuthShell({ title, subtitle, onBack, children }) {
  return (
    <div
      className="min-h-screen bg-[#F7F4EE] text-[#1F1D1A] antialiased"
      style={{ fontFamily: "'Manrope', system-ui, sans-serif" }}
    >
      <Fonts />
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-12">
        <Wordmark center />
        <div className={`${card} mt-10 p-8`}>
          <button
            onClick={onBack}
            className="text-sm font-medium text-[#6F6A60] hover:text-[#1E2A4A]"
          >
            Back
          </button>
          <h1
            className="mt-4 text-2xl font-semibold tracking-tight"
            style={serif}
          >
            {title}
          </h1>
          <p className="mt-1 text-sm text-[#6F6A60]">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input {...props} className={inputCls} />
    </label>
  );
}

function Login({ notice, onBack, onRegister, onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      if (!data.token || !data.user) throw new Error("Login failed");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onSuccess(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Login to your Sahulat account."
      onBack={onBack}
    >
      <form onSubmit={submit} className="mt-6 space-y-4">
        {notice && (
          <p className="rounded-xl bg-[#EEF3EC] px-3.5 py-2.5 text-sm text-[#3F6B45]">
            {notice}
          </p>
        )}
        <Field
          label="Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <Field
          label="Password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
        />
        {error && (
          <p
            className="rounded-xl bg-[#F8EEEA] px-3.5 py-2.5 text-sm text-[#8A3B2A]"
            role="alert"
          >
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className={`${btnPrimary} w-full disabled:opacity-60`}
        >
          {loading ? "Signing in..." : "Login"}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-[#6F6A60]">
        New to Sahulat?{" "}
        <button
          onClick={onRegister}
          className="font-semibold text-[#1E2A4A] hover:underline"
        >
          Create an account
        </button>
      </p>
    </AuthShell>
  );
}

function Register({ onBack, onLogin, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    area: "",
    role: "customer",
    inviteCode: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload = {
        ...form,
        role:
          form.role.charAt(0).toUpperCase() + form.role.slice(1).toLowerCase(),
      };

      await api("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      onSuccess();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join Sahulat in a minute."
      onBack={onBack}
    >
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div
          className="inline-flex w-full rounded-xl border border-[#E0D9CB] bg-white p-1"
          role="tablist"
          aria-label="Account type"
        >
          {["customer", "provider", "admin"].map((r) => (
            <button
              type="button"
              key={r}
              role="tab"
              aria-selected={form.role === r}
              onClick={() => setForm({ ...form, role: r })}
              className={`flex-1 rounded-lg px-3 py-1.5 text-sm font-semibold capitalize transition ${form.role === r ? "bg-[#1E2A4A] text-white" : "text-[#4A463E] hover:bg-[#F5F1E9]"}`}
            >
              {r}
            </button>
          ))}
        </div>
        <Field
          label="Full name"
          required
          value={form.name}
          onChange={set("name")}
          placeholder="Your name"
        />
        <Field
          label="Email"
          type="email"
          required
          value={form.email}
          onChange={set("email")}
          placeholder="you@example.com"
        />
        <Field
          label="Password"
          type="password"
          required
          value={form.password}
          onChange={set("password")}
          placeholder="Choose a password"
        />
        <Field
          label="Phone"
          required
          value={form.phone}
          onChange={set("phone")}
          placeholder="03XX XXXXXXX"
        />
        <Field
          label="Area"
          required
          value={form.area}
          onChange={set("area")}
          placeholder="e.g. DHA"
        />
        {form.role === "admin" && (
          <Field
            label="Admin invite code"
            required
            value={form.inviteCode}
            onChange={set("inviteCode")}
            placeholder="Invite code"
          />
        )}
        {error && (
          <p
            className="rounded-xl bg-[#F8EEEA] px-3.5 py-2.5 text-sm text-[#8A3B2A]"
            role="alert"
          >
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className={`${btnPrimary} w-full disabled:opacity-60`}
        >
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-[#6F6A60]">
        Already have an account?{" "}
        <button
          onClick={onLogin}
          className="font-semibold text-[#1E2A4A] hover:underline"
        >
          Login
        </button>
      </p>
    </AuthShell>
  );
}
export default function Page() {
  const [ready, setReady] = useState(false);
  const [screen, setScreen] = useState("landing");
  const [notice, setNotice] = useState("");
  const [user, setUser] = useState(null);
  const [nav, setNav] = useState("Dashboard");
  const [bookings, setBookings] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [connected, setConnected] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [service, setService] = useState(null);
  const [error, setError] = useState("");
  const [providers, setProviders] = useState([]);
  const [providerError, setProviderError] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [addMoneyOpen, setAddMoneyOpen] = useState(false);
  const [addMoneyAmount, setAddMoneyAmount] = useState("");
  const [transactionsOpen, setTransactionsOpen] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [theme, setTheme] = useState("light");
  const [serviceSearch, setServiceSearch] = useState("");

  const handleAddMoney = async () => {
    const amount = Number(addMoneyAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      setNotice("Enter a valid amount");
      return;
    }

    try {
      const data = await api("/api/auth/wallet/add", {
        method: "POST",
        body: JSON.stringify({ amount }),
      });

      const updatedUser = {
        ...user,
        walletBalance: data.walletBalance,
      };

      setUser(updatedUser);
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setAddMoneyAmount("");
      setAddMoneyOpen(false);
      setNotice(`PKR ${amount.toLocaleString()} added successfully`);
    } catch (err) {
      setNotice(err.message);
    }
  };

  const handleViewTransactions = async () => {
    try {
      const data = await api("/api/transactions");
      setTransactions(data.transactions || []);
      setTransactionsOpen(true);
    } catch (err) {
      setNotice(err.message);
    }
  };

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("user"));
      if (localStorage.getItem("token") && saved) {
        setUser(saved);
        setScreen("dashboard");
      }
    } catch (err) {
      localStorage.removeItem("user");
    }
    setReady(true);
  }, []);

  const loadBookings = async () => {
    try {
      setBookings(listFrom(await api("/api/bookings"), "bookings"));
    } catch (err) {
      setError(err.message);
    }
  };

  const loadNotifications = async () => {
    try {
      const data = await api("/api/notifications");
      const list = listFrom(data, "notifications");
      setNotifications(list);
      setUnreadCount(data.unreadCount ?? list.filter(isUnread).length);
    } catch (err) {
      console.error("Notifications error:", err);
    }
  };

  const loadProviders = async () => {
    try {
      setProviders(listFrom(await api("/api/providers"), "providers"));
      setProviderError("");
    } catch (err) {
      setProviderError(`Could not load provider applications: ${err.message}`);
    }
  };

  const refreshAll = () => {
    loadBookings();
    loadNotifications();

    if (String(user?.role).toLowerCase() === "admin" || nav === "Providers") {
      loadProviders();
    }
  };

  const decideProvider = async (id, action) => {
    try {
      await api(`/api/providers/${id}/${action}`, { method: "PATCH" });
    } catch (err) {
      setError(err.message);
    }
    loadProviders();
  };

  useEffect(() => {
    if (screen !== "dashboard") return;

    const token = localStorage.getItem("token");
    if (!token) return;

    refreshAll();

    const socket = io("https://final-heckaton-production.up.railway.app", {
      auth: { token },
    });

    socket.on("connect", () => {
      console.log("Socket connected:", socket.id);
      setConnected(true);
    });

    socket.on("disconnect", () => {
      console.log("Socket disconnected");
      setConnected(false);
    });

    socket.on("bookingStatusUpdated", (data) => {
      setBookings((prev) =>
        prev.map((b) =>
          idOf(b) === (data.bookingId || data._id)
            ? { ...b, status: data.status }
            : b,
        ),
      );

      refreshAll();
    });

    return () => socket.disconnect();
  }, [screen]);

  const updateStatus = async (id, status) => {
    setBookings((prev) =>
      prev.map((b) => (idOf(b) === id ? { ...b, status } : b)),
    );

    try {
      await api(`/api/bookings/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
    } catch (err) {
      setError(err.message);
    }

    refreshAll();
  };

  const markRead = async (id) => {
    try {
      await api(`/api/notifications/${id}/read`, {
        method: "PATCH",
      });
    } catch (err) {
      setError(err.message);
    }

    loadNotifications();
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setBookings([]);
    setNotifications([]);
    setUnreadCount(0);
    setConnected(false);
    setNav("Dashboard");
    setMenuOpen(false);
    setError("");
    setScreen("landing");
  };

  if (!ready) {
    return <div className="min-h-screen bg-[#F7F4EE]" />;
  }

  if (screen === "landing") {
    return (
      <Landing
        onStart={() => setScreen("register")}
        onLogin={() => {
          setNotice("");
          setScreen("login");
        }}
      />
    );
  }

  if (screen === "register") {
    return (
      <Register
        onBack={() => setScreen("landing")}
        onLogin={() => {
          setNotice("");
          setScreen("login");
        }}
        onSuccess={() => {
          setNotice("Account created. Please log in.");
          setScreen("login");
        }}
      />
    );
  }
  if (screen === "login") {
    return (
      <Login
        notice={notice}
        onBack={() => setScreen("landing")}
        onRegister={() => setScreen("register")}
        onSuccess={(u) => {
          setUser(u);
          setNav("Dashboard");
          setScreen("dashboard");
        }}
      />
    );
  }

  const role = String(user.role || "").toLowerCase();
  const firstName = (user.name || "there").split(" ")[0];
  const initials = (user.name || "U")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const renderPage = () => {
    if (nav === "Explore Services") {
      return (
        <ServiceGrid onPick={role === "customer" ? setService : undefined} />
      );
    }


if (nav === "My Bookings") {
  return (
    <div className="space-y-4">
      {bookings.length === 0 && (
        <div className={`${card} p-6 text-sm text-[#6F6A60]`}>
          No bookings yet.
        </div>
      )}

      {bookings.map((b) => (
        <BookingCard
          key={idOf(b)}
          b={b}
          onReceipt={setReceipt}
          theme={theme}
        />
      ))}
    </div>
  );
}


    if (nav === "Wallet") {
      return (
        <div className="max-w-md">
          <WalletCard
            balance={user?.walletBalance || 0}
            onAddMoney={() => setAddMoneyOpen(true)}
            onViewTransactions={handleViewTransactions}
          />
        </div>
      );
    }

    if (nav === "Providers") {
      const verifiedProviders = providers.filter(
        (p) =>
          String(p.status).toLowerCase() === "verified" || p.verified === true,
      );

      return (
        <div className="space-y-4">
          <div>
            <h2
              className="text-2xl font-semibold tracking-tight text-[#1F1D1A]"
              style={serif}
            >
              Verified Providers
            </h2>

            <p className="mt-1 text-sm text-[#6F6A60]">
              Trusted service providers available on Sahulat.
            </p>
          </div>

          {verifiedProviders.length === 0 ? (
            <div className={`${card} p-6 text-sm text-[#6F6A60]`}>
              No verified providers available yet.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {verifiedProviders.map((provider) => (
                <div key={idOf(provider)} className={`${card} p-6`}>
                  <p
                    className="text-lg font-semibold text-[#1F1D1A]"
                    style={serif}
                  >
                    {provider.name || provider.user?.name || "Provider"}
                  </p>

                  <p className="mt-2 text-sm text-[#6F6A60]">
                    {provider.service || "Service provider"}
                  </p>

                  <p className="mt-1 text-xs text-[#8A8478]">
                    {provider.area || "Area not specified"}
                  </p>

                  <span className="mt-4 inline-flex rounded-full bg-[#EAF3EC] px-3 py-1 text-xs font-medium text-[#3F7A55]">
                    Verified
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    if (nav === "Notifications") {
      return (
        <div className="space-y-3">
          {notifications.length === 0 && (
            <div className={`${card} p-6 text-sm text-[#6F6A60]`}>
              No notifications yet.
            </div>
          )}

          {notifications.map((n) => (
            <NotificationRow key={idOf(n)} n={n} onRead={markRead} />
          ))}
        </div>
      );
    }

    if (nav === "Help & Support") {
      return <HelpPage />;
    }

    if (nav === "Settings") {
  return (
    <SettingsPage
      user={user}
      onLogout={logout}
      theme={theme}
      setTheme={setTheme}
    />
  );
}

    if (role === "provider") {
      return (
        <ProviderView bookings={bookings} onStatus={updateStatus} user={user} />
      );
    }

    if (role === "admin") {
      return (
        <AdminView
          bookings={bookings}
          providers={providers}
          providerError={providerError}
          onProvider={decideProvider}
        />
      );
    }

    return (
      <CustomerView
        bookings={bookings}
        notifications={notifications}
        connected={connected}
        onNav={setNav}
        onPick={setService}
        user={user}
        onAddMoney={() => setAddMoneyOpen(true)}
        onViewTransactions={handleViewTransactions}
      />
    );
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-white px-4 py-6">
      <div className="flex items-center justify-between px-3">
        <div>
          <p
            className="text-xl font-semibold tracking-[0.18em] text-[#1E2A4A]"
            style={serif}
          >
            SAHULAT
          </p>

          <p className="mt-1 text-[11px] leading-snug text-[#8A8478]">
            Trusted services, right at your doorstep.
          </p>
        </div>

        <button
          className="lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <Icon name="close" />
        </button>
      </div>

      <nav className="mt-10 flex-1 space-y-1">
        {NAV.map(([label, icon]) => {
          const active = nav === label;

          return (
            <button
              key={label}
              onClick={() => {
                setNav(label);
                setMenuOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-[#1E2A4A] text-white shadow-[0_8px_18px_-10px_rgba(30,42,74,0.7)]"
                  : "text-[#4A463E] hover:bg-[#F5F1E9]"
              }`}
            >
              <Icon name={icon} className="h-[18px] w-[18px]" />

              <span className="flex-1 text-left">{label}</span>

              {label === "Notifications" && unreadCount > 0 && (
                <span
                  className={`rounded-full px-1.5 text-[11px] ${
                    active ? "bg-white/20" : "bg-[#F3E9D2] text-[#8A6A2F]"
                  }`}
                >
                  {unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="space-y-2">
        <div className="flex items-center gap-3 rounded-xl border border-[#E7E1D6] bg-[#FAF8F4] p-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E2A4A] text-sm font-semibold text-white">
            {initials}
          </span>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{user.name}</p>
            <p className="text-xs capitalize text-[#8A8478]">{role}</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[#4A463E] transition hover:bg-[#F5F1E9]"
        >
          <Icon name="logout" className="h-[18px] w-[18px]" />
          Logout
        </button>
      </div>
    </div>
  );

 return (
  <div
    className={`dark-theme min-h-screen antialiased ${
      theme === "dark"
        ? "bg-[#08070C] text-[#F3EEF8]"
        : "bg-[#F7F4EE] text-[#1F1D1A]"
    }`}
    style={{
      fontFamily: "'Manrope', system-ui, sans-serif",
    }}
  >
    <Fonts />

    <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-[#E7E1D6] lg:block">
      {sidebar}
    </aside>

    {menuOpen && (
      <div className="fixed inset-0 z-40 lg:hidden">
        <div
          className="absolute inset-0 bg-[#1F1D1A]/40"
          onClick={() => setMenuOpen(false)}
        />

        <aside className="relative h-full w-72 shadow-xl">{sidebar}</aside>
      </div>
    )}

    <div className="lg:pl-72">
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur ${
          theme === "dark"
            ? "border-[#2A2035] bg-[#0B0910]/95"
            : "border-[#E7E1D6] bg-[#F7F4EE]/95"
        }`}
      >
       <div className="mx-auto flex max-w-[1280px] items-center gap-4 px-5 py-4 sm:px-8">
          <button
            className="lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Icon name="menu" />
          </button>

          <div className="min-w-0 flex-1">
            <h1
              className="text-xl font-semibold tracking-tight sm:text-2xl"
              style={serif}
            >
              {greeting}, {firstName}
            </h1>

            <p className="mt-0.5 hidden text-sm text-[#6F6A60] sm:block">
              Here&apos;s what&apos;s happening with your services today.
            </p>
          </div>

          <div className="relative hidden w-64 md:block">
  <Icon
    name="search"
    className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8A8478]"
  />

  <input
    value={serviceSearch}
    onChange={(e) => setServiceSearch(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Enter" && serviceSearch.trim()) {
        setNav("Explore Services");
        setServiceSearch("");
      }
    }}
    placeholder="Search services..."
    className="w-full rounded-xl border border-[#E0D9CB] bg-white py-2.5 pl-9 pr-3 text-sm placeholder:text-[#A39C8D] focus:border-[#1E2A4A] focus:outline-none"
  />

  {serviceSearch.trim() && (
    <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-[#E0D9CB] bg-white shadow-lg">
      {SERVICES.filter((s) =>
        s.name.toLowerCase().includes(serviceSearch.toLowerCase())
      ).map((s) => (
        <button
          key={s.name}
          onClick={() => {
            setNav("Explore Services");
            setServiceSearch("");
          }}
          className="flex w-full items-center px-4 py-3 text-left text-sm text-[#1F1D1A] transition hover:bg-[#F3EEE3]"
        >
          {s.name}
        </button>
      ))}

      {SERVICES.filter((s) =>
        s.name.toLowerCase().includes(serviceSearch.toLowerCase())
      ).length === 0 && (
        <p className="px-4 py-3 text-sm text-[#8A8478]">
          No service found
        </p>
      )}
    </div>
  )}
</div>

          <button
            onClick={() => setNav("Notifications")}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#E0D9CB] bg-white transition hover:bg-[#F5F1E9]"
            aria-label="Notifications"
          >
            <Icon name="bell" className="h-[18px] w-[18px]" />

            {unreadCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B8975A] px-1 text-[11px] font-semibold text-white">
                {unreadCount}
              </span>
            )}
          </button>

          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E2A4A] text-sm font-semibold text-white">
            {initials}
          </span>
        </div>
      </header>

     <main
  className={`mx-auto max-w-7xl px-5 sm:px-8 ${
    theme === "dark" ? "pt-3 pb-5" : "py-8"
  }`}
>
        {error && (
          <div
            className="mb-6 flex items-center justify-between gap-4 rounded-xl bg-[#F8EEEA] px-4 py-3 text-sm text-[#8A3B2A]"
            role="alert"
          >
            <span>{error}</span>

            <button onClick={() => setError("")} className="font-semibold">
              Dismiss
            </button>
          </div>
        )}

        {renderPage()}
      </main>
    </div>

    {receipt && (
      <ReceiptModal
        b={receipt}
        onClose={() => setReceipt(null)}
      />
    )}

    {service && (
      <BookingModal
        service={service}
        user={user}
        onClose={() => setService(null)}
        onBooked={refreshAll}
        onViewBookings={() => {
          setService(null);
          setNav("My Bookings");
        }}
      />
    )}

      {addMoneyOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/35 px-4 backdrop-blur-sm">
        <div
          className={`w-full max-w-md rounded-3xl border p-6 shadow-[0_20px_60px_rgba(31,29,26,0.18)] sm:p-8 ${
            theme === "dark"
              ? "border-[#2B2238] bg-[#121019] shadow-black/50"
              : "border-[#E7E1D6] bg-[#FAF8F3]"
          }`}
        >
          <div className="mb-6">
            <p
              className={`text-sm font-medium ${
                theme === "dark" ? "text-[#B9AFC7]" : "text-[#6F6A60]"
              }`}
            >
              Sahulat Wallet
            </p>

            <h2
              className={`mt-2 text-2xl font-semibold tracking-tight ${
                theme === "dark" ? "text-[#F3EEF8]" : "text-[#1F1D1A]"
              }`}
              style={serif}
            >
              Add Money
            </h2>

            <p
              className={`mt-1 text-sm ${
                theme === "dark" ? "text-[#968AA3]" : "text-[#6F6A60]"
              }`}
            >
              Enter the amount you want to add to your wallet.
            </p>
          </div>

          <div>
            <label
              className={`mb-2 block text-sm font-medium ${
                theme === "dark" ? "text-[#DDD5E7]" : "text-[#3F3A33]"
              }`}
            >
              Amount
            </label>

            <div
              className={`flex items-center rounded-2xl border px-4 ${
                theme === "dark"
                  ? "border-[#2B2238] bg-[#0F0D14]"
                  : "border-[#DCD5C8] bg-white"
              }`}
            >
              <span
                className={`text-sm font-medium ${
                  theme === "dark" ? "text-[#B9AFC7]" : "text-[#6F6A60]"
                }`}
              >
                PKR
              </span>

              <input
                type="number"
                min="1"
                value={addMoneyAmount}
                onChange={(e) => setAddMoneyAmount(e.target.value)}
                placeholder="Enter amount"
                className={`w-full bg-transparent px-3 py-4 text-sm outline-none ${
                  theme === "dark"
                    ? "text-[#F3EEF8] placeholder:text-[#71677D]"
                    : "text-[#1F1D1A] placeholder:text-[#A49D91]"
                }`}
                autoFocus
              />
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => {
                setAddMoneyAmount("");
                setAddMoneyOpen(false);
              }}
              className={`${btnGhost} flex-1`}
            >
              Cancel
            </button>

            <button
              onClick={handleAddMoney}
              className={`${btnPrimary} flex-1`}
            >
              Add Money
            </button>
          </div>
        </div>
      </div>
    )}

    {transactionsOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1D1A]/35 px-4 backdrop-blur-sm">
        <div
          className={`w-full max-w-lg rounded-3xl border p-6 shadow-[0_20px_60px_rgba(31,29,26,0.18)] sm:p-8 ${
            theme === "dark"
              ? "border-[#2B2238] bg-[#121019] shadow-black/50"
              : "border-[#E7E1D6] bg-[#FAF8F3]"
          }`}
        >
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p
                className={`text-sm font-medium ${
                  theme === "dark" ? "text-[#B9AFC7]" : "text-[#6F6A60]"
                }`}
              >
                Sahulat Wallet
              </p>

              <h2
                className={`mt-2 text-2xl font-semibold tracking-tight ${
                  theme === "dark" ? "text-[#F3EEF8]" : "text-[#1F1D1A]"
                }`}
                style={serif}
              >
                Transactions
              </h2>
            </div>

            <button
              onClick={() => setTransactionsOpen(false)}
              className={`rounded-xl px-3 py-2 text-sm font-medium ${
                theme === "dark"
                  ? "text-[#B9AFC7] hover:bg-[#1B1525]"
                  : "text-[#6F6A60] hover:bg-[#F1EDE4]"
              }`}
            >
              Close
            </button>
          </div>

          <div className="max-h-[420px] space-y-3 overflow-y-auto">
            {transactions.length === 0 ? (
              <div
                className={`rounded-2xl border p-5 text-sm ${
                  theme === "dark"
                    ? "border-[#2B2238] bg-[#0F0D14] text-[#B9AFC7]"
                    : "border-[#E7E1D6] bg-white text-[#6F6A60]"
                }`}
              >
                No transactions yet.
              </div>
            ) : (
              transactions.map((transaction) => (
                <div
                  key={transaction._id}
                  className={`flex items-center justify-between rounded-2xl border p-4 ${
                    theme === "dark"
                      ? "border-[#2B2238] bg-[#0F0D14]"
                      : "border-[#E7E1D6] bg-white"
                  }`}
                >
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        theme === "dark"
                          ? "text-[#F3EEF8]"
                          : "text-[#1F1D1A]"
                      }`}
                    >
                      {transaction.description}
                    </p>

                    <p
                      className={`mt-1 text-xs ${
                        theme === "dark"
                          ? "text-[#968AA3]"
                          : "text-[#8A8478]"
                      }`}
                    >
                      {new Date(
                        transaction.createdAt
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <p
                    className={`text-sm font-semibold ${
                      transaction.type === "Credit"
                        ? theme === "dark"
                          ? "text-[#8ED6A5]"
                          : "text-[#3F7A55]"
                        : theme === "dark"
                          ? "text-[#F08D7B]"
                          : "text-[#A34A3A]"
                    }`}
                  >
                    {transaction.type === "Credit" ? "+" : "-"} PKR{" "}
                    {Number(transaction.amount).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    )}

{theme === "dark" && (
  <style jsx global>{`
    body {
      background: #08070c !important;
    }

    .dark-theme {
      min-height: 100vh;
      background:
        radial-gradient(
          circle at 88% 5%,
          rgba(124, 92, 252, 0.22),
          transparent 30%
        ),
        radial-gradient(
          circle at 15% 100%,
          rgba(168, 139, 250, 0.12),
          transparent 32%
        ),
        #08070c !important;
      color: #f5f1fa !important;
    }

    .dark-theme::before {
      content: "";
      position: fixed;
      top: -180px;
      right: -150px;
      width: 500px;
      height: 400px;
      border-radius: 9999px;
      background: radial-gradient(
        circle,
        rgba(168, 139, 250, 0.16),
        rgba(124, 92, 252, 0.06) 45%,
        transparent 72%
      );
      pointer-events: none;
      z-index: 0;
    }

  .dark-theme::before {
  z-index: 0;
}
  


    .dark-theme .dark-card,
    .dark-theme [class~="bg-white"] {
      background: #121019 !important;
      border-color: #2b2238 !important;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.28) !important;
    }

    .dark-theme .dark-card .text-\[\#1F1D1A\],
    .dark-theme [class~="text-[#1F1D1A]"] {
      color: #f5f1fa !important;
    }

    .dark-theme .dark-card .text-\[\#6F6A60\],
    .dark-theme [class~="text-[#6F6A60]"] {
      color: #d0c9d8 !important;
    }

    .dark-theme .dark-card .text-\[\#8A8478\],
    .dark-theme [class~="text-[#8A8478]"] {
      color: #b8afc2 !important;
    }

    .dark-theme [class~="text-[#3F3A33]"] {
      color: #e5dfea !important;
    }

    .dark-theme [class~="text-[#1E2A4A]"] {
      color: #c0a8ff !important;
    }

    .dark-theme [class~="bg-[#1E2A4A]"] {
      background: linear-gradient(
        135deg,
        #5b47a1,
        #4f3d7d
      ) !important;
    }

    .dark-theme [class~="bg-[#F5F1E9]"],
    .dark-theme [class~="bg-[#F1EDE4]"] {
      background: #1b1525 !important;
    }

    .dark-theme input,
    .dark-theme textarea,
    .dark-theme select {
      background: #121019 !important;
      color: #f5f1fa !important;
      border-color: #2b2238 !important;
    }

    .dark-theme input::placeholder,
    .dark-theme textarea::placeholder {
      color: #82788f !important;
    }

    .dark-theme header {
      background: rgba(11, 9, 16, 0.95) !important;
      border-color: #2a2035 !important;
    }

    .dark-theme aside {
      border-color: #2a2035 !important;
    }

    .dark-theme [class~="bg-[#EAF3EC]"] {
      background: #17291f !important;
    }

    .dark-theme [class~="text-[#3F7A55]"] {
      color: #9be3b0 !important;
    }

    .dark-theme [class~="bg-[#F8EEEA]"] {
      background: #2a171b !important;
    }

    .dark-theme [class~="text-[#A34A3A]"],
    .dark-theme [class~="text-[#8A3B2A]"] {
      color: #ff9b8b !important;
    }

.dark-theme aside [class~="text-[#4A463E]"] {
  color: #eee8f4 !important;
}

.dark-theme aside [class~="text-[#8A8478]"] {
  color: #c9c0d2 !important;
}

.dark-theme aside p {
  color: #eee8f4 !important;
}

.dark-theme aside p.text-xs {
  color: #c9c0d2 !important;
}

.dark-theme aside .border-\[\#E7E1D6\] {
  border-color: #2b2238 !important;
}

.dark-theme aside [class~="bg-[#FAF8F4]"] {
  background: #080315 !important;

}

.dark-theme [class~="bg-[#FAF8F4]"] {
  background: #281b3cba !important;
}
.dark-theme aside button:hover,
.dark-theme aside a:hover {
  color: #1E2A4A !important;
}

  `}</style>
)}

  </div>
);
}

