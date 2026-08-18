import { useEffect, useRef, useState } from "react";

interface Banner {
  id: string;
  imageUrl: string;
}

export default function BannerSlider({ banners }: { banners: Banner[] }) {
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (banners.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % banners.length), 4000);
    return () => clearInterval(t);
  }, [banners.length]);

  useEffect(() => {
    trackRef.current?.scrollTo({ left: index * trackRef.current.clientWidth, behavior: "smooth" });
  }, [index]);

  if (banners.length === 0) {
    return <div className="mx-4 h-36 rounded-xl2 bg-brand-100 skeleton" />;
  }

  return (
    <div className="px-4">
      <div
        ref={trackRef}
        className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory rounded-xl2"
        onScroll={(e) => {
          const w = e.currentTarget.clientWidth;
          const i = Math.round(e.currentTarget.scrollLeft / w);
          if (i !== index) setIndex(i);
        }}
      >
        {banners.map((b) => (
          <img
            key={b.id}
            src={b.imageUrl}
            className="w-full flex-shrink-0 snap-center h-36 object-cover rounded-xl2"
            alt=""
          />
        ))}
      </div>
      <div className="flex justify-center gap-1.5 mt-2">
        {banners.map((b, i) => (
          <span
            key={b.id}
            className={`h-1.5 rounded-full transition-all ${i === index ? "w-4 bg-brand-500" : "w-1.5 bg-brand-100"}`}
          />
        ))}
      </div>
    </div>
  );
}
