"use client";
import { Icon } from "./Icon";
export function Stars({ rating }: { rating: number }) {
  return (
    <span className="rb-stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n > rating ? "rb-off" : ""}><Icon name="star" size={18} /></span>
      ))}
    </span>
  );
}
