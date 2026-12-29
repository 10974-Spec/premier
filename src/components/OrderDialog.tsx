import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { I, Icon } from "@/components/icons";
import { payment } from "@/data/payment";
import type { Book } from "@/data/books";
import { mailtoLink, paymentConfigured, phoneConfigured } from "@/lib/content";
import { siteContact } from "@/data/services";
import { toast } from "sonner";

interface OrderDialogProps {
  book: Book | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialFormat?: string;
  initialQuantity?: number;
}

export const OrderDialog = ({ book, open, onOpenChange, initialFormat, initialQuantity = 1 }: OrderDialogProps) => {
  const [copied, setCopied] = useState<string | null>(null);
  const [format, setFormat] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (open && book) {
      setFormat(initialFormat && book.formats?.includes(initialFormat) ? initialFormat : book.formats?.[0] ?? "");
      setQuantity(Math.max(1, initialQuantity));
      setCopied(null);
    }
  }, [open, book, initialFormat, initialQuantity]);

  if (!book) return null;

  const total = book.price * quantity;
  const configured = paymentConfigured();

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      toast.success(`${label} copied`);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      toast.error("Copy failed — please copy it manually.");
    }
  };

  const orderBody = [
    `Book order — ${book.title} by ${book.author}`,
    format ? `Format: ${format}` : null,
    `Quantity: ${quantity}`,
    `Total: ${payment.currency} ${total.toLocaleString()}`,
    "",
    "My name is: ",
    "Delivery location / email for eBook: ",
  ].filter((line) => line !== null).join("\n");
  const orderEmail = mailtoLink(siteContact.booksEmail, `Book order: ${book.title}`, orderBody);
  const waLink = phoneConfigured()
    ? `https://wa.me/${payment.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hello, I would like to order "${book.title}"${format ? ` (${format})` : ""} x${quantity} — ${payment.currency} ${total.toLocaleString()}. My name is: ___`)}`
    : null;

  const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border last:border-0">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-muted-foreground font-body">{label}</p>
        <p className="font-heading text-lg font-semibold text-foreground truncate">{value}</p>
      </div>
      <Button variant="outline" size="icon" aria-label={`Copy ${label}`} onClick={() => void copy(label, value)} className="flex-shrink-0">
        <Icon icon={copied === label ? I.tick : I.copy} size={16} className={copied === label ? "text-gold-dark" : undefined} />
      </Button>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">{configured ? "Pay via M-Pesa" : "Order by email"}</DialogTitle>
          <DialogDescription>
            {configured ? (
              <>Complete payment for <span className="font-semibold text-foreground">{book.title}</span>, then notify us so we can deliver your copy.</>
            ) : (
              <>Online M-Pesa checkout is being set up. Send the pre-filled order email for{" "}
              <span className="font-semibold text-foreground">{book.title}</span> and GLC will confirm
              availability, delivery and how to pay before anything is charged.</>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">
          {book.formats && book.formats.length > 0 && (
            <div>
              <label htmlFor="order-format" className="block font-body text-sm font-semibold text-foreground mb-2">Format</label>
              <select id="order-format" value={format} onChange={(e) => setFormat(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40">
                {book.formats.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          )}
          <div>
            <label htmlFor="order-quantity" className="block font-body text-sm font-semibold text-foreground mb-2">Quantity</label>
            <input id="order-quantity" type="number" min={1} max={100} value={quantity}
              onChange={(e) => setQuantity(Math.min(100, Math.max(1, Number(e.target.value) || 1)))}
              className="w-full px-4 py-3 rounded-xl bg-background border border-border font-body text-sm focus:outline-none focus:ring-2 focus:ring-gold/40" />
          </div>
        </div>

        <div className="mt-2 rounded-lg border border-gold/30 bg-gold/5 p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-body mb-1">Total</p>
          <p className="font-heading text-3xl font-bold text-navy">
            {payment.currency} {total.toLocaleString()}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{quantity} × {payment.currency} {book.price.toLocaleString()}{format ? ` · ${format}` : ""}</p>
        </div>

        {configured && (
          <>
            <div className="mt-2 rounded-lg border border-border p-2">
              <Row label={payment.mpesa.type === "Paybill" ? "Paybill Number" : "Till Number"} value={payment.mpesa.paybillNumber} />
              {payment.mpesa.type === "Paybill" && <Row label="Account Number" value={payment.mpesa.accountNumber} />}
              <Row label="Amount" value={`${payment.currency} ${total.toLocaleString()}`} />
              <Row label="Business Name" value={payment.mpesa.businessName} />
            </div>
            <div className="mt-4 rounded-lg bg-muted/40 p-4">
              <p className="font-heading text-sm font-semibold text-foreground mb-2">How to pay</p>
              <ol className="font-body text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Open M-Pesa &rarr; Lipa na M-Pesa &rarr; {payment.mpesa.type}</li>
                <li>Enter the {payment.mpesa.type} number above</li>
                {payment.mpesa.type === "Paybill" && <li>Enter the Account Number</li>}
                <li>Enter the amount and confirm with your PIN</li>
                <li>Send us your M-Pesa confirmation message</li>
              </ol>
            </div>
          </>
        )}

        <div className="mt-4 space-y-2">
          <p className="font-heading text-sm font-semibold text-foreground">
            {configured ? "After paying, send confirmation:" : "Send your order:"}
          </p>
          <div className={`grid gap-2 ${waLink ? "sm:grid-cols-2" : ""}`}>
            <Button asChild className="gold-gradient text-navy-dark hover:opacity-90">
              <a href={orderEmail}>
                <Icon icon={I.mail} size={16} className="mr-1" /> Email order
              </a>
            </Button>
            {waLink && (
              <Button asChild variant="outline">
                <a href={waLink} target="_blank" rel="noopener noreferrer">
                  <Icon icon={I.whatsapp} size={16} className="mr-1" /> WhatsApp
                </a>
              </Button>
            )}
          </div>
          {phoneConfigured() && (
            <p className="text-sm text-muted-foreground">
              Prefer to call? <a className="font-semibold text-gold-dark hover:underline" href={`tel:${payment.contact.phone.replace(/\s/g, "")}`}>{payment.contact.phone}</a>
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
