import { BRAND, whatsappUrl } from "@ragni/shared";
import { Icon } from "@/components/ui/Icon";

export function WhatsAppFab({ whatsapp }: { whatsapp: string }) {
  return (
    <a
      href={whatsappUrl(whatsapp, `Hi ${BRAND.name}, I'd like to know more about your pattu sarees.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND.name} on WhatsApp`}
      className="fixed bottom-6 right-6 z-40 flex size-[60px] items-center justify-center rounded-full bg-whatsapp text-white shadow-xl transition hover:scale-105"
    >
      <Icon name="chat" size={26} />
    </a>
  );
}
