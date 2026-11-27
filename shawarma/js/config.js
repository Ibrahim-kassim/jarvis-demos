/* =====================================================================
   RESTAURANT DETAILS — edit this file to change the name, phone,
   address, hours, prices and menu. Everything on the page reads from here.
   ===================================================================== */
window.SITE = {
  name: { ar: "بيت الشاورما", en: "Bait Al Shawarma" },
  tagline: { ar: "شاورما على الأصول منذ 2009", en: "Proper shawarma since 2009" },

  // WhatsApp number in international format, digits only (no + or spaces)
  whatsapp: "",
  phone: "—",
  email: "—",
  instagram: "#demo",

  address: {
    ar: "شارع الخالدية، بجانب الحديقة، أبوظبي، الإمارات",
    en: "Al Khalidiyah Street, next to the park, Abu Dhabi, UAE"
  },
  // What Google Maps should search for (used for the map and the directions link)
  mapQuery: "Al Khalidiyah, Abu Dhabi",

  currency: { ar: "د.إ", en: "AED" },
  timezone: "Asia/Dubai",

  // day: 0 = Sunday … 6 = Saturday. Times are 24h. A close time after midnight is fine ("02:00").
  hours: [
    { day: 0, open: "11:00", close: "02:00" },
    { day: 1, open: "11:00", close: "02:00" },
    { day: 2, open: "11:00", close: "02:00" },
    { day: 3, open: "11:00", close: "02:00" },
    { day: 4, open: "11:00", close: "03:00" },
    { day: 5, open: "13:00", close: "03:00" },
    { day: 6, open: "11:00", close: "03:00" }
  ],

  stats: [
    { value: 15, suffix: "+", label: { ar: "سنة من الخبرة", en: "years on the grill" } },
    { value: 1200, suffix: "+", label: { ar: "ساندويش كل يوم", en: "sandwiches a day" } },
    { value: 24, suffix: "h", label: { ar: "تتبيلة لكل سيخ", en: "marinade on every spit" } }
  ],

  // tags: chicken | beef | sandwich | plate | side | drink
  menu: [
    { id: "c1", tags: ["chicken", "sandwich"], img: "chicken-wrap-fries", price: 12, badge: { ar: "الأكثر طلباً", en: "Best seller" },
      name: { ar: "شاورما دجاج كلاسيك", en: "Classic Chicken Shawarma" },
      desc: { ar: "خبز صاج، ثوم، مخلل وبطاطا", en: "Saj bread, toum garlic, pickles and fries" } },
    { id: "c2", tags: ["chicken", "sandwich"], img: "red-plate", price: 13,
      name: { ar: "شاورما دجاج بالكماج", en: "Chicken Shawarma Pita" },
      desc: { ar: "خبز كماج محمّص مع فلفل ومخلل جزر", en: "Toasted pita, green chili and carrot pickles" } },
    { id: "c3", tags: ["chicken", "sandwich"], img: "arabic-cut", price: 22,
      name: { ar: "وجبة عربي دجاج", en: "Chicken Arabi Meal" },
      desc: { ar: "مقطّعة ومحمّصة مع بطاطا وثوم ومخلل", en: "Sliced and toasted, with fries, garlic and pickles" } },
    { id: "b1", tags: ["beef", "sandwich"], img: "beef-sandwich", price: 15, badge: { ar: "جديد", en: "New" },
      name: { ar: "شاورما لحم بالكماج", en: "Beef Shawarma Pita" },
      desc: { ar: "لحم متبّل، طحينة، بندورة وبصل سماق", en: "Marinated beef, tahini, tomato and sumac onion" } },
    { id: "b2", tags: ["beef", "sandwich"], img: "saj", price: 19,
      name: { ar: "شاورما لحم صاج", en: "Beef Saj Shawarma" },
      desc: { ar: "صاج كبير بالطحينة والبقدونس والدبس", en: "Large saj with tahini, parsley and molasses" } },
    { id: "b3", tags: ["beef", "sandwich"], img: "wrap-hands", price: 18,
      name: { ar: "لفّة مشكّل لحم ودجاج", en: "Mixed Beef & Chicken Wrap" },
      desc: { ar: "نصف لحم ونصف دجاج بصلصة البيت", en: "Half beef, half chicken, house sauce" } },

    { id: "p1", tags: ["chicken", "plate"], img: "chicken-plate", price: 32, badge: { ar: "اختيار الشيف", en: "Chef's pick" },
      name: { ar: "صحن شاورما دجاج", en: "Chicken Shawarma Plate" },
      desc: { ar: "أرز بالشعيرية، حمص، ثوم وخبز", en: "Vermicelli rice, hummus, garlic and bread" } },
    { id: "p2", tags: ["chicken", "plate"], img: "chicken-rice", price: 30,
      name: { ar: "صحن دجاج مع سلطة", en: "Chicken Plate with Salad" },
      desc: { ar: "أرز، سلطة يونانية ولبن بالخيار", en: "Rice, fresh salad and cucumber yoghurt" } },
    { id: "p3", tags: ["chicken", "plate"], img: "loaded", price: 28,
      name: { ar: "شاورما محمّلة", en: "Loaded Shawarma" },
      desc: { ar: "دجاج فوق الأرز مع الثوم والصوص الحار", en: "Chicken over rice, toum and hot sauce" } },
    { id: "p4", tags: ["beef", "plate"], img: "beef-plate", price: 38,
      name: { ar: "صحن شاورما لحم", en: "Beef Shawarma Plate" },
      desc: { ar: "لحم بلدي، طحينة، بندورة وخبز", en: "Beef, tahini, tomato and fresh bread" } },
    { id: "p5", tags: ["beef", "plate"], img: "meat-onion", price: 36,
      name: { ar: "لحم بالبصل والبطاطا", en: "Beef with Onion & Potato" },
      desc: { ar: "شرائح لحم مع بطاطا مشوية ولبنة", en: "Beef slices, baked potato and labneh" } },
    { id: "p6", tags: ["beef", "chicken", "plate"], img: "mixed-plate", price: 45,
      name: { ar: "صحن مشكّل للعائلة", en: "Family Mixed Platter" },
      desc: { ar: "لحم ودجاج، حمص، تبولة وبرغل", en: "Beef & chicken, hummus, tabbouleh and bulgur" } },

    { id: "s1", tags: ["side"], img: "fries", price: 9,
      name: { ar: "بطاطا مقلية", en: "French Fries" },
      desc: { ar: "مقرمشة مع بهارات البيت", en: "Crispy, with house spice" } },
    { id: "s2", tags: ["side"], img: "hummus", price: 14,
      name: { ar: "حمص بالطحينة", en: "Hummus" },
      desc: { ar: "ناعم، بزيت الزيتون والبابريكا", en: "Smooth, olive oil and paprika" } },
    { id: "s3", tags: ["side"], img: "falafel", price: 12,
      name: { ar: "فلافل (6 حبات)", en: "Falafel (6 pcs)" },
      desc: { ar: "مع سلطة وطحينة", en: "With salad and tahini" } },
    { id: "s4", tags: ["side"], img: "fattoush", price: 16,
      name: { ar: "فتوش", en: "Fattoush" },
      desc: { ar: "خضار طازجة، خبز محمّص ودبس رمان", en: "Fresh greens, toasted bread, pomegranate" } },

    { id: "d1", tags: ["drink"], img: "lemon-mint", price: 12,
      name: { ar: "ليمون بالنعناع", en: "Lemon Mint" },
      desc: { ar: "ليمون طازج ونعناع مع ثلج", en: "Fresh lemon and mint, over ice" } },
    { id: "d2", tags: ["drink"], img: "ayran", price: 6,
      name: { ar: "عيران", en: "Ayran" },
      desc: { ar: "لبن بارد ومملّح", en: "Chilled salted yoghurt drink" } },
    { id: "d3", tags: ["drink"], img: "ayran-cup", price: 8,
      name: { ar: "لبن بلدي بالنحاس", en: "Village Laban" },
      desc: { ar: "يُقدّم بكوب نحاسي بارد", en: "Served in a cold copper cup" } }
  ],

  reviews: [
    { name: { ar: "أحمد م.", en: "Ahmed M." }, stars: 5,
      text: { ar: "أطيب شاورما دجاج بأبوظبي، والثوم ولا أروع!", en: "Best chicken shawarma in Abu Dhabi, and that garlic sauce!" } },
    { name: { ar: "سارة ك.", en: "Sara K." }, stars: 5,
      text: { ar: "الطلب عبر واتساب سريع جداً ووصل سخن.", en: "Ordering on WhatsApp is so quick and it arrived hot." } },
    { name: { ar: "Daniel R.", en: "Daniel R." }, stars: 5,
      text: { ar: "صحن اللحم كمية ممتازة وسعر معقول.", en: "The beef plate is generous and fairly priced." } },
    { name: { ar: "مريم ع.", en: "Mariam A." }, stars: 4,
      text: { ar: "المكان نظيف والموظفين لطيفين، العربي دجاج رهيب.", en: "Clean place, friendly staff, the chicken arabi is amazing." } },
    { name: { ar: "خالد س.", en: "Khalid S." }, stars: 5,
      text: { ar: "نطلب منهم كل خميس للعائلة، الصحن المشكّل يكفي الجميع.", en: "We order every Thursday; the family platter feeds everyone." } },
    { name: { ar: "Priya N.", en: "Priya N." }, stars: 5,
      text: { ar: "الفلافل مقرمشة والليمون بالنعناع منعش جداً.", en: "Crispy falafel and a really refreshing lemon mint." } }
  ],

  gallery: ["spit", "carving", "chicken-plate", "saj", "spit2", "mixed-plate", "fattoush", "shop", "wrap-hands", "arabic-cut"]
};
