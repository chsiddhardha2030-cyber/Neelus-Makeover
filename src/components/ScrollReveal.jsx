import { useEffect, useRef, useState } from 'react';

const observerPool = new Map();

function getSharedObserver(threshold) {
  let poolEntry = observerPool.get(threshold);
  if (poolEntry) return poolEntry;

  const callbacks = new WeakMap();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          const onReveal = callbacks.get(entry.target);
          if (onReveal) {
            onReveal();
            callbacks.delete(entry.target);
            observer.unobserve(entry.target);
          }
        }
      }
    },
    { threshold }
  );

  poolEntry = { observer, callbacks };
  observerPool.set(threshold, poolEntry);
  return poolEntry;
}

export default function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  threshold = 0.15,
  forceVisible = false,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const isShown = visible || forceVisible;

  useEffect(() => {
    if (forceVisible || visible) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const { observer, callbacks } = getSharedObserver(threshold);
    callbacks.set(node, () => setVisible(true));
    observer.observe(node);

    return () => {
      callbacks.delete(node);
      observer.unobserve(node);
    };
  }, [threshold, forceVisible, visible]);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: isShown && delayMs ? `${delayMs}ms` : '0ms' }}
      className={`transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isShown ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}
