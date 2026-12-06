export const site = {
  name: "Digital Migration Services",
  shortName: "DMS",
  tagline: "Elevate America, Goals Gratified",
  phone: "+1 (646) 712-8540",
  phoneHref: "tel:+16467128540",
  whatsappHref: "https://wa.me/16467128540",
  email: "info@digitalmigrationservices.com",
  mailingAddress: "418 Broadway STE N, Albany, NY 12207",
  officeAddress: "113 Ferris Place, Ithaca, New York, USA.",
  wisePay: "https://wise.com/pay/business/digitalmigrationservicesllc",
  whatsappGroups: {
    eb1a: "https://chat.whatsapp.com/Iizz7pGHh1SD57u9W3jeIG",
    eb2: "https://chat.whatsapp.com/LHWKROM8cdj62kQ2neIbd2",
  },
  external: {
    stakeholderLogin: "https://dmsinteract.com/login",
    careers: "https://dmsinteract.com/careers/275138498dd82f4c0e6301efb1143353",
    petitionUpload: "https://digitalmigrationservices.com/submit-petition-documents/",
  },
};

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
  /** Renders the item with the animated "live pulse" style in the More menu. */
  live?: boolean;
};

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/our-services" },
  { label: "Countries We Serve", href: "/country-list" },
  { label: "Make a Payment", href: "/service-payment" },
  { label: "Xplore America", href: "/explore-america" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact-us" },
];

export const moreNav: NavLink[] = [
  { label: "Submit Petition Documents", href: "/petition-doc" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Become a Customer", href: site.external.stakeholderLogin, external: true, live: true },
  { label: "Join Our Team – Career Jobs in DMS", href: site.external.careers, external: true },
];
