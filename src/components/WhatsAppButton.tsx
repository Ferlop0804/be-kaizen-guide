import { ReactNode } from "react";
import { Button, ButtonProps } from "@/components/ui/button";
import { WHATSAPP_URL } from "@/lib/whatsapp";

type Props = Omit<ButtonProps, "asChild"> & { children: ReactNode };

const WhatsAppButton = ({ children, ...props }: Props) => (
  <Button asChild {...props}>
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  </Button>
);

export default WhatsAppButton;
