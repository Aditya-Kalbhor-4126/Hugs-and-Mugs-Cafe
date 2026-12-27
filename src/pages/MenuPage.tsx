import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/cafeData';

const STARS = [
  { word: 'BBQ', name: 'BBQ Paneer / Chicken Pizza', line: 'Bell pepper, BBQ sauce, thin crust', price: '₹339 · 10″ ₹439', img: '/images/bbq-pizza.jpeg', bg: '#7a2e1d' },
  { word: 'PASTA', name: 'Arrabiata Pasta', line: 'Red sauce, penne, macaroni or spaghetti', price: 'Veg ₹355 · Chicken ₹395', img: '/images/red-sauce-pasta.jpeg', bg: '#8f1f2c' },
  { word: 'SHAKE', name: 'Lotus Biscoff Freakshake', line: 'Thick, chocolatey, loaded with Biscoff', price: '', img: '/images/biscoff-shake.png', bg: '#8a5a17' },
];

// Name|price|mark (v veg, n non-veg, b both). A trailing * on the name means bestseller.
const FOOD: [string, string, string][] = [
  ['Soups', '', 'Tomato Basil Garlic|289|v;Cream of Mushroom|309|v;Broccoli and Almond|339|v;Cream Chicken and Coriander|339|n'],
  ['Salads', 'Veg / chicken. Dressings: Italian, orange mustard, tahina yoghurt, mint vinaigrette, garlic basil (not for Caesar)', 'Caesar|309 / 339|b;Roasted Chicken|359|n;Mexican|329 / 359|b;Lebanese Hummus (Falafel / Chicken)|359|b;Farm Fresh|329 / 359|b;Exotic Veggie|329 / 359|b;Egg White and Chicken*|359|n;Grilled Chicken and Avocado|409|n'],
  ['Wraps', 'Served with a small portion of fries', 'Egg Wrap*|255|n;Mexican Wrap (Veg / Chicken)|265 / 285|b;Butter Paneer / Chicken Roll|285|b;Paneer / Chicken Tikka Roll|285|b;Peri Peri Hummus Paneer / Chicken|285|b'],
  ['Fries', 'Dips: peri peri or mustard 60, cheese sauce 85', 'Classic|169|v;Peri Peri|219|v;Cheesy|249|v;Chicken Keema Cheesy|329|n;Potato Wedges|219|v;Peri Peri Wedges|259|v'],
  ['Munchies', '', 'Onion Rings|269|v;Hash Brown (6 pcs)|269|v;Garlic Bread with Cheese|239|v;Cheese Chilli Toast|239|v;Potato Cheese Balls|309|v;Stir Fry Veggies|329|v;Stir Dry Mushroom|329|v;Mozzarella Cheese Sticks|359|v;Chicken Popcorn|339|n;Breaded Chicken Sticks|359|n;Fish and Chips|389|n'],
  ['Nachos', '', 'Classic*|309|v;Grilled Chicken|359|n;Chicken Keema|359|n;Butter Chicken|359|n'],
  ['Pizza', 'Thin crust, 8″ / 10″', 'Margherita|300 / 400|v;Garden Special|319 / 419|v;Pesto and Sundried Tomato|339 / 439|v;Italian Veg / Chicken|339 / 439|b;Exotic Veg*|339 / 439|v;Spicy Garlic Paneer / Chicken|339 / 439|b;Tandoori Paneer / Chicken|339 / 439|b;Pesto Paneer / Chicken|339 / 439|b;BBQ Paneer / Chicken|339 / 439|b;Butter Paneer / Chicken|359 / 459|b;Meat Mania|359 / 459|n;Peri Peri Paneer / Chicken|359 / 459|b'],
  ['Pasta', 'Veg / chicken. Penne, macaroni or spaghetti; whole wheat penne 80', 'Arrabiata|355 / 395|b;Alfredo*|355 / 395|b;Mix Sauce|355 / 395|b;Pesto|355 / 395|b;Chicken and Mushroom White Sauce|395|n;Spaghetti Aglio e Olio|355 / 395|b;Mac and Cheese|385 / 425|b;Butter Paneer / Chicken Mac and Cheese|425|b;Baked Lasagna|425|b'],
  ['Risotto', 'Veg / chicken', 'Creamy Mushroom|430 / 460|b;Sun Dried Tomato|430 / 460|b;Pesto|430 / 460|b'],
  ['Mains & Steaks', '', 'All Veggies|409|v;Stroganoff Chicken|429|n;Steaks (Paneer / Chicken / Fish)*|389 / 389 / 489|b;Parmesan Chicken|450|n;Thai Curry (Veg / Chicken)|425 / 450|b;Buddha Bowl (Paneer / Chicken / Fish)|450 / 450 / 550|b'],
  ['Italian Platters', 'Cheese sauce, 6 garlic bread, salad, sautéed veg, fries', 'Paneer Platter|495|v;Chicken Platter|495|n'],
  ['Veg Sizzlers', 'With vegetables and salad. Choose rice or pasta, sauce and potato', 'Potato and Cottage Cheese|595|v;Mushroom and Cheese|595|v;Shashlik Paneer|615|v;Pesto Paneer|615|v;Paneer Tikka|615|v;Peri Peri Paneer|615|v;Cajun Paneer|615|v;Exotic Vegetable|615|v'],
  ['Add ons', 'Availability varies by section', 'Veggies, paneer or cheese|85|v;Chicken, sausage or salami|85|n;Boiled egg|85|n;Parmesan cheese|99|v;Garlic bread (2 pcs)|80|v;Herb garlic or Mexican rice|150|v'],
];

const DRINKS: [string, string, string][] = MENU_CATEGORIES.filter((c) => c.group !== 'food').map((c) => [
  c.label,
  '',
  MENU_ITEMS.filter((i) => i.categoryId === c.id)
    .map((i) => `${i.name}|${i.priceLabel.includes('TBD') ? '' : i.priceLabel.replace('₹', '')}|${i.dietary === 'veg' ? 'v' : i.dietary === 'nonveg' ? 'n' : ''}`)
    .join(';'),
]);
const ALL = [...FOOD, ...DRINKS].filter((s) => s[2]);

const CSS = `
.mp{background:#f8f0e6;color:#3b1f16;min-height:100vh}
.stage{color:#fff;transition:background .7s;overflow:hidden;position:relative;padding:96px 20px 28px;text-align:center}
.word{position:absolute;inset:100px 0 auto;font:700 27vw/1 Georgia,serif;opacity:.1;animation:in .8s both}
.plate{position:relative;width:min(70vw,340px);aspect-ratio:1;border-radius:50%;object-fit:cover;border:8px solid #fff3;box-shadow:0 30px 50px #0007;animation:pop .8s cubic-bezier(.2,1.4,.4,1) both,float 4s .8s ease-in-out infinite}
.bit{position:absolute;width:18px;height:18px;border-radius:5px;background:#fff3;animation:float 5s ease-in-out infinite}
.txt{position:relative;animation:in .6s .15s both}.txt h2{font:600 clamp(26px,5vw,44px) Georgia,serif;margin:18px 0 4px}
.pick{display:flex;gap:12px;justify-content:center;margin-top:18px}.pick button{width:52px;height:52px;border-radius:50%;background-size:cover;opacity:.6}.pick button[aria-pressed=true]{opacity:1;outline:3px solid #fff;outline-offset:2px}
.tabs{position:sticky;top:62px;z-index:5;display:flex;gap:8px;overflow-x:auto;padding:12px 20px;background:#f8f0e6}
.tabs button{white-space:nowrap;padding:8px 16px;border-radius:99px;border:1px solid #9c4f1c}.tabs button[aria-pressed=true]{background:#9c4f1c;color:#fff}
.list{max-width:720px;margin:auto;padding:16px 20px 120px}.list h3{font:600 34px Georgia,serif}
.row{display:flex;align-items:baseline;gap:8px;padding:11px 0;animation:in .45s both}.row i{flex:1;border-bottom:2px dotted #3b1f1640}
.dot{width:9px;height:9px;border-radius:50%;flex:none}.v{background:#2e7d32}.n{background:#c62828}.b{background:linear-gradient(90deg,#2e7d32 50%,#c62828 50%)}
.tag{font-size:12px;color:#9c4f1c;font-style:italic}
@keyframes in{from{opacity:0;transform:translateY(18px)}}
@keyframes pop{from{opacity:0;transform:scale(.6) rotate(-40deg)}}
@keyframes float{50%{translate:0 -12px;rotate:2deg}}
@media(prefers-reduced-motion:reduce){.mp *{animation:none!important}}`;

export default function MenuPage() {
  const [star, setStar] = useState(0);
  const [tab, setTab] = useState(0);
  const s = STARS[star];
  const [title, note, items] = ALL[tab];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setStar((star + 1) % STARS.length), 4500);
    return () => clearTimeout(t);
  }, [star]);

  return (
    <div className="mp">
      <style>{CSS}</style>
      <section className="stage" style={{ background: s.bg }}>
        <Link to="/" style={{ position: 'absolute', top: 76, left: 20, zIndex: 1 }}>Back to home</Link>
        {[12, 24, 78, 88].map((x, i) => (
          <span key={x} className="bit" style={{ left: `${x}%`, top: `${25 + (i % 2) * 35}%`, animationDelay: `${i}s` }} />
        ))}
        <div key={star}>
          <div className="word" aria-hidden="true">{s.word}</div>
          <img className="plate" src={s.img} alt={s.name} />
          <div className="txt">
            <h2>{s.name}</h2>
            <p>{s.line}</p>
            <strong>{s.price}</strong>
          </div>
        </div>
        <div className="pick">
          {STARS.map((d, i) => (
            <button key={d.name} aria-label={d.name} aria-pressed={i === star} onClick={() => setStar(i)} style={{ backgroundImage: `url(${d.img})` }} />
          ))}
        </div>
      </section>

      <nav className="tabs">
        {ALL.map(([label], i) => (
          <button key={label} aria-pressed={i === tab} onClick={() => setTab(i)}>{label}</button>
        ))}
      </nav>

      <section className="list" key={title}>
        <h3>{title}</h3>
        <p>{note}</p>
        {items.split(';').map((row, i) => {
          const [name, price, mark] = row.split('|');
          return (
            <div className="row" key={name} style={{ animationDelay: `${i * 45}ms` }}>
              <span className={`dot ${mark}`} aria-label={mark === 'v' ? 'Veg' : mark === 'n' ? 'Non-veg' : 'Veg or non-veg'} />
              <span>
                {name.replace('*', '')} {name.endsWith('*') && <span className="tag">bestseller</span>}
              </span>
              <i />
              <b>{price && `₹${price}`}</b>
            </div>
          );
        })}
        <p className="tag">5% GST applicable</p>
      </section>
    </div>
  );
}
