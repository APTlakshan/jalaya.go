import guidePhoto from "../photos/grabfy-DaDReKiDy95-1.jpg";

export const GUIDE_DETAILS = {
  businessName: "Jalaya. Go",
  guideName: "Yasangala Ravinatha",
  description:
    "Area Tour Guide (Uva Province) · Licensed Tourist Driver · Landscape Architect",
  photo: {
    src: guidePhoto,
    alt: "Yasangala Ravinatha — Jalaya. Go tour guide in Uva Province mountains",
  },
} as const;

export type ContactChannelId =
  | "whatsapp"
  | "instagram"
  | "facebook"
  | "email"
  | "googleMaps";

export interface ContactChannelItem {
  id: ContactChannelId;
  label: string;
  href: string;
  external: boolean;
}

export const CONTACT_CHANNELS: ContactChannelItem[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/94701026001?text=Hello%20Yasangala%2C%20I%27d%20like%20to%20plan%20a%20tour%20with%20Jalaya.%20Go",
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/jalaya.go/",
    external: true,
  },
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/share/18sBqLz7t5/?mibextid=wwXIfr",
    external: true,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:contact.jalayago@gmail.com?subject=Tour%20Inquiry%20%E2%80%94%20Jalaya.%20Go",
    external: false,
  },
  {
    id: "googleMaps",
    label: "Google Maps Profile",
    href: "https://maps.app.goo.gl/Q3dexwCCGJcPfEaK9",
    external: true,
  },
];
