import { useEffect, useState } from 'react';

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
  ['Eggs', '3 eggs, hash brown, multigrain bread, butter', 'Fried|199|e;Sunny Side Up / Masala*|199 / 209|e;Boiled|199|e;Scrambled|249|e;Bhurji|249|e'],
  ['Speciality Eggs', '', 'Turkish Eggs|339|e;Butter Garlic Eggs|299|e;Chef’s Speciality (chicken keema)*|339|n;French Toast / Tiramisu French Toast|299 / 350|e'],
  ['Omelette', 'With hash brown, bread and butter', 'Plain|199|e;Masala|209|e;Cheese|209|e;Mushroom and Herbs|249|e;Sausage|259|n;Grilled Chicken|259|n;Stuffed Chicken Keema|259|n;Egg White / Masala Egg White|239 / 259|e'],
  ['Big Breakfast', 'Includes potato and a beverage', 'English Breakfast*|409|n;Vegetarian Breakfast|409'],
  ['Breakfast Sandwiches', 'Bestseller section', 'Spinach and Paneer Croissant|379;Fried Egg Brioche|379|e;Cream Cheese and Egg Croissant|379|e;Cream Cheese and Salami Croissant|409|n'],
  ['Breakfast Options', '', 'Mashed Potato|279;Avocado on Toast|379;Avocado Bruschetta|419;Mushroom on Toast|379;Avocado Scrambled Egg Toast|439|e;Chicken / Mutton Keema Pav|350 / 450|n'],
  ['Grilled', '', 'Sausages with Mashed Potatoes|369|n;Paneer / Chicken|369|b;Barbeque Paneer / Chicken|369|b;Peri Peri Paneer / Chicken*|369|b;Chicken Satay|369|n;Fish|419|n;Peri Peri Fish|439|n'],
  ['Sandwiches', 'Herb panini or multigrain, with fries', 'Vegetable Grill|269;Exotic Veg|319;Masala Omelette|269|e;Coleslaw Veg / Egg / Chicken|259 / 269 / 279|b;Spinach and Corn|289;Tandoori Paneer / Chicken|299|b;Spicy Garlic Paneer / Chicken*|299|b;Grilled Chicken|299|n;Pesto Paneer / Chicken|309|b;Avocado, Sundried Tomato and Cheese|399;Avocado, Grilled Chicken and Sundried Tomato|425|n'],
  ['Burgers', 'With fries', 'Crispy Veg / Chicken / Fish|260 / 290 / 315|b;Grilled Pesto Veg / Chicken|300|b;Grilled Veg Cheese|280;BBQ Grilled Veg Cheese|300;Grilled Chicken Cheese|300|n;BBQ Chicken Grilled Cheese|320|n;Grilled Peri Peri Chicken*|320|n;Chef’s Speciality|335|n;Chicken Steak|375|n;Grilled Lamb|425|n'],
  ['Lebanese', '', 'Hummus with Pita*|319;Falafel Hummus with Pita|349;Grilled Chicken Hummus Pita|359|n;Butter Chicken Hummus Pita|359|n'],
  ['Non-veg Sizzlers', 'Choice of rice or pasta, sauce and potato', 'Shashlik Chicken|615|n;Pesto Chicken|615|n;Lemon and Herb Chicken*|615|n;Herbed Chicken Sausage|615|n;Peri Peri Chicken|615|n;Chicken Tikka|615|n;Cajun Chicken|615|n;Lemon and Herb Basa Fish Steak*|695|n'],
  ['Signature Coffee', 'Regular / large. Lactose free milk available', 'Espresso / Double|139 / 159;Filter Coffee|189 / 219;Americano|159 / 189;Cappuccino|189 / 219;Cinnamon Cappuccino*|199 / 229;Café Latte|189 / 219;Café Mocha|209 / 229;Brownie Mocha|229 / 259;Nutella Latte|229 / 259;Biscoff Latte|249 / 279;Irish Coffee|225;Affogato|225;Cardamom Rose Cappuccino|249 / 279;Pistachio Cappuccino|249 / 279'],
  ['Hot Chocolate', '', 'Classic*|229;Caramel|249;Marshmallow|289;Belgium|309;Nutella|309;French|329'],
  ['Chai', '', 'Lemon Black Tea|140;Masala Chai|160;Adrak Chai*|160;Elaichi Chai|160;Saffron Tea|160'],
  ['Green Tea', '', 'Classic|140;Lemon*|150;Kashmiri Kawa|185;Jasmine|185;Rose|185;Moroccan Mint|185'],
  ['Iced Tea', '', 'Lemon*|215;Peach|215;Green Apple / Strawberry|215'],
  ['Mojito', '', 'Virgin|215;Blueberry*|215;Peach / Strawberry / Green Apple|215;Go Green|215'],
  ['Mocktails', '', 'Blue Spritzer|235;Citrus Blast|255;Fruit Exotica|255;Peach Strawberry Fizz|255;Guava Chilli|275;Pomegranate Mint|275'],
  ['Lemonade', '', 'Peach|205;Strawberry|205;Cucumber|205;Rose|205'],
  ['Cold Pressed Juice', '', 'Nourish Yourself|250;Skin Care|250;Detox|250;Classic Green|250;Valencia Orange|330'],
  ['Cold Coffee', '', 'Iced Americano|210;Cold Coffee Blended / Iced|220;Café Mocha Blended / Iced|240;Nutella Blended / Iced|250'],
  ['Speciality Coffee', '', 'Iced Tonic Water Espresso|250;Sparkling Orange Espresso|295;Iced Vietnamese|295;Iced Pistachio Latte|295;Iced Spanish Latte|325;Iced Tiramisu|375'],
  ['Matcha', '', 'Hot Vanilla Latte|230 / 260;Iced Vanilla Latte|260;Iced Strawberry|375;Iced Mango|375;Iced Biscoff|375'],
  ['Frappe', '', 'Café|245;Chocolate with Oreo*|245;Caramel|245;Peanut Butter|245'],
  ['Cold Brew', '', 'Classic|225;Cranberry|275;Orange|275'],
  ['Shakes', '', 'Cookie Monster|245;Mango Mania|245;Very Berry Strawberry|245;KitKat|245;Brownie Mocha*|260;Chocolate Overload|270;Nutella Cookie|270;Belgium Chocolate|280'],
  ['Freak Shakes', '', 'Mocha Cookie|350;Lotus Biscoff Chocolate|350;Mission Impossible Chocolate|425'],
  ['Smoothies', 'No added sugar', 'Banana Yoghurt Granola|309;Banana Blueberry Yoghurt|309;Mango Banana Passionfruit|309;Avocado Banana|349;Berries Punch|425'],
  ['Protein Shakes', '', 'Cold Coffee|309;Peanut Butter Coffee|309;Coffee Banana|309;Chocolate|309;Chocolate Banana|309'],
  ['Pancakes and Waffles', 'With whipped cream; waffles add ice cream', 'Classic Maple*|219;Belgium Chocolate|239;Nutella|239;Peanut Butter|239;Oreo / KitKat / Cookie / Brownie|259;Berry Blast|259;Nutella Cookie|259'],
  ['Tea Time', '', 'Double Chocolate Chip Muffin|130;Chocolate Chip Cookie|130;Croissant|170;Nutella Croissant|200;Biscoff Croissant|200;Tiramisu Croissant|249|e'],
  ['Desserts', '', 'Chocolate Truffle Pastry*|209;Death by Chocolate Pastry|229;Chocolate Nutella Pastry|229;Biscoff Chocolate Pastry|229;Warm Apple Pie|239|e;Fudge Brownie|179;Sizzling Brownie|279;Tres Leches|299|e;Tiramisu|249|e;Carrot Cake with Cheese Cream Frosting|225;Chocolate Divine Pull Me Up Cake|325'],
  ['Cheesecake Slices', '', 'Chilled Blueberry*|219;Chilled Nutella|219;Chilled Strawberry|219;Chilled Biscoff|239;Baked Blueberry*|239|e;Baked Nutella|239|e;Baked Strawberry|239|e;Baked Biscoff|249|e;Classic Burnt Basque*|260|e;Nutella Burnt Basque|290|e;Biscoff Burnt Basque|290|e'],
  ['Celebration Cakes', '300 g / 500 g / 1 kg', 'Chocolate Truffle|450 / 650 / 1300;Death by Chocolate|550 / 750 / 1500;Nutella Chocolate|550 / 750 / 1500;Biscoff Chocolate|575 / 775 / 1550'],
  ['Whole Cheesecakes', '300 g / 500 g / 1 kg', 'Baked Blueberry / Strawberry / Nutella|600 / 800 / 1600|e;Baked Biscoff|625 / 825 / 1650|e;Chilled Blueberry / Strawberry / Nutella|575 / 775 / 1550;Chilled Biscoff|600 / 800 / 1600'],
];

const GROUPS: Record<string, string> = {
  Breakfast: 'Eggs,Speciality Eggs,Omelette,Big Breakfast,Breakfast Sandwiches,Breakfast Options',
  Bites: 'Soups,Salads,Wraps,Fries,Munchies,Nachos,Sandwiches,Burgers,Lebanese',
  Mains: 'Pizza,Pasta,Risotto,Grilled,Mains & Steaks,Italian Platters,Veg Sizzlers,Non-veg Sizzlers,Add ons',
  Coffee: 'Signature Coffee,Cold Coffee,Speciality Coffee,Cold Brew,Frappe,Hot Chocolate',
  Drinks: 'Chai,Green Tea,Iced Tea,Matcha,Mojito,Mocktails,Lemonade,Cold Pressed Juice,Shakes,Freak Shakes,Smoothies,Protein Shakes',
  Sweet: 'Pancakes and Waffles,Tea Time,Desserts,Cheesecake Slices,Celebration Cakes,Whole Cheesecakes',
};
const MARKS: Record<string, string> = { '': 'Everything', v: 'Veg', n: 'Non-veg', b: 'Veg or non-veg', e: 'Egg' };

// name, big word, colour, floating bits, price, photo file in public/images
const STARS = [
  ['Cinnamon Cappuccino', 'CINNAMON', '#6f4326', '☕', '199 / 229', 'cinnamon-cappuccino.jpg'],
  ['Belgium Hot Chocolate', 'COCOA', '#3f2119', '🍫', '309', 'belgium-hot-chocolate.jpg'],
  ['Carrot Cake with Cheese Cream Frosting', 'CARROT', '#a9541d', '🥕', '225', 'carrot-cake.jpg'],
  ['Lotus Biscoff Chocolate Freakshake', 'BISCOFF', '#8a5a17', '🍪', '350', 'biscoff-shake.png'],
  ['Steaks: Paneer / Chicken / Fish', 'STEAK', '#5d1f24', '🥩', '389 / 389 / 489', 'steak.jpg'],
  ['Pesto Paneer Sizzler', 'SIZZLE', '#2f5233', '🌿', '615', 'pesto-sizzler.jpg'],
  ['BBQ Paneer / Chicken Pizza', 'BBQ', '#8a2f1c', '🍕', '339 / 439', 'bbq-pizza.jpeg'],
  ['Creamy Mushroom Risotto', 'RISOTTO', '#66553c', '🍄', '430 / 460', 'mushroom-risotto.jpg'],
];

const CSS = `
.mp{background:#f8f0e6;color:#3b1f16;min-height:100vh;padding-bottom:110px}
.stage{color:#fff;position:relative;overflow:hidden;padding:100px 20px 24px;transition:background .7s}
.word{position:absolute;left:0;right:0;top:34%;text-align:center;font:700 18vw/1 Georgia,serif;opacity:.1;animation:in .8s both}
.hero{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:24px 64px;min-height:360px;position:relative;text-align:center}
.plate{width:min(68vw,320px);aspect-ratio:1;border-radius:50%;overflow:hidden;border:8px solid #fff3;box-shadow:0 30px 50px #0007;display:grid;place-items:center;font-size:110px;animation:pop .8s cubic-bezier(.2,1.4,.4,1) both}
.plate img{width:100%;height:100%;object-fit:cover}
.txt{max-width:420px;animation:in .6s .15s both}.txt h2{font:600 clamp(28px,4vw,46px)/1.15 Georgia,serif;margin-bottom:12px}.txt b{font-size:22px}
.bit{position:absolute;font-size:30px;animation:float 4s ease-in-out infinite}
.row-w{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding:6px 16px;position:relative}
.row-w button{padding:8px 16px;border-radius:99px;border:1px solid currentColor}.row-w button[aria-pressed=true]{background:#9c4f1c;border-color:#9c4f1c;color:#fff}
.find{display:block;width:min(92%,480px);margin:18px auto 8px;padding:12px 20px;border-radius:99px;border:1px solid #9c4f1c;background:#fff}
.grid{max-width:1080px;margin:auto;padding:16px;columns:2 340px;column-gap:20px}
.card{break-inside:avoid;background:#fffaf4;border:1px solid #9c4f1c33;border-radius:18px;padding:20px;margin-bottom:20px;animation:in .5s both}
.card h3{font:600 26px Georgia,serif;color:#9c4f1c}.card p{font-size:13px;opacity:.7}
.item{display:flex;align-items:baseline;gap:8px;padding:8px 0}.item i{flex:1;min-width:12px;border-bottom:2px dotted #3b1f1630}.item b{white-space:nowrap}
.dot{width:9px;height:9px;border-radius:50%;flex:none}.v{background:#2e7d32}.n{background:#c62828}.b{background:linear-gradient(90deg,#2e7d32 50%,#c62828 50%)}.e{background:#e0a100}
@keyframes in{from{opacity:0;transform:translateY(18px)}}
@keyframes pop{from{opacity:0;transform:scale(.6) rotate(-40deg)}}
@keyframes float{50%{translate:0 -14px;rotate:10deg}}
@media(prefers-reduced-motion:reduce){.mp *{animation:none!important}}`;

export default function MenuPage() {
  const [star, setStar] = useState(0);
  const [group, setGroup] = useState('Coffee');
  const [mark, setMark] = useState('');
  const [query, setQuery] = useState('');
  const [name, word, colour, bit, price, photo] = STARS[star];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setStar((star + 1) % STARS.length), 4500);
    return () => clearTimeout(t);
  }, [star]);

  const q = query.trim().toLowerCase();
  const shown = FOOD.filter(([title]) => q || GROUPS[group].split(',').includes(title))
    .map(([title, note, items]) => ({
      title,
      note,
      rows: items.split(';').map((r) => r.split('|')).filter(([n, , m = 'v']) =>
        (!mark || m === mark) && (!q || `${n} ${title}`.toLowerCase().includes(q))),
    }))
    .filter((c) => c.rows.length);

  return (
    <div className="mp">
      <style>{CSS}</style>
      <section className="stage" style={{ background: colour }}>
        <div key={star}>
          <div className="word" aria-hidden="true">{word}</div>
          {[6, 22, 76, 90].map((x, i) => (
            <span key={x} className="bit" aria-hidden="true" style={{ left: `${x}%`, top: `${20 + (i % 2) * 45}%`, animationDelay: `${i * 0.7}s` }}>{bit}</span>
          ))}
          <div className="hero">
            <div className="plate">
              <span style={{ gridArea: '1/1' }}>{bit}</span>
              <img style={{ gridArea: '1/1' }} src={`/images/${photo}`} alt="" onError={(e) => (e.currentTarget.style.display = 'none')} />
            </div>
            <div className="txt">
              <h2>{name}</h2>
              <b>₹{price}</b>
            </div>
          </div>
        </div>
        <div className="row-w">
          {STARS.map((d, i) => (
            <button key={d[0]} aria-label={d[0]} aria-pressed={i === star} onClick={() => setStar(i)}>{d[3]}</button>
          ))}
        </div>
      </section>

      <input className="find" type="search" placeholder="Search for a dish or drink" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="row-w">
        {Object.entries(MARKS).map(([k, label]) => (
          <button key={k} aria-pressed={k === mark} onClick={() => setMark(k)}>
            {k && <span className={`dot ${k}`} style={{ display: 'inline-block', marginRight: 6 }} />}
            {label}
          </button>
        ))}
      </div>
      {!q && (
        <div className="row-w">
          {Object.keys(GROUPS).map((g) => (
            <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>
          ))}
        </div>
      )}

      <div className="grid" key={group + mark}>
        {shown.map((c) => (
          <section className="card" key={c.title}>
            <h3>{c.title}</h3>
            <p>{c.note}</p>
            {c.rows.map(([n, cost, m = 'v']) => (
              <div className="item" key={n}>
                <span className={`dot ${m}`} aria-label={MARKS[m]} />
                <span>{n.replace('*', '')}{n.endsWith('*') && ' ★'}</span>
                <i />
                <b>₹{cost}</b>
              </div>
            ))}
          </section>
        ))}
      </div>
      {!shown.length && <p style={{ textAlign: 'center' }}>No matches here. Try another section or choose Everything.</p>}
      <p style={{ textAlign: 'center' }}>★ bestseller. 5% GST applicable.</p>
    </div>
  );
}
