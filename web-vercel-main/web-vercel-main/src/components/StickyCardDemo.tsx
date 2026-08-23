import ReactLenis from "lenis/react";
import { StickyCard002 } from "@/components/ui/sticky-card";

const StickyCardDemo = () => {
  const cards = [
    {
      id: 1,
      image: "/images/card1.jpg",
      alt: "Modern workspace",
    },
    {
      id: 2,
      image: "/images/card2.jpg",
      alt: "Futuristic design",
    },
    {
      id: 3,
      image: "/images/card3.jpg",
      alt: "Team collaboration",
    },
    {
      id: 4,
      image: "/images/card4.jpg",
      alt: "Digital interface",
    },
    {
      id: 5,
      image: "/images/card5.jpg",
      alt: "Creative workspace",
    },
  ];

  return (
    <ReactLenis root>
      <div className="h-screen w-full">
        <StickyCard002 cards={cards} />
      </div>
    </ReactLenis>
  );
};

export default StickyCardDemo;
