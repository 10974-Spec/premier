import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Copy, Check, Phone, MessageCircle, Mail } from "lucide-react";
import { payment } from "@/data/payment";
import type { Book } from "@/data/books";
import { toast } from "sonner";

interface OrderDialogProps {
  book: Book | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const OrderDialog = ({ book, open, onOpenChange }: OrderDialogProps) => {
  const [copied, setCopied] = useState<string | null>(null);

  if (!book) return null;

  const copy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopied(label);
    toast.success(`${label} copied`);
    setTimeout(() => setCopied(null), 1500);
  };

  const waMessage = encodeURIComponent(
    `Hello, I have paid for "${book.title}" (${payment.currency} ${book.price.toLocaleString()}) via M-Pesa. My name is: ___`
  );
  const waLink = `https://wa.me/${payment.contact.whatsapp.replace(/\D/g, "")}?text=${waMessage}`;

  const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-border last:border-0">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-muted-foreground font-body">{label}</p>
        <p className="font-heading text-lg font-semibold text-foreground truncate">{value}</p>
      </div>
      <Button variant="outline" size="icon" onClick={() => copy(label, value)} className="flex-shrink-0">
        {copied === label ? <Check className="h-4 w-4 text-gold" /> : <Copy className="h-4 w-4" />}
      </Button>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">Pay via M-Pesa</DialogTitle>
          <DialogDescription>
            Complete payment for <span className="font-semibold text-foreground">{book.title}</span>, then notify us so we can deliver your copy.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 rounded-lg border border-gold/30 bg-gold/5 p-5">
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-body mb-1">Amount Due</p>
          <p className="font-heading text-3xl font-bold text-navy">
            {payment.currency} {book.price.toLocaleString()}
          </p>
        </div>

        <div className="mt-2 rounded-lg border border-border p-2">
          <Row label={payment.mpesa.type === "Paybill" ? "Paybill Number" : "Till Number"} value={payment.mpesa.paybillNumber} />
          {payment.mpesa.type === "Paybill" && <Row label="Account Number" value={payment.mpesa.accountNumber} />}
          <Row label="Amount" value={`${payment.currency} ${book.price.toLocaleString()}`} />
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

        <div className="mt-4 space-y-2">
          <p className="font-heading text-sm font-semibold text-foreground">After paying, send confirmation:</p>
          <div className="grid sm:grid-cols-3 gap-2">
            <Button asChild className="gold-gradient text-navy-dark hover:opacity-90">
              <a href={waLink} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 mr-1" /> WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={`tel:${payment.contact.phone}`}>
                <Phone className="h-4 w-4 mr-1" /> Call
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={`mailto:${payment.contact.email}?subject=Book Order: ${encodeURIComponent(book.title)}`}>
                <Mail className="h-4 w-4 mr-1" /> Email
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
