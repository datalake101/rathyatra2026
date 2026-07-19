import { useQuery } from "@tanstack/react-query";

const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  column: string;
  coverImage: string;
  description: string;
  format: string[];
  slug: string;
  pages: number;
  readingLevel: string;
};

export type Festival = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  longDescription: string;
  heroImage: string;
  lunarDateNote: string;
  howObserved: string;
  gridOrder: number;
};

export type GalleryItem = {
  id: string;
  type: "photo" | "video";
  category: string;
  categorySlug: string;
  festivalSlug: string | null;
  thumbnail: string;
  source: string;
  caption: string;
  alt: string;
};

export type Disciple = {
  id: string;
  name: string;
  fullName: string;
  role: string;
  region: string;
  joinedYear: number | null;
  shortBio: string;
  photo: string;
  category: string;
};

export function useBooks() {
  return useQuery<Book[]>({
    queryKey: ["books"],
    queryFn: async () => {
      const res = await fetch(`${basePath}/data/books.json`);
      if (!res.ok) throw new Error("Failed to fetch books");
      return res.json();
    },
  });
}

export function useFestivals() {
  return useQuery<Festival[]>({
    queryKey: ["festivals"],
    queryFn: async () => {
      const res = await fetch(`${basePath}/data/festivals.json`);
      if (!res.ok) throw new Error("Failed to fetch festivals");
      return res.json();
    },
  });
}

export function useGallery() {
  return useQuery<GalleryItem[]>({
    queryKey: ["gallery"],
    queryFn: async () => {
      const res = await fetch(`${basePath}/data/gallery.json`);
      if (!res.ok) throw new Error("Failed to fetch gallery");
      return res.json();
    },
  });
}

export function useDisciples() {
  return useQuery<Disciple[]>({
    queryKey: ["disciples"],
    queryFn: async () => {
      const res = await fetch(`${basePath}/data/disciples.json`);
      if (!res.ok) throw new Error("Failed to fetch disciples");
      return res.json();
    },
  });
}
