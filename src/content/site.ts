export const site = {
  name: "Islelore",
  url: "https://islelorex.com",
  logo: "/brand/header-logo-color.svg",
};

/** Leave a value null until Islelore confirms it. Null values are not rendered. */
export const contact: {
  address: string | null;
  phone: string | null;
  email: string | null;
} = { address: null, phone: null, email: null };

/** Empty until real profile links are confirmed. Also used for Organization.sameAs. */
export const socialLinks: {
  network: "instagram" | "facebook" | "whatsapp";
  href: string;
}[] = [];
