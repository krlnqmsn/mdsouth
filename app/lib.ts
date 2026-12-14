export const peso = (n: number): string => `₱${n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;

export const todayISO = (): string => {
  const d = new Date();
  const month = `${d.getMonth() + 1}`.padStart(2, "0");
  const day = `${d.getDate()}`.padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};

export const fmtDate = (iso: string): string => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-PH", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
};

export const fmtTime = (value: string): string => {
  const [h, m] = value.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return value;
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${`${m}`.padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

export const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const FIELD_IDS: Record<string, string> = {
  name: "rb-f-name",
  email: "rb-f-email",
  phone: "rb-f-phone",
  bike: "rb-f-bike",
  pickupDate: "rb-f-pick",
  pickupTime: "rb-f-pick",
  address: "rb-f-addr",
  message: "rb-f-msg",
};
