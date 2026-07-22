import type { MetadataRoute } from "next";
import { adminDb } from "@/lib/firebase-admin";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://taanga-taanga.com").replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, priority: 1, changeFrequency: "weekly" },
    { url: `${siteUrl}/catalog`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${siteUrl}/authors`, priority: 0.8, changeFrequency: "weekly" },
    { url: `${siteUrl}/about`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${siteUrl}/bulk-orders`, priority: 0.7, changeFrequency: "monthly" },
    { url: `${siteUrl}/inquiry`, priority: 0.6, changeFrequency: "monthly" },
    { url: `${siteUrl}/privacy`, priority: 0.2, changeFrequency: "yearly" },
    { url: `${siteUrl}/terms`, priority: 0.2, changeFrequency: "yearly" },
  ];

  const [booksSnapshot, authorsSnapshot] = await Promise.all([
    adminDb.collection("books").where("status", "==", "published").get(),
    adminDb.collection("authors").get(),
  ]);

  const bookRoutes = booksSnapshot.docs.map((doc: any) => ({
    url: `${siteUrl}/books/${doc.data().slug}`,
    priority: 0.8,
    changeFrequency: "monthly" as const,
  }));

  const authorRoutes = authorsSnapshot.docs.map((doc: any) => ({
    url: `${siteUrl}/authors/${doc.data().slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
  }));

  return [...staticRoutes, ...bookRoutes, ...authorRoutes];
}
