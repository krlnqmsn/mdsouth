import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_NAME } from "../../seo";

const DESCRIPTION =
  "Send your motorcycle or scooter rental inquiry to M&D South MotoRental in Las Piñas. Pick your bike, rental dates and pickup or delivery details.";

export const metadata: Metadata = {
  title: "Send an Inquiry",
  description: DESCRIPTION,
  alternates: {
    canonical: "/guest/m&dSouthInquiry",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "/guest/m&dSouthInquiry",
    siteName: SITE_NAME,
    title: `Send an Inquiry | ${SITE_NAME}`,
    description: DESCRIPTION,
    images: [
      {
        url: "/m&dSouth/aboutUs.jpg",
        width: 896,
        height: 1200,
        alt: "M&D South MotoRental scooters available for rent in Las Piñas",
      },
    ],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function InquiryLayout({ children }: { children: ReactNode }) {
  return children;
}
