export const WHATSAPP_PRIMARY = "5521968652020";
export const WHATSAPP_SECONDARY = "5521968652020";
export const PHONE_PRIMARY_DISPLAY = "(21) 96865-2020";
export const PHONE_SECONDARY_DISPLAY = "(21) 96865-2020";
export const EMAIL = "contato@kbosistemas.com.br";
export const COMPANY = "KBO Sistemas";

// Instagram: preencher com o @ quando o cliente informar.
// Enquanto estiver vazio, o link não é renderizado no header/footer.
export const INSTAGRAM_HANDLE: string = "";
export const INSTAGRAM_URL: string = INSTAGRAM_HANDLE
  ? `https://instagram.com/${INSTAGRAM_HANDLE.replace(/^@/, "")}`
  : "";

// Parceiro estratégico (portfólio 2026).
export const PARTNER = {
  name: "",
  description: "",
};

export function whatsappUrl(message?: string, number: string = WHATSAPP_PRIMARY) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}