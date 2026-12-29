export interface Book {
  id: string;
  title: string;
  author: string;
  price: number; // in KES
  description: string;
  cover?: string; // optional image URL
  formats?: string[]; // e.g. ["Paperback", "eBook"]
}

// 📚 Add / edit your books here. Just tell me the title, author, and price.
export const books: Book[] = [
  {
    id: "leadership-edge",
    title: "The Leadership Edge",
    author: "Churchill Okore",
    price: 1500,
    description:
      "A practical guide to leading high-performing teams in modern organizations. Drawing from two decades of executive coaching, this book equips leaders with frameworks for clarity, influence, and lasting impact.",
    formats: ["Paperback", "eBook"],
  },
];
