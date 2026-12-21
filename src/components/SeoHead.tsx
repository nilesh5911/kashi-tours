import { Helmet } from "react-helmet-async";

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  includeSchema?: boolean;
}

const SITE_URL = "https://kasitours.in";
const OG_IMAGE = `${SITE_URL}/images/WhatsApp Image 2026-05-31 at 11.27.48 AM-jukebox-bg-removed.png`;

// TODO: Confirm exact street/house number and official business hours if different from 24/7 concierge support.
const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "LocalBusiness"],
  name: "KASI TOURS",
  url: SITE_URL,
  image: OG_IMAGE,
  telephone: "+91-8577900710",
  email: "kasitour65@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Chetganj",
    addressLocality: "Varanasi",
    addressRegion: "Uttar Pradesh",
    postalCode: "221010",
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  areaServed: ["Varanasi", "Ayodhya", "Prayagraj", "North India"],
  priceRange: "₹₹",
};

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What vehicles are available with KASI TOURS Varanasi taxi service?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "KASI TOURS offers chauffeur-driven Executive Sedans, Premium SUVs (Innova Crysta), and Luxury Coaches (Tempo Traveller) with silent AC for local Varanasi rides and outstation tours.",
      },
    },
    {
      "@type": "Question",
      name: "Are toll charges and parking fees included in the quoted fare?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Toll charges and parking fees are not included in the quoted price and must be paid separately by the customer.",
      },
    },
    {
      "@type": "Question",
      name: "Can I book a Kashi temple tour and outstation packages to Ayodhya or Prayagraj?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. KASI TOURS provides Kashi Darshan temple circuits, Evening Ganga Aarti seating assistance, and outstation Varanasi tour packages to Ayodhya and Prayagraj.",
      },
    },
    {
      "@type": "Question",
      name: "How does puja booking in Varanasi work with KASI TOURS?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In association with VedicSeva, you can book Veda-certified priests in Kashi for Rudrabhishek, Ganga Aarti Sankalp, Mahamrityunjaya Jaap, and Pind Daan via VedicSeva or WhatsApp.",
      },
    },
  ],
};

export default function SeoHead({
  title,
  description,
  path,
  noindex = false,
  includeSchema = false,
}: SeoHeadProps) {
  const canonicalUrl = `${SITE_URL}${path === "/" ? "/" : path}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="KASI TOURS" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={OG_IMAGE} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE} />

      {includeSchema && (
        <script type="application/ld+json">
          {JSON.stringify(LOCAL_BUSINESS_SCHEMA)}
        </script>
      )}
      {includeSchema && (
        <script type="application/ld+json">
          {JSON.stringify(FAQ_SCHEMA)}
        </script>
      )}
    </Helmet>
  );
}
