/**
 * What people type into Google and ask AI tools, answered for each design: the search title and text, the
 * pages such a website has, and questions with answers. Taken from Google's own suggestions for Nepal
 * (December 2026): "… templates", "… ideas", "… examples", "… price in Nepal", "… company".
 */
export interface SearchTexts {
    /** Search result title, up to 60 characters with " | Ojas". */
    title: string;
    description: string;
    /** Pages and features to build in. */
    pages: string[];
    /** The published price group this kind of website usually falls into. */
    tier: "site" | "shop";
    faqs: { q: string; a: string }[];
    keywords: string[];
}

/** The same figures as the cost guide in the blog. Change them in both places. */
export const TIERS = {
    site: { min: 120000, max: 350000, price: "NPR 1,20,000 to 3,50,000", time: "2 to 4 weeks" },
    shop: { min: 400000, max: 1200000, price: "NPR 4,00,000 to 12,00,000", time: "5 to 10 weeks" },
} as const;

export const SEARCH: Record<string, SearchTexts> = {
    restaurant: {
        title: "Restaurant Website Design in Nepal: Live Template",
        description: "Restaurant and café website design in Nepal with a menu, table booking and orders. Open the live template, put your name on it, and see prices and ideas.",
        tier: "site",
        pages: ["Menu with photos, prices and vegetarian marks", "Table booking with a room plan", "Orders for pickup or delivery", "Events, parties and catering", "Opening hours, map and phone", "Menu by QR code on the table"],
        faqs: [
            { q: "Can guests order food on the website?", a: "Yes. The sample already has an order slip. In a real website the order can arrive on WhatsApp, by email or on a screen in the kitchen. Online payment can be added." },
            { q: "Can I change the menu and prices myself?", a: "Yes, if you ask for it. We add a simple page where you sign in, change a dish or a price, and mark something as sold out." },
            { q: "Does the design also suit a café, bakery or bar?", a: "Yes. The long table becomes a coffee counter, a cake shelf or a drinks list. The idea stays: the food is the website." },
        ],
        keywords: ["restaurant website template", "cafe website template", "restaurant website design ideas", "restaurant website examples", "bakery website design", "bar website design", "QR menu website Nepal", "Nepali restaurant website"],
    },
    ecommerce: {
        title: "E-commerce Website Design in Nepal: Live Template",
        description: "E-commerce website design in Nepal with delivery areas and eSewa, Khalti or cash on delivery. Try the online shop template live and see what it costs.",
        tier: "shop",
        pages: ["Products with photos, sizes, colours and stock", "Shop by room, by collection or by gift", "Bag and checkout on one screen", "eSewa, Khalti, ConnectIPS, cards or cash on delivery", "Delivery price and day for each area", "A page for you to add products and see orders"],
        faqs: [
            { q: "Which payments can an online shop in Nepal take?", a: "eSewa, Khalti and ConnectIPS for buyers in Nepal, cards for buyers abroad, and cash on delivery. You open the merchant account in your company's name, and we connect it." },
            { q: "Is it better than selling on Facebook, Instagram or Daraz?", a: "Most shops do both. On your own website you keep the customer list and pay no commission to a marketplace, and people can find your products on Google." },
            { q: "How many products can it hold?", a: "From ten to many thousands. With a large range we add search, filters and a way to load products from a spreadsheet." },
        ],
        keywords: ["ecommerce website cost in Nepal", "ecommerce website price in Nepal", "ecommerce website developer in Nepal", "ecommerce website template", "online shopping website Nepal", "clothing store website design", "furniture shop website", "cash on delivery website Nepal"],
    },
    hotel: {
        title: "Hotel Website Design in Nepal: Live Template",
        description: "Hotel, resort and homestay website design in Nepal with rooms, prices and direct booking. Open the live template and try it with your own hotel's name.",
        tier: "site",
        pages: ["Rooms with photos, beds, prices and breakfast", "Booking or asking for dates", "Restaurant, spa and event hall", "What to do nearby, season by season", "How to get there from the airport or bus park", "Offers for longer stays and groups"],
        faqs: [
            { q: "Can guests book and pay on the website?", a: "Yes. It can be as simple as a request that you confirm, or a full booking with free rooms, payment and a confirmation email. A full booking system costs more than a normal website." },
            { q: "Can it work together with Booking.com or Agoda?", a: "Yes. Many hotels keep those listings and use their own website for direct guests. If you use a channel manager, we can link to its booking page so the free rooms stay correct." },
            { q: "Is it right for a small homestay?", a: "Yes. A homestay may need only one page: rooms, food, family, location and a WhatsApp button. That is quicker to make and costs less than a hotel website." },
        ],
        keywords: ["hotel website template", "resort website design template", "homestay website design", "homestay website template", "hotel booking website Nepal", "guest house website", "hotel website design cost", "lodge website design"],
    },
    school: {
        title: "School Website Design in Nepal: Live Template",
        description: "School, college and Montessori website design in Nepal with admissions, notices and classes by age. Open the live template and put your school's name on it.",
        tier: "site",
        pages: ["Admission steps, fees and papers", "Classes and subjects by age", "Notices, results and term calendar", "Photos and events", "Teachers and management", "Bus routes and contact"],
        faqs: [
            { q: "Can teachers publish notices themselves?", a: "Yes. We add a simple page where the office writes a notice, attaches a file and publishes it. No technical knowledge is needed." },
            { q: "Can parents apply for admission online?", a: "Yes. The form can take the child's details and papers and send them to the office. Fee payment can be added." },
            { q: "Does the design suit a college or +2?", a: "Yes, with changes. The day clock can show subjects and labs, the colours become calmer, and results, courses and entrance dates come first." },
        ],
        keywords: ["school website template", "school website design ideas", "montessori school website design", "college website design", "school website design company", "preschool website template", "kindergarten website design", "nepali school website"],
    },
    "trekking-agency": {
        title: "Trekking & Travel Website Design in Nepal | Template",
        description: "Trekking and travel agency website design in Nepal with day-by-day routes, dates and prices. Walk through the live template with your agency's name on it.",
        tier: "site",
        pages: ["Treks and tours with days, height and difficulty", "Fixed dates with places left", "What is included, and what is not", "Guides, licences and safety", "Guest reviews from the places where they were written", "Questions, booking and deposit"],
        faqs: [
            { q: "Can trekkers book and pay a deposit online?", a: "Yes. The website can take a request, or a deposit by card. Which card payment you can use depends on your bank, so we check that with you first." },
            { q: "Can I add new treks and tours myself?", a: "Yes. We build a page where you enter the days, heights, prices and photos. The height line is then drawn by the website." },
            { q: "How do trekkers abroad find the website?", a: "Mostly through searches such as a trek's name with “itinerary” or “cost”. So every trek gets its own page that answers those questions, and the pages are kept light so that they open fast far away." },
        ],
        keywords: ["trekking website design in Nepal", "travel website design in Nepal", "trekking website template", "travel agency website template", "tour agency website design", "trekking website design company", "tours and travels website Nepal", "expedition company website"],
    },
    "clinic-hospital": {
        title: "Clinic & Hospital Website Design in Nepal: Template",
        description: "Clinic, dental and hospital website design in Nepal with doctors, appointments and test prices. Open the live template and try it with your clinic's name.",
        tier: "site",
        pages: ["Doctors with days, times and departments", "Appointments with a number and a time", "Test and package prices", "Emergency, ambulance and pharmacy", "Before you come, and after you leave", "Reports online, if you need them"],
        faqs: [
            { q: "Can patients book a doctor online?", a: "Yes. They choose a doctor and a free time and get a number. The front desk sees the list and can also add people who ring or walk in." },
            { q: "Does it suit a dental clinic, eye clinic or lab?", a: "Yes. A dental clinic can show teeth instead of a body, and a lab can start with the test prices. The way of finding help stays the same." },
            { q: "What about patients' private information?", a: "The website should ask only for what the booking needs. If you want to show reports online, they need a safe sign-in, and we plan that part separately." },
        ],
        keywords: ["clinic website design template", "hospital website design templates", "dental clinic website design", "dental clinic website template", "doctor website design", "hospital website in Nepal", "polyclinic website", "diagnostic lab website"],
    },
    "real-estate": {
        title: "Real Estate Website Design in Nepal: Live Template",
        description: "Real estate website design and development in Nepal with a map, land and house listings, rent and sale. Open the live template and see what it costs.",
        tier: "shop",
        pages: ["Map search by area and price", "Houses, land, flats and rent", "Area in ropani, aana or square feet", "Saved homes and visit requests", "Loan and monthly payment", "A page for agents to add listings"],
        faqs: [
            { q: "Can agents and owners add their own listings?", a: "Yes. Each one can have a sign-in and add photos, price and location. You can check every listing before it is shown." },
            { q: "Can prices be per aana and land in ropani?", a: "Yes. The website can take ropani, aana, paisa and daam or bigha, kattha and dhur, and change them to square feet or square metres." },
            { q: "Does it suit a builder with one housing project?", a: "Yes. The map becomes the plan of the project, and visitors press a house or a flat to see its size, price and whether it is still free." },
        ],
        keywords: ["real estate website development in Nepal", "real estate website template", "real estate website design ideas", "property listing website Nepal", "ghar jagga website", "housing company website", "apartment website design", "land for sale website Nepal"],
    },
    "beauty-salon": {
        title: "Beauty Parlour & Salon Website Design | Live Template",
        description: "Beauty parlour, salon and spa website design in Nepal with prices, stylists and booking. Open the live template and see your parlour's name on the mirror.",
        tier: "site",
        pages: ["Services with prices and minutes", "Booking by stylist and hour", "Bridal packages", "Photos of your work", "Gift vouchers", "Map, opening days and phone"],
        faqs: [
            { q: "Can clients book a time without ringing?", a: "Yes. They choose the service, the person and the hour. You get a message, and that hour is no longer offered to others." },
            { q: "Can I show photos from Instagram?", a: "Yes. The website can show your newest posts, or you choose the best ones once and they stay. Please ask clients before you show their faces." },
            { q: "Does it suit a barber, spa or make-up artist?", a: "Yes. Each mirror is one service, so a barber may have three and a make-up artist one large one with bridal looks." },
        ],
        keywords: ["beauty parlour website design", "beauty parlour website templates", "salon website design template", "salon website design ideas", "spa website template", "barber shop website design", "makeup artist website", "nail salon website"],
    },
    "manpower-open-world": {
        title: "Manpower Website Design, Open World | Live Template",
        description: "Manpower agency website design with a turning Earth, seven hiring steps and open jobs by country. Four pages to try live with your agency's own name.",
        tier: "site",
        pages: ["Employer page with a demand form", "Jobs by country, with pay in rupees", "Hiring steps from demand to departure", "Licence, documents and team", "English and Nepali", "WhatsApp and phone on every page"],
        faqs: [
            { q: "Which manpower agencies does Open World suit?", a: "Agencies that send people to many countries. Every country gets a flag, a local time, its usual number of days and its open jobs." },
            { q: "Will the turning Earth be slow on a phone?", a: "Phones get a smaller picture of the Earth, and it stops moving when it is out of sight. People who have turned off motion on their device see it standing still." },
            { q: "Can the open jobs come from our software?", a: "Yes, if your software can share them. We also make easyShram, software for manpower agencies in Nepal, and can tell you what is possible with your own system." },
        ],
        keywords: ["manpower website design Nepal", "manpower website template", "recruitment agency website templates", "overseas manpower website", "manpower company website design", "foreign employment website Nepal", "staffing agency website design"],
    },
    "software-startup": {
        title: "Startup & SaaS Website Design: Live Template",
        description: "Startup, SaaS and app website design with the product ready to try on the first screen. Open the live template, and see ideas, examples and prices.",
        tier: "site",
        pages: ["A working piece of the product", "What it does, for whom", "Prices with monthly and yearly", "Help pages and what is new", "Sign-up that asks for one thing", "Links to the App Store and Google Play"],
        faqs: [
            { q: "Can you build the product too, not only the website?", a: "Yes. Ojas Technologies builds web, mobile and desktop software. Our own product easyShram and our client work are in the portfolio." },
            { q: "What if the product is not finished yet?", a: "Then the first screen can be a small part that already works, or a short played example, with a field for people who want to hear when it opens." },
            { q: "Does it suit an IT company or an agency?", a: "Yes. Instead of a product, the visitor can try a small tool you made. It says more about your work than a list of services." },
        ],
        keywords: ["startup website design template", "saas website design examples", "saas website design templates", "IT company website design", "software company website template", "app landing page", "tech startup website Nepal"],
    },
    "gym-fitness": {
        title: "Gym & Fitness Website Design: Live Template",
        description: "Gym, yoga and fitness website design with a class timetable, trainers and membership prices. Open the live template and put your club's name on it.",
        tier: "site",
        pages: ["Timetable by hour and class", "Membership for a day, month or year", "Trainers and personal training", "First visit and trial class", "Results, with members' permission", "Location, hours and rules"],
        faqs: [
            { q: "Can members pay and renew online?", a: "Yes. A membership can be paid with eSewa, Khalti or a card, and the website can remind people before it ends. This is a larger job than a normal website." },
            { q: "Does it suit a yoga studio or dance school?", a: "Yes. The timetable is the heart of the design. The loud green and heavy letters can become calm colours and light ones for yoga." },
            { q: "Can we change the timetable ourselves?", a: "Yes. We add a page where you move, add or cancel a class, and the website shows it at once." },
        ],
        keywords: ["gym website design templates", "gym website design ideas", "fitness website design ideas", "yoga website design", "yoga studio website template", "gym website template", "dance studio website", "sports club website"],
    },
    "grocery-delivery": {
        title: "Grocery Website Design in Nepal: Live Template",
        description: "Online grocery and supermarket website design in Nepal with delivery hours, areas and quick ordering. Fill the bag in the live template and see prices.",
        tier: "shop",
        pages: ["Vegetables, fruit, dairy and dry goods", "Price by kilo, piece or bunch", "Delivery areas and hours", "Order again from last time", "eSewa, Khalti or cash on delivery", "Packing list for your team"],
        faqs: [
            { q: "Can prices change every day?", a: "Yes. Vegetable prices move, so you get a page where you change today's prices quickly, even from a phone." },
            { q: "How do we deal with weights that are not exact?", a: "The customer orders by kilo or piece and sees an estimated total. After packing, you enter the real weight and the bill is corrected." },
            { q: "Can we have a mobile app as well?", a: "Yes. It is best to start with the website, which also works on phones, and to add an app for Android and iPhone when people order often." },
        ],
        keywords: ["online grocery website design", "grocery website design template", "supermarket website design Nepal", "grocery store website design", "kirana store website", "organic food website", "meat shop website", "online grocery Kathmandu website"],
    },
    "law-firm": {
        title: "Law Firm Website Design in Nepal: Live Template",
        description: "Law firm, lawyer and advocate website design in Nepal that answers clients in plain words. Open the live template, with ideas, examples and prices.",
        tier: "site",
        pages: ["Common problems, each with the first steps", "Lawyers and what they do", "Fees and how they are worked out", "First meeting: when and where", "Articles in plain words", "Private contact form"],
        faqs: [
            { q: "Who writes the legal answers?", a: "Your lawyers do, because the advice must be right. We help to make the sentences short and clear, and you approve every word." },
            { q: "Does it suit an audit, tax or consulting firm?", a: "Yes. The questions change to “I need to register a company” or “My tax is late”, and the rest of the design works as it is." },
            { q: "Can clients send documents through the website?", a: "Yes, but private papers need care. We can add a form that sends files safely and does not keep them on the website." },
        ],
        keywords: ["law firm website design templates", "law firm website examples", "lawyer website template", "advocate website design", "legal services website", "audit firm website design", "chartered accountant website Nepal", "consulting website design"],
    },
    "interior-design": {
        title: "Interior Design & Architect Website | Live Template",
        description: "Interior design, architect and construction website design where visitors paint the room themselves. Open the live template, with ideas and prices.",
        tier: "site",
        pages: ["Finished projects with large photos", "Drawing and finished room side by side", "How a project goes, step by step", "Rough prices by room", "Team and awards", "Send photos of your room"],
        faqs: [
            { q: "We have few photos of finished work. Can we start?", a: "Yes. Three good projects are better than twenty small photos. The painted room on the first screen is drawn, so it needs no photos at all." },
            { q: "Can visitors see a rough price?", a: "Yes. The sample adds up furniture. Yours can work out a first price from the size of the room and the kind of finish you choose." },
            { q: "Does it suit an architect or a construction company?", a: "Yes. The room can become a house or a site plan, and the slider can show the empty land and the finished building." },
        ],
        keywords: ["interior design website templates", "interior design website ideas", "interior design website examples", "architect website template", "architecture website design", "construction company website design Nepal", "furniture website design", "portfolio website template"],
    },
    "education-consultancy": {
        title: "Education Consultancy Website Design: Live Template",
        description: "Education consultancy website design in Nepal with a study abroad planner, classes and countries. Open the live template with your consultancy's name.",
        tier: "site",
        pages: ["Countries with intakes and costs", "Test preparation classes and hours", "A plan for each student", "Counsellors and registration", "Seminars and events", "Book a visit or a call"],
        faqs: [
            { q: "Can students book a counselling time?", a: "Yes. They choose a day and a counsellor, and their plan comes with the booking, so the first talk starts further along." },
            { q: "Can the countries and costs be updated?", a: "Yes, and they must be, because fees and rules change. You get a page for countries, intakes and costs, and each one shows the date it was checked." },
            { q: "Does it suit a language class or a training centre?", a: "Yes. The board of notes becomes a learning plan by week, and the class list moves to the top." },
        ],
        keywords: ["education consultancy website templates", "study abroad consultancy website", "abroad study website Nepal", "consultancy website design Kathmandu", "IELTS PTE class website", "training centre website design", "Japanese language school website"],
    },
    "manpower-marigold": {
        title: "Manpower Website Design, Marigold | Live Template",
        description: "Bright manpower company website design with two doors: hire workers or find a job. The demand letter writes itself. Try it live with your agency's name.",
        tier: "site",
        pages: ["One door for employers, one for workers", "Demand letter that fills itself in", "Jobs by skill", "Questions about costs and papers", "Licence and office", "English and Nepali"],
        faqs: [
            { q: "Which manpower agencies does Marigold suit?", a: "Friendly agencies that get as many workers as employers on their website. Each of the two has a door, so nobody has to search for the right page." },
            { q: "What happens to the demand letter an employer fills in?", a: "In a real website it reaches you by email or WhatsApp with all the details. The employer can also keep a copy." },
            { q: "Can the yellow be changed to our colour?", a: "Yes. The design needs one strong colour. It can be the colour of your logo, as long as the text on it stays easy to read." },
        ],
        keywords: ["manpower company website template", "recruitment website template", "job agency website design", "manpower agency website Kathmandu", "labour supply company website", "job portal website Nepal", "HR company website"],
    },
    ngo: {
        title: "NGO Website Design in Nepal: Live Template",
        description: "NGO, INGO and charity website design in Nepal that shows what every gift does. Open the live template, with ideas, examples and prices for non-profits.",
        tier: "site",
        pages: ["What a gift does, shown and not only told", "Projects with place, year and result", "Reports and accounts to download", "Giving from Nepal and from abroad", "News, vacancies and tenders", "Board, registration and partners"],
        faqs: [
            { q: "Can people give money on the website?", a: "Yes. eSewa, Khalti and bank transfer work for donors in Nepal. Cards from abroad depend on what your bank allows, so we check that with you first." },
            { q: "Can we publish reports, vacancies and tenders ourselves?", a: "Yes. We add a page where your team uploads a file, writes a title and publishes it." },
            { q: "Does it suit a club, trust or temple?", a: "Yes. Water can become books, meals, trees or bricks. The idea is that a gift visibly reaches something." },
        ],
        keywords: ["NGO website design templates", "NGO website design ideas", "charity website design ideas", "INGO website Nepal", "non-profit website template", "donation website Nepal", "foundation website template", "social organisation website"],
    },
    "handicraft-export": {
        title: "Handicraft & Export Company Website | Live Template",
        description: "Handicraft, pashmina and export company website design where buyers make their own product and see order prices. Try the live template with your name.",
        tier: "site",
        pages: ["Products made to order", "Price steps by quantity", "Samples and smallest order", "Makers and materials", "Export papers and shipping", "Catalogue to download"],
        faqs: [
            { q: "Can it sell to wholesale buyers and single customers?", a: "Yes. Wholesale buyers see price steps and ask for an offer. Single customers get a normal shop. Selling with online payment costs more, like any online shop." },
            { q: "Can prices be in dollars or euros?", a: "Yes. You set the price in one currency, and buyers see it in theirs with the day's rate, or you fix each one yourself." },
            { q: "Does it suit carpets, felt, singing bowls or tea?", a: "Yes. The loom becomes a carpet plan, a felt colour chart or a tea blend. Buyers remember a product they have made themselves." },
        ],
        keywords: ["handicraft website template", "export company website design", "export company website template", "import export company website", "pashmina website", "carpet company website", "singing bowl shop website", "wholesale handicraft website Nepal"],
    },
    "news-portal": {
        title: "News Portal Website Design in Nepal: Live Template",
        description: "News portal and online newspaper website design in Nepal, made for slow phones and Nepali text. Open the live template and see news portal prices.",
        tier: "shop",
        pages: ["Front pages for 2, 5 and 15 minutes", "Sections, writers and topics", "A desk where writers publish", "Breaking news and videos", "Places for advertising", "Nepali and English"],
        faqs: [
            { q: "Can writers publish without technical help?", a: "Yes. They get a desk with a title, text, photo and section. An editor can check a story before it goes out." },
            { q: "Can it show advertising?", a: "Yes, your own banners or Google's. We keep fixed places for them, so the text does not jump while someone is reading." },
            { q: "Can old stories be moved from our present website?", a: "Usually yes. Stories, photos and dates can be copied over, and old addresses can lead to the new ones so that you keep your readers from Google." },
        ],
        keywords: ["news portal website in Nepal", "news portal website price", "online news portal design", "newspaper website template", "news website template", "Nepali news website design", "magazine website template", "blog website design"],
    },
    "manpower-the-folder": {
        title: "Manpower Website Design, The Folder | Live Template",
        description: "Recruitment and manpower consultancy website design shown as a tidy office folder with stamps and tabs. Try the live template with your agency's name.",
        tier: "site",
        pages: ["Cover, demand, shortlist, visa and boarding pass", "Number of days by country", "Jobs as files in a drawer", "List of papers for workers", "Licence and trade tests", "English and Nepali"],
        faqs: [
            { q: "Which manpower agencies does The Folder suit?", a: "Agencies known for careful papers, and those that work with large employers. It shows that nothing gets lost on the way." },
            { q: "Can an employer follow a real demand online?", a: "The sample shows how it could look. A real one needs a safe sign-in and your own data, so it is a separate piece of software that we can build or connect." },
            { q: "Does it suit an HR or visa service?", a: "Yes. The sheets in the folder can be any five steps, for example application, interview, offer, papers and first day." },
        ],
        keywords: ["manpower consultancy website design", "recruitment consultancy website", "recruitment agency web design", "visa consultancy website", "HR consultancy website design", "employment agency website template", "manpower website Kathmandu"],
    },
};

/** Kinds of business people look for, and the design that fits best. Shown as an index on the list page. */
export const KINDS: [name: string, slug: string][] = [
    ["Architect", "interior-design"], ["Audit and tax firm", "law-firm"], ["Bakery", "restaurant"], ["Bar", "restaurant"], ["Barber shop", "beauty-salon"],
    ["Beauty parlour", "beauty-salon"], ["Blog and magazine", "news-portal"], ["Café", "restaurant"], ["Carpet maker", "handicraft-export"], ["Charity", "ngo"],
    ["Clothing shop", "ecommerce"], ["College", "school"], ["Construction company", "interior-design"], ["Dance school", "gym-fitness"], ["Dental clinic", "clinic-hospital"],
    ["Diagnostic lab", "clinic-hospital"], ["Export company", "handicraft-export"], ["Furniture shop", "ecommerce"], ["Guest house", "hotel"], ["Homestay", "hotel"],
    ["Housing company", "real-estate"], ["HR company", "manpower-the-folder"], ["IT company", "software-startup"], ["Job agency", "manpower-marigold"], ["Kirana shop", "grocery-delivery"],
    ["Language class", "education-consultancy"], ["Lawyer", "law-firm"], ["Make-up artist", "beauty-salon"], ["Mobile app", "software-startup"], ["Montessori", "school"],
    ["Pashmina seller", "handicraft-export"], ["Pharmacy", "clinic-hospital"], ["Recruitment agency", "manpower-open-world"], ["Resort", "hotel"], ["Spa", "beauty-salon"],
    ["Sports club", "gym-fitness"], ["Supermarket", "grocery-delivery"], ["Tour company", "trekking-agency"], ["Training centre", "education-consultancy"], ["Travel agency", "trekking-agency"],
    ["Trust or club", "ngo"], ["Visa consultancy", "education-consultancy"], ["Yoga studio", "gym-fitness"],
];
