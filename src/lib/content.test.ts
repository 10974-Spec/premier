import { describe, expect, it } from "vitest";
import { blogPosts } from "@/data/blog";
import { books } from "@/data/books";
import { services, serviceBySlug } from "@/data/services";
import {
  bookingSummary, filterBooks, filterPosts, mailtoLink, paymentConfigured,
  phoneConfigured, readingMinutes, relatedPosts, slugify, todayInNairobi, validateBooking,
} from "@/lib/content";
import type { ConsultationBooking } from "@/lib/siteContent";

describe("slugify", () => {
  it("makes url-safe slugs", () => {
    expect(slugify("The Leadership Edge")).toBe("the-leadership-edge");
    expect(slugify("  Culture & Change! ")).toBe("culture-change");
  });
});

describe("services data", () => {
  it("has five services with unique slugs that resolve", () => {
    expect(services).toHaveLength(5);
    expect(new Set(services.map((s) => s.slug)).size).toBe(5);
    for (const s of services) expect(serviceBySlug(s.slug)?.title).toBe(s.title);
    expect(serviceBySlug("nope")).toBeUndefined();
  });
});

describe("filterPosts", () => {
  it("searches title, excerpt, category and author", () => {
    expect(filterPosts(blogPosts, { query: "culture" }).map((p) => p.slug)).toContain("culture-performance");
    expect(filterPosts(blogPosts, { query: "churchill" }).every((p) => p.author === "Churchill Okore")).toBe(true);
    expect(filterPosts(blogPosts, { query: "zzzz" })).toHaveLength(0);
  });
  it("filters by category and sorts", () => {
    const leadership = filterPosts(blogPosts, { category: "Leadership" });
    expect(leadership.length).toBeGreaterThan(0);
    expect(leadership.every((p) => p.category === "Leadership")).toBe(true);
    const oldest = filterPosts(blogPosts, { sort: "oldest" });
    expect(+new Date(oldest[0].date)).toBeLessThan(+new Date(oldest[oldest.length - 1].date));
    const byTitle = filterPosts(blogPosts, { sort: "title" });
    expect(byTitle[0].title.localeCompare(byTitle[1].title)).toBeLessThan(0);
  });
  it("related posts prefer the same category and exclude the current post", () => {
    const current = blogPosts.find((p) => p.slug === "leadership-in-africa")!;
    const related = relatedPosts(blogPosts, current);
    expect(related).toHaveLength(3);
    expect(related[0].category).toBe(current.category);
    expect(related.some((p) => p.slug === current.slug)).toBe(false);
  });
});

describe("filterBooks", () => {
  it("searches and filters by format", () => {
    expect(filterBooks(books, { query: "leadership" })).toHaveLength(1);
    expect(filterBooks(books, { format: "eBook" })).toHaveLength(1);
    expect(filterBooks(books, { format: "Audiobook" })).toHaveLength(0);
    expect(filterBooks(books, { query: "zzzz" })).toHaveLength(0);
  });
});

describe("placeholder detection", () => {
  it("treats the repo M-Pesa and phone placeholders as not configured", () => {
    // Guards the honest order flow: fake payment steps must never render
    // while payment.ts still holds placeholder values.
    expect(paymentConfigured()).toBe(false);
    expect(phoneConfigured()).toBe(false);
  });
});

describe("validateBooking", () => {
  const valid: ConsultationBooking = {
    name: "Amina Otieno",
    email: "amina@example.com",
    phone: "",
    organization: "Example Ltd",
    service: "General Consultation",
    preferred_date: todayInNairobi(),
    preferred_time: "10:00",
    message: "We need help building our leadership pipeline.",
  };
  it("accepts a complete request", () => {
    expect(validateBooking(valid)).toEqual({});
  });
  it("flags every missing or invalid field", () => {
    const errors = validateBooking({ ...valid, name: "", email: "nope", service: "", preferred_date: "2020-01-01", preferred_time: "", message: "hi" });
    expect(Object.keys(errors).sort()).toEqual(["email", "message", "name", "preferred_date", "preferred_time", "service"]);
  });
  it("summary contains the essentials for the email fallback", () => {
    const summary = bookingSummary(valid);
    expect(summary).toContain("General Consultation");
    expect(summary).toContain("amina@example.com");
    expect(summary).toContain("10:00 EAT");
  });
});

describe("helpers", () => {
  it("reading time is at least one minute", () => {
    expect(readingMinutes("short")).toBe(1);
    expect(readingMinutes(Array(600).fill("word").join(" "))).toBe(3);
  });
  it("mailto links are encoded", () => {
    expect(mailtoLink("a@b.com", "Hi there", "Line 1\nLine 2")).toBe("mailto:a@b.com?subject=Hi%20there&body=Line%201%0ALine%202");
  });
});
