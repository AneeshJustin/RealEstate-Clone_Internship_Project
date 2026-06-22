import {
  Award,
  Building2,
  CalendarClock,
  Home,
  KeyRound,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import { upload } from "../utils/assets";
import { DEMO_CONTACT } from "./contactPlaceholders.js";

export const navItems = [
  { label: "Home", id: "home", icon: "home" },
  { label: "Services", id: "services", icon: "services" },
  { label: "Listings", id: "properties", icon: "listings" },
  { label: "About", id: "about", icon: "about" },
  { label: "Contact", id: "contact", icon: "contact" },
];

export const bentoServices = [
  {
    title: "Property Valuation",
    tag: "Valuation",
    description: "Accurate market assessments backed by local data and comparable sales analysis.",
    illustration: "villa",
    span: "bento-card--valuation",
  },
  {
    title: "Legal & Documentation",
    tag: "Legal",
    description: "Title verification, RERA compliance, and end-to-end paperwork handled by experts.",
    illustration: "document",
    span: "bento-card--legal",
  },
  {
    title: "Mortgage Assistance",
    tag: "Finance",
    description: "Tailored home loan guidance with trusted banking partners across Kerala.",
    illustration: "key",
    span: "bento-card--mortgage",
  },
  {
    title: "Site Visits",
    tag: "Tours",
    description: "Private tours of premium listings with dedicated advisors on your schedule.",
    illustration: "location",
    span: "bento-card--visits",
  },
];

export const stats = [
  { icon: Award, value: "10+", label: "Years Experience" },
  { icon: Users, value: "427+", label: "Happy Clients" },
  { icon: Building2, value: "500+", label: "Properties Sold" },
  { icon: Star, value: "4.9", label: "Google Rating" },
];

export const services = [
  {
    icon: Home,
    title: "Buy Property",
    description: "Curated homes, flats, villas, land, and commercial spaces across Kerala.",
    features: ["Verified listings", "Price negotiation", "Home loan support", "Legal assistance"],
  },
  {
    icon: TrendingUp,
    title: "Sell Property",
    description: "Market-led pricing, professional presentation, and qualified buyer discovery.",
    features: ["Market analysis", "Digital marketing", "Buyer screening", "Quick sale support"],
  },
  {
    icon: KeyRound,
    title: "Rent Property",
    description: "Rental homes and business spaces with documentation and tenant checks.",
    features: ["Tenant verification", "Rent management", "Lease documents", "Maintenance support"],
  },
  {
    icon: ShieldCheck,
    title: "Consultation",
    description: "Practical guidance for property investments, title checks, and RERA compliance.",
    features: ["Investment planning", "Market insights", "Title review", "NRI support"],
  },
];

export const properties = [
  {
    id: "kowdiar-lux-apt",
    title: "Luxury Apartment in Kowdiar",
    location: "Kowdiar, Trivandrum",
    price: "Rs 1.65 Cr",
    priceValue: 16500000,
    type: "Premium Flat",
    image: upload("98e5a004-aa58-407b-9856-2307fa92f5f7.png"),
    bedrooms: 3,
    areaSqft: 1850,
    listedAt: "2026-03-18",
    details: ["3 BHK", "1,850 sq.ft", "Ready to move"],
  },
  {
    id: "vizhinjam-plot",
    title: "Vizhinjam Seaport Investment Plot",
    location: "Vizhinjam, Kerala",
    price: "Rs 12 L / cent",
    priceValue: 1200000,
    type: "Land",
    image: upload("vizhinjam-seaport-land.jpg"),
    bedrooms: 0,
    areaSqft: 0,
    listedAt: "2026-04-02",
    details: ["Clear title", "Road frontage", "High appreciation"],
  },
  {
    id: "technopark-villa",
    title: "Family Villa near Technopark",
    location: "Kazhakoottam, Trivandrum",
    price: "Rs 2.25 Cr",
    priceValue: 22500000,
    type: "Villa",
    image: upload("711b39a6-690a-4d79-9bd8-d869d3f40d88.png"),
    bedrooms: 4,
    areaSqft: 2800,
    listedAt: "2026-02-24",
    details: ["4 BHK", "6 cents", "Gated community"],
  },
  {
    id: "pattom-skyline-flat",
    title: "Skyline Flat in Pattom",
    location: "Pattom, Trivandrum",
    price: "Rs 98 Lakhs",
    priceValue: 9800000,
    type: "Apartment",
    image: upload("98e5a004-aa58-407b-9856-2307fa92f5f7.png"),
    bedrooms: 2,
    areaSqft: 1320,
    listedAt: "2026-04-12",
    details: ["2 BHK", "1,320 sq.ft", "City view"],
  },
  {
    id: "varkala-seaview-villa",
    title: "Sea-view Villa near Varkala",
    location: "Varkala, Kerala",
    price: "Rs 3.10 Cr",
    priceValue: 31000000,
    type: "Villa",
    image: upload("711b39a6-690a-4d79-9bd8-d869d3f40d88.png"),
    bedrooms: 5,
    areaSqft: 3600,
    listedAt: "2026-01-30",
    details: ["5 BHK", "3,600 sq.ft", "Private pool"],
  },
  {
    id: "kovalam-plot",
    title: "Kovalam Beachside Plot",
    location: "Kovalam, Kerala",
    price: "Rs 18 L / cent",
    priceValue: 1800000,
    type: "Land",
    image: upload("vizhinjam-seaport-land.jpg"),
    bedrooms: 0,
    areaSqft: 0,
    listedAt: "2026-03-04",
    details: ["Beach proximity", "Clear title", "Ideal for villa"],
  },
];

export const areas = [
  ["Vizhinjam", "Near Seaport"],
  ["Karamana", "Prime Location"],
  ["Kowdiar", "Premium Area"],
  ["Pattom", "Central Hub"],
  ["Technopark", "IT Zone"],
  ["Vattiyoorkavu", "Residential"],
  ["Sreekaryam", "Growing Area"],
  ["Kazhakoottam", "Near IT Park"],
  ["Nedumangad", "Affordable"],
  ["Attingal", "Development Zone"],
  ["Varkala", "Beachside"],
  ["Kovalam", "Tourism Hub"],
];

export const faqs = [
  {
    question: "What are the best areas to buy property in Trivandrum?",
    answer:
      "Premium areas include Kowdiar, Sasthamangalam, and Vellayambalam. For IT professionals, Technopark vicinity and Kazhakoottam are strong choices. Vizhinjam has growing investment interest because of the seaport.",
  },
  {
    question: "How can NRIs buy property in Kerala?",
    answer:
      "NRIs can buy residential and commercial properties in Kerala with FEMA-compliant payments, PAN, NRE or NRO accounts, and power of attorney support for remote transactions.",
  },
  {
    question: "What documents are required before buying land?",
    answer:
      "Key checks include the original title deed, encumbrance certificate, tax receipts, survey sketch, local body approvals, and RERA registration for eligible apartment projects.",
  },
  {
    question: "What is the Kerala stamp duty and registration fee?",
    answer:
      "Stamp duty is commonly around 8% and registration fee around 2% of transaction value. Final charges should be verified for the exact property and buyer profile.",
  },
];

export const contactItems = [
  {
    icon: Phone,
    title: "Phone Numbers",
    text: `${DEMO_CONTACT.phoneLabel} / ${DEMO_CONTACT.landlineLabel}`,
  },
  { icon: Mail, title: "Email", text: DEMO_CONTACT.email },
  { icon: MapPin, title: "Office Location", text: "Real Estate World Kerala, Trivandrum" },
  { icon: CalendarClock, title: "Business Hours", text: "Mon-Sat 9:00 AM-7:00 PM" },
];

export const trustPoints = [
  "Verified Property Listings",
  "Legal Documentation Support",
  "Market Value Assessment",
  "End-to-End Service",
];
