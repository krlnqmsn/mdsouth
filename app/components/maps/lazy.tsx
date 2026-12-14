"use client";
import dynamic from "next/dynamic";
export const ContactMap = dynamic(() => import("./ContactMap"), {
  ssr: false,
  loading: () => <p className="rb-map__loading">Loading map…</p>,
});

export const DeliveryMap = dynamic(() => import("./DeliveryMap"), {
  ssr: false,
  loading: () => <p className="rb-map__loading">Loading map…</p>,
});
