import { describe, expect, it } from "vitest";
import { blogPosts } from "@/data/blog";
import { books } from "@/data/books";
import { services, serviceBySlug } from "@/data/services";
import {
  bookingSummary, filterBooks, filterPosts, paymentConfigured, phoneConfigured,
  relatedPosts, slugify, validateBooking,
} from "@/lib/content";

describe("content helpers", () => {
  it("slugifies titles", () => {
    expect(slugify("Business Strategy & Execution")).toBe("business-strategy-execution");
  });

  it("filters and sorts posts", () => {
    expect(filterPosts(blogPosts, { category: "Leadership" }).every((p) => p.category === "Leadership")).toBe(true);
    expect(filterPosts(blogPosts, { query: "resilient" })).toHaveLength(1);
    const oldest = filterPosts(blogPosts, { sort: "oldest" });
    expect(+new Date(oldest[0].date)).toBeLessThanOrEqual(+new Date(oldest[1].date));
  });

  it("filters books by format and sorts by price", () => {
    expect(filterBooks(books, { format: "eBook" })).toHaveLength(books.length);
    expect(filterBooks(books, { query: "leadership edge" })).toHaveLength(1);
    expect(filterBooks(books, { sort: "price-asc" })[0].price).toBeLessThanOrEqual(books[0].price);
  });

  it("finds related posts excluding the current one", () => {
    const related = relatedPosts(blogPosts, blogPosts[0]);
    expect(related).toHaveLength(3);
    expect(related.some((p) => p.id === blogPosts[0].id)).toBe(false);
  });

  it("resolves every service by slug", () => {
    for (const service of services) expect(serviceBySlug(service.slug)?.title).toBe(service.title);
    expect(serviceBySlug("nope")).toBeUndefined();
  });

  it("detects placeholder payment and phone details", () => {
    // Repo placeholders (XXXXXX / +254 700 000 000) must never be shown as real.
    expect(paymentConfigured()).toBe(false);
    expect(phoneConfigured()).toBe(false);
  });

  it("validates booking requests", () => {
    const errors = validateBooking({
      name: "", email: "not-an-email", phone: "12", organization: "",
      service: "", preferred_date: "2000-01-01", preferred_time: "", message: "hi",
    });
    expect(Object.keys(errors).sort()).toEqual(
      ["email", "message", "name", "phone", "preferred_date", "preferred_time", "service"].sort(),
    );
  });

  it("accepts a complete booking and summarises it for email", () => {
    const form = {
      name: "Amina Otieno", email: "amina@example.com", phone: "", organization: "Example Ltd",
      service: "General Consultation", preferred_date: "2999-01-01", preferred_time: "10:00",
      message: "We would like to discuss leadership development for our team.",
    };
    expect(validateBooking(form)).toEqual({});
    expect(bookingSummary(form)).toContain("Consultation request — General Consultation");
    expect(bookingSummary(form)).toContain("2999-01-01 at 10:00 EAT");
  });
});
