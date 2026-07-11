export const WHATSAPP_PRIMARY = "5511986050184";
export const WHATSAPP_SECONDARY = "5521960626830";
export const PHONE_PRIMARY_DISPLAY = "(11) 98605-0184";
export const PHONE_SECONDARY_DISPLAY = "(21) 96062-6830";
export const EMAIL = "osvoips@gmail.com";
export const COMPANY = "KBO Sistemas";

export function whatsappUrl(message?: string, number: string = WHATSAPP_PRIMARY) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}