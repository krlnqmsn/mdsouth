"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { ChangeEvent, CSSProperties, FormEvent, ReactNode, RefObject } from "react";
import emailjs from "@emailjs/browser";
import type { DeliveryPoint } from "../components/maps/DeliveryMap";
import { Icon } from "../components/Icon";
import { ContactMap, DeliveryMap } from "../components/maps/lazy";
import { Reveal } from "../components/ui";
import { SERVICE_ID, TEMPLATE_ID, PUBLIC_KEY, CONFIGURED, MOTORCYCLES, RENTAL_PERIODS, CONTACT, INQUIRY_EMAIL } from "../data";
import type { Motorcycle, InquiryFields, Fulfillment, FormStatus } from "../data";
import { prefersReducedMotion } from "../hooks";
import { EMAIL_RE, todayISO, fmtDate, fmtTime, escapeHtml, FIELD_IDS } from "../lib";
export function Contact() {
  const [fields, setFields] = useState<InquiryFields>({
    name: "", email: "", phone: "", bike: "", period: "", destination: "", address: "", message: "",
  });
  const [pickupDate, setPickupDate] = useState<string>("");
  const [pickupTime, setPickupTime] = useState<string>("");
  const [pickOpen, setPickOpen] = useState<boolean>(false);
  const [fulfillment, setFulfillment] = useState<Fulfillment>("pickup");
  const [dropPin, setDropPin] = useState<DeliveryPoint | null>(null);
  const [geocoding, setGeocoding] = useState<boolean>(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [note, setNote] = useState<string>("");
  const [sentHeight, setSentHeight] = useState<number | null>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const delivery = fulfillment === "delivery";
  const bikeLabel = MOTORCYCLES.find((m) => m.id === fields.bike)?.name ?? "Not sure yet";

  const clearErr = (key: string): void => {
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const setField =
    (key: keyof InquiryFields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>): void => {
      const value = event.target.value;
      setFields((prev) => ({ ...prev, [key]: value }));
      clearErr(key);
      if (status === "error" || status === "sent") {
        setStatus("idle");
        setNote("");
      }
    };

  useLayoutEffect(() => {
    if (!pickOpen) return;
    const input = dateRef.current as (HTMLInputElement & { showPicker?: () => void }) | null;
    if (!input) return;
    input.min = todayISO();
    // Focus first so the native picker anchors to the input instead of the top-left corner.
    try { input.focus(); } catch { /* ignore */ }
    try {
      input.showPicker?.();
    } catch {
      input.focus();
    }
  }, [pickOpen]);

  const reverseGeocode = async (lat: number, lng: number): Promise<void> => {
    setGeocoding(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=1&lat=${lat.toFixed(6)}&lon=${lng.toFixed(6)}`,
        { headers: { Accept: "application/json" } }
      );
      if (!res.ok) throw new Error(`Reverse geocode failed: ${res.status}`);
      const data = (await res.json()) as { display_name?: string };
      const label = (data.display_name ?? "").split(",").slice(0, 5).join(",").trim();
      setFields((prev) => ({ ...prev, address: label || `${lat.toFixed(5)}, ${lng.toFixed(5)}` }));
      clearErr("address");
    } catch {
      setFields((prev) => ({ ...prev, address: `${lat.toFixed(5)}, ${lng.toFixed(5)}` }));
    } finally {
      setGeocoding(false);
    }
  };

  const onPick = (point: DeliveryPoint): void => {
    setDropPin(point);
    void reverseGeocode(point.lat, point.lng);
  };

  const validate = (): Record<string, string> => {
    const next: Record<string, string> = {};
    if (fields.name.trim().length < 2) next.name = "Enter your full name.";
    if (!EMAIL_RE.test(fields.email.trim())) next.email = "Enter a valid email, like juan@example.com.";
    if (fields.phone.replace(/\D/g, "").length < 10) next.phone = "Enter a mobile number with at least 10 digits.";
    if (!fields.bike) next.bike = "Choose a motorcycle, or pick Not sure yet.";
    if (!pickupDate) next.pickupDate = "Pick a pickup date.";
    else if (pickupDate < todayISO()) next.pickupDate = "The pickup date cannot be in the past.";
    if (!pickupTime) next.pickupTime = "Pick a pickup time.";
    if (delivery && fields.address.trim().length < 8) next.address = "Add the delivery address, or tap the map to drop a pin.";
    return next;
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) return;

    const next = validate();
    setErrors(next);
    const keys = Object.keys(next);
    if (keys.length > 0) {
      setStatus("error");
      setNote("Please fix the highlighted fields before sending.");
      if (next.pickupDate || next.pickupTime) setPickOpen(true);
      const target = document.getElementById(FIELD_IDS[keys[0]]);
      if (target) {
        target.scrollIntoView({ block: "center", behavior: prefersReducedMotion() ? "auto" : "smooth" });
        target.focus({ preventScroll: true });
      }
      return;
    }

    if (!CONFIGURED) {
      setStatus("error");
      setNote(`The form isn't configured — add NEXT_PUBLIC_PUBLIC_ID, NEXT_PUBLIC_SERVICE_ID and NEXT_PUBLIC_TEMPLATE_ID. Meanwhile, email me at ${CONTACT.email}.`);
      return;
    }

    setStatus("sending");
    setNote("");

    const inquiryParams = new URLSearchParams();
    inquiryParams.set("name", fields.name.trim());
    inquiryParams.set("email", fields.email.trim());
    inquiryParams.set("phone", fields.phone.trim());
    inquiryParams.set("bike", bikeLabel);
    if (pickupDate) inquiryParams.set("pickupDate", pickupDate);
    if (pickupTime) inquiryParams.set("pickupTime", pickupTime);
    inquiryParams.set("period", fields.period.trim());
    inquiryParams.set("handover", delivery ? "Delivery" : "Self pickup at the shop");
    if (delivery) {
      inquiryParams.set("address", fields.address.trim());
      if (dropPin) {
        inquiryParams.set("lat", dropPin.lat.toFixed(6));
        inquiryParams.set("lng", dropPin.lng.toFixed(6));
      }
    }
    inquiryParams.set("destination", fields.destination.trim());
    inquiryParams.set("message", fields.message.trim());
    const viewLink = `https://preview-motor-rental.vercel.app/guest/m&dSouthInquiry?${inquiryParams.toString()}`;

    const pinned = dropPin ? `${dropPin.lat.toFixed(5)}, ${dropPin.lng.toFixed(5)}` : "";

    /* Grouped so the notification reads as bold-labelled bullets instead of a table. */
    const sections: { title: string; items?: [string, string][]; note?: string }[] = [
      {
        title: "Customer Information",
        items: [
          ["Name", fields.name.trim()],
          ["Email", fields.email.trim()],
          ["Phone", fields.phone.trim()],
        ],
      },
      {
        title: "Rental Details",
        items: [
          ["Motorcycle", bikeLabel],
          ["Pickup Date", pickupDate ? fmtDate(pickupDate) : "-"],
          ["Pickup Time", pickupTime ? fmtTime(pickupTime) : "-"],
          ["Rental Period", fields.period.trim() || "-"],
          ["Destination", fields.destination.trim() || "-"],
        ],
      },
      {
        title: "Pickup & Delivery Information",
        items: delivery
          ? [
              ["Handover Method", "Delivery"],
              ["Delivery Address", fields.address.trim() || "-"],
              ...(pinned ? [["Pinned Location", pinned] as [string, string]] : []),
            ]
          : [["Handover Method", "Self pickup at the shop"]],
      },
      { title: "Additional Message", note: fields.message.trim() || "-" },
    ];

    const sectionHtml = sections
      .map((s) => {
        const heading = `<h2 style="margin:22px 0 8px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#8F0205;">${escapeHtml(s.title)}</h2>`;
        const list = s.items?.length
          ? `<ul style="margin:0;padding:0 0 0 18px;font-size:14px;line-height:1.6;">${s.items
              .map(([label, value]) => `<li style="margin:0 0 6px;"><b>${escapeHtml(label)}:</b> ${escapeHtml(value).replace(/\n/g, "<br/>")}</li>`)
              .join("")}</ul>`
          : "";
        const note = s.note
          ? `<p style="margin:0;padding:10px 12px;border-left:3px solid #C40306;background:#F7F2F1;font-size:14px;line-height:1.6;">${escapeHtml(s.note).replace(/\n/g, "<br/>")}</p>`
          : "";
        return heading + list + note;
      })
      .join("\n");
    const htmlMessage = `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#F7F2F1;font-family:Arial,Helvetica,sans-serif;color:#1B1212;">
<div style="max-width:620px;margin:0 auto;padding:24px;">
  <div style="background:#C40306;color:#fff;padding:16px 20px;">
    <p style="margin:0;font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.85;">New Motorcycle Rental Inquiry</p>
  </div>
  <div style="background:#fff;padding:20px;border:1px solid #E2D3D2;">
    <p style="margin:0;font-size:14px;">A customer has submitted a motorcycle rental inquiry through your website. Below are the customer's contact information, preferred motorcycle, rental schedule, and delivery details. Please review the information and contact the customer for further coordination.</p>
    ${sectionHtml}
    <p style="margin:20px 0 0;"><a href="${viewLink}" style="display:inline-block;background:#C40306;color:#fff;padding:10px 16px;text-decoration:none;font-weight:700;">View Inquiry</a></p>
    <p style="margin:10px 0 0;font-size:12px;color:#5C4B4B;word-break:break-all;">Or open: <a href="${viewLink}" style="color:#C40306;">${escapeHtml(viewLink)}</a></p>
    <p style="margin:16px 0 0;padding-top:12px;border-top:1px solid #E2D3D2;font-size:12px;color:#5C4B4B;">This is an automated notification from your motorcycle rental website. Please review the inquiry and contact the customer regarding availability and booking confirmation.</p>
  </div>
</div>
</body></html>`;

    // Plain-text fallback so the default EmailJS template ({{message}}) never shows raw HTML tags.
    const message =
      [
        "NEW MOTORCYCLE RENTAL INQUIRY",
        "",
        "A customer has submitted a motorcycle rental inquiry through your website. Below are the customer's contact information, preferred motorcycle, rental schedule, and delivery details. Please review the information and contact the customer for further coordination.",
        "",
        ...sections.flatMap((s) => [
          s.title.toUpperCase(),
          ...(s.items ?? []).map(([label, value]) => `• ${label}: ${value}`),
          ...(s.note ? [s.note] : []),
          "",
        ]),
        `View Inquiry: ${viewLink}`,
        "",
        "This is an automated notification from your motorcycle rental website. Please review the inquiry and contact the customer regarding availability and booking confirmation.",
      ].join("\n");

    try {
      await emailjs.send(
        SERVICE_ID!,
        TEMPLATE_ID!,
        {
          from_name: fields.name.trim(),
          name: fields.name.trim(),
          email: fields.email.trim(),
          reply_to: fields.email.trim(),
          to_email: INQUIRY_EMAIL,
          to_name: "M&D South MotoRental",
          subject: `New Motorcycle Rental Inquiry – ${bikeLabel}`,
          message,
          html_message: htmlMessage,
          view_link: viewLink,
          phone: fields.phone.trim(),
          bike: bikeLabel,
          pickupDateLabel: pickupDate ? fmtDate(pickupDate) : "-",
          pickupTimeLabel: pickupTime ? fmtTime(pickupTime) : "-",
          period: fields.period.trim() || "-",
          destination: fields.destination.trim() || "-",
          handover: delivery ? "Delivery" : "Self pickup at the shop",
          deliveryRows: delivery ? [{ address: fields.address.trim() || "-" }] : [],
          customerMessage: fields.message.trim() || "-",
        },
        { publicKey: PUBLIC_KEY! }
      );
      // Freeze the form's height so the card does not collapse when the fields unmount.
      if (formRef.current) setSentHeight(formRef.current.offsetHeight);
      setStatus("sent");
      setNote("Thanks — your message is on its way.");
      form.reset();
      setFields({ name: "", email: "", phone: "", bike: "", period: "", destination: "", address: "", message: "" });
      setPickupDate("");
      setPickupTime("");
      setDropPin(null);
      setErrors({});
    } catch (error) {
      const detail =
        typeof error === "object" && error !== null && "text" in error
          ? String((error as { text?: unknown }).text ?? "")
          : "";
      console.error("EmailJS send failed:", error);
      setStatus("error");
      setNote(
        detail
          ? `Couldn't send (${detail}). Please email me at ${CONTACT.email}.`
          : `Something went wrong. Please email me at ${CONTACT.email}.`
      );
    }
  };

  const pickLabel =
    pickupDate && pickupTime
      ? `${fmtDate(pickupDate)} · ${fmtTime(pickupTime)}`
      : pickupDate
        ? `${fmtDate(pickupDate)} · choose a time`
        : pickupTime
          ? `Choose a date · ${fmtTime(pickupTime)}`
          : "Select pickup date and time";

  const disabled = status === "sending";

  return (
    <section id="contact" className="rb-sec rb-dark" aria-labelledby="rb-contact-title">
      <div className="rb-wrap">
        <div className="rb-grid rb-contact">
          <Reveal className="rb-contact__info">
            <div className="rb-sh">
              <p className="rb-eyebrow"><span className="rb-eyebrow__n">09</span>Contact</p>
              <h2 id="rb-contact-title" className="rb-h2">Tell us the Motorcycle and the dates.</h2>
              <p>We reply with the rate, deposit and a pickup time. Nothing is charged online.</p>
            </div>
            <ul className="rb-info">
              <li><Icon name="pin" /><div><b>Pickup and return</b>{CONTACT.address}</div></li>
              <li><Icon name="phone" /><div><b>Call or text</b><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></div></li>
              <li><Icon name="mail" /><div><b>Email</b><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div></li>
              <li><Icon name="clock" /><div><b>Opening hours</b>{CONTACT.hours.map((h) => (<span key={h.day} style={{ display: "block" }}>{h.day}: {h.time}</span>))}</div></li>
            </ul>
            <div className="rb-map">
              <ContactMap />
            </div>
          </Reveal>
          <Reveal className="rb-form" delay={1}>
            {status === "sent" ? (
              <div
                className="rb-sent"
                role="status"
                aria-live="polite"
                style={sentHeight ? { minHeight: sentHeight } : undefined}
              >
                <span className="rb-sent__icon"><Icon name="check" size={30} /></span>
                <h3 className="rb-h3">Thank you — your inquiry was sent</h3>
                <p>Your details reached {CONTACT.email}. We reply with the rate, deposit and a pickup time. Nothing was charged online.</p>
                <button type="button" className="rb-btn rb-btn--primary" onClick={() => { setStatus("idle"); setNote(""); }}>
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby="rb-form-title" aria-busy={disabled}>
                {disabled ? (
                  <div className="rb-form__busy" role="status" aria-live="polite">
                    <span className="rb-spinner" aria-hidden="true" />
                    <p>Sending your inquiry…</p>
                  </div>
                ) : null}
                <h3 id="rb-form-title" className="rb-h3">Inquiry form</h3>
                <div className="rb-fields">
                  <div className={`rb-field ${errors.name ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-name">Full name</label>
                    <input id="rb-f-name" name="name" type="text" autoComplete="name" placeholder="Juan Dela Cruz" value={fields.name} onChange={setField("name")} disabled={disabled} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "rb-e-name" : undefined} />
                    {errors.name ? <p className="rb-err" id="rb-e-name">{errors.name}</p> : null}
                  </div>
                  <div className={`rb-field ${errors.email ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-email">Email</label>
                    <input id="rb-f-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" value={fields.email} onChange={setField("email")} disabled={disabled} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "rb-e-email" : undefined} />
                    {errors.email ? <p className="rb-err" id="rb-e-email">{errors.email}</p> : null}
                  </div>
                  <div className={`rb-field ${errors.phone ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-phone">Phone number</label>
                    <input id="rb-f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="09XX XXX XXXX" value={fields.phone} onChange={setField("phone")} disabled={disabled} required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "rb-e-phone" : undefined} />
                    {errors.phone ? <p className="rb-err" id="rb-e-phone">{errors.phone}</p> : null}
                  </div>
                  <div className={`rb-field ${errors.bike ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-bike">Preferred Motorcycle</label>
                    <select id="rb-f-bike" name="bike" value={fields.bike} onChange={setField("bike")} disabled={disabled} required aria-invalid={Boolean(errors.bike)} aria-describedby={errors.bike ? "rb-e-bike" : undefined}>
                      <option value="" disabled>Choose a Motorcycle</option>
                      {MOTORCYCLES.filter((m) => m.status !== "coming-soon").map((m) => (<option key={m.id} value={m.id}>{m.name}</option>))}
                      <option value="unsure">Not sure yet</option>
                    </select>
                    {errors.bike ? <p className="rb-err" id="rb-e-bike">{errors.bike}</p> : null}
                  </div>
                  <div className={`rb-field rb-field--full ${errors.pickupDate || errors.pickupTime ? "rb-field--err" : ""}`}>
                    <label htmlFor="rb-f-pick">Pickup date &amp; time</label>
                    <button type="button" id="rb-f-pick" className={`rb-pick ${pickupDate || pickupTime ? "rb-pick--set" : ""}`}
                      aria-expanded={pickOpen} aria-controls="rb-pick-panel" onClick={() => setPickOpen((v) => !v)} disabled={disabled}>
                      <span>{pickLabel}</span>
                      <Icon name="calendar" size={20} />
                    </button>
                    {pickOpen ? (
                      <div className="rb-pick__panel" id="rb-pick-panel">
                        <div>
                          <label htmlFor="rb-f-date">Pickup date</label>
                          <input id="rb-f-date" ref={dateRef} type="date" value={pickupDate}
                            onChange={(e) => { setPickupDate(e.target.value); clearErr("pickupDate"); }} disabled={disabled} />
                        </div>
                        <div>
                          <label htmlFor="rb-f-time">Pickup time</label>
                          <input id="rb-f-time" type="time" value={pickupTime}
                            onChange={(e) => { setPickupTime(e.target.value); clearErr("pickupTime"); }} disabled={disabled} />
                        </div>
                      </div>
                    ) : null}
                    {errors.pickupDate ? <p className="rb-err">{errors.pickupDate}</p> : null}
                    {errors.pickupTime ? <p className="rb-err">{errors.pickupTime}</p> : null}
                  </div>
                  <div className="rb-field">
                    <label htmlFor="rb-f-period">Rental period</label>
                    <select id="rb-f-period" name="period" value={fields.period} onChange={setField("period")} disabled={disabled}>
                      <option value="">Select a rental period</option>
                      {RENTAL_PERIODS.map((p) => (<option key={p} value={p}>{p}</option>))}
                    </select>
                  </div>
                  <div className="rb-field">
                    <label htmlFor="rb-f-fulfil">Pickup or delivery</label>
                    <select id="rb-f-fulfil" name="handover" value={fulfillment}
                      onChange={(e) => setFulfillment(e.target.value === "delivery" ? "delivery" : "pickup")} disabled={disabled}>
                      <option value="pickup">Pickup</option>
                      <option value="delivery">Delivery</option>
                    </select>
                  </div>
                  {delivery ? (
                    <>
                      <div className="rb-field rb-field--full">
                        <div className="rb-map rb-map--form">
                          <DeliveryMap point={dropPin} onPick={onPick} />
                        </div>
                        <p className="rb-hint">
                          {geocoding
                            ? "Looking up the pinned address…"
                            : dropPin
                              ? "Pin set. Tap the map again to move it, then edit the address below if needed."
                              : "Tap anywhere on the map to drop the delivery pin."}
                        </p>
                      </div>
                      <div className={`rb-field rb-field--full ${errors.address ? "rb-field--err" : ""}`}>
                        <label htmlFor="rb-f-addr">Delivery address</label>
                        <input id="rb-f-addr" name="address" type="text" placeholder="House or unit, street, barangay, city" value={fields.address} onChange={setField("address")} disabled={disabled}
                          aria-invalid={Boolean(errors.address)} aria-describedby={errors.address ? "rb-e-addr" : "rb-h-addr"} />
                        {errors.address
                          ? <p className="rb-err" id="rb-e-addr">{errors.address}</p>
                          : <p className="rb-hint" id="rb-h-addr">Editable. Tap the map above to drop a pin and fill this in for you.</p>}
                      </div>
                    </>
                  ) : null}
                  <div className="rb-field rb-field--full">
                    <label htmlFor="rb-f-destination">Destination</label>
                    <input id="rb-f-destination" name="destination" type="text" placeholder="e.g. Ternate, Cavite" value={fields.destination} onChange={setField("destination")} disabled={disabled} />
                  </div>
                  <div className="rb-field rb-field--full">
                    <label htmlFor="rb-f-msg">Message or question <span className="rb-optional">(optional)</span></label>
                    <textarea id="rb-f-msg" name="message" placeholder="Number of riders, license type, anything you want to ask" value={fields.message} onChange={setField("message")} disabled={disabled} rows={4} />
                  </div>
                  <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
                </div>
                {Object.keys(errors).length > 0 ? (
                  <p className="rb-form__alert" role="alert">Please fix the highlighted fields before sending.</p>
                ) : null}
                <p role="status" aria-live="polite" className="rb-hint">
                  {status === "error" && note ? `âœ• ${note}` : (status === "sending" ? "Sending…" : note)}
                </p>
                <button type="submit" className="rb-btn rb-btn--primary" disabled={disabled}>
                  {status === "sending" ? "Sending…" : "Send Inquiry"}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
