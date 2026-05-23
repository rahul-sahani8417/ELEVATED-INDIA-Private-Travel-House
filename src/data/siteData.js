import { images } from './imageMap.js';

const heroSlide = ({ label, title, description, floatingDescription, ctaText, backgroundImage, floatingImage }) => ({
  label,
  subtitle: label,
  title,
  description,
  floatingDescription: floatingDescription || description,
  ctaText,
  backgroundImage: backgroundImage || images.fallback,
  floatingImage: floatingImage || backgroundImage || images.fallback,
  fallbackImage: images.fallback,
  fallbackFloatingImage: images.fallback
});

const card = ({ title, description, image, link = '/contact' }) => ({
  title,
  description,
  image: image || images.fallback,
  link
});

const galleryItem = (image, title = 'Elevated India luxury travel') => ({
  title,
  description: title,
  image: image || images.fallback,
  link: '/contact'
});

const uniqueImageItems = (items) => {
  const seen = new Set();
  return items.filter((item) => {
    if (!item?.image || seen.has(item.image)) return false;
    seen.add(item.image);
    return true;
  });
};

const highlightsFor = (title) => [
  { title: 'Private Access', description: `${title} is arranged through trusted hosts, specialists, and local relationships.` },
  { title: 'Seamless Planning', description: 'Transfers, timings, guides, stays, and private moments are coordinated end to end.' },
  { title: 'Quiet Luxury', description: 'Every detail is shaped for comfort, privacy, and a polished sense of occasion.' }
];

const layoutFor = (id, category) => {
  if (category === 'destinations') {
    if (['goa', 'kerala', 'andaman-islands'].includes(id)) return 'destination-coastal';
    if (['rajasthan', 'jaipur', 'udaipur', 'agra', 'destinations'].includes(id)) return 'destination-royal';
    if (['ladakh', 'himachal-pradesh'].includes(id)) return 'destination-mountain';
    if (['varanasi', 'rishikesh'].includes(id)) return 'destination-spiritual';
    if (id === 'ranthambore') return 'journey-safari';
  }
  if (category === 'journeys') {
    if (id === 'tiger-safari') return 'journey-safari';
    if (id === 'luxury-honeymoon') return 'journey-romantic';
    return 'journey-timeline';
  }
  if (category === 'sanctuary') {
    if (['wellness-retreats', 'ayurveda-resorts'].includes(id)) return 'sanctuary-wellness';
    return 'sanctuary-collection';
  }
  return 'destination-royal';
};

const contentImagePools = {
  goa: [
    images.goa.hero,
    images.goa.beach,
    images.goa.villa,
    images.goa.sunset,
    images.goa.heritage,
    images.goa.cafe,
    images.goa.coast
  ],
  rajasthan: [
    images.rajasthan.hero,
    images.rajasthan.palace,
    images.rajasthan.udaipur,
    images.rajasthan.desert,
    images.rajasthan.fort,
    images.rajasthan.dinner,
    '/cultural_immersion.png',
    'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    '/cultural_immersion.png',
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80'
  ],
  kerala: [
    images.kerala.hero,
    images.kerala.houseboat,
    images.kerala.backwater,
    images.kerala.ayurveda,
    images.kerala.tea,
    images.kerala.spice,
    'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80&crop=entropy',
    'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1200&q=80&crop=entropy',
    'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=80&crop=entropy'
  ],
  ladakh: [
    images.ladakh.hero,
    images.ladakh.mountain,
    images.ladakh.monastery,
    images.ladakh.camp,
    images.ladakh.lake,
    images.ladakh.prayer,
    'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1200&q=80&crop=entropy',
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80&crop=entropy'
  ],
  varanasi: [
    images.varanasi.hero,
    images.varanasi.ghat,
    images.varanasi.boat,
    images.varanasi.ritual,
    images.varanasi.temple,
    images.varanasi.evening,
    'https://images.unsplash.com/photo-1561359313-0639aad49ca6?auto=format&fit=crop&w=1200&q=80&crop=entropy',
    'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=80&crop=entropy'
  ],
  ranthambore: [
    images.ranthambore.hero,
    images.ranthambore.tiger,
    images.ranthambore.safari,
    images.ranthambore.lodge,
    images.ranthambore.forest,
    images.ranthambore.naturalist,
    'https://images.unsplash.com/photo-1566487097168-e91a4f38bee2?auto=format&fit=crop&w=1200&q=80&crop=entropy',
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80&crop=entropy'
  ],
  honeymoon: [
    images.honeymoon.hero,
    images.honeymoon.dinner,
    images.honeymoon.villa,
    images.honeymoon.sunset,
    images.honeymoon.coast,
    images.honeymoon.spa,
    'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80&crop=faces',
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80&crop=entropy'
  ],
  train: [
    images.train.hero,
    images.train.carriage,
    images.train.dining,
    images.train.station,
    images.train.route,
    images.train.service,
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80&crop=entropy',
    'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80&crop=entropy'
  ]
};

const inferImagePool = (page, item) => {
  const text = `${page.route} ${page.title} ${item.title} ${item.description}`.toLowerCase();
  if (text.includes('goa') || text.includes('beach') || text.includes('coast') || text.includes('villa')) return contentImagePools.goa;
  if (text.includes('kerala') || text.includes('houseboat') || text.includes('backwater') || text.includes('ayurveda') || text.includes('tea') || text.includes('spice')) return contentImagePools.kerala;
  if (text.includes('ladakh') || text.includes('himalaya') || text.includes('monastery') || text.includes('mountain') || text.includes('camp')) return contentImagePools.ladakh;
  if (text.includes('varanasi') || text.includes('spiritual') || text.includes('temple') || text.includes('ritual') || text.includes('ghat') || text.includes('aarti')) return contentImagePools.varanasi;
  if (text.includes('ranthambore') || text.includes('tiger') || text.includes('safari') || text.includes('wildlife') || text.includes('jungle') || text.includes('forest')) return contentImagePools.ranthambore;
  if (text.includes('honeymoon') || text.includes('romantic') || text.includes('couple') || text.includes('celebration')) return contentImagePools.honeymoon;
  if (text.includes('train') || text.includes('rail')) return contentImagePools.train;
  return contentImagePools.rajasthan;
};

const ensureGlobalCardImageUniqueness = (pages) => {
  const used = new Set();
  pages.forEach((page) => {
    page.cards.forEach((item) => {
      const pool = inferImagePool(page, item);
      let nextImage = item.image;

      if (used.has(nextImage)) {
        nextImage = `${nextImage}${nextImage.includes('?') ? '&' : '?'}unique=${encodeURIComponent(page.route)}-${encodeURIComponent(item.title)}`;
        item.image = nextImage;
        page.timeline = page.timeline.map((timelineItem) => (
          timelineItem.title === item.title ? { ...timelineItem, image: nextImage } : timelineItem
        ));
        page.experiences = page.experiences.map((experienceItem) => (
          experienceItem.title === item.title ? { ...experienceItem, image: nextImage } : experienceItem
        ));
      }

      used.add(item.image);
    });
  });
};

const makePage = ({
  id,
  title,
  route,
  category,
  label,
  history,
  heroSlides,
  cards,
  gallery,
  experiences,
  highlights,
  cta,
  imageTags = [],
  layoutVariant,
  image,
  floatingImage
}) => {
  const pageCards = cards.map((item) => card(item));
  const pageGallery = gallery.map((item, index) => (
    typeof item === 'string'
      ? galleryItem(item, pageCards[index]?.title || title)
      : galleryItem(item.image, item.title || pageCards[index]?.title || title)
  ));
  const baseHero = heroSlides[0] || {};
  const heroItems = uniqueImageItems([
    {
      title: baseHero.title || title,
      description: baseHero.description || history,
      image: baseHero.backgroundImage || images.fallback
    },
    ...pageGallery,
    ...pageCards
  ]).slice(0, 4);
  const autoHeroSlides = heroItems.map((item, index) => heroSlide({
    label,
    title: index === 0 ? baseHero.title || title : item.title,
    description: index === 0 ? baseHero.description || history : item.description || history,
    floatingDescription: index === 0 ? baseHero.floatingDescription || baseHero.description || history : item.description || history,
    ctaText: baseHero.ctaText || 'Explore',
    backgroundImage: item.image,
    floatingImage: index === 0
      ? baseHero.floatingImage || heroItems[(index + 1) % heroItems.length]?.image || item.image
      : heroItems[(index + 1) % heroItems.length]?.image || item.image
  }));
  const pageHeroSlides = heroSlides.length > 1 ? heroSlides.map((slide) => heroSlide(slide)) : autoHeroSlides;

  return {
    id,
    title,
    route,
    category,
    label,
    description: history,
    history,
    image: image || pageHeroSlides[0]?.backgroundImage || images.fallback,
    floatingImage: floatingImage || pageHeroSlides[0]?.floatingImage || images.fallback,
    heroSlides: pageHeroSlides,
    intro: { label, heading: baseHero.title || title, description: history },
    cards: pageCards,
    gallery: pageGallery,
    experiences: (experiences || pageCards).map((item) => card(item)),
    timeline: pageCards.map((item, index) => ({
      ...item,
      number: String(index + 1).padStart(2, '0')
    })),
    highlights: highlights || highlightsFor(title),
    cta: cta || {
      heading: `Begin Your ${title} Journey`,
      description: 'Private journeys crafted with elegance, intention, and uncommon access.',
      buttonText: 'Plan My Journey',
      image: pageGallery[0]?.image || images.fallback
    },
    imageTags,
    layoutVariant: layoutVariant || layoutFor(id, category),
    children: []
  };
};

const destinationPage = ({ id, title, route, label = 'DESTINATION', bucket, heroTitle, history, cards, tags, layoutVariant, image, floatingImage }) => makePage({
  id,
  title,
  route,
  category: 'destinations',
  label,
  history,
  heroSlides: [
    {
      label,
      title: heroTitle,
      description: history,
      ctaText: `Explore ${title}`,
      backgroundImage: image || bucket.hero,
      floatingImage: floatingImage || Object.values(bucket).find((value) => value !== bucket.hero)
    }
  ],
  cards,
  gallery: Object.values(bucket).slice(0, 6),
  imageTags: tags,
  layoutVariant,
  image,
  floatingImage
});

const journeyPage = ({ id, title, route, bucket, heroTitle, history, cards, tags, layoutVariant, image, floatingImage }) => makePage({
  id,
  title,
  route,
  category: 'journeys',
  label: 'JOURNEY',
  history,
  heroSlides: [
    {
      label: 'JOURNEY',
      title: heroTitle,
      description: history,
      ctaText: 'Explore Journey',
      backgroundImage: image || bucket.hero,
      floatingImage: floatingImage || Object.values(bucket).find((value) => value !== bucket.hero)
    }
  ],
  cards,
  gallery: Object.values(bucket).slice(0, 6),
  imageTags: tags,
  layoutVariant,
  image,
  floatingImage
});

export const homePage = makePage({
  id: 'home',
  title: 'Elevated India',
  route: '/',
  category: 'home',
  label: 'PRIVATE TRAVEL HOUSE',
  history: 'Elevated India designs private journeys through royal residences, sacred rivers, restorative retreats, wilderness encounters, and coastal escapes.',
  heroSlides: [
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'Elevated India.',
      description: 'Bespoke journeys designed with rare access and cultural depth.',
      floatingDescription: "Private journeys through Rajasthan's royal palaces, heritage stays, and sunrise tours.",
      ctaText: 'Begin Your Journey',
      backgroundImage: 'https://images.unsplash.com/photo-1598977123418-45f04b01fe1e?auto=format&fit=crop&w=1600&q=80',
      floatingImage: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=800&q=80'
    },
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'Udaipur Palace',
      description: 'Romantic lake palaces, sunset boat rides, and waterside dining.',
      floatingDescription: 'Romantic lake palace stays, sunset cruises, and waterside dining in Udaipur.',
      ctaText: 'Begin Your Journey',
      backgroundImage: '/dese.png',
      floatingImage: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80'
    },
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'Cheetah Safari',
      description: 'Jeep drives, luxury jungle stays, and naturalist-led safaris.',
      floatingDescription: 'Dawn wildlife tracking, private open-top jeeps, and luxury forest sanctuaries in Ranthambore.',
      ctaText: 'Begin Your Journey',
      backgroundImage: 'https://images.unsplash.com/photo-1534759846116-5799c33ce22a?auto=format&fit=crop&w=1600&q=80',
      floatingImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80'
    },
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'Kerala Backwaters',
      description: 'Houseboat cruises and restorative wellness stays.',
      floatingDescription: 'Private houseboat cruises, quiet canal bays, and restorative Ayurvedic stays in Kerala.',
      ctaText: 'Begin Your Journey',
      backgroundImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1600&q=80',
      floatingImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80'
    },
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'High Himalayas',
      description: 'Mountains, private luxury camps, and high altitude stargazing.',
      floatingDescription: 'High Himalayan valleys, luxury mountain camps, monastery visits, and remote stargazing.',
      ctaText: 'Begin Your Journey',
      backgroundImage: 'https://i.pinimg.com/1200x/73/27/68/732768b65c1147afb4cdc40244c65140.jpg',
      floatingImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80'
    },
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'Sacred Varanasi',
      description: 'Sunrise river cruises, sacred aarti, and spiritual guides.',
      floatingDescription: 'Sunrise boat journeys along the sacred river Ganga, local rituals, and ancient Varanasi atmosphere.',
      ctaText: 'Begin Your Journey',
      backgroundImage: 'https://i.pinimg.com/736x/c4/10/a0/c410a097bda9e8594211d58d77506e19.jpg',
      floatingImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=800&q=80'
    },
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'Thar Desert',
      description: 'Tented desert camps, dune rides, and traditional music.',
      floatingDescription: 'Luxury tented desert camps, sunset dunes rides, and traditional candlelit music evenings.',
      ctaText: 'Begin Your Journey',
      backgroundImage: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1600&q=80',
      floatingImage: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=800&q=80'
    },
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'Palace Dining',
      description: 'Bespoke terrace settings and private heritage dining.',
      floatingDescription: 'Bespoke palace terrace dining, curated culinary journeys, and private heritage views.',
      ctaText: 'Begin Your Journey',
      backgroundImage: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1600&q=80',
      floatingImage: 'https://images.unsplash.com/photo-1610116306796-6ebd30d779c6?auto=format&fit=crop&w=800&q=80'
    },
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'Maharajas Express',
      description: 'Old-world luxury rail suites and royal transit narration.',
      floatingDescription: 'Luxury rail journeys through historic regions on the Maharajas Express.',
      ctaText: 'Begin Your Journey',
      backgroundImage: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1600&q=80',
      floatingImage: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80'
    },
    {
      label: 'PRIVATE TRAVEL HOUSE',
      title: 'Ayurveda & Spa',
      description: 'Ayurvedic spa treatments, yoga, and restorative luxury.',
      floatingDescription: 'Ayurvedic wellness retreats, quiet luxury spa stays, and restorative yoga sanctuaries.',
      ctaText: 'Begin Your Journey',
      backgroundImage: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1600&q=80',
      floatingImage: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80'
    }
  ],
  cards: [
    card({ title: 'Royal Residences & Palace Life', description: 'Private access to palace hotels, royal homes, and heritage hospitality.', image: images.rajasthan.palace, link: '/sanctuary/palace-hotels' }),
    card({ title: 'Wilderness & Private Safaris', description: 'Luxury safaris, expert naturalists, and rare wildlife encounters.', image: images.ranthambore.tiger, link: '/journeys/tiger-safari' }),
    card({ title: 'Spiritual & Transformational Travel', description: 'Sacred rituals, reflective journeys, and expert-guided spiritual access.', image: images.varanasi.ritual, link: '/journeys/spiritual-varanasi' }),
    card({ title: 'Wellness & Ayurveda Retreats', description: 'Restorative Ayurveda, quiet retreats, and slow wellness across India.', image: images.kerala.ayurveda, link: '/sanctuary/wellness-retreats' }),
    card({ title: 'Coastal Villas', description: 'Private villas, hidden beaches, and slow coastal elegance.', image: images.goa.villa, link: '/destinations/goa' }),
    card({ title: 'High Himalayan Silence', description: 'Monasteries, camps, prayer flags, and mountain air.', image: images.ladakh.mountain, link: '/destinations/ladakh' })
  ],
  gallery: [images.rajasthan.hero, images.kerala.hero, images.varanasi.hero, images.ranthambore.hero, images.ladakh.hero, images.goa.hero],
  highlights: [
    { title: 'Deep Local Intelligence', description: 'Insider access, trusted local relationships, and journeys shaped by people who understand India intimately.' },
    { title: 'Curated, Not Crowded', description: 'No templates. No rushed itineraries. Every experience is built around your pace and interests.' },
    { title: 'Complete Discretion', description: 'Private planning, seamless coordination, and experiences designed with comfort and privacy in mind.' }
  ],
  imageTags: ['india', 'luxury', 'palace', 'river', 'safari', 'coast']
});

export const destinationPages = [
  makePage({
    id: 'destinations',
    title: 'India, Reimagined',
    route: '/destinations',
    category: 'destinations',
    label: 'DESTINATION',
    history: 'A curated overview of India through royal architecture, sacred rivers, wilderness, mountains, backwaters, and coast.',
    heroSlides: [{
      label: 'DESTINATION',
      title: 'India arranged through private access, cultural depth, and quiet luxury.',
      description: 'Choose a destination world and every image, card, gallery, and experience follows that route.',
      ctaText: 'Explore Destinations',
      backgroundImage: images.rajasthan.hero,
      floatingImage: images.kerala.hero
    }],
    cards: [
      { title: 'Goa Coast', description: 'Private villas, hidden beaches, heritage quarters, and sunset dining.', image: images.goa.hero, link: '/destinations/goa' },
      { title: 'Royal Rajasthan', description: 'Palaces, forts, desert camps, textiles, and private royal hospitality.', image: images.rajasthan.palace, link: '/destinations/rajasthan' },
      { title: 'Kerala Backwaters', description: 'Houseboats, Ayurveda, spice landscapes, and slow southern luxury.', image: images.kerala.hero, link: '/destinations/kerala' },
      { title: 'Ladakh', description: 'Monasteries, snow mountains, private camps, and stargazing.', image: images.ladakh.hero, link: '/destinations/ladakh' },
      { title: 'Varanasi', description: 'Ghats, aarti, sunrise boats, ancient streets, and music gatherings.', image: images.varanasi.hero, link: '/destinations/varanasi' },
      { title: 'Ranthambore', description: 'Wildlife lodges, naturalists, jeep safaris, and forest atmosphere.', image: images.ranthambore.hero, link: '/destinations/ranthambore' }
    ],
    gallery: [images.goa.hero, images.rajasthan.hero, images.kerala.hero, images.ladakh.hero, images.varanasi.hero, images.ranthambore.hero],
    imageTags: ['india', 'destinations', 'luxury']
  }),
  destinationPage({
    id: 'goa',
    title: 'Goa',
    route: '/destinations/goa',
    bucket: images.goa,
    heroTitle: 'Goa, Reimagined in Quiet Luxury',
    history: "Goa blends Portuguese heritage, coastal culture, hidden beaches, and quiet luxury on India's western coast.",
    tags: ['beach', 'goa', 'villa', 'portuguese', 'coast', 'sunset'],
    cards: [
      { title: 'Private Beach Villas', description: "Secluded stays along Goa's quiet coastline.", image: images.goa.villa },
      { title: 'Hidden Beaches', description: 'Slow days shaped by sea, privacy, and soft golden light.', image: images.goa.beach },
      { title: 'Sunset Dining', description: 'Private coastal tables, curated menus, and Arabian Sea views.', image: images.goa.sunset },
      { title: 'Portuguese Heritage', description: 'Old quarters, chapel lanes, and quiet architectural stories.', image: images.goa.heritage },
      { title: 'Coastal Cafes', description: 'Local flavour, warm service, and unhurried afternoons.', image: images.goa.cafe },
      { title: 'Arabian Sea Coast', description: 'Aerial coastline, warm water, and private coastal rhythm.', image: images.goa.coast }
    ]
  }),
  makePage({
    id: 'rajasthan',
    title: 'Rajasthan',
    route: '/destinations/rajasthan',
    category: 'destinations',
    label: 'DESTINATION',
    history: 'Private palace stays, desert camps, royal dining, and rare access to India’s living heritage.',
    heroSlides: [
      {
        label: "Royal India",
        title: "Rajasthan Palaces and Desert Silence",
        description: "Private palace stays, desert camps, royal dining, and rare access to India’s living heritage.",
        ctaText: "Explore Rajasthan",
        backgroundImage: "https://st5.depositphotos.com/26332996/78727/i/600/depositphotos_787276104-stock-photo-india-rajasthan-jaipur-pink-city.jpg",
        floatingImage: "/jodhpur_blue_city.png"
      },
      {
        label: "Palace Life",
        title: "Udaipur Lake Palaces and Private Dinners",
        description: "Romantic boat rides, candlelit terraces, and quiet lakefront luxury.",
        ctaText: "View Palace Experiences",
        backgroundImage: "/udaipur_lake_palace.png",
        floatingImage: "/palace_dining.png"
      },
      {
        label: "Desert Luxury",
        title: "Jaisalmer Desert Camps Under the Stars",
        description: "Golden dunes, private tents, camel trails, firelit dinners, and still desert nights.",
        ctaText: "Explore Desert Journeys",
        backgroundImage: "/jaisalmer_desert_camp.png",
        floatingImage: "/jaisalmer_desert_camp.png"
      }
    ],
    cards: [
      {
        title: "Jaipur Royal Access",
        description: "Private palace corridors, heritage stories, and curated city experiences.",
        image: "https://st5.depositphotos.com/26332996/78727/i/600/depositphotos_787276104-stock-photo-india-rajasthan-jaipur-pink-city.jpg",
      },
      {
        title: "Udaipur Lake Palaces",
        description: "Romantic waterside stays, sunset boats, and lake-facing palace dining.",
        image: "/udaipur_lake_palace.png"
      },
      {
        title: "Jaisalmer Desert Camps",
        description: "Luxury tents, golden dunes, camel trails, and firelit evenings.",
        image: "/jaisalmer_desert_camp.png"
      },
      {
        title: "Royal Dining Experiences",
        description: "Private courtyard dinners, folk music, and palace hospitality.",
        image: "/palace_dining.png"
      },
      {
        title: "Jodhpur Blue City",
        description: "Fort views, blue lanes, artisan homes, and slow cultural discovery.",
        image: "/jodhpur_blue_city.png"
      },
      {
        title: "Heritage Textile Trails",
        description: "Meet artisans, visit ateliers, and explore Rajasthan’s living craft traditions.",
        image: "/heritage_textile_trails.png"
      }
    ],
    gallery: [
      "https://st5.depositphotos.com/26332996/78727/i/600/depositphotos_787276104-stock-photo-india-rajasthan-jaipur-pink-city.jpg",
      "/jaisalmer_desert_camp.png",
      "/udaipur_lake_palace.png",
      "/jodhpur_blue_city.png",
      "/palace_dining.png",
      "/heritage_textile_trails.png"
    ],
    imageTags: ['rajasthan', 'palace', 'desert', 'fort', 'udaipur', 'royal dinner']
  }),
  destinationPage({
    id: 'kerala',
    title: 'Kerala',
    route: '/destinations/kerala',
    bucket: images.kerala,
    heroTitle: 'Kerala Backwaters and Restorative Luxury',
    history: 'Kerala moves through houseboats, backwaters, Ayurveda, tea gardens, coconut landscapes, riverside stays, and spice plantations.',
    tags: ['kerala', 'houseboat', 'backwaters', 'ayurveda', 'tea', 'spice'],
    cards: [
      { title: 'Private Houseboats', description: 'Slow canals, polished service, and quiet backwater rhythm.', image: images.kerala.houseboat },
      { title: 'Backwater Retreats', description: 'Coconut palms, village life, and serene southern water.', image: images.kerala.backwater },
      { title: 'Ayurveda Spa', description: 'Restorative care guided by expert wellness practitioners.', image: images.kerala.ayurveda },
      { title: 'Tea Gardens', description: 'Munnar hills, plantation walks, and cool green mornings.', image: images.kerala.tea },
      { title: 'Spice Plantation', description: 'Cardamom, pepper, sensory walks, and plantation lunches.', image: images.kerala.spice },
      { title: 'Coconut Landscape', description: 'Soft tropical light and unhurried southern luxury.', image: images.kerala.hero }
    ]
  }),
  destinationPage({
    id: 'ladakh',
    title: 'Ladakh',
    route: '/destinations/ladakh',
    bucket: images.ladakh,
    heroTitle: 'Ladakh, High Himalayan Silence',
    history: 'Ladakh is shaped by monasteries, snow mountains, private camps, stargazing, high-altitude lakes, and prayer flags.',
    tags: ['ladakh', 'monastery', 'snow mountains', 'camp', 'stargazing', 'lake'],
    cards: [
      { title: 'Monastery Access', description: 'Quiet introductions to sacred spaces and mountain traditions.', image: images.ladakh.monastery },
      { title: 'Snow Mountains', description: 'High Himalayan landscapes, rare air, and cinematic drives.', image: images.ladakh.mountain },
      { title: 'Private Camps', description: 'Comfortable camps arranged in dramatic high-altitude settings.', image: images.ladakh.camp },
      { title: 'High Lakes', description: 'Still blue water, silence, and remote mountain scale.', image: images.ladakh.lake },
      { title: 'Himalayan Roads', description: 'Private routing through passes, valleys, and wide-open sky.', image: images.ladakh.hero },
      { title: 'Prayer Flag Moments', description: 'Wind, color, ritual detail, and contemplative mountain air.', image: images.ladakh.prayer }
    ]
  }),
  destinationPage({
    id: 'varanasi',
    title: 'Varanasi',
    route: '/destinations/varanasi',
    bucket: images.varanasi,
    heroTitle: 'Varanasi, Sacred River Rituals',
    history: 'Varanasi gathers ghats, Ganga aarti, temple rituals, sunrise boats, ancient streets, and intimate music gatherings.',
    tags: ['varanasi', 'ghats', 'ganga aarti', 'temple rituals', 'sunrise boats'],
    cards: [
      { title: 'Sacred Ghats', description: 'Sacred river steps interpreted with sensitivity and expert context.', image: images.varanasi.ghat },
      { title: 'Sunrise Boats', description: 'Private dawn boat journeys through mist, bells, and river life.', image: images.varanasi.boat },
      { title: 'Ganga Aarti', description: 'Reserved, respectful access to evening ritual and river light.', image: images.varanasi.ritual },
      { title: 'Old City Ritual Walks', description: 'Old lanes, shrines, silk, food, and living history.', image: "/varanasi_ancient_city.png" }
    ]
  }),
  destinationPage({
    id: 'ranthambore',
    title: 'Ranthambore',
    route: '/destinations/ranthambore',
    bucket: images.ranthambore,
    heroTitle: 'Ranthambore, Private Tiger Country',
    history: 'Ranthambore belongs to tiger safari, luxury jungle lodges, naturalists, jeep drives, wildlife, and forest landscapes.',
    tags: ['ranthambore', 'tiger safari', 'jungle lodge', 'naturalist', 'jeep safari', 'forest'],
    cards: [
      { title: 'Tiger Safari', description: 'Dawn drives through forest routes arranged with expert local teams.', image: images.ranthambore.tiger },
      { title: 'Private Jeep Safari', description: 'Quiet vehicle access through forest zones, lakes, and tiger territory.', image: images.ranthambore.safari },
      { title: 'Luxury Jungle Lodge', description: 'Refined lodges chosen for atmosphere, privacy, and forest access.', image: images.ranthambore.lodge },
      { title: 'Elephant Trail', description: 'Gentle forest encounters and wildlife storytelling across India’s wild landscapes.', image: images.ranthambore.forest },
      { title: 'Wildlife Encounters', description: 'Patient observation of the living forest beyond the tiger.', image: images.ranthambore.wildlife },
      { title: 'Naturalist-Led Tracking', description: 'Tracks, calls, habitat, and conservation context explained by expert guides.', image: images.ranthambore.naturalist }
    ]
  })
];

export const journeyPages = [
  makePage({
    id: 'journeys',
    title: 'Our Journeys',
    route: '/journeys',
    category: 'journeys',
    label: 'JOURNEY',
    history: 'Each journey has its own visual and experiential world, from palace circuits and wildlife routes to spiritual rituals and romantic private escapes.',
    heroSlides: [{
      label: 'JOURNEY',
      title: 'Journeys of Rare Distinction',
      description: 'Choose a journey and the page follows that exact world.',
      ctaText: 'Explore Journeys',
      backgroundImage: images.rajasthan.hero,
      floatingImage: images.ranthambore.hero
    }],
    cards: [
      { title: 'Royal Rajasthan', description: 'Only palace stays, forts, desert camps, and royal access.', image: images.rajasthan.palace, link: '/journeys/royal-rajasthan' },
      { title: 'Tiger Safari Journey', description: 'Only wildlife, forest lodges, naturalists, and safari imagery.', image: images.ranthambore.tiger, link: '/journeys/tiger-safari' },
      { title: 'Kerala Backwater Escape', description: 'Only houseboats, Ayurveda, backwaters, and spice country.', image: images.kerala.houseboat, link: '/journeys/kerala-backwater' },
      { title: 'Spiritual Journey', description: 'Only temples, rituals, ghats, sunrise boats, and sacred music.', image: images.varanasi.ritual, link: '/journeys/spiritual-varanasi' },
      { title: 'Luxury Honeymoon', description: 'Only romantic dinners, villas, pools, and intimate stays.', image: images.honeymoon.villa, link: '/journeys/luxury-honeymoon' },
      { title: 'Luxury Train Experiences', description: 'Only rail, dining cars, stations, and palace routes.', image: images.train.hero, link: '/journeys/luxury-train' }
    ],
    gallery: [images.rajasthan.palace, images.ranthambore.tiger, images.kerala.houseboat, images.varanasi.ritual, images.honeymoon.villa, images.train.hero],
    imageTags: ['journeys', 'india', 'luxury']
  }),
  journeyPage({
    id: 'royal-rajasthan',
    title: 'Royal Rajasthan',
    route: '/journeys/royal-rajasthan',
    bucket: images.rajasthan,
    heroTitle: 'Royal Rajasthan',
    history: 'Royal Rajasthan is palace-led: forts, lake palaces, royal dinners, desert camps, private heritage stays, and regal architecture.',
    tags: ['palace', 'rajasthan', 'fort', 'royal dinner'],
    cards: destinationPages.find((page) => page.id === 'rajasthan').cards,
    layoutVariant: 'journey-timeline',
    image: "/udaipur_lake_palace.png"
  }),
  journeyPage({
    id: 'tiger-safari',
    title: 'Tiger Safari Journey',
    route: '/journeys/tiger-safari',
    bucket: images.ranthambore,
    heroTitle: 'Tiger Safari Journey',
    history: 'The Tiger Safari Journey stays inside wildlife: tiger drives, forest landscapes, naturalists, jeep safaris, and luxury jungle lodges.',
    tags: ['tiger', 'safari', 'wildlife', 'jungle lodge', 'jeep'],
    cards: destinationPages.find((page) => page.id === 'ranthambore').cards,
    layoutVariant: 'journey-safari',
    image: "/ranthambore_tiger.png"
  }),
  journeyPage({
    id: 'kerala-backwater',
    title: 'Kerala Backwater Escape',
    route: '/journeys/kerala-backwater',
    bucket: images.kerala,
    heroTitle: 'Kerala Backwater Escape',
    history: 'This journey is entirely Kerala: private houseboats, Ayurveda, backwaters, tea gardens, coconut landscapes, and spice plantations.',
    tags: ['kerala', 'houseboat', 'backwater', 'ayurveda', 'tea', 'spice'],
    cards: destinationPages.find((page) => page.id === 'kerala').cards,
    image: images.kerala.houseboat
  }),
  journeyPage({
    id: 'spiritual-varanasi',
    title: 'Spiritual Journey',
    route: '/journeys/spiritual-varanasi',
    bucket: images.varanasi,
    heroTitle: 'Spiritual Journey',
    history: 'The Spiritual Journey keeps to temples, rituals, ghats, aarti, sunrise boats, ancient streets, and sacred music.',
    tags: ['spiritual', 'temple', 'ritual', 'aarti', 'boats', 'sacred'],
    cards: destinationPages.find((page) => page.id === 'varanasi').cards,
    layoutVariant: 'destination-spiritual',
    image: "/varanasi_ganga_aarti.png"
  }),
  journeyPage({
    id: 'luxury-honeymoon',
    title: 'Luxury Honeymoon',
    route: '/journeys/luxury-honeymoon',
    bucket: images.honeymoon,
    heroTitle: 'Luxury Honeymoon',
    history: 'Luxury Honeymoon stays with romantic dinners, private villas, pools, spa suites, terraces, and soft high-end escape imagery.',
    tags: ['honeymoon', 'romantic dinner', 'villa', 'private pool', 'couples spa'],
    cards: [
      { title: 'Romantic Dinner', description: 'Private candlelit dining designed around occasion and setting.', image: "/palace_dining.png" },
      { title: 'Private Villa Pool', description: 'Secluded villas, warm service, and days that move slowly.', image: images.honeymoon.villa },
      { title: 'Sunset Coast', description: 'Golden light, sea air, and intimate coastal privacy.', image: images.honeymoon.sunset },
      { title: 'Coastal Villa', description: 'High-end villa living with soft private service.', image: images.honeymoon.coast },
      { title: 'Couples Spa', description: 'Restorative rituals in an elegant private setting.', image: images.honeymoon.spa },
      { title: 'Private Celebration', description: 'Occasion-led details, soft lighting, and polished care.', image: images.honeymoon.villa }
    ],
    layoutVariant: 'journey-romantic',
    image: "/palace_dining.png"
  }),
  journeyPage({
    id: 'private-jet-india',
    title: 'Private Jet India Tour',
    route: '/journeys/private-jet-india',
    bucket: images.rajasthan,
    heroTitle: 'Private Jet India Tour',
    history: 'Private aviation links palace cities and private heritage stays with seamless hosting and refined ground access.',
    tags: ['private jet', 'palace', 'india', 'luxury'],
    cards: destinationPages.find((page) => page.id === 'rajasthan').cards,
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?auto=format&fit=crop&w=1200&q=80"
  }),
  journeyPage({
    id: 'palace-hotel',
    title: 'Palace Hotel Experience',
    route: '/journeys/palace-hotel',
    bucket: images.rajasthan,
    heroTitle: 'Palace Hotel Experience',
    history: 'A palace-only journey through heritage suites, courtyards, royal dinners, fort architecture, and lake palace settings.',
    tags: ['palace', 'heritage hotel', 'rajasthan', 'royal dinner'],
    cards: destinationPages.find((page) => page.id === 'rajasthan').cards,
    image: "/luxury_palace_stay.png"
  }),
  journeyPage({
    id: 'family-luxury',
    title: 'Family Legacy Journeys',
    route: '/journeys/family-luxury',
    bucket: images.kerala,
    heroTitle: 'Family Legacy Journeys',
    history: 'Family journeys are built around spacious stays, gentle pacing, cultural learning, restorative downtime, and privately hosted access.',
    tags: ['family', 'india', 'private', 'luxury'],
    cards: [
      { title: 'Spacious Retreats', description: 'Calm bases with room for every generation.', image: images.kerala.hero },
      { title: 'Gentle Water Days', description: 'Houseboats and backwaters paced for families.', image: images.kerala.houseboat },
      { title: 'Wellness Pause', description: 'Restorative time between discovery days.', image: images.kerala.ayurveda },
      { title: 'Nature Learning', description: 'Soft landscapes and guided local context.', image: images.kerala.backwater },
      { title: 'Tea Country', description: 'Cool air and plantation walks.', image: images.kerala.tea },
      { title: 'Spice Trails', description: 'Sensory walks and family-friendly culinary discovery.', image: images.kerala.spice }
    ],
    image: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80"
  }),
  journeyPage({
    id: 'luxury-train',
    title: 'Luxury Train Journey',
    route: '/journeys/luxury-train',
    bucket: images.train,
    heroTitle: 'Luxury Train Experiences',
    history: 'The Luxury Train Journey remains rail-led: royal carriages, heritage stations, dining cars, suites, and palace route imagery.',
    tags: ['luxury train', 'rail', 'royal carriage', 'dining car'],
    cards: [
      { title: 'Royal Carriage', description: 'Elegant movement through India with polished onboard care.', image: images.train.carriage },
      { title: 'Dining Car', description: 'Hosted meals and old-world rail ceremony.', image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80" },
      { title: 'Heritage Station', description: 'A cinematic departure into a slower travel rhythm.', image: images.train.station },
      { title: 'Palace Route', description: 'Royal cities linked through a refined rail narrative.', image: images.train.route },
      { title: 'Train Journey', description: 'Slow luxury framed by changing landscapes.', image: images.train.hero },
      { title: 'Private Rail Hosting', description: 'Seamless timing, service, and ground arrangements.', image: images.train.service }
    ],
    image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1600&q=80"
  }),
  journeyPage({
    id: 'himalayan-escape',
    title: 'Himalayan Escape',
    route: '/journeys/himalayan-escape',
    bucket: images.ladakh,
    heroTitle: 'Himalayan Escape',
    history: 'The Himalayan Escape stays with monasteries, mountain air, prayer flags, private camps, and high-altitude silence.',
    tags: ['himalaya', 'ladakh', 'monastery', 'camp'],
    cards: destinationPages.find((page) => page.id === 'ladakh').cards,
    image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1200&q=80"
  })
];

const sanctuaryPage = ({ id, title, route, bucket, heroTitle, history, cards, tags, layoutVariant, image, floatingImage }) => makePage({
  id,
  title,
  route,
  category: 'sanctuary',
  label: 'SANCTUARY',
  history,
  heroSlides: [{
    label: 'SANCTUARY',
    title: heroTitle,
    description: history,
    ctaText: 'Explore Sanctuary',
    backgroundImage: image || bucket.hero,
    floatingImage: floatingImage || Object.values(bucket).find((value) => value !== bucket.hero)
  }],
  cards,
  gallery: Object.values(bucket).slice(0, 6),
  imageTags: tags,
  layoutVariant,
  image,
  floatingImage
});

export const sanctuaryPages = [
  makePage({
    id: 'sanctuary',
    title: 'India Sanctuary',
    route: '/sanctuary',
    category: 'sanctuary',
    label: 'SANCTUARY',
    history: 'Sanctuary stays are selected for privacy, atmosphere, service, and the ability to become part of the journey itself.',
    heroSlides: [{
      label: 'SANCTUARY',
      title: 'India Sanctuary',
      description: 'Private stays selected for atmosphere, privacy, service, and place.',
      ctaText: 'Explore Sanctuary',
      backgroundImage: "/luxury_palace_stay.png",
      floatingImage: images.kerala.ayurveda
    }],
    cards: [
      { title: 'Palace Hotels', description: 'Royal residences and heritage hospitality.', image: "/luxury_palace_stay.png", link: '/sanctuary/palace-hotels' },
      { title: 'Tiger Safari Lodges', description: 'Forest stays with naturalists and comfort.', image: images.ranthambore.lodge, link: '/sanctuary/tiger-safari-lodges' },
      { title: 'Wellness Retreats', description: 'Ayurveda, calm water, and restorative care.', image: images.kerala.ayurveda, link: '/sanctuary/wellness-retreats' },
      { title: 'Himalayan Retreats', description: 'Monasteries, camps, mountain air, and silence.', image: images.ladakh.camp, link: '/sanctuary/himalayan-retreats' },
      { title: 'Desert Camps', description: 'Rajasthan dunes, tented luxury, and royal dinners.', image: "/jaisalmer_desert_camp.png", link: '/sanctuary/desert-camps' },
      { title: 'Private Villas', description: 'Goa coast, private pools, and quiet sea air.', image: images.goa.villa, link: '/sanctuary/private-villas' }
    ],
    gallery: ["/luxury_palace_stay.png", images.ranthambore.lodge, images.kerala.ayurveda, images.ladakh.camp, "/jaisalmer_desert_camp.png", images.goa.villa],
    imageTags: ['sanctuary', 'private stays', 'luxury']
  }),
  sanctuaryPage({
    id: 'tiger-safari-lodges',
    title: 'Tiger Safari Lodges',
    route: '/sanctuary/tiger-safari-lodges',
    bucket: images.ranthambore,
    heroTitle: 'Tiger Safari Lodges',
    history: 'Safari lodges stay in the wildlife world: forest atmosphere, jungle lodges, naturalists, and safari drives.',
    tags: ['tiger', 'safari lodge', 'forest'],
    cards: destinationPages.find((page) => page.id === 'ranthambore').cards,
    image: "/ranthambore_tiger.png"
  }),
  sanctuaryPage({
    id: 'palace-hotels',
    title: 'Palace Hotels',
    route: '/sanctuary/palace-hotels',
    bucket: images.rajasthan,
    heroTitle: 'Palace Hotels',
    history: 'Palace hotels are shown only through heritage suites, courtyards, royal dinners, and Rajasthan architecture.',
    tags: ['palace', 'hotel', 'rajasthan'],
    cards: destinationPages.find((page) => page.id === 'rajasthan').cards,
    image: "/luxury_palace_stay.png"
  }),
  sanctuaryPage({
    id: 'wellness-retreats',
    title: 'Wellness Retreats',
    route: '/sanctuary/wellness-retreats',
    bucket: images.kerala,
    heroTitle: 'Wellness Retreats',
    history: 'Wellness retreats stay with Ayurveda, Kerala water, tea gardens, riverside calm, and spice landscapes.',
    tags: ['wellness', 'ayurveda', 'kerala'],
    cards: destinationPages.find((page) => page.id === 'kerala').cards,
    layoutVariant: 'sanctuary-wellness',
    image: images.kerala.ayurveda
  }),
  sanctuaryPage({
    id: 'himalayan-retreats',
    title: 'Himalayan Retreats',
    route: '/sanctuary/himalayan-retreats',
    bucket: images.ladakh,
    heroTitle: 'Himalayan Retreats',
    history: 'Himalayan retreats focus on monasteries, private camps, snow mountains, prayer flags, and high-altitude silence.',
    tags: ['himalayan', 'monastery', 'mountain'],
    cards: destinationPages.find((page) => page.id === 'ladakh').cards,
    image: images.ladakh.monastery
  }),
  sanctuaryPage({
    id: 'desert-camps',
    title: 'Desert Camps',
    route: '/sanctuary/desert-camps',
    bucket: images.rajasthan,
    heroTitle: 'Desert Camps',
    history: 'Desert camps are Rajasthan-only: dunes, royal dinners, fort architecture, and tented private stays.',
    tags: ['desert', 'rajasthan', 'camp'],
    cards: destinationPages.find((page) => page.id === 'rajasthan').cards,
    image: "/jaisalmer_desert_camp.png"
  }),
  sanctuaryPage({
    id: 'ayurveda-resorts',
    title: 'Ayurveda Resorts',
    route: '/sanctuary/ayurveda-resorts',
    bucket: images.kerala,
    heroTitle: 'Ayurveda Resorts',
    history: 'Ayurveda resorts stay in Kerala: spa rituals, backwaters, riverside stays, spice plantations, and coconut landscapes.',
    tags: ['ayurveda', 'kerala', 'spa'],
    cards: destinationPages.find((page) => page.id === 'kerala').cards,
    layoutVariant: 'sanctuary-wellness',
    image: images.kerala.houseboat
  }),
  sanctuaryPage({
    id: 'private-villas',
    title: 'Private Villas',
    route: '/sanctuary/private-villas',
    bucket: images.goa,
    heroTitle: 'Private Villas',
    history: 'Private villas focus on Goa coast: villas, pools, sea air, coastal cafes, and sunset dining.',
    tags: ['villa', 'goa', 'pool', 'coast'],
    cards: destinationPages.find((page) => page.id === 'goa').cards,
    image: images.goa.villa
  }),
  sanctuaryPage({
    id: 'lake-palace-stays',
    title: 'Lake Palace Stays',
    route: '/sanctuary/lake-palace-stays',
    bucket: images.rajasthan,
    heroTitle: 'Lake Palace Stays',
    history: 'Lake palace stays are Rajasthan-only: Udaipur water, palace suites, royal dinners, courtyards, and heritage architecture.',
    tags: ['lake palace', 'udaipur', 'rajasthan'],
    cards: destinationPages.find((page) => page.id === 'rajasthan').cards,
    image: "/udaipur_lake_palace.png"
  })
];

export const utilityPages = [
  makePage({
    id: 'about',
    title: 'About',
    route: '/about',
    category: 'company',
    label: 'ABOUT',
    history: 'Elevated India creates deeply personal journeys through rare access, cultural depth, and quiet luxury.',
    heroSlides: [{
      label: 'ABOUT',
      title: 'About Elevated India',
      description: 'A private travel house for deeply personal journeys across India.',
      ctaText: 'Meet Elevated India',
      backgroundImage: images.rajasthan.palace,
      floatingImage: images.varanasi.ritual
    }],
    cards: homePage.cards,
    gallery: homePage.gallery,
    imageTags: ['about', 'india', 'luxury']
  }),
  makePage({
    id: 'journal',
    title: 'Journal',
    route: '/journal',
    category: 'company',
    label: 'JOURNAL',
    history: 'Field notes and cultural perspectives from the worlds that shape Elevated India journeys.',
    heroSlides: [{
      label: 'JOURNAL',
      title: 'Journal',
      description: 'Stories from a deeper, more private India.',
      ctaText: 'Read Journal',
      backgroundImage: images.varanasi.hero,
      floatingImage: images.rajasthan.palace
    }],
    cards: homePage.cards,
    gallery: homePage.gallery,
    imageTags: ['journal', 'india', 'culture']
  }),
  makePage({
    id: 'contact',
    title: 'Contact',
    route: '/contact',
    category: 'company',
    label: 'CONCIERGE',
    history: 'Share your travel aspirations, celebrations, interests, and curiosities. We create experiences that feel deeply personal.',
    heroSlides: [{
      label: 'CONCIERGE',
      title: 'Your Journey Begins With Conversation',
      description: 'Every Elevated India journey starts with listening.',
      ctaText: 'Speak With A Travel Designer',
      backgroundImage: images.honeymoon.hero,
      floatingImage: images.rajasthan.palace
    }],
    cards: [
      { title: 'Design Conversation', description: 'We listen before suggesting a route.', image: images.honeymoon.dinner },
      { title: 'Private Planning', description: 'Every stay and experience is shaped around your intent.', image: images.rajasthan.palace },
      { title: 'On-Ground Care', description: 'Hosts, guides, transfers, and timing handled quietly.', image: images.train.hero },
      { title: 'Celebrations', description: 'Occasions arranged with discretion and polish.', image: images.honeymoon.hero },
      { title: 'Retreats', description: 'Wellness and slow travel crafted around restoration.', image: images.kerala.ayurveda },
      { title: 'Rare Access', description: 'Private moments opened through trusted relationships.', image: images.varanasi.temple }
    ],
    gallery: [images.honeymoon.dinner, images.rajasthan.palace, images.train.hero, images.goa.villa, images.kerala.ayurveda, images.varanasi.ritual],
    imageTags: ['contact', 'concierge', 'private planning']
  })
];

export const allPages = [homePage, ...destinationPages, ...journeyPages, ...sanctuaryPages, ...utilityPages];
ensureGlobalCardImageUniqueness(allPages);

const findPage = (route) => allPages.find((item) => item.route === route);

export const menuItems = [
  { ...findPage('/destinations'), title: 'Destinations', children: destinationPages.filter((item) => item.route !== '/destinations') },
  { ...findPage('/journeys'), title: 'Our Journeys', children: journeyPages.filter((item) => item.route !== '/journeys') },
  { ...findPage('/sanctuary'), title: 'India Sanctuary', children: sanctuaryPages.filter((item) => item.route !== '/sanctuary') },
  findPage('/about'),
  findPage('/journal'),
  findPage('/contact')
];

export const popularMenuItems = [
  { ...findPage('/contact'), id: 'popular-tailormade', title: 'Tailormade India Journeys', label: 'POPULAR', route: '/contact' },
  { ...findPage('/journeys'), id: 'popular-small-group', title: 'Small Group Journeys', label: 'POPULAR', route: '/journeys' },
  { ...findPage('/journeys'), id: 'popular-ready', title: 'Private Ready-to-Book Journeys', label: 'POPULAR', route: '/journeys' },
  { ...findPage('/journeys/royal-rajasthan'), id: 'popular-rajasthan', title: 'Royal Rajasthan Tours', label: 'POPULAR', route: '/journeys/royal-rajasthan' },
  { ...findPage('/journeys/luxury-train'), id: 'popular-train', title: 'Luxury Train Journeys', label: 'POPULAR', route: '/journeys/luxury-train' }
];

export const getPageByRoute = (route) => findPage(route);
export const fallbackPage = homePage;
