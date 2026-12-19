import { useEffect, useState } from "react";
import { dreamy, ethereal, itstime, sahne } from "../../utils";
import SocialPlatform from "./vehicle/SocialPlatform";

const FirstPage = () => {
  const [metrics, setMetrics] = useState({ stepX: 140, overlapY: -180 });

  useEffect(() => {
    const updateMetrics = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) {
        // lg: 220px (w-55)
        setMetrics({ stepX: 140, overlapY: -180 });
      } else if (window.matchMedia("(min-width: 640px)").matches) {
        // sm: 180px (w-45)
        setMetrics({ stepX: 105, overlapY: -140 });
      } else {
        // base: 120px (w-30)
        setMetrics({ stepX: 30, overlapY: -80 });
      }
    };

    updateMetrics();
    window.addEventListener("resize", updateMetrics, { passive: true });
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  const list = [
    { title: "Vehicle", itemImage: sahne },
    { title: "Vehicle", itemImage: ethereal },
    { title: "Vehicle", itemImage: dreamy },
    { title: "Vehicle", itemImage: itstime },
    { title: "Vehicle", itemImage: sahne },
  ];

  return (
    <section className="relative h-[calc(100dvh-var(--navbar-h)-var(--player-h))] w-full bg-white [overflow-x:clip] bg-first-page">
      <div className="absolute left-4 top-4 flex flex-col gap-4 text-black">
        <div className="flex flex-col">
          <h1 className="akshar-400 text-6xl sm:text-8xl lg:text-9xl tracking-tighter">
            kutukalan
          </h1>
          <h3 className="akshar-300 sm:-mt-2 text-3xl sm:text-5xl lg:text-6xl">
            one more step.
          </h3>
        </div>
        <SocialPlatform />
        <div className="flex flex-col"></div>
      </div>

      {/* Kartları layout'u şişirmeden konumlandır */}
      <div className="pointer-events-none absolute bottom-0 right-0 flex flex-col items-end">
        {list.map((item, i) => (
          <div
            key={i}
            style={{
              transform: `translateX(${-(list.length - 1 - i) * metrics.stepX}px)`,
              marginTop: i === 0 ? 0 : `${metrics.overlapY}px`,
              zIndex: i * 2,
            }}
            className="relative flex h-30 w-30 sm:h-45 sm:w-45 lg:h-55 lg:w-55 items-center justify-center overflow-hidden rounded-3xl bg-white text-sm text-black shadow-box"
          >
            <img
              className="absolute inset-0 h-full w-full object-cover"
              src={item.itemImage}
              alt={item.title}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FirstPage;
