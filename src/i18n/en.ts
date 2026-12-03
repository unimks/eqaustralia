// English copy — same shape as ko.ts (type Site). Facts and figures follow ko.ts / data/facts.ts; nothing new is claimed here.
import type { Site } from './ko';

const img = (k: string) => `/img/${k}`;

export const en: Site = {
  meta: {
    title: 'EduQuest Australia — Global education programmes in Western Australia',
    desc: 'Study tours, local school exchange, teacher professional learning, educational experiences and tailored programmes in Western Australia for Korean schools.',
  },
  brand: { name: 'EduQuest Australia', short: 'EQA', tagline: 'Learning Beyond the Classroom', taglineKo: 'Learning beyond the classroom' },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Discover Australia', href: '/destinations' },
    { label: 'Study Tours', href: '/students' },
    { label: 'Teachers', href: '/teachers' },
    { label: 'Experiences', href: '/experiences' },
  ],
  cta: 'Enquire',
  ctaHref: '/contact',
  menu: 'Menu',
  close: 'Close',
  skip: 'Skip to content',

  home: {
    hero: {
      eyebrow: 'EDUQUEST AUSTRALIA',
      en: 'Learn from the world',
      ko: 'Beyond the Classroom',
      mottoEn: 'Explore. Discover. Grow.',
      mottoKo: 'Programmes designed and run in Perth, Western Australia.',
      primary: 'Explore programmes',
      primaryHref: '/#programs',
      secondary: 'Request a proposal',
      img: { src: img('e_dunes'), alt: 'Students sitting in a circle among coastal dunes, listening to a teacher (staged image)' },
    },
    australia: {
      en: 'Why Australia?',
      h: 'Why Australia?',
      sub: 'A place to experience diversity and learn about a wider world',
      eyebrow: 'Why Australia?',
      img: { src: img('e_roo'), alt: 'A kangaroo looking straight ahead in front of bushland' },
      intro: [
        'Australia is a nation that spans an entire continent in the Southern Hemisphere, with vast natural landscapes, unique ecosystems, a multicultural society and a modern education system.',
        'Rainforests and coral reefs, deserts and grasslands, beautiful coastlines, modern cities and a wide range of education and research institutions sit side by side — rich resources for linking many subjects to real experience.',
        'In a new environment, students observe nature and society first-hand, talk with people from many cultural backgrounds, and extend what they have learned in class.',
      ],
      list: [
        { h: 'Nature & Biodiversity', en: 'Nature & Biodiversity', img: img('e_quokka'), alt: 'A quokka on Rottnest Island', d: [
          'Long geographic isolation gave Australia its own ecosystems — home to kangaroos, koalas, quokkas and native plants found naturally nowhere else.',
          'Different climates and landscapes make excellent field learning about adaptation and evolution, how ecosystems interact, climate change and conservation.',
        ] },
        { h: 'History & Cultural Heritage', en: 'History & Cultural Heritage', img: img('e_boab'), alt: 'The boab tree in Kings Park', d: [
          'The cultures and histories of Aboriginal and Torres Strait Islander peoples, continuing for tens of thousands of years, are alive in Australia today.',
          'Traditional ways of seeing the land, knowledge passed down through generations, art and community offer a new perspective on the relationship between people and nature.',
          'European colonisation, the social change that followed, and the modern society shaped by migrants from many countries are also important topics for understanding history and society.',
        ] },
        { h: 'Education & Innovation', en: 'Education & Innovation', img: img('e_campus'), alt: 'Students studying on a university lawn', d: [
          'Australian education values independent thinking, inquiry, communication, collaboration and problem solving.',
          'Universities and research institutes work across medicine, life sciences, astronomy, environmental science, renewable energy and artificial intelligence.',
          'Through local institutions and science centres, students see how academic knowledge is used in society and industry, and broaden their view of future pathways.',
        ] },
        { h: 'Multicultural Society & Global Communication', en: 'Multicultural Society & Global Communication', img: img('e_jump'), alt: 'Students from different backgrounds jumping together in the street', d: [
          'Australia is a multicultural country where people of many languages, faiths and cultural backgrounds live together.',
          'Experiencing different ways of life and values helps students understand and respect cultural difference and grow as members of a global community.',
          'Using English in everyday situations builds the confidence to express ideas and connect with others.',
        ] },
        { h: 'Australian Lifestyle', en: 'Australian Lifestyle', img: img('e_cottesloe'), alt: 'Cottesloe Beach, Perth', d: [
          'Life close to nature, outdoor activity, sport and community are defining features of Australian society.',
          'Seeing how Australians spend time in parks and on beaches, enjoy food from many cultures and take part in community life, students experience the diversity of everyday life and the value of community.',
        ] },
      ],
      outro: 'An educational journey to Australia is more than a visit to a new country — it is a learning process that widens how students understand the world and what they believe they can do.',
    },
    aboutUs: {
      en: 'About Us',
      h: 'Connecting Korea and Australia through education.',
      d: 'EduQuest Australia is an international education programme company based in Perth, Western Australia. We use the schools, institutions, nature and culture of Western Australia as places of learning, and design and run programmes for Korean students and teachers.',
      link: 'About EduQuest',
    },
    philosophy: {
      en: 'Our Philosophy',
      list: [
        { icon: 'compass', en: 'Explore', h: 'Go and see for yourself' },
        { icon: 'bulb', en: 'Discover', h: 'Ask and find out' },
        { icon: 'sprout', en: 'Grow', h: 'Take it back to class' },
      ],
    },
    vision: { en: 'Our Vision', h: 'Connecting Through Education', ko: 'Linking Korea and Australia through education' },
    mission: { en: 'Our Mission', h: 'Learning Through Experience', ko: 'We learn by doing' },
    whatWeDo: {
      en: 'What We Do',
      h: 'Education programmes for students and teachers',
      list: [
        { en: 'School Exchange', h: 'Local school exchange', href: '/students#exchange', img: img('e_classtable'), alt: 'Children around a classroom table working with coloured shape blocks' },
        { en: 'Study Tours', h: 'Student study tours', href: '/students', img: img('e_globe'), alt: 'Students looking at a globe together' },
        { en: 'Teacher Development', h: 'Teacher professional learning', href: '/teachers', img: img('e_teacher'), alt: 'A teacher in front of a blackboard' },
      ],
    },
    about: {
      en: 'About EduQuest',
      h: 'International education designed and run in Western Australia',
      d: 'EduQuest Australia is an international education programme company based in Perth, Western Australia.',
      list: [
        { h: 'Local expertise', d: 'Our Perth team handles everything from school and institution liaison to transport, accommodation and meals.' },
        { h: 'Educational philosophy', d: 'Depth over volume. We measure a programme by what students learn and remember, not by how many places they visit.' },
        { h: 'Tailored design', d: 'We start from the learning goals set by the school, then fit the itinerary to the group, length and budget.' },
      ],
      link: 'About EduQuest',
      img: { src: img('e_hero'), alt: 'Students running together on a school lawn' },
    },
    programs: {
      en: 'Our Programs',
      h: 'Two core programmes',
      list: [
        {
          en: 'Study Tours', h: 'Student study tours',
          d: 'Primary and secondary programmes that bring together Australian school life, exchange with local students, and nature, science and culture field learning.',
          inc: ['Primary study tours', 'Secondary study tours', 'Local school exchange', 'Tailored study tours'],
          href: '/students', link: 'See study tours',
          img: { src: img('e_hands'), alt: 'Students raising their hands in class' },
        },
        {
          en: 'Professional Learning', h: 'Teacher and institution programmes',
          d: 'School visits, exchange with local teachers and visits to universities and education institutions, to find new perspectives and apply them in Korean classrooms.',
          inc: ['Teacher study programmes', 'Programmes for education offices and institutions', 'School visits and teacher exchange'],
          href: '/teachers', link: 'See teacher programmes',
          img: { src: img('e_teacher'), alt: 'A teacher in front of a blackboard' },
        },
      ],
      custom: { h: 'Tailored international education programmes', d: 'We build the itinerary with you from scratch, around your purpose, year level, group size, length and budget.', link: 'Ask for a tailored programme' },
    },
    places: {
      en: 'Our Destinations',
      // 회사 소개 → 홈 About Us → 여기(배움이 시작되는 곳 제목·문구 대신), 사장님 2026-12-03
      intro: {
        lead: 'Learning does not only happen in the classroom.',
        list: [
          'New surroundings, meeting other cultures, and discovering things by seeing and asking first-hand give students a different kind of learning.',
          'EduQuest Australia (EQA) is an educational travel and international education exchange company based in Perth, Australia. We design and run programmes that connect students, teachers, schools and institutions in Korea and Australia.',
          'We draw on Western Australia’s natural environment, education infrastructure, cultural diversity and science and research resources to help classroom learning reach into the real world.',
          'Not a trip to new places, but programmes where students learn through experience, discover through questions and grow through communication.',
        ],
      },
      more: 'Learn more',
      list: [
        { en: 'Australia', h: 'About Australia', href: '/destinations#australia', img: img('e_roos'), alt: 'Two kangaroos sparring in a field of yellow wildflowers' },
        { en: 'Western Australia', h: 'About Western Australia', href: '/destinations', img: img('e_pinnacles'), alt: 'Limestone pillars in the Pinnacles Desert' },
        { en: 'Perth', h: 'Why Perth?', href: '/destinations', img: img('e_skyline'), alt: 'The Perth CBD seen from Kings Park' },
      ],
    },
    themes: {
      en: 'Learning Experiences',
      h: 'Western Australia becomes the classroom',
      lead: 'Choose experiences from six areas linked to the curriculum.',
      list: [
        { en: 'School Life & Living English', h: 'School life and everyday English', img: img('e_hall'), alt: 'Students walking down a corridor to class' },
        { en: 'STEM & Innovation', h: 'Science and technology', img: img('e_globe'), alt: 'Students looking at a globe together' },
        { en: 'Nature & Wildlife', h: 'Nature and wildlife', img: img('e_quokka'), alt: 'A quokka on Rottnest Island' },
        { en: 'History & Culture', h: 'History and culture', img: img('e_boatshed'), alt: 'The Blue Boat House on the Swan River, Perth' },
        { en: 'Sustainability', h: 'Environment and sustainability', img: img('e_treetop'), alt: 'The treetop walkway above the Kings Park bushland' },
        { en: 'Leadership & Teamwork', h: 'Leadership and teamwork', img: img('e_lookdown'), alt: 'Students in a circle looking down at the camera' },
      ],
      link: 'See all experiences',
    },
    approach: {
      en: 'Our Learning Approach',
      h: 'From seeing to learning',
      lead: 'Our programmes go beyond visiting places: students observe, ask questions, reflect on the experience and apply what they have learned.',
      list: [
        { en: 'Observe', h: 'Observe', d: 'See and listen on site, and notice what is different.' },
        { en: 'Question', h: 'Question', d: 'Ask local people directly about what makes you wonder "why?".' },
        { en: 'Reflect', h: 'Reflect', d: 'Look back on each day by writing in the EQA workbook.' },
        { en: 'Apply', h: 'Apply', d: 'Turn what you learned into presentations, projects and practice in your own classroom.' },
      ],
    },
    why: {
      en: 'Why EduQuest?',
      h: 'Why schools work with EduQuest',
      list: [
        { en: 'Local Expertise', h: 'Western Australian expertise', d: 'Our Perth team liaises with local schools and institutions and looks after transport, accommodation and meals directly.' },
        { en: 'Educational Focus', h: 'Designed around learning goals', d: 'Programmes start from the school’s learning goals, not from a sightseeing schedule.' },
        { en: 'Student Welfare', h: 'Student safety and local support', d: 'We check the WA Department of Education study tour requirements with you before departure, and a coordinator stays with the group in Perth.' },
        { en: 'Tailored Programs', h: 'Programmes for each school', d: 'We build the itinerary with you around year level, group size, length and budget.' },
      ],
      img: { src: img('e_circle'), alt: 'Students sitting in a circle talking with a teacher' },
    },
    samples: {
      en: 'Sample Itineraries',
      h: 'Sample itineraries',
      lead: 'Representative itineraries built from real proposals. We rebuild them around your goals and dates.',
      link: 'See the itinerary',
    },
    final: {
      en: 'Request a Proposal',
      h: 'Let’s design a programme for your school',
      d: 'Tell us your learning goals and the year level, group size and timing, and we will send a first itinerary and quote.',
      btn: 'Request a proposal',
    },
  },

  forSchools: {
    process: {
      h: 'From first enquiry to return home',
      list: [
        { h: 'Enquiry', d: 'We listen to your group, numbers, timing and learning goals.' },
        { h: 'Programme design', d: 'We build the itinerary from places and activities that fit your goals.' },
        { h: 'Proposal and quote', d: 'A day-by-day itinerary and costs for the school to review.' },
        { h: 'Preparation', d: 'School and institution liaison, bookings, insurance and paperwork.' },
        { h: 'In Perth', d: 'A coordinator is with the group from arrival to departure.' },
        { h: 'Wrap-up', d: 'We pass activity records and outcomes to the lead teacher.' },
      ],
    },
    safety: {
      h: 'So schools can feel confident',
      lead: 'The WA Department of Education sets the following conditions for overseas study tours visiting public schools. We prepare each one with you before departure.',
      list: ['Principal approval at each school visited', 'Comprehensive travel insurance for every student', 'Public liability insurance of A$10m–20m per claim', 'Working With Children Check for people working with children', 'Supervisors with students at all times'],
      img: { src: img('e_coaster'), alt: 'A 19-seat Toyota Coaster from sister business Beyond Perth' },
      cap: '19-seat vehicle from sister business Beyond Perth',
    },
  },
  about: {
    services: {
      h: 'EQA on-the-ground operations and support',
      lead: 'EduQuest Australia is a Perth-based education exchange operator. From preparation through to delivery in Western Australia, we provide the services Korean schools and students need for a safer, more effective learning experience.',
      list: [
        { img: img('e_hall'), alt: 'Students walking down a school corridor to class', h: 'School links and exchange in Australia', items: ['Local schools matched to the Korean school’s goals and students’ ages', 'Advance meetings and programme planning with WA school staff', 'Regular lessons, buddy programmes and student exchange activities arranged', 'Ongoing exchange between Korean and Australian schools supported'] },
        { img: img('e_circle'), alt: 'Students sitting in a circle talking with a teacher', h: 'Tailored programme design', items: ['Programmes designed around the school’s goals and its students', 'School, nature, science, history and culture linked as learning', 'Learning themes and key points for each visit', 'Hands-on programmes where students observe, ask and take part'] },
        { img: img('e_coaster'), alt: 'A 19-seat Toyota Coaster from Beyond Perth, the same company', h: 'Transport', items: ['Perth Airport arrival and departure transfers', 'Every transfer between school, accommodation, venues and activities', 'Safe, comfortable vehicles suited to a student group', 'Efficient routes planned around the whole itinerary'] },
        { img: img('e_campus'), alt: 'Students sitting together on a lawn', h: 'Meals and daily living', items: ['Meal plans and restaurant bookings to fit the schedule', 'Picnic lunches, packed meals and snacks', 'A mix of Korean and local food to experience different food cultures', 'Drinking water and everyday items the programme needs', 'Comfortable daily living for students and accompanying teachers'] },
        { img: img('e_city'), alt: 'Perth city and the Swan River at sunset', h: 'Accommodation', items: ['Accommodation chosen for students and accompanying teachers', 'Room plans, bookings and check-in managed', 'Locations chosen with school and programme travel in mind', 'A safe, comfortable stay checked and supported'] },
        { img: img('e_kids'), alt: 'Children doing a science activity', h: 'Venue and activity bookings', items: ['Advance bookings at museums, science centres, wildlife parks and more', 'Camps, nature and cultural programmes booked and coordinated', 'Activities chosen for students’ ages and learning goals', 'Schedules and programmes agreed in advance with local organisations'] },
        { img: img('e_kangaroo'), alt: 'A student observing a kangaroo up close', h: 'On-site guiding that turns visits into learning', items: ['Each site’s features and learning points introduced before the visit', 'Natural, scientific, historical and cultural meaning explained at the students’ level', 'Field learning built on observation, questions and inquiry, not just sightseeing', 'Support to connect what students experience with their school learning'] },
        { img: img('e_lookdown'), alt: 'Students gathered in a circle, smiling', h: 'Programme delivery and emergency support', items: ['Local delivery and schedule management throughout the programme', 'Flexible timing that considers how students and teachers are feeling', 'Quick adjustments for weather and changing local conditions', 'Local response and communication with the school if the unexpected happens'] },
      ],
      quote: '“Connecting schools with schools and learning with experience, we look after every step in Western Australia so students and teachers can focus on learning.”',
    },
    banner: { src: img('e_perth_about'), alt: 'Aerial view of the Swan River, Elizabeth Quay and the Perth CBD', eyebrow: 'ABOUT US', h: 'Connecting Korea and Australia Through Education', en: '',
      lead: 'Based in Perth, Western Australia, EduQuest Australia specialises in educational exchange and study tours that connect schools, students and teachers in Korea and Australia. Drawing on our understanding of the local education landscape, we design and run programmes around each school’s learning goals.' },
    intro: {
      pre: [
        'EduQuest Australia (EQA) is a Perth-based company specialising in international education exchange and the design and delivery of education programmes. We connect schools and education institutions in Korea and Australia, offering local school exchange, overseas learning experiences for students, teacher professional learning, and visits to universities and research institutions.',
        'Drawing on Western Australia’s natural environment, cultural heritage and education and science infrastructure, we design tailored programmes around each school’s and institution’s learning goals. From planning to delivery on the ground, we support students and teachers to experience, connect and broaden their learning in a new environment.',
      ],
    },
    company: {
      h: 'Operating company',
      lead: 'EduQuest Australia is a registered business name of Perth company Madang Group Pty Ltd, which also runs Korean-language WA tours WoW Hoju and charter transport Beyond Perth.',
      rows: [
        { k: 'Company', v: 'Madang Group Pty Ltd' },
        { k: 'ABN', v: '14 606 553 333' },
        { k: 'Business names', v: 'EduQuest Australia · WoW Hoju · Beyond Perth' },
        { k: 'Vehicles', v: 'Beyond Perth — 12-seat Toyota HiAce, 19-seat Toyota Coaster' },
      ],
      lookup: 'Check on ABN Lookup',
      img: { src: img('e_skyline'), alt: 'The Perth CBD seen from Kings Park' },
    },
  },

  destinations: {
    top: {
      img: { src: img('e_fremantle'), alt: 'The Ferris wheel and skate park at Esplanade Park, Fremantle, at sunset' },
      en: 'WHY PERTH?',
      h: 'Why Perth?',
      sub: 'Where Earth’s Ancient Past Meets the Future',
      subEn: 'Perth and Western Australia',
      d: [
        'Western Australia holds ancient rocks that record the Earth’s early history, traces of early life, landscapes formed over hundreds of millions of years and unique ecosystems. This natural heritage is a living textbook for exploring the history of the Earth, how it changes and how life evolved.',
        'Perth, the state capital, is the gateway to this ancient landscape and a city where advanced science and technology, future industries, education and research are growing. Through marine science, astronomy, life sciences, advanced resources and renewable energy, students can learn how nature and people, science and technology connect.',
        'Perth is also a multicultural city. Exchanges with local schools let students experience Australian teaching and culture first-hand and broaden their outlook by talking with people from different backgrounds.',
        'From the Earth’s long history to the science and technology that will shape our future, Perth and Western Australia are a special place to turn textbook knowledge into real experience and discover new questions and possibilities.',
      ],
      whyH: 'Perth and Western Australia: a stage for learning',
      whyLead: 'From natural heritage that holds the Earth’s long history to the science and technology that will shape the future, Perth and Western Australia offer learning beyond the textbook.',
      list: [
        { h: 'School Exchange & Real-world English', en: 'School Exchange & Real-world English', d: 'Students experience local school culture through Australian lessons and student exchange, and communicate naturally in English.', img: img('e_hands'), alt: 'Students raising their hands in an Australian classroom' },
        { h: 'Earth’s History & Natural Heritage', en: 'Earth’s History & Natural Heritage', d: 'Ancient rocks, stromatolites and unique landscapes reveal the history of the Earth and the origins of life.', img: img('e_pinnacles'), alt: 'Limestone pillars in the Pinnacles Desert' },
        { h: 'Nature & Biodiversity', en: 'Nature & Biodiversity', d: 'Observing Western Australia’s unique plants, animals and marine ecosystems, students learn the value of biodiversity.', img: img('e_quokka'), alt: 'A quokka on Rottnest Island' },
        { h: 'Science, Technology & Future Industries', en: 'Science, Technology & Future Industries', d: 'Astronomy, marine science, advanced resources and future technologies show how science connects with everyday life.', img: img('e_stars'), alt: 'The Milky Way over Western Australia' },
        { h: 'History & Cultural Diversity', en: 'History & Cultural Diversity', d: 'Understanding Aboriginal history and culture and life in a multicultural society builds respect for difference.', img: img('e_boab'), alt: 'A boab tree in Western Australia' },
        { h: 'Environment & Sustainability', en: 'Environment & Sustainability', d: 'Learning about conservation, environmental protection and renewable energy, students think about a sustainable future.', img: img('e_treetop'), alt: 'The treetop walkway above the Kings Park bushland' },
        { h: 'Leadership & Teamwork', en: 'Leadership & Teamwork', d: 'Taking part in new experiences and group activities builds confidence, responsibility and teamwork.', img: img('e_lookdown'), alt: 'Students smiling in a circle, seen from below' },
        { h: 'Connected Learning Environments', en: 'Connected Learning Environments', d: 'A comfortable city and rich natural surroundings connect school learning with hands-on field experience.', img: img('e_skyline'), alt: 'The Perth CBD and Swan River from Kings Park' },
      ],
      cta: { h: 'New learning in Western Australia', en: 'Discover New Learning Experiences', btn: 'Explore our programmes', href: '/#programs' },
    },
    hero: { eyebrow: 'Discover Australia', h: ['Western Australia', 'is the textbook'], lead: 'From the Perth CBD to islands and desert, these are Western Australia’s key learning sites linked to the curriculum. We choose from them to fit each school’s learning goals.', img: { src: img('e_perth_about'), alt: 'Aerial view of the Swan River, Elizabeth Quay and the Perth CBD' } },
    list: [
      { h: 'Kings Park & Botanic Garden', en: 'Kings Park & Botanic Garden', area: 'Perth city', d: 'A large inner-city park with a botanic garden of Western Australian native plants, a treetop walkway above the bushland, and views over the city and Swan River.', subjects: ['Science · Environment', 'History'], img: img('e_treetop'), alt: 'The treetop walkway above the Kings Park bushland' },
      { h: 'Swan River & Perth City', en: 'Swan River & Perth City', area: 'Perth city', d: 'Walking Elizabeth Quay and the riverside, students see how the city grew around the river and what life in a modern Australian city looks like.', subjects: ['Society · Geography'], img: img('e_boatshed'), alt: 'The Blue Boat House on the Swan River, Perth' },
      { h: 'Scitech', en: 'Scitech', area: 'Perth', d: 'A hands-on science centre where students touch, experiment and start their inquiry from the question "why?".', subjects: ['Science · Inquiry'], img: img('e_kids'), alt: 'Children doing a hands-on science activity' },
      { h: 'Perth Observatory', en: 'Perth Observatory', area: 'Perth Hills', d: 'Away from city lights in the hills, students observe the southern night sky, the Southern Cross and the Milky Way.', subjects: ['Earth science', 'Astronomy'], img: img('e_stars'), alt: 'The Milky Way over Western Australia' },
      { h: 'Rottnest Island', en: 'Rottnest Island', area: 'Off the Perth coast', d: 'A ferry ride away, the whole island is a natural classroom: quokkas, coastal ecosystems and how people and wildlife share one place.', subjects: ['Ecology', 'Conservation'], img: img('e_rottnest'), alt: 'Clear water and coastline on Rottnest Island' },
      { h: 'Fremantle', en: 'Fremantle', area: 'Port city south-west of Perth', d: 'A port city for exploring how the sea shaped Western Australian history and life, with the Maritime Museum and UNESCO World Heritage-listed Fremantle Prison. Whale watching is possible in season.', subjects: ['History · Society', 'Marine'], img: img('e_whale'), alt: 'A humpback whale breaching off Western Australia' },
      { h: 'Cottesloe Beach', en: 'Cottesloe Beach', area: 'Perth’s western coast', d: 'Perth’s best-known beach on the Indian Ocean, for coastal ecology, ocean safety and Australia’s outdoor lifestyle.', subjects: ['Environment', 'Lifestyle'], img: img('e_cottesloe'), alt: 'Cottesloe Beach, Perth' },
      { h: 'The Pinnacles', en: 'The Pinnacles, Nambung National Park', area: 'North of Perth', d: 'Thousands of limestone pillars rising from the sand in Nambung National Park, for observing erosion, deposition and dry-climate landscapes.', subjects: ['Earth science', 'Geography'], img: img('e_pinnacles'), alt: 'Limestone pillars in the Pinnacles Desert' },
      { h: 'University Campuses', en: 'University Campuses', area: 'Perth (by arrangement)', d: 'Walking a campus and talking with university students, students picture study and careers in Western Australia. Visits are arranged with each university.', subjects: ['Careers'], img: img('e_campus'), alt: 'Students studying on a university lawn' },
    ],
    note: 'Availability and opening hours depend on the season, each venue and bookings, and are confirmed with you before the itinerary is finalised.',
  },

  students: {
    hero: { eyebrow: 'Student Study Tours', h: ['A day of learning', 'with Australian friends'], lead: 'A programme where Korean primary and secondary students join classes at Western Australian schools and explore nature, science and culture on site.', img: { src: img('e_globe'), alt: 'Students looking at a globe together' } },
    gains: { h: 'New experiences, wider horizons' },
    exchange: {
      h: 'Local school exchange',
      lead: 'Not a trip, but living a day of Australian school life together. The format and length of exchange are agreed with each school.',
      list: [
        { h: 'Join regular classes', d: 'Attend lessons and activities in the same classroom as Australian students.' },
        { h: 'Buddy matching', d: 'Spend breaks, lunch and school life with a local student buddy.' },
        { h: 'Joint projects', d: 'Learn and present together through museum missions, team tasks and presentations.' },
        { h: 'School camp', d: 'Take on outdoor camps and team missions with local students.' },
      ],
      note: 'Western Australian public schools accept visits from half a day up to four weeks, with each principal’s approval.',
      img: { src: img('e_hands'), alt: 'Students raising their hands in class' },
    },
    levels: {
      h: 'Shaped for each year level',
      list: [
        { h: 'Primary', d: 'A day at an Australian school, wildlife and nature observation, hands-on science — with plenty of rest time.' },
        { h: 'Middle school', d: 'More buddy exchange and joint projects, science and environment inquiry, and English presentations.' },
        { h: 'High school', d: 'Class participation plus university campus visits, career exploration and an inquiry report.' },
      ],
    },
    sample: { h: 'Sample itinerary: primary, 8 days', link: 'See the full 8-day itinerary' },
  },

  teachers: {
    hero: { eyebrow: 'Teacher Professional Learning', h: ['Experience Australia,', 'rethink education'], lead: 'A professional learning programme where Korean teachers experience Western Australian schools, universities, institutions, nature, science and culture first-hand.', img: { src: img('e_teacher'), alt: 'A teacher in front of a blackboard' } },
    axes: { h: 'Four pillars of the programme' },
    includes: {
      h: 'What the programme includes',
      list: [
        { h: 'Lesson observation and matched teaching', d: 'Observe Australian primary lessons, then lead a lesson yourself.' },
        { h: 'Teacher round tables', d: 'Discuss student guidance, wellbeing, AI in teaching and inclusive education with local teachers.' },
        { h: 'University and institution visits', d: 'See teacher education and the role of education support bodies. Visits are arranged with each institution.' },
        { h: 'Action plan', d: 'On the last day, choose one idea to apply at your school and turn it into a plan.' },
      ],
      img: { src: img('e_library'), alt: 'A student studying in a library' },
    },
    who: { h: 'A good fit for', list: ['Education office overseas teacher programmes', 'School-based teacher groups', 'Subject research groups and teacher clubs', 'Visiting delegations of education officials'] },
    sample: { h: 'Sample itinerary: teachers, 10 days', link: 'See the full 10-day itinerary', pdf: 'Programme guide (PDF)' },
  },

  experiences: {
    eyebrow: 'Educational Experiences',
    workbook: { h: 'EQA Workbook', d: 'See, listen, feel, think, record. A workbook with observation points and questions for each place, for short writing, drawings and new English expressions.' },
  },

  itineraries: {
    hero: { eyebrow: 'Sample Itineraries', h: ['Every day', 'leads to learning'], lead: 'Representative itineraries built from real proposals. We rebuild them around your goals, year level and length.' },
    tabs: { students: 'Primary, 8 days', teachers: 'Teachers, 10 days' },
    plan: 'Plan',
    point: 'Learning focus',
  },

  contact: {
    hero: { eyebrow: 'Enquiries & Quotes', h: ['What kind of programme', 'do you need?'], lead: 'Leave the details below and we will email a first itinerary and quote within business days.' },
    f: {
      org: 'School / organisation', name: 'Contact name', role: 'Position', email: 'Email', phone: 'Phone',
      type: 'Programme of interest', types: ['Student study tour', 'Local school exchange', 'Teacher programme', 'Educational experiences', 'Tailored programme'],
      level: 'Participants', levels: ['Primary students', 'Middle school students', 'High school students', 'Teachers / staff', 'Other'],
      size: 'Expected group size', when: 'Preferred timing', length: 'Preferred length', msg: 'Message',
      msgPh: 'Tell us about your learning goals, activities you would like to include, budget range and so on.',
      agree: 'I agree to the collection and use of my personal information (name, phone, email) to answer this enquiry.',
      send: 'Send enquiry', sending: 'Sending… (this can take up to a minute)',
      done: 'Your enquiry has been received.', doneD: 'We will reply to the email you provided.', again: 'Send another enquiry',
      need: ' — please fill in.', badEmail: 'Please check the email address.', needAgree: 'Please agree to the collection and use of personal information.',
      fail: 'Sending failed. Please try again shortly or contact us by email.',
      ph: { size: 'e.g. 24 students, 3 teachers', when: 'e.g. late July 2027', length: 'e.g. 8 days' },
    },
    side: { h: 'Contact us directly', phone: 'Phone', email: 'Email', hours: 'Perth time (UTC+8), one hour behind Seoul.' },
  },

  // Per-page closing band (CtaBand). Contact has no button.
  bands: {
    home: { en: 'Request a Proposal', h: 'Let’s design a programme for your school', d: 'Tell us your learning goals and the year level, group size and timing, and we will send a first itinerary and quote.', btn: 'Request a proposal', href: '/contact' },
    about: { en: 'Korea × Australia', h: 'Connecting Korea and Australia through education', d: 'Based in Perth, EQA connects Korean schools with Western Australian places of learning. From school links to on-the-ground support, we will talk you through how we can work together.', btn: 'Talk to EQA', href: '/contact' },
    students: { en: 'Learning in the World', h: 'Learning beyond the classroom, out in the world', d: 'A study tour where students learn by seeing, asking and doing. Start with the sample itinerary to see how each day is built.', btn: 'See the student sample itinerary', href: '/itineraries/students' },
    teachers: { en: 'Learning in the World', h: 'Learning beyond the classroom, out in the world', d: 'Professional learning that takes teachers into Australian education settings. See how it fits together in the sample itinerary.', btn: 'See the teacher sample itinerary', href: '/itineraries/teachers' },
    experiences: { en: 'Learning in the World', h: 'Learning beyond the classroom, out in the world', d: 'Choose from science, nature, history and culture experiences, and we will build the ones that match your school’s goals into the itinerary.', btn: 'Ask about experiences', href: '/contact' },
    destinations: { en: 'An Open Classroom', h: 'Western Australia: one vast, open classroom', d: 'We link places across Perth and Western Australia to your curriculum themes and shape them into one itinerary.', btn: 'Ask about destinations', href: '/contact' },
    itineraries: { en: 'Your Own Itinerary', h: 'Every school has its own learning goals', d: 'A sample itinerary is a starting point. We rebuild it around your goals, year level, group size, length and budget.', btn: 'Plan your school’s itinerary', href: '/contact' },
    contact: { en: 'Start with EQA', h: 'A new chapter of learning begins with EQA', d: 'Nothing needs to be settled yet. Just tell us roughly when and who, and we can start planning together.' },
  },

  footer: {
    desc: 'Global education programmes in Perth, Western Australia: student study tours, local school exchange, teacher programmes and educational experiences.',
    company: 'Madang Group Pty Ltd · ABN 14 606 553 333 · Perth, Western Australia',
    photos: 'Photos: EduQuest Australia and Beyond Perth, Unsplash and Unsplash+ licence.',
  },
  common: { more: 'Learn more', back: 'Back to list', day: 'Day' },
};
