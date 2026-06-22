import { Destination, Package } from "./types";

export const destinationsList: Destination[] = [
  {
    id: "babusar-top",
    name: "Babusar Top",
    category: "Peaks",
    tagline: "High-Altitude Pass",
    description: "The crown of Kaghan Valley, sitting at 13,691 feet above sea level.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuB08eo_EfSTKH21bAr-xkh_L3PpdOpdQ0DUerKke4VuXzCdBoJfuVJ4Zn75gb2zlK8PdvWO6G5P1lYH5AbKQhNnki6CR9SJeD06oTWtFWRo3-PJCI3u731Ifgy6uAJgr21cy_XNIhN7lXlL-9ZewCewPMHJb92WrVHG4NwG4O_KRNNdYskEHi-3X_K50UBDhtDS6rn7HNRoO54vqJWzt1Aw2LiySMTNT6hO1c5WEZb1JUpDohFm5fSwGekSYJnuk424hNnMFVRPau25",
    badge: "EST 1997 ROUTE",
    stats: "13,691 ft"
  },
  {
    id: "manshi-peak",
    name: "Manshi Peak",
    category: "Peaks",
    tagline: "Hidden Wildflower Sanctuary",
    description: "A hidden gem for trekkers seeking solitude amidst the giants.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLdrv_lBVo2YxmUy0T3fySwQfdQdVJGfPiK8Iy5b_2sMfmZF193kWRQsH5cgkNtESlNRbfMEFsBlV3G3m7EEoEGYB7zJXGfVLztIB04vnpBO46IsZEkx0XI0wlz8VexiXU7_SIT5puHQuYycwhGV-ceG_heojg1fF1WokKWAKtVFxMzxCHv3q7Ut9QuZzvb1LSsSPq0ievR5pUr9fLnEpMbi9qOIWJ1-dVPJmk7K0704tkMhRnQ5ViyYxCRWsxgchWyWd29tB5XYmT",
    stats: "10,800 ft"
  },
  {
    id: "noori-top",
    name: "Noori Top",
    category: "Peaks",
    tagline: "Dramatic Ridge Way",
    description: "Connecting Kaghan to Neelum Valley via a breathtaking mountain pass.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV4Uplc5qlMqtETTNkg-WFal6lFlYoixa1VV1bUZhsbrLWDn4nTximVoFvN7ZHm2G0-LPsNV0zWO1euZsyME0vSTAR385p5OCR7hSaSr2nUGbJFbCsoZ_C6Bnx2-J5WKErKrSnjM8Pfu915je6YjRJKYSZ3XpNIh0CSAUan8Mqo-ZfBymJYcTq5-GyPqVQwhE5dBXODBjZRcrg-vWV_1CK32vDcZRgfi3ybxfNaIHlhSzx-HGKvfzYnO_ZfCYR_E9yUbIiB2526_Ng",
    stats: "12,780 ft"
  },
  {
    id: "saif-ul-malook",
    name: "Lake Saif-ul-Malook",
    category: "Lakes",
    tagline: "Mirrors of Heaven",
    description: "The crown jewel of the North. Legend speaks of fairies and princes, but the reality of its turquoise mirror-waters is even more magical.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHqZqhid7n-iQhqi3T-Ovw1n6Nix2gtq4jvtdHepx0eDEnbCSv9PIcvqot4kgSaVzU5xV4WFINHP0cuW4e-8FNiCtXz6w_mkMQaeNLXtIN70w5Q3pU6zkg19NrvTXe7BaD2i42Ia-REzAbj1mYlVLQxbfLV_GYV1VMALomM8VUYipE4FehyV4eGSfkvRx4GygfBOi7MDNSU1_WGkvxBbYpE4_1oR_5lrqaHs73HZ8LSYxJEtn8SqUKHwHfWq2aeaIHjAqHWaF3rXEC",
    features: [
      "Private Jeep Expeditions",
      "Lakeside Camping (Since 1997)",
      "Professional Storytelling Guides"
    ],
    stats: "10,578 ft"
  },
  {
    id: "lulusar-lake",
    name: "Lulusar Lake",
    category: "Lakes",
    tagline: "The Vast Reflection",
    description: "Panoramic view of Lulusar Lake, showing the deep blue water stretching between massive rugged mountains.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-p8-BVJQySrFfGyjwIedR3kNTWL6E1rbv-707wO22EhRihsFF7pzYpSHScB0HLAec6E30ILE2zTcHkA4xATEKAAe14rv-hjnE9UI16H2LnXxTdw6GkOyY1u09K5FJqzFd3dyBDgUpBEn4nRaYNnLjwV_o07oGwHoo4E_gRb1_ny6jSzy3qzSo27Z1cXreDWPRSuHsprTmAEzul2C3Ti2uVeu7-vB34LFFEQlw1AQHdjSjUz8onHcq0rb8OLf0vWSAyEmhoIs81y02",
    stats: "11,200 ft"
  },
  {
    id: "dudipatsar-lake",
    name: "Dudipatsar Lake",
    category: "Lakes",
    tagline: "Queen of Lakes",
    description: "Remote and pristine Dudipatsar Lake nested in a hidden valley surrounded by snow-dusted peaks.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuARaa-EFbINd1k6rDhP9B8JOBhzRgKSFfXHfye_bQJlTm2CuToXD8Kp0kDYn19-RTUU60CHeO_DXj6HoKabaiDKDdNqKvonUSUq14MNqUAVJof36TBk7HqYSS3Z6IyCIU_EIMShzd2Z7BsT0b7BiyG48Cjyx_jTJmxe839p4MRbb11N3WXeFcDmgRVmITR52L5a6WOJ_PyrNQLs-8EH9StmdIE7GSVWD6jqOsOwp1Yr-_lgv4xi6tjpYXsvvKkzlxQQ3_LRgFCCnjeV",
    stats: "12,500 ft"
  },
  {
    id: "siri-paye-meadows",
    name: "Siri Paye Meadows",
    category: "Meadows",
    tagline: "The Infinite Meadows",
    description: "Elevated plateaus near Shogran, offering a 360-degree view of the Kaghan giants.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoRLXZ1JrHrI93JmxpYcMjxnzZPgXK_07lCbQegzEN-TgxBgFi6UwFJut5DAxX1dgYYt3XPU7E-H18F1-9cctvZX3WByUjQcBP3HJHWHmQIMLQvwG2GuRLayMCC0I1ruMxBBFZMefJDXC-4v6ImNp6BZZFSgpJAAaTWfmu-hsld8j0BDTXyK99_vFOCDLH-Kq27btN-OYlORRUeOvzVKuz5aLyOMY6-P5GUocMrGqIQb2AI0EWcjr7PPscJC7iN2sfijK_JDq4W_gl",
    stats: "10,032 ft"
  },
  {
    id: "lalazar-plateau",
    name: "Lalazar Plateau",
    category: "Meadows",
    tagline: "Meadow in the Sky",
    description: "A lush garden in the sky, famous for its wildflower blooms and pine forests.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCT2eXNXeh-zo_uEyBCXTEURVTr0k8-JhMZprSu2neTBAxTuvOru55cZeT-zf6qK-pNvJpNjNdnC9QDNRaYD2Yo0QeTfPFpegpiuATIYNqf8nHkAGnBH-NsFUGpvGs9FEyiMgI2rfd20TO7SAaKC21cHVWS19VmdqgtOHrb4QkwEflH4wUB-ZK8Aw4C1YcOidO5l5rm3EXtXILrREbeUHNytF7qXmQxQYA1Sdfq2E87-GF922wXGO_RmJX-ofEVvKkqLdyAWGqIUMTC",
    stats: "10,200 ft"
  },
  {
    id: "jalkhad-town",
    name: "Jalkhad",
    category: "Towns",
    tagline: "Riverside Gateway",
    description: "A crucial stop on the way to the lakes, known for its cold river streams and hospitable mountain stays.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-p1ng-BA5IwVtSCwFRRBjzfYqaf69E6rNM8UmUNsSfMpUvHsvBk9-jbJB7CDxzStXHFgESYX3w7F0BRTDilg97m1xwfIbG0vDt-jNZTZBlY159mDL6dPLLVgECz-THgdIzqs1JFv1voulXgnOxSyBpOy48u1dYMF97maGpdhuLN93tPU1FqlwBfh56CQXpavy65hvlkMH-cJhAM_psGBorGVjpafOwjgPzoEtJM6pliftFK22vvX5DYtNZRzEhP4ZJsHMsVi3yTqY",
    stats: "Kunhar River Stop"
  },
  {
    id: "kiwai-town",
    name: "Kiwai",
    category: "Towns",
    tagline: "Waterfalls & Welcomes",
    description: "Experience the unique charm of the waterfall cafes—the gateway to the heights of Shogran.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAjUiyP54cmovxGUbTvUHwFYyZKzo3ESqYVUb515otPrWlCNO4t73cYHgIGVK0EiJJIkgt2MszrWRysTYNLe-uXuYbTuRnoljI3MGikHhLw2jW_gEEZSAaFPsyOmV0kfIWlNBF2rfnnp4BAuzO8vC_DF7PpklJmXel9nhXRrcjaFwKy30tESciXSK7oaRywncs-FDu_sg7EYEOsVkVMNg5eT99g-9pJJa95-QRShytsWRPZPgaF9XQyoEnppuMPhRr8QE4Ltd2ne7WL",
    stats: "Cascade Station"
  }
];

export const packagesList: Package[] = [
  {
    id: "luxury-escape-3d",
    name: "3-Day Luxury Escape",
    duration: "3 Days, 2 Nights",
    price: 850,
    rating: 5.0,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuARzsClx_tYEqIKlJMA88c7HBF1zn9AXrzgBBvdxH5nROikh9dEzRtqfjBmx3A-PTIxMFwDBun6yycigJtn1vbY_dadrCdE_Yl_5XIGuC5M-UoLDYs0kRlr0KVwTMn98GZAsvYH_5k55X2Licm5xJef4aLCdlr0QZTUmXiafyZpHMjgbQ4JIFCU2Jc-PwXhKWef_MN0VrfnE5wkdN2Ja0V6o6E1juS2WqOjIf0jhoghcqIAT3q-7xH-OEAy2wcNgCWRV3mIMIsldZ12",
    category: "Short Getaways",
    tags: ["Luxury Hotels", "Private Jeep", "Expert Guide"],
    days: [
      { day: 1, title: "Arrival in Naran & Jeep Excursion", description: "Receive a welcome drink at our partner luxury resort. Board a personal Land Cruiser to explore local riverbanks and a scenic sunset viewpoint." },
      { day: 2, title: "Lake Saif-ul-Malook Tour", description: "Private early morning guidance to Saif-ul-Malook. Indulge in warm hot-cocoa tableside and a guided folklore session." },
      { day: 3, title: "Kiwai Cascades & Departure", description: "Savor gourmet brunch at Kiwai waterfall cafes, shop heritage handicrafts, and embark on a private transfer home." }
    ]
  },
  {
    id: "family-adventure-5d",
    name: "5-Day Family Adventure",
    duration: "5 Days, 4 Nights",
    price: 1200,
    rating: 5.0,
    badge: "Est 1997",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAVr4Lwm7Tsf7R16vsWnO5AqxRuLb-c2p3_-UYXRF2kdW94JtX7LN_p14z1Zr0i4sHQbYcMqjmUejuvBgxmgGGb-mD9aox2yT8HAOJOuAXX0fhd1vVXh4DB6JOr40Lcq_-JVxKAOiO4UvwMbpJtoZr1FyJczjjfyt_PucyAuDBgs_4Uy3QdKBEd7VUR0a4270PY0hI85ZYo9FmJ814vqutXLWtzuBQvI3aXvHvHhp301jnGFhIs2idv13qeSOFPsOsEpZ468pVzj7D",
    category: "Family Tours",
    tags: ["Spacious Stays", "Sightseeing", "Photography"],
    days: [
      { day: 1, title: "Settling into Shogran", description: "Check into pine-scented family villas. Enjoy child-friendly lawn BBQ with dynamic story circles." },
      { day: 2, title: "Siri Paye Meadows Walk", description: "Relaxed horse-riding for the kids and mountain view guides for adults across the emerald plateaus." },
      { day: 3, title: "Mystical Saif-ul-Malook", description: "A leisurely jeep expedition to the legendary lake, complete with high-fidelity family portraits captured by our team photographer." },
      { day: 4, title: "Lalazar Alpine Picnic", description: "Vast outdoor fields of vibrant wildflowers, lunch spreads on the grass, and fresh local cherries." },
      { day: 5, title: "Kunhar River Rafting and Farewell", description: "Gentle family rafting experience on clear waters, followed by custom certificates given to young adventurers." }
    ]
  },
  {
    id: "trekker-paradise-7d",
    name: "7-Day Trekker's Paradise",
    duration: "7 Days, 6 Nights",
    price: 990,
    rating: 4.8,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuACra0HqkRBD5QPtRgYjFOVtUP3hkiuWpTk-cLJBX0lxE_wuBR31oRy-YCohsPuvbWRwQbgfSMklnDF6MNBR0FkASwfXsnOVYPUGp9GqQVf-fJBu8x0tmd6A4TK7yDVA3Ya3gYLbDzKLluQgywv81tzAUQN0dOsmoRxoj6yb4CjO8AY05I0-FNUMTsBjK0zHbQAI-5fw-ce761ByMGErfDJ51c_2VcEfArkWQcPrzHvrQ5F5aAa1qwFwymC1k8aqgyGLK9Py-cYEOgs",
    category: "Adventure & Trekking",
    tags: ["Basecamp Kits", "Local Porters", "All Meals"],
    days: [
      { day: 1, title: "Acclimatization at Shogran", description: "Safety instructions meeting, baseline altitude checks, and distribution of state-of-the-art trekking kits." },
      { day: 2, title: "Trek to Manshi Peak", description: "Ascend through pine woodlands. Set up our first professional camp at 10,000 ft in complete cozy comfort." },
      { day: 3, title: "Crossing the Streams to Jalkhad", description: "Rugged backcountry routes, crossing icy mountain channels with certified experienced local porters." },
      { day: 4, title: "Queen of Lakes: Dudipatsar", description: "Stunning alpine trek to the emerald-hued Dudipatsar lake, completely nested under silent mountains." },
      { day: 5, title: "Sunset over Lulusar Lake", description: "Trek downward to Lulusar. Indulge in fireside stargazing sessions with hot local green tea." },
      { day: 6, title: "Ascending Noori Top Pass", description: "Dramatic ridges with views extending to the Neelum Valley under deep blue Karakoram skies." },
      { day: 7, title: "Trekking Downwards to Naran & Return", description: "Enjoy a celebratory feast, medal handouts for completing the pass, and comfortable transfers back." }
    ]
  },
  {
    id: "honeymoon-bliss-4d",
    name: "4-Day Honeymoon Bliss",
    duration: "4 Days, 3 Nights",
    price: 1100,
    rating: 4.9,
    badge: "Romantic Choice",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd6uE0im8Irsd7QOJJd4mkb69RVqqbsEXbmGsKjmEOyn4H6ej6jdg4wq8mKh3QZODtpFBawDLrkIFUvQEKnMezqp-SrYUIStBAYgOO4-HIJExak3q-rKyeOyaCEY-Wl9wLGDifL8ms0ArQm1tBG4zT2cKgoMx0i2ujDAyzdTxVTm3xPXoB2Syl5GBg6GxxtboBgNG-OgmDgTJ7_07f9JcBxLOr2tdWntpF3KKwplMt-IBA36CmmXyEhnEJac__Tw2o-bbduy0IGijS",
    category: "Honeymoon",
    tags: ["Candlelit Dinner", "Luxury Coupe", "Alpine Cottages"],
    days: [
      { day: 1, title: "Private Coupe Transfer & Cottage Setup", description: "Gourmet champagne/apple-cider welcome at a gorgeous cliffside wooden lodge with panoramic river vistas." },
      { day: 2, title: "Sunset Boat Expedition", description: "Exclusive boating ride with a live mountain flute player, followed by a cozy tent-side gourmet dinner." },
      { day: 3, title: "Meadows of Eternal Green", description: "Private horse carriage pathway through Shogran gardens plus custom hot stone couple massage." },
      { day: 4, title: "Local Keepsakes Shopping", description: "Beautiful curated checkout with custom hand-knitted woolen shawls as an agency blessing." }
    ]
  },
  {
    id: "shogran-escape-2d",
    name: "2-Day Shogran Escape",
    duration: "2 Days, 1 Night",
    price: 450,
    rating: 4.7,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoRLXZ1JrHrI93JmxpYcMjxnzZPgXK_07lCbQegzEN-TgxBgFi6UwFJut5DAxX1dgYYt3XPU7E-H18F1-9cctvZX3WByUjQcBP3HJHWHmQIMLQvwG2GuRLayMCC0I1ruMxBBFZMefJDXC-4v6ImNp6BZZFSgpJAAaTWfmu-hsld8j0BDTXyK99_vFOCDLH-Kq27btN-OYlORRUeOvzVKuz5aLyOMY6-P5GUocMrGqIQb2AI0EWcjr7PPscJC7iN2sfijK_JDq4W_gl",
    category: "Short Getaways",
    tags: ["Siri Paye Tour", "Pine Lodging", "Local Tea Shop"],
    days: [
      { day: 1, title: "Morning Ascent to Shogran & Sunset Ridge", description: "Charming wooden cabin check-in. Hike up to pine trails for spectacular panorama view accompanied by high-mountain tea." },
      { day: 2, title: "Siri Paye Plateau & Shogran Depart", description: "Savor typical mountain flatbreads, visual overview of Siri Paye mount, and return shuttle down the paved pass." }
    ]
  },
  {
    id: "ultimate-trek-6d",
    name: "6-Day Ultimate Himalayan Trek",
    duration: "6 Days, 5 Nights",
    price: 1350,
    rating: 5.0,
    badge: "Veteran Only",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDd6uE0im8Irsd7QOJJd4mkb69RVqqbsEXbmGsKjmEOyn4H6ej6jdg4wq8mKh3QZODtpFBawDLrkIFUvQEKnMezqp-SrYUIStBAYgOO4-HIJExak3q-rKyeOyaCEY-Wl9wLGDifL8ms0ArQm1tBG4zT2cKgoMx0i2ujDAyzdTxVTm3xPXoB2Syl5GBg6GxxtboBgNG-OgmDgTJ7_07f9JcBxLOr2tdWntpF3KKwplMt-IBA36CmmXyEhnEJac__Tw2o-bbduy0IGijS",
    category: "Adventure & Trekking",
    tags: ["14,000ft Passage", "Pro Climbers", "Satellite Comms"],
    days: [
      { day: 1, title: "High-Altitude Gear Briefing", description: "Distribution of rugged technical layers, satellite GPS testing, and extreme scenario training with veteran guides." },
      { day: 2, title: "Deep Pass Ascent to Babusar Ridge", description: "Climbing steep gravel trails up high ridges. Basecamp setups in crisp rarefied mountain air." },
      { day: 3, title: "The Frozen Lakes Trek", description: "Navigating ancient snow fields and deep blue glaciers, documenting rare high-altitude topography." },
      { day: 4, title: "Ascent to Peak Summit Viewpoint", description: "An intense 4-hour morning climb to a panoramic viewpoint spanning over three 20,000ft Himalayan giants." },
      { day: 5, title: "Wild camping at Noori Wilderness", description: "Gourmet warm freeze-dried survival banquet, campfire stories under an incredible Milky Way sky." },
      { day: 6, title: "Descend to kiwai & Warm Baths", description: "Transition back to lush valleys. Enjoy hot sulfur sulfur baths, local organic meals, and VIP shuttle." }
    ]
  },
  {
    id: "sharan-forest-4d",
    name: "4-Day Sharan Forest Retreat",
    duration: "4 Days, 3 Nights",
    price: 750,
    rating: 4.9,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLdrv_lBVo2YxmUy0T3fySwQfdQdVJGfPiK8Iy5b_2sMfmZF193kWRQsH5cgkNtESlNRbfMEFsBlV3G3m7EEoEGYB7zJXGfVLztIB04vnpBO46IsZEkx0XI0wlz8VexiXU7_SIT5puHQuYycwhGV-ceG_heojg1fF1WokKWAKtVFxMzxCHv3q7Ut9QuZzvb1LSsSPq0ievR5pUr9fLnEpMbi9qOIWJ1-dVPJmk7K0704tkMhRnQ5ViyYxCRWsxgchWyWd29tB5XYmT",
    category: "Family Tours",
    tags: ["Wooden Cabins", "BBQ Nights", "Campfire Stories"],
    days: [
      { day: 1, title: "Deep Forest Check-on & Cottage Fire", description: "Arrive in the completely secluded Sharan wilderness. Settle in premium brand insulated A-frame luxury cabins." },
      { day: 2, title: "Medicinal Tree Walks & Archery", description: "A beautifully structured educational nature trail for the kids, followed by professional mountain archery tournaments." },
      { day: 3, title: "Wild Berries Gathering & Outdoor Grill", description: "Handpick clean wild alpine strawberries, followed by a wonderful live BBQ gourmet night under the lanterns." },
      { day: 4, title: "Quiet Creek Yoga & Sharan Depart", description: "Peacefully greet the morning near the crisp spring water stream, group pictures, and personal chauffeur back." }
    ]
  }
];

export const testimonialLegacy = {
  quote: "Naran Travellers turned my dream of seeing the stars at Lulusar into a reality. Their 25 years of experience shows in every detail, from the safe navigation to the hidden spots only locals know.",
  author: "DR. SAMAN KHAN",
  sub: "Explored Saif-ul-Malook with us in 2023",
  stars: 5
};

export const mainBannerImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuDd6uE0im8Irsd7QOJJd4mkb69RVqqbsEXbmGsKjmEOyn4H6ej6jdg4wq8mKh3QZODtpFBawDLrkIFUvQEKnMezqp-SrYUIStBAYgOO4-HIJExak3q-rKyeOyaCEY-Wl9wLGDifL8ms0ArQm1tBG4zT2cKgoMx0i2ujDAyzdTxVTm3xPXoB2Syl5GBg6GxxtboBgNG-OgmDgTJ7_07f9JcBxLOr2tdWntpF3KKwplMt-IBA36CmmXyEhnEJac__Tw2o-bbduy0IGijS";
export const packagesBannerImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuCF07CNz2IPT9q7YPo1Il9cwURE655OSvb2hmdBet20JisiXWfuRo58ULzlxbgj5flleHj3xH100f4ZDfxbFxXrX-WQwLOsbATVFgbDZ5GsRk102pWS2_FRvEUffDVvUmCqzj6CsGKUhI5ng7GK-613qurN1Cq-7pjONL6YCYdeZDEoqMt6LbVhWCCsrmDOSA79Zgo0TZPLNJDMvGm0DfKr58MTCJahcSaEWb40j_kr8gQTpxTWX2JwPEFQ_Uh_wdS8Oq8Gp6f_nU6c";
