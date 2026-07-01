import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "MENU — Legend Kitchen · Hinjewadi Pune" },
      { name: "description", content: "The full Legend Kitchen menu — tandoor, Punjabi thalis, biryani, Chinese combos, noodles, kebabs and more." },
      { property: "og:title", content: "MENU — Legend Kitchen" },
      { property: "og:description", content: "Explore signature thalis, tandoori legends, hakka noodles and more from Legend Kitchen, Hinjewadi." },
    ],
  }),
  component: MenuPage,
});

type Item = { name: string; desc?: string; price: string };
type Section = { title: string; items: Item[] };

const sections: Section[] = [
  {
    title: "LEGENDS SPECIAL VEG THALI",
    items: [
      { name: "Veg Bronze Thali", desc: "Amritsari Pindi Choley, Dal Tadka, Steam Rice, [2 pc] Tandoori Roti, Laccha Onion Salad.", price: "₹219" },
      { name: "Veg Silver Thali", desc: "Mix Veg/Dum Aloo, Dal Tadka, Steam Rice, 2 pc Tandoori Roti/1 pc Laccha Paratha, 1 pc Gulab Jamun, Laccha Onion Salad.", price: "₹249" },
    ],
  },
  {
    title: "LEGENDS SPECIAL NON-VEG THALI",
    items: [
      { name: "Non Veg Bronze Thali", desc: "Bengali Anda Curry, Dal Tadka, Steam Rice, 2 pc Tandoori Roti, Laccha Onion Salad.", price: "₹239" },
      { name: "Non Veg Silver Thali", desc: "Chicken Curry, Dal Tadka, Steam Rice, 2 pc Tandoori Roti/1 pc Laccha Paratha, 1 pc Gulab Jamun, Laccha Onion Salad.", price: "₹269" },
      { name: "Non Veg Diamond Thali", desc: "Mutton Curry/Butter Chicken/Ambala Tariwala Murgh, Chicken Tikka Lababdar, Dal Makhni/Dal Tadka, Steam Rice/Jeera Rice/Pulao, 2 pc Tandoori Roti and 1 pc Mix Kulcha/1 pc Laccha Paratha and 1 pc Butter Naan, Laccha Onion Salad, Daulat Ki Malai, Boondi Raita.", price: "₹399" },
    ],
  },
  {
    title: "LEGENDS CHINESE VEG COMBO",
    items: [
      { name: "Chilly Paneer + Fried Rice Combo", desc: "And Kimchi Salad.", price: "₹219" },
      { name: "Chilly Paneer + Hakka Noodles Combo", desc: "And Kimchi Salad.", price: "₹239" },
      { name: "Veg Manchurian + Fried Rice Combo", desc: "And Kimchi Salad.", price: "₹199" },
      { name: "Veg Manchurian + Hakka Noodles Combo", desc: "And Kimchi Salad.", price: "₹219" },
    ],
  },
  {
    title: "LEGENDS CHINESE VEG THALI",
    items: [
      { name: "Chinese Deluxe Veg Thali", desc: "Hakka noodles + fried rice + chilly paneer and kimchi salad.", price: "₹269" },
      { name: "Chinese Executive Veg Thali", desc: "Hakka noodles + fried rice + veg manchurian and kimchi salad.", price: "₹249" },
    ],
  },
  {
    title: "LEGENDS CHINESE NON-VEG COMBO",
    items: [
      { name: "Chicken Manchurian + Fried Rice Combo", desc: "And Kimchi Salad.", price: "₹219" },
      { name: "Chicken Manchurian + Hakka Noodles Combo", desc: "And Kimchi Salad.", price: "₹239" },
      { name: "Chilly Chicken + Fried Rice Combo", desc: "And Kimchi Salad.", price: "₹239" },
      { name: "Chilly Chicken + Hakka Noodles Combo", desc: "And Kimchi Salad.", price: "₹249" },
    ],
  },
  {
    title: "CHINESE NON-VEG THALI",
    items: [
      { name: "Chinese Deluxe Chicken Thali", desc: "Hakka noodles + fried rice + chilly chicken and kimchi salad.", price: "₹319" },
      { name: "Chinese Executive Chicken Thali", desc: "Hakka noodles + fried rice + chicken manchurian and kimchi salad.", price: "₹279" },
    ],
  },
  {
    title: "TANDOORI VEG PARATHA COMBO",
    items: [
      { name: "Aloo Jumbo Paratha", desc: "With Dahi And Achar.", price: "₹159" },
      { name: "Aloo Pyaaz Jumbo Paratha", desc: "With Dahi And Achar.", price: "₹169" },
      { name: "Mix Veg Jumbo Paratha", desc: "With Dahi And Achar.", price: "₹199" },
      { name: "Paneer Jumbo Paratha", desc: "With Dahi And Achar.", price: "₹199" },
    ],
  },
  {
    title: "TANDOORI NON-VEG PARATHA COMBO",
    items: [
      { name: "Chicken Jumbo Paratha", desc: "With Dahi And Achar.", price: "₹219" },
      { name: "Chicken Pyaaz Jumbo Paratha", desc: "With Dahi And Achar.", price: "₹239" },
      { name: "Mutton Jumbo Paratha", desc: "With Dahi And Achar.", price: "₹299" },
      { name: "Mutton Pyaaz Jumbo Paratha", desc: "With Dahi And Achar.", price: "₹319" },
    ],
  },
  {
    title: "AMERICAN FRIED CHICKEN",
    items: [
      { name: "Chicken Pops", desc: "Served with special dip (KFC style).", price: "₹159" },
      { name: "Chicken Stripes", desc: "Served with special dip (KFC style).", price: "₹159" },
      { name: "Chicken Tangri", desc: "Served with special dip (KFC style).", price: "₹239" },
      { name: "Chicken Wings", desc: "Served with special dip (KFC style).", price: "₹159" },
      { name: "Whole Chicken", desc: "Served with special dip (KFC style).", price: "₹219" },
    ],
  },
  {
    title: "VEG STARTER — TANDOOR",
    items: [
      { name: "Butter Malai Soya Chaap", desc: "Creamy cheesy soften chaap cooked in tandoor and topped with pure butter.", price: "₹279" },
      { name: "Cheese Chilli Potato", desc: "Spiced baby potato layered with cheese and cooked in tandoor.", price: "₹279" },
      { name: "Hare Masale Ka Bhuna Paneer", desc: "Cottage cheese marinated with healthy curried hara masala.", price: "₹299" },
      { name: "Kaju Malai Tikki", desc: "Love kaju? Try this corn stuffed fried kebab.", price: "₹299" },
      { name: "Kurkure Veg Lollypop", desc: "Healthy — crispy and tasty!", price: "₹279" },
      { name: "Laal Mirch Ki Soya Chaap", desc: "Spicy, smoky and yummiest!", price: "₹279" },
      { name: "Paneer Malai Kalimirch Tikka", desc: "Creamy malai tikka topped with desi ghee & kuti mirch.", price: "₹299" },
      { name: "Rawal Pindi Paneer Tikka", desc: "Tandoor cooked cottage cheese marinated in red chillies, curd and spices.", price: "₹299" },
      { name: "Tandoori Cheese Mushroom", desc: "Stuffed mushroom, marinated and layered with creamy cheese, cooked in tandoor.", price: "₹299" },
      { name: "Zaffrani Paneer Tikka", desc: "Paneer pieces enhanced with cashewnut, saffron and spices.", price: "₹299" },
    ],
  },
  {
    title: "NON-VEG STARTER — TANDOOR",
    items: [
      { name: "Ajwaini Fish Tikka", desc: "Fish fillets steeped in carom seeds masala and cooked in tandoor.", price: "₹449" },
      { name: "Angara Murgh Tikka", desc: "Hot and spicy chicken tikkas with secret spices.", price: "₹349" },
      { name: "Cheese Chilli Chicken Tikka", desc: "All good things packed in one!", price: "₹379" },
      { name: "Gilafi Mutton Seekh Kebab", desc: "Mutton keema blend with aromatic spices, cooked in tandoor.", price: "₹449" },
      { name: "Golden Fish Tikka", desc: "Cashewnut saffron spiced fish cooked in tandoor to perfection.", price: "₹449" },
      { name: "Kesri Murgh Kalmi", desc: "Stuffed chicken drumstick marinated with spices and kesar, cooked in tandoor.", price: "₹349" },
      { name: "Lehsuni Dhaniya Murgh Tikka", desc: "Chicken flavoured with chilli, garlic and coriander grilled in tandoor.", price: "₹349" },
      { name: "Murgh Malai Tikka", desc: "Succulent chicken marinated in cashewnut, cream and spices and grilled.", price: "₹349" },
      { name: "Original Amritsari Machchi", desc: "A classical style desi twist crispy fish.", price: "₹449" },
      { name: "Shahi Murgh Seekh Kebab", desc: "Spiced chicken minced, cooked in tandoor.", price: "₹349" },
      { name: "Tandoori Murgha", desc: "The classic, its wow! Straight from Punjab.", price: "₹349" },
    ],
  },
  {
    title: "VEG STARTER — CHINESE",
    items: [
      { name: "Chilli Mushroom", desc: "Forest mushrooms tossed in slant garlic, soya and schezwan pepper.", price: "₹429" },
      { name: "Chilli Paneer", desc: "Don't want to travel to China Town in Kolkata? Try the famous dish here!", price: "₹429" },
      { name: "Chilly Potato", desc: "Crispy potato tossed in chillies and soya peppers.", price: "₹379" },
      { name: "Corn Salt N Pepper", desc: "Indo style crispy corn tossed in pepper chillies.", price: "₹379" },
      { name: "Dragon Veg Spring Roll", desc: "Schezwan flavored assorted veggies, noodles and cheese filled in sheet.", price: "₹429" },
      { name: "Dry Manchurian", desc: "Assorted vegetable dumpling tossed with onion, soya chilli.", price: "₹379" },
      { name: "Honey Chilly Potato", desc: "Crispy potato tossed in chillies and honey glazed.", price: "₹379" },
      { name: "Paneer 65", desc: "Crispy paneer tossed in curd curry leaves and chillies.", price: "₹429" },
      { name: "Schezwan Chilli Baby Corn", desc: "Try this, it's amazing! Indo style and crispy.", price: "₹379" },
    ],
  },
  {
    title: "NON-VEG STARTER — CHINESE",
    items: [
      { name: "Chicken 65", desc: "Straight from the streets of Chennai with desi twist.", price: "₹479" },
      { name: "Chicken Lollypop", desc: "Chinese special fried chicken wings.", price: "₹479" },
      { name: "Chilli Chicken", desc: "Crispy chicken tossed with bell pepper, garlic and soy-sriracha sauce.", price: "₹479" },
      { name: "Chilly Fish", desc: "Crispy fish tossed in chilies, garlic and tomatoes.", price: "₹549" },
      { name: "Dragon Chicken Spring Roll", desc: "Schezwan flavored chicken julienne, noodles and cheese filled in sheet.", price: "₹479" },
      { name: "Drums Of Heaven", desc: "A favourite chicken lollypop, tossed in garlic, chilies and pepper.", price: "₹479" },
      { name: "Fish Chilli Basil", desc: "Succulent fish tossed in garlic chilli and basil leaves.", price: "₹549" },
      { name: "Kung Pao Chicken", desc: "Chicken slices tossed in cashewnut, chillies and soya.", price: "₹479" },
      { name: "Lemon Chicken", desc: "Healthy garlic lemon spiced chicken chunks.", price: "₹479" },
      { name: "Sesame Honey Chicken", desc: "Yummiest chicken with bell peppers.", price: "₹479" },
      { name: "Thread Chicken", desc: "Spiced chicken finger wrapped in wonton threads and fried.", price: "₹479" },
    ],
  },
  {
    title: "TANDOOR PLATTER",
    items: [
      { name: "Mixed Platter Non-Veg (10pc)", desc: "Angara Murgh Tikka 2pc | Lehsuni Murgh Tikka 2pc | Td. Chicken 2pc | Golden Fish Tikka 2pc | Mutton Seekh Kebab 2pc.", price: "₹779" },
      { name: "Mixed Platter Veg (10pc)", desc: "Rawal Pindi Paneer Tikka 2pc | Hara Masale Ka Bhuna Paneer 2pc | Tandoori Cheese Mushroom 2pc | Kurkure Veg Lollypop 2pc | Kaju Malai Tikki 2pc.", price: "₹619" },
    ],
  },
  {
    title: "VEG MAIN COURSE",
    items: [
      { name: "Amritsari Pindi Choley", desc: "Desi ghee choley with secret spices.", price: "₹189" },
      { name: "Anglo Indian Jalfrezi", desc: "Assorted vegetable with tangy twist.", price: "₹239" },
      { name: "Banarsi Dum Ke Aloo", desc: "Baby potatoes slow-cooked in fennel and curd flavoured gravy.", price: "₹239" },
      { name: "Matar Paneer", desc: "Flavour of North Indian spices in our fav matar-paneer.", price: "₹299" },
      { name: "Mix Veg", desc: "Mixed vegetables cooked in onion masala.", price: "₹239" },
      { name: "Mushroom Butter Masala", desc: "Fresh mushrooms cooked in a buttery gravy.", price: "₹219" },
      { name: "Palak Paneer", price: "₹239" },
      { name: "Paneer Lababdar", desc: "All favourite! Delicacy of Indian cuisine.", price: "₹299" },
      { name: "Paneer Makhni", desc: "Butter and cottage cheese.", price: "₹299" },
      { name: "Paneer Sugandhi", desc: "Paneer and ghee fried cashewnut enhanced with sandalwood and nuts onion gravy.", price: "₹299" },
      { name: "Paneer Takatak", desc: "Paneer tikka tossed with bell peppers, onions and tomatoes. Finishes fatafat!", price: "₹299" },
      { name: "Punjabi Kofta", desc: "Cottage cheese dumpling cooked in veg gravy, a royal feast!", price: "₹299" },
      { name: "Shahi Malai Kofta", desc: "Cottage cheese kofta in cashewnut velvety gravy.", price: "₹299" },
      { name: "Soya Chaap Tikka Lababdar", desc: "Special high protein dish.", price: "₹299" },
      { name: "Tadka Palak", price: "₹239" },
    ],
  },
  {
    title: "NON-VEG MAIN COURSE",
    items: [
      { name: "Ambala Tariwala Murgh", desc: "Chicken pieces in spicy gravy — simplicity is the key!", price: "₹309" },
      { name: "Bengali Anda Curry", desc: "The humble yet flavourful egg curry with potato.", price: "₹199" },
      { name: "Champaran Mutton", desc: "A Bihar special Champaran delicacy also known as ahuna, handi meat cooked with garlic and spices.", price: "₹399" },
      { name: "Chicken Bharta", desc: "Tender chicken and keema cooked in flavourful spices and enhanced with egg.", price: "₹309" },
      { name: "Desi Fish Curry", desc: "Fresh fish coriander flavoured homestyle curry.", price: "₹399" },
      { name: "Dilli Wala Butter Chicken", desc: "Happiness is a bowl full of this classic dish.", price: "₹309" },
      { name: "Lapta Chicken", desc: "Chicken chunks cooked with button chillies, fennel seeds and pepper.", price: "₹309" },
      { name: "Lazeez Murgh Tikka Masala", desc: "Tender chicken and onions in pepper flavoured curry.", price: "₹309" },
      { name: "Murgh Rara", desc: "Succulent chicken pieces cooked with chicken mince and secret spices.", price: "₹309" },
      { name: "Mutton Rogan Josh", desc: "Rogan josh is one of the most popular mutton curries of Kashmir.", price: "₹399" },
    ],
  },
  {
    title: "LEGENDS SPECIAL DAL",
    items: [
      { name: "Dal Tadka (Yellow)", desc: "A ladleful of this delectable dal will transport you to the roadside eateries of North India!", price: "₹189" },
      { name: "Legend's Spl. Dal Makhni", desc: "Our special dal, cooked for 24 hours.", price: "₹239" },
    ],
  },
  {
    title: "PREMIUM RICE & BIRYANI",
    items: [
      { name: "Chicken Tikka Biryani", desc: "A twist of smoky tikka with dum flavoured rice.", price: "₹499" },
      { name: "Jeera Rice", price: "₹189" },
      { name: "Kashmiri Pulao", price: "₹269" },
      { name: "Matar Pulao", price: "₹219" },
      { name: "Mutton Dum Biryani", price: "₹549" },
      { name: "Shahi Subz Biryani", desc: "The Nizams knew the secret. We know it too!", price: "₹449" },
      { name: "Steam Rice", desc: "Saada chawal.", price: "₹219" },
      { name: "The King Murgh Biryani", desc: "The most shahi biryanis of all.", price: "₹479" },
      { name: "Vegetable Pulao", price: "₹219" },
    ],
  },
  {
    title: "TANDOORI BREAD",
    items: [
      { name: "Butter Lachha Paratha", price: "₹99" },
      { name: "Butter Naan", price: "₹79" },
      { name: "Butter Paratha", price: "₹79" },
      { name: "Butter Tandoori Roti", price: "₹39" },
      { name: "Garlic Naan", price: "₹99" },
      { name: "Kalonji Naan", price: "₹109" },
      { name: "Lachha Naan", price: "₹109" },
      { name: "Lachha Paratha", price: "₹89" },
      { name: "Mint Paratha", price: "₹79" },
      { name: "Mix Kulcha", price: "₹109" },
      { name: "Paneer Kulcha", price: "₹99" },
      { name: "Plain Naan", price: "₹69" },
      { name: "Plain Paratha", price: "₹69" },
      { name: "Plain Tandoori Roti", price: "₹29" },
      { name: "Potato Kulcha", price: "₹89" },
      { name: "Pyaaz Mirch Tandoori Roti", price: "₹69" },
    ],
  },
  {
    title: "CHINESE GRAVY MAIN — VEG",
    items: [
      { name: "Chilly Paneer Gravy", desc: "Chinese style paneer cubes tossed in peppers and chillies.", price: "₹459" },
      { name: "Vegetable Balls In Chilli Gravy", desc: "Veg dumpling and corn tossed in chillies.", price: "₹429" },
      { name: "Vegetable Manchurian Gravy", desc: "Mixed vegetable balls in soy and pepper sauce.", price: "₹429" },
    ],
  },
  {
    title: "CHINESE GRAVY MAIN — NON-VEG",
    items: [
      { name: "Chicken Balls In Chilli Gravy", desc: "Chicken dumpling and corn tossed in chillies.", price: "₹479" },
      { name: "Chilli Chicken Gravy", desc: "Indo style chicken in chilly soya.", price: "₹479" },
      { name: "Fish Chilli Ginger Gravy", desc: "Crispy fish slices influenced with lime and ginger.", price: "₹499" },
    ],
  },
  {
    title: "FRIED RICE & NOODLES",
    items: [
      { name: "Chicken Chilli Garlic Noodles", price: "₹359" },
      { name: "Chicken Fried Rice", price: "₹319" },
      { name: "Chicken Hakka Noodles", price: "₹359" },
      { name: "Chicken Special Chowmien", price: "₹359" },
      { name: "Egg Chilli Garlic Noodles", price: "₹349" },
      { name: "Egg Fried Rice", price: "₹299" },
      { name: "Egg Hakka Noodles", price: "₹319" },
      { name: "Egg Special Chowmien", price: "₹319" },
      { name: "Mix Chilli Garlic Noodles", price: "₹379" },
      { name: "Mix Fried Rice", price: "₹349" },
      { name: "Mix Hakka Noodles", price: "₹379" },
      { name: "Mix Special Chowmien", price: "₹379" },
      { name: "Paneer Fried Rice", price: "₹279" },
      { name: "Veg Chilli Garlic Noodles", price: "₹319" },
      { name: "Veg Fried Rice", price: "₹239" },
      { name: "Veg Hakka Noodles", price: "₹299" },
      { name: "Veg Special Chowmien", price: "₹299" },
    ],
  },
  {
    title: "RAITA",
    items: [
      { name: "Boondi Raita", price: "₹109" },
      { name: "Mix Fruit Raita", price: "₹119" },
      { name: "Mix Veg Raita", price: "₹109" },
      { name: "Plain Raita", price: "₹89" },
    ],
  },
  {
    title: "DRINKS (BEVERAGES)",
    items: [
      { name: "Diet Soft Drink 300 Ml", price: "₹50" },
      { name: "Fruit Punch Milkshake 350 Ml", price: "₹149" },
      { name: "Legend's Special Cold Coffee 350 Ml", price: "₹149" },
      { name: "Punjabi Sweet Lassi 350 Ml", price: "₹129" },
      { name: "Salted Lassi 350 Ml", price: "₹129" },
      { name: "Soft Drink 300 Ml", price: "₹50" },
      { name: "Strawberry Milk Shake 350 Ml", price: "₹149" },
    ],
  },
  {
    title: "SOUPS",
    items: [
      { name: "Chicken Desi Manchow Soup", desc: "When your manchow's for something spicy Indian as well as Oriental, go for this Indo-Chinese creation.", price: "₹179" },
      { name: "Chicken Sweet Corn Soup", desc: "We make it our style — cream style corn with a touch of Indian herbs.", price: "₹179" },
      { name: "Chicken Thupka Soup", desc: "Tibetan style broth with exotic veggie and noodles.", price: "₹179" },
      { name: "Chinese Tomato Soup", desc: "Sweet tomatoes with flavor enhancing fresh herbs.", price: "₹149" },
      { name: "Veg Desi Manchow Soup", desc: "Indo-Chinese classic — spicy and comforting.", price: "₹159" },
      { name: "Veg Sweet Corn Soup", desc: "Cream style corn with a touch of Indian herbs.", price: "₹159" },
      { name: "Veg Thupka Soup", desc: "Tibetan style broth with exotic veggie and noodles.", price: "₹159" },
    ],
  },
  {
    title: "HEALTHY SALADS",
    items: [
      { name: "Chicken Tikka Salad", desc: "Smoked tandoori chicken, bell peppers and onions.", price: "₹299" },
      { name: "Green Salad", desc: "With onion, tomato, cucumber and carrot, lemon and green chilli.", price: "₹159" },
      { name: "Paneer Tikka Salad", desc: "Smoked tandoori paneer, onions, capsicum and greens.", price: "₹199" },
    ],
  },
  {
    title: "DESSERTS",
    items: [
      { name: "Daulat Ki Malai", desc: "Nothing like it! Yummiest.", price: "₹119" },
      { name: "Gulab Jamun", desc: "India's favourite sweet — 3pc.", price: "₹99" },
    ],
  },
  {
    title: "SIDES",
    items: [
      { name: "Masala Papad (3pc)", desc: "Papads topped with onion tomato salsa. It's fun!", price: "₹119" },
      { name: "Plain Papad (3pc)", desc: "Roasted and crispy!", price: "₹99" },
    ],
  },
];

function MenuPage() {
  const [open, setOpen] = useState<string | null>(sections[0].title);

  return (
    <section className="mx-auto max-w-5xl px-5 py-16 md:py-24">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-gold">The Full Menu</p>
        <h1 className="mt-4 font-serif text-5xl font-bold uppercase tracking-tight md:text-6xl">Legend Kitchen</h1>
        <p className="mt-4 text-muted-foreground">Tap any section to reveal the dishes.</p>
      </div>

      <div className="mt-14 space-y-3">
        {sections.map((s) => {
          const isOpen = open === s.title;
          return (
            <div key={s.title} className="overflow-hidden rounded-xl border border-border/60 bg-card/60 shadow-[var(--shadow-elegant)]">
              <button
                onClick={() => setOpen(isOpen ? null : s.title)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-card"
                aria-expanded={isOpen}
              >
                <span className="section-heading text-base font-bold text-foreground md:text-lg">
                  {s.title}
                </span>
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold transition-transform ${isOpen ? "rotate-45" : ""}`}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14"/></svg>
                </span>
              </button>
              {isOpen && (
                <div className="border-t border-border/60 px-6 py-6">
                  <ul className="divide-y divide-border/40">
                    {s.items.map((it) => (
                      <li key={it.name} className="flex flex-col gap-1 py-4 md:flex-row md:items-start md:justify-between md:gap-8">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold uppercase tracking-wide text-foreground">{it.name}</h3>
                          {it.desc && <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>}
                        </div>
                        <div className="shrink-0 font-serif text-lg font-bold text-gold md:text-right">{it.price}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-16 rounded-2xl border border-gold/30 bg-card/60 p-8 text-center">
        <h3 className="font-serif text-2xl font-bold">Ready to Order?</h3>
        <p className="mt-2 text-muted-foreground">Call us or place your order on WhatsApp.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="tel:07507490014" className="rounded-full bg-gold-gradient px-7 py-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground shadow-[var(--shadow-gold)]">Call 07507490014</a>
          <a href="https://wa.me/917507490014" target="_blank" rel="noreferrer" className="rounded-full border border-gold/50 px-7 py-3 text-xs font-semibold uppercase tracking-widest text-gold hover:bg-gold/10">WhatsApp Order</a>
        </div>
      </div>
    </section>
  );
}
