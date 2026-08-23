'use client';

import { useState, useEffect, useRef } from 'react';

interface PokemonItem {
  id: string;
  name: string;
  description: string;
  thumbImage: string;
  largeImage: string;
}

const pokemonData: PokemonItem[] = [
  {
    id: 'item-1',
    name: 'Bulbasaur',
    description: 'Bulbasaur is a grass/poison type Pokémon that evolves into Ivysaur. Bulbasaur is also one of the three starter Pokémon in Red/Blue.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/bulbasaur-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/bulbasaur-l.png',
  },
  {
    id: 'item-2',
    name: 'Charmander',
    description: 'Charmander is the fire-type starter Pokémon first seen in Pokémon Red/Blue. Charmander uses the power of its fiery tail to attack the enemy and eventually evolves into Charmeleon.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/charmander-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/charmander-l.png',
  },
  {
    id: 'item-3',
    name: 'Charmeleon',
    description: 'Charmeleon is a fire-type Pokémon first found in Pokémon Red/Blue. Charmander evolves from the fire-type starter Pokémon Charmander and eventually into Charizard, all while using his awesome fiery powers.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/charmeleon-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/charmeleon-l.png',
  },
  {
    id: 'item-4',
    name: 'Squirtle',
    description: 'Squirtle is a Water-type starter Pokémon from the original Pokémon Red/Blue. With enough experience it can evolve into a Wartortle.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/squirtle-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/squirtle-l.png',
  },
  {
    id: 'item-5',
    name: 'Wigglytuff',
    description: 'Wigglytuff is a normal/fairy type Pokémon that evolves from Jigglypuff with a Moon Stone.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/wigglytuff-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/wigglytuff-l.png',
  },
  {
    id: 'item-6',
    name: 'Zubat',
    description: 'Zubat is a Poison/Flying type Pokémon that evolves into Golbat.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/zubat-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/zubat-l.png',
  },
  {
    id: 'item-7',
    name: 'Sandslash',
    description: 'Sandslash is a ground type Pokémon that evolves from Sandshrew.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/sandslash-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/sandslash-l.png',
  },
  {
    id: 'item-8',
    name: 'Nidorina',
    description: 'Nidorina is a poison type Pokémon that evolves from Nidoran (female) and can evolve into Nidoqueen with a Moon Stone.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/nidorina-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/nidorina-l.png',
  },
  {
    id: 'item-9',
    name: 'Vulpix',
    description: 'Vulpix is a fire type Pokémon that evolves into Ninetales with a Fire Stone.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/vulpix-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/vulpix-l.png',
  },
  {
    id: 'item-10',
    name: 'Gloom',
    description: 'Gloom is a Grass/Poison type Pokémon that evolves from Oddish and can evolve into Vileplume with a Leaf Stone, or Bellossom with a Sun Stone.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/gloom-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/gloom-l.png',
  },
  {
    id: 'item-11',
    name: 'Paras',
    description: 'Paras is a Bug/Grass type Pokémon that evolves into Parasect.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/paras-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/paras-l.png',
  },
  {
    id: 'item-12',
    name: 'Alakazam',
    description: 'Alakazam is a psychic-type pokemon from the original Pokemon Red/Blue. As the evolution of Kadabra, Alakazam is the third in a line of powerful spoon-bending psychics.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/alakazam-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/alakazam-l.png',
  },
  {
    id: 'item-13',
    name: 'Poliwrath',
    description: 'Poliwrath is a water/fighting-type pokemon first found in the original Pokemon Red/Blue. Poliwrath is the evolved form of Poliwag and Poliwhirl, and it loves to get up-close and personal, using its confusing belly to misdirect opponents before it goes in for the final punch.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/poliwrath-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/poliwrath-l.png',
  },
  {
    id: 'item-14',
    name: 'Mankey',
    description: 'Mankey is a fighting-type pokemon first featured in the original Pokemon Red/Blue. Mankey uses its dense form to the fullest advantage, dodging nimbly as it strikes blows on its opponents.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/mankey-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/mankey-l.png',
  },
  {
    id: 'item-15',
    name: 'Tentacruel',
    description: 'Tentacruel is a water/poison-type pokemon first found in the original Pokemon Red/Blue. Tentacruel is the evolution of Tentacool, its spindly tentacles more numerous and more poisonous.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/tentacruel-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/tentacruel-l.png',
  },
  {
    id: 'item-16',
    name: "Farfetch'd",
    description: "Farfetch'd is a Normal/Flying type Pokémon. Farfetch'd is very protective of its leek, and can use the vegetable to attack opponents, even as Farfetch'd moves out of harm's way.",
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/farfetch_d-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/farfetch_d-l.png',
  },
  {
    id: 'item-17',
    name: 'Voltorb',
    description: 'Voltorb is an electric-type pokemon first found in the original Pokemon Red/Blue. Voltorb is commonly mistaken for a hidden pokeball, often to the detriment of the one who finds it.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/voltorb-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/voltorb-l.png',
  },
  {
    id: 'item-18',
    name: 'Rhyhorn',
    description: 'Rhyhorn is a ground/rock-type pokemon first found in the original Pokemon Red/Blue. Rhyhorn has a short stocky body that it uses to full advantage by rushing opponents to hit them with his horn-adorned head. It evolves into Rhydon when it reaches level 42.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/rhyhorn-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/rhyhorn-l.png',
  },
  {
    id: 'item-19',
    name: 'Tangela',
    description: 'Tangela is a grass-type pokemon first found in the original Pokemon Red/Blue. Tangela uses vines growing out of its body to obscure it so that only its eyes and feet can be seen.',
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/tangela-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/tangela-l.png',
  },
  {
    id: 'item-20',
    name: 'Mr. Mime',
    description: "Mr. Mime is a psychic-type pokemon from the original Pokemon Red/Blue. Like his name indicates, this pokemon doesn't say much - but watch out! Mr. Mime can copy even the most deadly attack and use it as its own.",
    thumbImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/mr_mime-s.png',
    largeImage: 'https://raw.githubusercontent.com/cbolson/assets/refs/heads/main/codepen/pokemon/mr_mime-l.png',
  },
];

const PokemonGallery = () => {
  const [selectedId, setSelectedId] = useState<string>('item-1');
  const [isInView, setIsInView] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const items = pokemonData.length;
  const selectedIndex = pokemonData.findIndex(p => p.id === selectedId);

  // Only show when section is scrolled into view (after Our Work finishes)
  useEffect(() => {
    const checkInView = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const isMobile = window.innerWidth < 768;
      
      // Much stricter check on mobile - only show when section is at or near top of viewport
      // On mobile: section top must be within 100px of viewport top (very strict)
      // On desktop: section top must be below 80% of viewport
      const threshold = isMobile ? 100 : viewportHeight * 0.8;
      
      // Only show when section is actually scrolled into view (scrolled DOWN past the last slide)
      // This ensures it only appears after scrolling DOWN, not while still on the last slide
      if (rect.top < threshold && rect.top > -rect.height * 0.3) {
        setIsInView(true);
      } else {
        // Section is not in view - hide it
        setIsInView(false);
      }
    };

    const handleScroll = () => {
      requestAnimationFrame(checkInView);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    checkInView();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center bg-transparent py-12 sm:py-16 md:py-20 px-4"
      style={{ 
        opacity: isInView ? 1 : 0,
        transition: 'opacity 0.5s ease-in-out',
        pointerEvents: isInView ? 'auto' : 'none',
      }}
    >
      <style>{`
        @import url(https://fonts.bunny.net/css?family=abel:400);
        
        .pokemon-gallery {
          --base-rotation: 0deg;
          --full-circle: 360deg;
          --items: ${items};
          --radius: 35vw;
          --duration: 300ms;
          --cards-container-size: calc(var(--radius) * 2);
          --thumb-size: 25px;
          --image-size: calc(var(--radius));
          --image-y: 0%;
          --labels-offset: calc(var(--radius) * -1);
          --title-top: calc(var(--thumb-size) * -3);
          --info-top: calc(100% + 1.5rem);
          --info-width: 100%;
          
          position: relative;
          width: var(--cards-container-size);
          height: var(--cards-container-size);
          aspect-ratio: 1;
          border-radius: 50%;
          perspective: 1000px;
          transition: transform 0.3s ease-in-out var(--duration);
          list-style: none;
          margin: 0;
          padding: 0;
          max-width: 90vw;
          max-height: 90vw;
        }
        
        @media (min-width: 640px) {
          .pokemon-gallery {
            --radius: 30vw;
            --thumb-size: 30px;
            --info-top: calc(100% + 2rem);
          }
        }
        
        @media (min-width: 800px) {
          .pokemon-gallery {
            --radius: 30vw;
            --thumb-size: 40px;
            --title-top: 2rem;
          }
        }
        
        @media (min-width: 1200px) {
          .pokemon-gallery {
            --radius: 20vw;
            --thumb-size: 50px;
            --image-y: -20%;
            --info-width: min(100% - 2rem, 65%);
            --info-top: calc(var(--image-size) * 1.3);
          }
        }
        
        .pokemon-gallery {
          transform: rotate(calc(var(--base-rotation) - (var(--index) * var(--full-circle) / var(--items))));
          --index: ${selectedIndex};
        }
        
        .pokemon-item {
          position: absolute;
          inset: 0;
          margin: 0;
          padding: 0;
          transform-origin: center;
          display: grid;
          place-content: center;
          transform: rotate(calc(var(--i) * 360deg / var(--items)));
          pointer-events: none;
        }
        
        .pokemon-label {
          position: absolute;
          inset: 0;
          margin: auto;
          transform: translateY(var(--labels-offset));
          width: var(--thumb-size);
          height: var(--thumb-size);
          cursor: pointer;
          pointer-events: initial;
          transition: var(--duration) ease-in-out;
        }
        
        .pokemon-thumb {
          transform-origin: center;
          width: 100%;
          scale: var(--label-scale, 1);
          opacity: var(--label-opacity, 1);
          transition: scale var(--duration) ease-in-out, opacity var(--duration) ease-in-out;
        }
        
        .pokemon-gallery:has(.pokemon-label:hover) .pokemon-label {
          --label-scale: 0.75;
        }
        
        .pokemon-item:has(+ .pokemon-item > .pokemon-label:hover) > .pokemon-label,
        .pokemon-item:has(.pokemon-label:hover) + .pokemon-item > .pokemon-label {
          --label-scale: 1.25;
        }
        
        .pokemon-label:hover .pokemon-thumb {
          --label-scale: 1.5;
        }
        
        .pokemon-large-image {
          width: var(--image-size);
          height: var(--image-size);
          object-fit: contain;
          z-index: 52;
          transform: translateY(var(--image-y));
          transition-property: opacity, scale, width, height, transform, filter;
          transition-duration: var(--duration);
          transition-timing-function: ease-in-out;
          transition-delay: var(--item-delay, 0ms), var(--item-delay, 0ms), 0ms, 0ms, 0ms, 0ms;
          pointer-events: initial;
          opacity: var(--item-opacity, 0);
          scale: var(--item-scale, 0);
          filter: drop-shadow(0px 0px 5px rgba(255, 255, 255, 0.25));
        }
        
        .pokemon-item.selected .pokemon-large-image:hover {
          transform: translateY(var(--image-y)) rotateY(-30deg) rotateX(-5deg);
          transition-delay: 0ms;
          filter: drop-shadow(15px 10px 5px rgba(255, 255, 255, 0.25));
        }
        
        .pokemon-title,
        .pokemon-description {
          position: absolute;
          left: 50%;
          text-align: center;
          transform: translate(-50%, 0);
          transform-origin: center;
        }
        
        .pokemon-title {
          top: var(--title-top);
          opacity: var(--title-opacity, 0);
          translate: 0 var(--title-y, -30px);
          transition: var(--duration) ease-in-out var(--title-delay, 0ms);
        }
        
        .pokemon-description {
          top: var(--info-top);
          margin: 0 auto;
          width: var(--info-width);
          z-index: 2;
          font-size: clamp(0.8rem, 3.5vw + 0.05rem, 1.1rem);
          text-wrap: balance;
          opacity: var(--info-opacity, 0);
          translate: 0 var(--info-y, 30px);
          transition: var(--duration) ease-in-out var(--info-delay, 0ms);
        }
        
        .pokemon-item.selected {
          --label-opacity: 0.25;
          --label-scale: 1;
          --item-scale: 1;
          --item-opacity: 1;
          --item-delay: calc(var(--duration) * 2);
          --title-opacity: 1;
          --title-y: 0;
          --title-delay: calc(var(--duration) * 3);
          --info-opacity: 1;
          --info-y: 0;
          --info-delay: calc(var(--duration) * 3);
          z-index: 99;
        }
      `}</style>
      
      <ul className="pokemon-gallery">
        {pokemonData.map((pokemon, index) => (
          <li
            key={pokemon.id}
            className={`pokemon-item ${selectedId === pokemon.id ? 'selected' : ''}`}
            style={{ '--i': index } as React.CSSProperties}
            data-name={pokemon.name}
          >
            <label
              htmlFor={pokemon.id}
              className="pokemon-label"
              onClick={() => setSelectedId(pokemon.id)}
            >
              <img
                src={pokemon.thumbImage}
                alt={pokemon.name}
                className="pokemon-thumb"
                loading="lazy"
              />
            </label>
            <img
              src={pokemon.largeImage}
              alt={pokemon.name}
              className="pokemon-large-image"
              loading="lazy"
            />
            <h2 className="pokemon-title text-foreground font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl">
              {pokemon.name}
            </h2>
            <p className="pokemon-description text-muted-foreground px-4">
              {pokemon.description}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PokemonGallery;

