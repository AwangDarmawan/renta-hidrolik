

const whatsappNumbers = [
  {
    label: "Admin 1",
    number: "+62 838-7523-6384",
  },
  {
    label: "Admin 2",
    number: "+62 877-6844-0888",
  },
] as const;

export function createWhatsAppUrl(
  number: string,
  message: string,
): string {
  const cleanNumber = number.replace(/\D/g, "");

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export { whatsappNumbers };
