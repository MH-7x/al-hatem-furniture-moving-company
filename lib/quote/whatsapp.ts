export function whatsappMessage(a: {
  customerName: string;
  quoteNumber: string;
  totalText: string;
  company: string;
}): string {
  const name = a.customerName.trim();
  const greeting = name ? `Hello ${name},` : "Hello,";
  return [
    greeting,
    "",
    `Please find your moving quotation ${a.quoteNumber} from ${a.company}.`,
    `Total: ${a.totalText}`,
    "",
    "Thank you.",
  ].join("\n");
}

/** Opens a chat with `number`, or WhatsApp's chat chooser when it is null. */
export function whatsappUrl(number: string | null, message: string): string {
  const text = encodeURIComponent(message);
  return number
    ? `https://wa.me/${number}?text=${text}`
    : `https://wa.me/?text=${text}`;
}
