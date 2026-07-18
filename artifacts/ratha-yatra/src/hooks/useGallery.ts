export interface GalleryItem {
  id: string;
  url: string;
  orientation: 'landscape' | 'portrait';
  caption: string;
  location: string;
  keywords: string[];
}

import { useState, useEffect } from 'react';

export function useGallery() {
  const [data, setData] = useState<GalleryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await fetch('/data/gallery.json');
        if (!response.ok) {
          throw new Error('Failed to fetch gallery');
        }
        const json = await response.json();
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Unknown error'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchGallery();
  }, []);

  return { data, isLoading, error };
}
