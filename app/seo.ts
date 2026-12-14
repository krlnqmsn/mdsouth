import type { Metadata } from "next";
import { CONTACT, FAQS } from "./data";

/**
 * Public site URL. Set NEXT_PUBLIC_SITE_URL in production (no trailing slash),
 * e.g. https://mdsouthmotorental.com — it drives canonical, Open Graph and
 * sitemap.xml URLs.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/+$/, "");

export const SITE_NAME = "M&D South MotoRental";

const DESCRIPTION =
  "Rent a motorcycle or scooter in Las Piñas with M&D South MotoRental. Honda Click, PCX, Yamaha Aerox and more, with helmets included and daily, weekly and monthly rates. Serving Las Piñas, Parañaque, Muntinlupa, Bacoor, Imus and nearby Cavite.";

const OG_IMAGE = "/m&dSouth/aboutUs.jpg";

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Motorcycle & Scooter Rental in Las Piñas | M&D South MotoRental",
    template: "%s | M&D South MotoRental",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "motorcycle rental Las Piñas",
    "scooter rental Las Piñas",
    "motorbike rental Las Piñas",
    "motorcycle rental Metro Manila",
    "scooter rental Parañaque",
    "motorcycle rental Muntinlupa",
    "scooter rental Cavite",
    "motorcycle rental Bacoor",
    "motorcycle rental Imus",
    "rent a motorcycle Las Piñas",
    "rent a scooter Metro Manila",
    "Honda Click rental",
    "Yamaha Aerox rental",
    "M&D South MotoRental",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Motorcycle rental",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "/",
    siteName: SITE_NAME,
    title: "Motorcycle & Scooter Rental in Las Piñas | M&D South MotoRental",
    description: DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: 896,
        height: 1200,
        alt: "M&D South MotoRental scooters available for rent in Las Piñas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Motorcycle & Scooter Rental in Las Piñas | M&D South MotoRental",
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// Pickup location coordinates, kept in sync with ContactMap.tsx (SHOP).
const GEO = {
  latitude: 14.47709814876531,
  longitude: 120.97684602701192,
};

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRental",
      "@id": `${SITE_URL}/#business`,
      name: SITE_NAME,
      alternateName: "M&D South Motorental",
      url: SITE_URL,
      description: DESCRIPTION,
      image: [`${SITE_URL}${OG_IMAGE}`, `${SITE_URL}/m&dSouth/inclusion.jpg`],
      logo: `${SITE_URL}${OG_IMAGE}`,
      telephone: CONTACT.tel,
      email: CONTACT.email,
      priceRange: "\u20B1",
      currenciesAccepted: "PHP",
      paymentAccepted: "Cash, GCash, Maya, Bank Transfer",
      address: {
        "@type": "PostalAddress",
        streetAddress: "250 Samson Compound, Visda Apartment",
        addressLocality: "Las Piñas",
        addressRegion: "Metro Manila",
        postalCode: "1740",
        addressCountry: "PH",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: GEO.latitude,
        longitude: GEO.longitude,
      },
      hasMap: `https://www.google.com/maps/search/?api=1&query=${GEO.latitude},${GEO.longitude}`,
      areaServed: [
        { "@type": "City", name: "Las Piñas" },
        { "@type": "City", name: "Parañaque" },
        { "@type": "City", name: "Muntinlupa" },
        { "@type": "City", name: "Bacoor" },
        { "@type": "City", name: "Imus" },
        { "@type": "AdministrativeArea", name: "Metro Manila" },
        { "@type": "AdministrativeArea", name: "Cavite" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "07:00",
          closes: "22:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday"],
          opens: "05:00",
          closes: "23:59",
        },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: CONTACT.tel,
        contactType: "reservations",
        areaServed: "PH",
        availableLanguage: ["English", "Filipino"],
      },
      sameAs: [CONTACT.facebook, CONTACT.whatsapp],
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Motorcycle and scooter rental",
            description:
              "Rent automatic scooters, underbones and big bikes by the day, week or month. Helmets included for rider and backride.",
          },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "en-PH",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};
