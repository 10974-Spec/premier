// Replace these placeholders with the real M-Pesa details before accepting orders.
// While paybillNumber is "XXXXXX" the site treats online ordering as not yet
// configured and offers an email order instead of showing fake payment steps.
export const payment = {
  mpesa: {
    type: "Paybill" as "Paybill" | "Till",
    paybillNumber: "XXXXXX", // e.g. "247247"
    accountNumber: "GLC-BOOKS", // account / reference name buyer should enter
    businessName: "GLC Consulting",
  },
  contact: {
    phone: "+254 700 000 000", // your phone for confirmation
    email: "books@glcconsulting.com",
    whatsapp: "+254700000000", // digits only, no spaces (used for wa.me link)
  },
  currency: "KES",
};
