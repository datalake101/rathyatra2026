import { useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenis() {
  useEffect(() => {
    let lenis: InstanceType<typeof import('lenis').default> | null = null;
    let rafFn: ((time: number) => void) | null = null;

    const init = async () => {
      try {
        const { default: Lenis } = await import('lenis');
        lenis = new Lenis({ lerp: 0.08, smoothWheel: true });

        rafFn = (time: number) => {
          lenis?.raf(time * 1000);
          ScrollTrigger.update();
        };

        gsap.ticker.add(rafFn);
        gsap.ticker.lagSmoothing(0);
      } catch (e) {
        // Lenis unavailable — fall back to native scroll
        console.warn('Lenis init failed, using native scroll', e);
      }
    };

    init();

    return () => {
      if (rafFn) gsap.ticker.remove(rafFn);
      lenis?.destroy();
    };
  }, []);
}
