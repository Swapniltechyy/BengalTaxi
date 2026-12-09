import { useQuery } from "@tanstack/react-query";
import { getSiteSettings } from "./api";

export const site = {
  name: "Bengal Taxi",
  tagline: "Most reliable taxi service across Sikkim & Bengal",
  phone: "+91 99333 67890",
  phoneHref: "tel:+919933367890",
  whatsapp: "+91 99333 67890",
  whatsappHref:
    "https://wa.me/919933367890?text=Hi%20Bengal%20Taxi%2C%20I%27d%20like%20to%20book%20a%20cab.",
  email: "bengaltaxi.india@gmail.com",
  address: "Hakimpara, Bimal Sinha Sarani, Siliguri, West Bengal 734001",
};

export function useSiteSettings() {
  const { data } = useQuery({
    queryKey: ["siteSettings"],
    queryFn: getSiteSettings,
    staleTime: 1000 * 60,
  });

  if (!data) return site;

  return {
    name: data.name || site.name,
    tagline: data.tagline || site.tagline,
    phone: data.phone || site.phone,
    phoneHref: data.phone_href || site.phoneHref,
    whatsapp: data.whatsapp || site.whatsapp,
    whatsappHref: data.whatsapp_href || site.whatsappHref,
    email: data.email || site.email,
    address: data.address || site.address,
  };
}
