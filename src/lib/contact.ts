export const WHATSAPP_PRIMARY = "5511986050184";
export const WHATSAPP_SECONDARY = "5521960626830";
export const PHONE_PRIMARY_DISPLAY = "(11) 98605-0184";
export const PHONE_SECONDARY_DISPLAY = "(21) 96062-6830";
export const EMAIL = "osvoips@gmail.com";
export const COMPANY = "KBO Sistemas";

// Instagram: preencher com o @ quando o cliente informar.
// Enquanto estiver vazio, o link não é renderizado no header/footer.
export const INSTAGRAM_HANDLE: string = "";
export const INSTAGRAM_URL: string = INSTAGRAM_HANDLE
  ? `https://instagram.com/${INSTAGRAM_HANDLE.replace(/^@/, "")}`
  : "";

// Parceiro estratégico (portfólio 2026).
export const PARTNER = {
  name: "Fujitec Tecnologia",
  description:
    "Referência em operações offshore e projetos de alta complexidade.",
};

export function whatsappUrl(message?: string, number: string = WHATSAPP_PRIMARY) {
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}