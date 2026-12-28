import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { I, Icon } from "@/components/icons";
import { payment } from "@/data/payment";
import type { Book } from "@/data/books";
import { mailtoLink, paymentConfigured, phoneConfigured } from "@/lib/content";
import { toast } from "sonner";

interface OrderDialogProps {
  book: Book | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  quantity?: number;
  format?: string;
}

export const OrderDialog = ({ book, open, onOpenChange, quantity = 1, format }: OrderDialogProps) => {
  const [copied, setCopied] = useState<string | null>(null);
  if (!book) return null;

  const total = book.price * quantity;
  const chosenFormat = format || book.formats?.[0] || "Standard";
  const configured = paymentConfigured();
  const orderSummary = [
    `Book order — ${book.title} by ${book.author}`,
    `Format: ${chosenFormat}`,
    `Quantity: ${quantity}`,
    `Total: ${payment.currency} ${total.toLocaleString()}`,
    "",
    "My name: ",
    "Delivery / email for eBook: ",
    configured ? "M-Pesa confirmation code: " : "Please confirm availability and how to pay.",
  ].join("\n");

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      toast.success(`${label} copied`);
      setTimeout(() => setCopied(null), 1600);
    } catch {
      toast.error("Copy failed — select the text and copy it manually.");
    }
  };

  const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-0">
      <div className="min-w-0">
        <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="truncate font-heading text-lg font-semibold text-foreground">{value}</p>
      </div>
      <button
        type="button"
        onClick={() => void copy(label, value)}
        aria-label={`Copy ${label}`}
        className="shrink-0 rounded border border-border p-2.5 text-forest transition-colors hover:border-clay-dark hover:text-clay-dark"
      >
        <Icon icon={copied === label ? I.tick : I.copy} size={18} />
      </button>
    </div>
  );

  const waLink = `https://wa.me/${payment.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello GLC, I have paid for "${book.title}" (${chosenFormat} x${quantity}, ${payment.currency} ${total.toLocaleString()}) via M-Pesa. My name is: `)}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">{configured ? "Pay via M-Pesa" : "Order this book"}</DialogTitle>
          <DialogDescription>
            <span className="font-semibold text-foreground">{book.title}</span> by {book.author} — {chosenFormat}
            {quantity > 1 ? ` × ${quantity}` : ""}.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 rounded-md bg-cream-dark p-5">
          <p className="font-body text-xs font-semibold uppercase tracking-wider text-muted-foreground">Total due</p>
          <p className="mt-1 font-heading text-3xl font-bold text-forest">
            {payment.currency} {total.toLocaleString()}
          </p>
          {quantity > 1 && (
            <p className="mt-1 font-body text-sm text-muted-foreground">
              {payment.currency} {book.price.toLocaleString()} × {quantity}
            </p>
          )}
        </div>

        {configured ? (
          <>
            <div className="mt-2 rounded-md border border-border px-4 py-1">
              <Row label={payment.mpesa.type === "Paybill" ? "Paybill number" : "Till number"} value={payment.mpesa.paybillNumber} />
              {payment.mpesa.type === "Paybill" && <Row label="Account number" value={payment.mpesa.accountNumber} />}
              <Row label="Amount" value={String(total)} />
              <Row label="Business name" value={payment.mpesa.businessName} />
            </div>
            <div className="mt-4 rounded-md bg-cream-dark p-4">
              <p className="flex items-center gap-2 font-heading text-sm font-bold text-foreground">
                <Icon icon={I.checklist} size={18} className="text-clay-dark" /> How to pay
              </p>
              <ol className="mt-2 list-decimal space-y-1 pl-5 font-body text-sm text-muted-foreground">
                <li>Open M-Pesa, then Lipa na M-Pesa, then {payment.mpesa.type}.</li>
                <li>Enter the {payment.mpesa.type} number above.</li>
                {payment.mpesa.type === "Paybill" && <li>Enter the account number.</li>}
                <li>Enter the amount and confirm with your PIN.</li>
                <li>Send us the M-Pesa confirmation so we can deliver your copy.</li>
              </ol>
            </div>
          </>
        ) : (
          <div className="mt-2 rounded-md border border-tan/50 bg-cream-dark p-4" role="note">
            <p className="flex items-start gap-2.5 font-body text-sm leading-relaxed text-foreground">
              <Icon icon={I.info} size={20} className="mt-0.5 shrink-0 text-clay-dark" />
              <span>
                Online M-Pesa checkout is being set up, so we are not showing payment numbers yet.
                Send the order below by email and GLC will confirm availability, delivery and how to pay.
                Nothing is charged until that confirmation.
              </span>
            </p>
          </div>
        )}

        <div className="mt-5 space-y-2.5">
          <p className="font-heading text-sm font-bold text-foreground">
            {configured ? "After paying, send your confirmation:" : "Send your order:"}
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            <a href={mailtoLink(payment.contact.email, `Book order: ${book.title}`, orderSummary)} className="btn-tan">
              <Icon icon={I.mail} size={18} /> Email order
            </a>
            <button type="button" onClick={() => void copy("Order details", orderSummary)} className="btn-outline">
              <Icon icon={copied === "Order details" ? I.tick : I.copy} size={18} /> Copy order details
            </button>
            {configured && phoneConfigured() && (
              <>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <Icon icon={I.whatsapp} size={18} /> WhatsApp
                </a>
                <a href={`tel:${payment.contact.phone.replace(/\s/g, "")}`} className="btn-outline">
                  <Icon icon={I.phone} size={18} /> Call GLC
                </a>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
