import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FEATURED_ITEM_IDS, MENU_ITEMS, type MenuItem } from '../data/cafeData';

const dishImages: Record<string, string> = {
  'biscoff-freakshake': '/images/dish-shake.webp',
  'bbq-pizza': '/images/dish-pizza.webp',
  'red-sauce-pasta': '/images/dish-pasta.webp',
};
const garnishImages = { biscuit: '/images/bit-biscuit.svg', olive: '/images/bit-olive.svg' };

function DishArt({ item, className = '' }: { item: MenuItem; className?: string }) {
  return <img src={dishImages[item.id]} alt={item.media?.alt ?? item.name} draggable={false} className={`dish-float-image ${className}`} />;
}

function DishCopy({ item }: { item: MenuItem }) {
  return (
    <motion.article
      className="featured-active-copy"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, pointerEvents: 'none' }}
      transition={{ duration: 0.24, ease: 'easeOut' }}
    >
      <motion.div className="featured-menu-detail-meta" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25, delay: 0.06 }}>
        <span>{item.badge || 'House Selection'}</span>
        <span>{item.priceLabel}</span>
      </motion.div>
      <motion.h3 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.13 }}>{item.name}</motion.h3>
      <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.2 }}>
        {item.description ?? 'A cafe favorite, made for your next visit.'}
      </motion.p>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.27 }}>
        <Link to={`/menu#${item.categoryId}`}>
          See menu <ArrowRight aria-hidden="true" size={15} />
        </Link>
      </motion.div>
    </motion.article>
  );
}

function ScrollingDish({
  item,
  index,
  progress,
  pointerX,
  pointerY,
  active,
  inView,
}: {
  item: MenuItem;
  index: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  pointerX: ReturnType<typeof useMotionValue<number>>;
  pointerY: ReturnType<typeof useMotionValue<number>>;
  active: boolean;
  inView: boolean;
}) {
  const intervals = [
    [0, 0.11, 0.27, 0.36],
    [0.28, 0.39, 0.56, 0.68],
    [0.60, 0.72, 0.88, 1],
  ][index];
  const [enter, settled, exit, gone] = intervals;
  const x = useTransform(progress, [enter, settled, exit, gone], index === 0 ? ['0%', '0%', '0%', '-36%'] : ['40%', '0%', '0%', '-36%']);
  const y = useTransform(progress, [enter, settled, exit, gone], index === 0 ? ['0%', '0%', '0%', '-24%'] : ['38%', '0%', '0%', '-24%']);
  const scale = useTransform(progress, [enter, settled, exit, gone], index === 0 ? [1, 1, 1, 0.58] : [0.72, 1, 1, 0.58]);
  const rotate = useTransform(progress, [enter, settled, exit, gone], index === 0 ? [0, 0, 0, -12] : [18, 0, 0, -12]);
  const opacity = useTransform(progress, [enter, settled, exit, gone], index === 0 ? [1, 1, 1, 0] : [0, 1, 1, 0]);
  const tiltX = useTransform(pointerY, (value) => value * 0.6);
  const tiltY = useTransform(pointerX, (value) => value * 0.7);
  const garnishOpacity = useTransform(progress, [enter, settled, exit, gone], [0, 1, 1, 0]);
  const garnishX = useTransform(progress, [enter, settled, exit, gone], ['42%', '0%', '0%', '-20%']);
  const garnishY = useTransform(progress, [enter, settled, exit, gone], ['34%', '0%', '0%', '-30%']);
  const garnish = index === 0 ? garnishImages.biscuit : garnishImages.olive;

  return (
    <motion.div className={`featured-dish featured-dish-${index + 1}${inView ? ' is-active' : ''}`} style={{ x, y, scale, rotate, opacity }} aria-hidden="true">
      <motion.div className="featured-dish-tilt" style={{ rotateX: tiltX, rotateY: tiltY }}>
        <div className="featured-dish-shadow" />
        <DishArt item={item} />
      </motion.div>
      {[0, 1, 2].map((piece) => (
        <motion.img
          key={`${item.id}-garnish-${piece}`}
          src={garnish}
          alt=""
          className={`featured-garnish featured-garnish-${piece + 1}`}
          style={{ opacity: garnishOpacity, x: garnishX, y: garnishY }}
        />
      ))}
      <span className="sr-only">{active ? `${item.name} featured` : ''}</span>
    </motion.div>
  );
}

export default function FeaturedMenu() {
  const featured = FEATURED_ITEM_IDS.map((id) => MENU_ITEMS.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.08 });
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] });
  const pointerX = useSpring(useMotionValue(0), { stiffness: 90, damping: 22 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 90, damping: 22 });

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setActiveIndex(value < 0.30 ? 0 : value < 0.62 ? 1 : 2);
  });

  const handlePointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 9);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * -7);
  };

  return (
    <section ref={sectionRef} className={`featured-menu-section${reduceMotion ? ' featured-reduced' : ''}`}>
      <div className="featured-menu-sticky">
        <div className="featured-menu-inner">
          <div className="featured-menu-heading">
            <div>
              <p className="featured-menu-eyebrow">House Favorites</p>
              <h2>Most talked about in Ulwe.</h2>
            </div>
            <Link to="/menu" className="featured-menu-all-link">
              View Complete Menu <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </div>

          <div className="featured-menu-content">
            <aside className="featured-menu-info">
              <div className="featured-progress" aria-label={`Dish ${activeIndex + 1} of 3`}>
                {featured.map((item, index) => (
                  <span key={item.id} className={index === activeIndex ? 'is-current' : ''}>{String(index + 1).padStart(2, '0')}</span>
                ))}
              </div>
              {reduceMotion ? (
                <div className="featured-static-copy-list">
                  {featured.map((item) => (
                    <article key={item.id}>
                      <DishArt item={item} className="featured-static-dish-art" />
                      <div className="featured-menu-detail-meta"><span>{item.badge || 'House Selection'}</span><span>{item.priceLabel}</span></div>
                      <h3>{item.name}</h3>
                      <p>{item.description ?? 'A cafe favorite, made for your next visit.'}</p>
                      <Link to={`/menu#${item.categoryId}`}>See menu <ArrowRight size={15} /></Link>
                    </article>
                  ))}
                </div>
              ) : (
                <AnimatePresence mode="wait" initial={false}>
                  <DishCopy key={featured[activeIndex].id} item={featured[activeIndex]} />
                </AnimatePresence>
              )}
            </aside>

            <div className="featured-menu-stage" onMouseMove={handlePointerMove} onMouseLeave={() => { pointerX.set(0); pointerY.set(0); }}>
              {featured.map((item, index) => (
                <div className={`featured-glow featured-glow-${index + 1}${activeIndex === index ? ' is-current' : ''}`} key={`${item.id}-glow`} />
              ))}
              {featured.map((item, index) => (
                <ScrollingDish
                  key={item.id}
                  item={item}
                  index={index}
                  progress={scrollYProgress}
                  pointerX={pointerX}
                  pointerY={pointerY}
                  active={activeIndex === index}
                  inView={inView}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="featured-menu-mobile">
        <header className="featured-menu-mobile-heading">
          <p className="featured-menu-eyebrow">House Favorites</p>
          <h2>Most talked about in Ulwe.</h2>
          <Link to="/menu" className="featured-menu-all-link">View Complete Menu <ArrowRight size={17} /></Link>
        </header>
        {featured.map((item, index) => (
          <article className="featured-mobile-dish" key={item.id}>
            <div className={`featured-mobile-art featured-mobile-art-${index + 1}`}>
              <div className={`featured-mobile-glow featured-glow-${index + 1}`} />
              <DishArt item={item} />
              {[0, 1].map((piece) => <img key={piece} src={index === 0 ? garnishImages.biscuit : garnishImages.olive} alt="" className={`mobile-garnish mobile-garnish-${piece + 1}`} />)}
            </div>
            <div className="featured-menu-detail-meta"><span>{item.badge || 'House Selection'}</span><span>{item.priceLabel}</span></div>
            <h3>{item.name}</h3>
            <p>{item.description ?? 'A cafe favorite, made for your next visit.'}</p>
            <Link to={`/menu#${item.categoryId}`}>See menu <ArrowRight aria-hidden="true" size={15} /></Link>
          </article>
        ))}
        <Link to="/menu" className="featured-mobile-complete">View Complete Menu <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}
