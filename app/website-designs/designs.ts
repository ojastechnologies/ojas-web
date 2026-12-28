/**
 * The website designs at /website-designs. One entry makes the card in the list, the design's own page,
 * its sitemap record and its search texts. The sample website itself is a file in public/website-demos,
 * and its photos are in public/website-designs/<slug> (home, long, phone, a, b, c and share).
 */
export const DESIGNS_PATH = "/website-designs";

export const GROUPS = [
    { key: "shops", label: "Shops" },
    { key: "food-travel", label: "Food and travel" },
    { key: "health-beauty", label: "Health and beauty" },
    { key: "learning", label: "Learning" },
    { key: "homes", label: "Homes" },
    { key: "services", label: "Services and news" },
    { key: "manpower", label: "Manpower" },
] as const;
export type GroupKey = (typeof GROUPS)[number]["key"];

export interface Design {
    slug: string;
    /** File name of the sample in public/website-demos, when it is not the slug. */
    demo?: string;
    /** The invented business of the sample. */
    name: string;
    /** "Restaurant": the page says "Restaurant website design". */
    sector: string;
    /** "restaurants": used in sentences. */
    plural: string;
    group: GroupKey;
    /** The panel behind the photos is mixed from this. */
    colour: string;
    line: string;
    /** Search result title and text. */
    title: string;
    description: string;
    about: string[];
    /** Captions for the photos a, b and c. */
    looks: { title: string; text: string }[];
    /** What a website in this line of work should answer. */
    needs: string[];
    keywords: string[];
}

export const DESIGNS: Design[] = [
    {
        slug: "restaurant",
        name: "Pidhi Kitchen",
        sector: "Restaurant",
        plural: "restaurants and cafés",
        group: "food-travel",
        colour: "#12635c",
        line: "The menu is one long table seen from above. Scroll, and the plates come to you.",
        title: "Restaurant Website Design in Nepal",
        description: "A restaurant website design where the menu is one long table seen from above. Guests order from the plate and pick their own table. Try the live sample.",
        about: [
            "Most restaurant websites hide the food behind a menu file. Here the food is the website. The visitor walks along a table, each plate turns a little as it comes into view, and the price is right next to it.",
            "Pressing Add writes the dish on an order slip. Further down, the guest looks at a plan of the room and chooses the table by the window before anyone else does.",
        ],
        looks: [
            { title: "Walk along the table", text: "Scrolling moves the visitor sideways past every dish, on a computer and on a phone." },
            { title: "Order from the plate", text: "Each dish has its own Add button, and the order slip keeps the total." },
            { title: "Choose where you sit", text: "A plan of the room shows which tables are free for that number of people at that hour." },
        ],
        needs: ["A menu people can read on a phone, with prices", "Table booking that takes a few seconds", "Opening hours, address and a map", "Orders for pickup or delivery, if you do them"],
        keywords: ["restaurant website design Nepal", "cafe website design", "restaurant website with table booking", "online menu website", "food ordering website Nepal"],
    },
    {
        slug: "ecommerce",
        name: "Kapas & Kath",
        sector: "Online shop",
        plural: "online shops",
        group: "shops",
        colour: "#2b3f8c",
        line: "Shop from a photo of a room. Press a dot on the throw, and it is in the bag.",
        title: "E-commerce Website Design in Nepal",
        description: "An e-commerce website design where people shop from a photo of a real room. Press a dot, see the price, add it to the bag. Try the live online shop sample.",
        about: [
            "People do not buy a basket. They buy how a room looks with the basket in it. So this shop opens with the room, and every object in it has a small dot that tells its name and price.",
            "Below, the same things stand on shelves for anyone who prefers to browse. A small map of the city answers the question every buyer in Nepal asks: when will it arrive?",
        ],
        looks: [
            { title: "Press a dot, see the price", text: "The card opens where the object is, with one button to put it in the bag." },
            { title: "When will it arrive?", text: "The buyer picks an area and sees the day and the delivery price before paying." },
            { title: "Everything on the shelf", text: "The full range, sorted by room and by gifts, with the same one-press Add." },
        ],
        needs: ["Clear prices and delivery cost before the last step", "Payment the way your buyers pay: eSewa, Khalti, cards or cash on delivery", "A simple place where you add products and see orders", "Good photos that still load fast on mobile data"],
        keywords: ["e-commerce website design Nepal", "online shop website Nepal", "ecommerce website development Nepal", "online store with eSewa and Khalti", "home decor shop website"],
    },
    {
        slug: "hotel",
        name: "Taal Kinar Lodge",
        sector: "Hotel",
        plural: "hotels, lodges and homestays",
        group: "food-travel",
        colour: "#2f7fa3",
        line: "One lake, from first light to stars. The guest slides the day and books the room.",
        title: "Hotel Website Design in Nepal",
        description: "A hotel website design with a lake that changes from dawn to night as the guest moves a slider. Booking stays on the first screen. Try the live sample.",
        about: [
            "A hotel sells a morning, an evening and the quiet in between. This design lets the guest see all of them: move the sun along its line and the lake turns gold, then pink, then dark with stars.",
            "The booking bar stays on the first screen, with the price already worked out. Each room is shown in the shape of its own window, so people remember which one they liked.",
        ],
        looks: [
            { title: "Evening on the lake", text: "The sky, the hills and the hotel's windows change together with the time." },
            { title: "And the night", text: "The same picture after dinner. It is drawn, so it loads fast and stays sharp." },
            { title: "Rooms you remember", text: "Every room has the shape of its window, its price and what comes with it." },
        ],
        needs: ["Booking or asking for a date on the first screen", "Room photos, prices and what is included", "How to reach you from the airport or bus park", "A way to book directly, without a booking site's fee"],
        keywords: ["hotel website design Nepal", "resort website design", "homestay website Nepal", "hotel booking website", "lodge website Pokhara"],
    },
    {
        slug: "school",
        name: "Kalilo Paila School",
        sector: "School",
        plural: "schools and preschools",
        group: "learning",
        colour: "#f3c21b",
        line: "Ring the bell and see what a child does all day, from the first song to the bus home.",
        title: "School Website Design in Nepal",
        description: "A bright school website design. A big clock shows a child's whole day, hopscotch squares explain joining, and parents find the right class by age.",
        about: [
            "Parents want to know one thing: what will my child do there all day? This website answers it first. Ring the bell, and the clock moves to the next lesson with one honest sentence about it.",
            "Joining is drawn as a game of hopscotch with seven squares. A parent picks the child's age and sees the class and what is learned there.",
        ],
        looks: [
            { title: "Ring the bell", text: "Every press moves the day on by one lesson. Lunch is rice, lentils and two vegetables." },
            { title: "Seven hops to join", text: "The steps for joining, one square each, so nobody has to ring and ask." },
            { title: "How old is your child?", text: "Pick an age and see the class, with what children learn in it." },
        ],
        needs: ["How to join, what it costs and which papers to bring", "Term dates and notices parents can find quickly", "Photos of real classrooms", "English and Nepali, if families read both"],
        keywords: ["school website design Nepal", "preschool website design", "montessori website Nepal", "college website design Nepal", "school admission website"],
    },
    {
        slug: "trekking-agency",
        name: "Nagbeli Trails",
        sector: "Trekking agency",
        plural: "trekking and travel agencies",
        group: "food-travel",
        colour: "#f2641f",
        line: "Scroll, and a small hiker walks the trek day by day along its real height line.",
        title: "Trekking and Travel Agency Website Design",
        description: "A trekking agency website design where a hiker walks each trek along its height line as you scroll. With dates, prices and an honest fitness check.",
        about: [
            "A list of days does not tell anyone how a trek feels. Here the visitor walks it: scrolling moves a hiker along the height line, and each night has its own village, height and hours of walking.",
            "Then come the two questions people are shy to ask. Can I do this? And what does it cost, with everything counted?",
        ],
        looks: [
            { title: "Walk it day by day", text: "The line, the height and the village change as the visitor scrolls." },
            { title: "Can I do this?", text: "The visitor says how many floors they climb without stopping, and gets a straight answer." },
            { title: "Dates and one clear price", text: "What is included, what is not, and how many places are left on each date." },
        ],
        needs: ["Each trek with days, height and what is included", "Fixed dates and places left", "Proof that you are registered and insured", "Fast pages for visitors far away from Nepal"],
        keywords: ["trekking agency website design", "travel agency website design Nepal", "tour company website Nepal", "trekking website development", "tour booking website"],
    },
    {
        slug: "clinic-hospital",
        name: "Sanchai Clinic",
        sector: "Clinic and hospital",
        plural: "clinics and hospitals",
        group: "health-beauty",
        colour: "#2c50d6",
        line: "“Where does it hurt?” Point to it, and the right doctor and a free time appear.",
        title: "Clinic and Hospital Website Design in Nepal",
        description: "A clinic and hospital website design where patients point to what hurts, see the right doctor and take a number. Test prices are easy to find too.",
        about: [
            "Sick people do not know the name of the department they need. They know where it hurts. So the website begins with a body, and pointing at the knee brings up the bone doctor and the times that are free today.",
            "One press gives the patient a number with the hour and the room. Test prices are listed openly, with a search box that understands “sugar” as well as the medical name.",
        ],
        looks: [
            { title: "Point to it", text: "The body and the words do the same thing, so it also works with a keyboard or a screen reader." },
            { title: "Your number is ready", text: "The patient leaves with a number, a time, a doctor and a room." },
            { title: "What does a test cost?", text: "Prices anyone can look up before they come." },
        ],
        needs: ["Emergency phone number at the very top", "Doctors, their days and free times", "Booking that an older person can use alone", "Test and visit prices, and what to bring"],
        keywords: ["clinic website design Nepal", "hospital website design", "doctor appointment website", "dental clinic website Nepal", "healthcare website design"],
    },
    {
        slug: "real-estate",
        name: "Gharko Saancho",
        sector: "Real estate",
        plural: "real estate and property companies",
        group: "homes",
        colour: "#12805f",
        line: "The map comes first. Every home you like becomes a key on your ring.",
        title: "Real Estate Website Design in Nepal",
        description: "A real estate website design that starts with a map. Buyers save homes as keys on a ring, compare them and see the monthly cost. Try the live sample.",
        about: [
            "In Nepal people choose the place before the house. So this website is a map with prices on it, and the list beside it follows whatever the visitor filters.",
            "Saving a home hangs its key on a ring in the corner. When there are three keys on the ring, the website offers to show all three in one morning.",
        ],
        looks: [
            { title: "Keys on your ring", text: "Saved homes hang together, ready to be visited on one trip." },
            { title: "Rent, buy or both", text: "The pins and the list change together, and the price slider hides what is too much." },
            { title: "What is that each month?", text: "Savings and years on two sliders, and the monthly payment in big figures." },
        ],
        needs: ["Search by area, price and number of rooms", "Photos, land size, road access and papers for each home", "A quick way to ask for a visit", "An easy place where your team adds and removes homes"],
        keywords: ["real estate website design Nepal", "property website Nepal", "house rent website", "land and house sale website", "real estate website development"],
    },
    {
        slug: "beauty-salon",
        name: "Aina Ghar",
        sector: "Beauty salon",
        plural: "beauty salons and spas",
        group: "health-beauty",
        colour: "#a5123f",
        line: "Five tall mirrors: hair, skin, wedding, nails, men. Step up to one and book it.",
        title: "Beauty Salon Website Design in Nepal",
        description: "A beauty salon website design made of five tall mirrors. Clients pick a mirror, a stylist and a time, and the bill adds itself up. Try the live sample.",
        about: [
            "A salon is a row of mirrors, so the website is one too. The mirror you choose grows wider, and the rest of the page changes to that service with its own price.",
            "Then choose who does it and when. The bill on the right is a paper receipt that adds itself up, so there are no surprises at the counter.",
        ],
        looks: [
            { title: "Pick a mirror", text: "The mirror opens up and the page turns to that service." },
            { title: "With whom, and when?", text: "The stylist, the hour and any extra are on one screen, next to the bill." },
            { title: "See the room", text: "A calm last page with the place, the opening hours and the day it is closed." },
        ],
        needs: ["Prices for each service", "Booking with a chosen stylist", "Photos of your own work, wedding looks above all", "Opening days, address and a phone number to press"],
        keywords: ["beauty salon website design", "beauty parlour website Nepal", "spa website design", "salon booking website", "bridal makeup website"],
    },
    {
        slug: "manpower-open-world",
        demo: "open-world",
        name: "Open World",
        sector: "Manpower agency",
        plural: "manpower and recruitment agencies",
        group: "manpower",
        colour: "#2a6fc4",
        line: "The Earth turns between day and night, and a plane flies through all seven hiring steps.",
        title: "Manpower Agency Website Design: Open World",
        description: "A manpower agency website design with a turning Earth, a plane that flies through seven hiring steps, and jobs that open like flights. Four pages to try.",
        about: [
            "The first screen is the Earth as it looks right now, half in sun and half in the dark, with Kathmandu in the middle of the picture. Press Dubai or Tokyo and the route is drawn there.",
            "Further down the visitor flies. A small plane goes from the demand letter to the first day of work, and every stop explains one step in one or two sentences.",
        ],
        looks: [
            { title: "For employers", text: "They choose a country and see how many days it usually takes and who approves what." },
            { title: "For workers", text: "One job at a time: pay in both currencies, places left and the papers to bring." },
            { title: "Fly over the cities", text: "Each city stands on the horizon with its flag, its local time and its open jobs." },
        ],
        needs: ["Your licence number where everyone can see it", "Separate ways in for employers and for workers", "Open jobs with pay, contract length and lot number", "English and Nepali"],
        keywords: ["manpower website design", "manpower agency website Nepal", "recruitment agency website design", "overseas recruitment website", "foreign employment agency website"],
    },
    {
        slug: "software-startup",
        name: "Dokan Didi",
        sector: "Software and startup",
        plural: "software companies and startups",
        group: "services",
        colour: "#7f86ff",
        line: "No tour, no video. The first thing on the page is the product, and it works.",
        title: "Startup and SaaS Website Design",
        description: "A startup and SaaS website design where the first screen is the product itself. Type “sold tea 120” and the shop's accounts write themselves. Try it live.",
        about: [
            "Software websites like to talk about the product. This one hands it over. Type a line the way a shopkeeper would say it, and it becomes an entry in the book, with the day's total next to it.",
            "Everything further down uses the lines the visitor just typed: the evening message, the reminder to a customer who owes money, and the price.",
        ],
        looks: [
            { title: "Type it like you'd say it", text: "The visitor uses the product within five seconds of arriving." },
            { title: "Then it writes to you", text: "The evening message is made from what the visitor typed at the top." },
            { title: "A reminder in your tone", text: "Gentle, clear or funny. The sentence changes as you choose." },
        ],
        needs: ["What it does, in one sentence", "Something to try before signing up", "Prices without “contact us”", "Pages that load quickly and are easy to change every week"],
        keywords: ["startup website design", "SaaS website design Nepal", "software company website", "app landing page design", "product website design"],
    },
    {
        slug: "gym-fitness",
        name: "Pasina Club",
        sector: "Gym",
        plural: "gyms and fitness clubs",
        group: "health-beauty",
        colour: "#b6ea2a",
        line: "Do ten squats right on the page. Then load the bar to see what a year costs.",
        title: "Gym and Fitness Website Design",
        description: "A gym website design with a week you filter by the hour you are free, ten squats to do on the page, and prices you load like a barbell. Try it live.",
        about: [
            "The letters are wide and heavy, the green is loud, and the website asks you to move before it asks you to pay. Ten squats, counted out loud on the page.",
            "The timetable starts from the visitor's day. Press 6 am and only the classes at six stay bright. Prices are weights: a longer plan puts more plates on the bar.",
        ],
        looks: [
            { title: "When are you free?", text: "One press on an hour, and the week shows only what fits." },
            { title: "Ten squats, now", text: "A small figure goes down and up with the visitor, and the number grows." },
            { title: "Load the bar", text: "Longer plans add plates. The price for each day is written underneath." },
        ],
        needs: ["A timetable that is right this week", "Prices for a day, a month and a year", "Trainers and what they are good at", "A first visit that is easy to book"],
        keywords: ["gym website design", "fitness website design Nepal", "gym membership website", "yoga studio website", "fitness club website"],
    },
    {
        slug: "grocery-delivery",
        name: "Jhola Fresh",
        sector: "Grocery delivery",
        plural: "grocery and food shops",
        group: "shops",
        colour: "#1c7a43",
        line: "A cloth bag that fills up as you shop. Tomatoes really do land on top of the spinach.",
        title: "Grocery Delivery Website Design",
        description: "A grocery delivery website design where a cloth bag fills up as people shop. Choose a delivery hour, add a whole meal at once and send the order.",
        about: [
            "The bag is always in sight. Press a vegetable and it drops in, and the total underneath changes with it. People understand it without reading anything.",
            "The delivery hour is asked first, because it is what decides whether someone orders. And for the evening when nobody knows what to cook, one press adds a whole meal.",
        ],
        looks: [
            { title: "The bag fills up", text: "Everything the visitor adds lands in the bag, with a list and a total below." },
            { title: "What are you cooking?", text: "Three meals, each with one button that adds all of its ingredients." },
            { title: "Where it comes from", text: "The farmers behind the vegetables, in one photo and two sentences." },
        ],
        needs: ["Delivery hours and areas before anything else", "Fast ordering again of what was bought last week", "Prices by weight or piece that are easy to update", "Orders that reach your packing table at once"],
        keywords: ["grocery website design", "online grocery Nepal website", "grocery delivery website development", "vegetable delivery website", "supermarket website design"],
    },
    {
        slug: "law-firm",
        name: "Nyaya Kunj",
        sector: "Law firm",
        plural: "law firms and advisers",
        group: "services",
        colour: "#0d5140",
        line: "It asks “What happened?” and answers in plain words, with the fee written down.",
        title: "Law Firm Website Design in Nepal",
        description: "A law firm website design that starts with the client's question and answers in plain words, with steps, time and fee. Calm, clear and easy to trust.",
        about: [
            "Nobody arrives at a lawyer's website on a good day. This one does not begin with the firm's history. It begins with six sentences people actually say, such as “My landlord wants me out”.",
            "Pressing one opens a sheet with the most important line marked in yellow, the next three steps, how long it takes and what it costs.",
        ],
        looks: [
            { title: "Start from the problem", text: "Six everyday sentences instead of a list of legal departments." },
            { title: "We translate", text: "Press a difficult legal phrase and it turns into something a person would say." },
            { title: "Two people, one phone", text: "Who you will speak to, with what each of them is best at." },
        ],
        needs: ["Plain answers to the questions clients ask most", "Who the lawyers are and what they do", "Fees, or how they are worked out", "A private way to get in touch"],
        keywords: ["law firm website design Nepal", "lawyer website design", "advocate website Nepal", "legal website design", "consulting firm website"],
    },
    {
        slug: "interior-design",
        name: "Rang Bhitra",
        sector: "Interior design",
        plural: "interior designers and architects",
        group: "homes",
        colour: "#e9a821",
        line: "Paint the wall of the first screen, move in a sofa, and watch the price add up.",
        title: "Interior Design Website Design",
        description: "An interior design website where visitors paint the wall, furnish the room and see the price. A slider turns a drawing into the finished room.",
        about: [
            "The first screen is a room, and the visitor gets the brush. Six colours of paint change the wall and every heading on the page with it. Sofa, lamp and rug come and go, and the price keeps up.",
            "Then the proof: one slider, with the pencil drawing on the left and the finished room on the right.",
        ],
        looks: [
            { title: "Pick a colour", text: "The wall changes, and the whole website takes on the colour." },
            { title: "Try another", text: "Each piece of furniture is a button, and the total follows." },
            { title: "First drawn, then real", text: "Pull the handle to compare the drawing with the finished room." },
        ],
        needs: ["Your finished work, large and well photographed", "How a project goes, from the first visit to the keys", "A rough price before the first call", "An easy way to send photos of the room"],
        keywords: ["interior design website", "interior designer website Nepal", "architect website design", "portfolio website design", "construction company website"],
    },
    {
        slug: "education-consultancy",
        name: "Padhai Naksa",
        sector: "Education consultancy",
        plural: "education consultancies",
        group: "learning",
        colour: "#5a35e8",
        line: "Four answers, and the student's whole year is pinned up on a board of notes.",
        title: "Education Consultancy Website Design in Nepal",
        description: "An education consultancy website design that turns four answers into a month-by-month study abroad plan on sticky notes, with the first year's cost.",
        about: [
            "Students leave most consultancy websites with a list of flags. They leave this one with a plan. Country, subject, start and language test: four answers, and eight notes appear with a month on each.",
            "The page also says what the company cannot do, such as promise a visa. Parents read that part twice, and it is why they ring.",
        ],
        looks: [
            { title: "A plan on the wall", text: "Every answer rearranges the notes, the months and the cost." },
            { title: "What we can't do", text: "Four honest sentences that build more trust than a wall of logos." },
            { title: "Free classes", text: "This month's classes, with the hour and the places left." },
        ],
        needs: ["Countries, subjects and what each step costs", "Class times and how to join", "Your registration and who the counsellors are", "A form that asks little and reaches a person"],
        keywords: ["education consultancy website design", "consultancy website Nepal", "study abroad website design", "IELTS class website", "abroad study consultancy website"],
    },
    {
        slug: "manpower-marigold",
        demo: "marigold",
        name: "Marigold",
        sector: "Manpower agency",
        plural: "manpower and recruitment agencies",
        group: "manpower",
        colour: "#f2b705",
        line: "Two tall doors on one bright page: “I need workers” and “I need a job”.",
        title: "Manpower Agency Website Design: Marigold",
        description: "A bright manpower website design in marigold yellow. Two photo doors, one for employers and one for workers, and a demand letter that writes itself.",
        about: [
            "Two kinds of people visit a manpower agency, and they want opposite things. This design meets them with two doors as tall as the screen. Each leads to pages written only for them.",
            "The menu stays at the side on a computer, so the photos of people at work get all the room. Yellow is used like the flower is at home: generously, and to say welcome.",
        ],
        looks: [
            { title: "The letter writes itself", text: "The employer fills in the left side, and a proper demand letter appears on the right." },
            { title: "What are you good at?", text: "Workers look for jobs by skill first, with the pay in rupees too." },
            { title: "People for the work you do", text: "Building, hotels, factories, care: each with its own colour and faces." },
        ],
        needs: ["Your licence number where everyone can see it", "A demand form that employers abroad can finish quickly", "Jobs a worker can read on a small phone", "Clear words about costs, so nobody is misled"],
        keywords: ["manpower company website", "manpower website template", "recruitment website design Nepal", "job agency website", "employment agency website design"],
    },
    {
        slug: "ngo",
        name: "Thopa Thopa",
        sector: "NGO and charity",
        plural: "NGOs and charities",
        group: "services",
        colour: "#1746e0",
        line: "Slide the amount, and the water runs further down the hill to one more house.",
        title: "NGO and Charity Website Design in Nepal",
        description: "An NGO and charity website design where a gift runs down the hill as water and reaches real taps. Shows where every hundred rupees goes. Try it live.",
        about: [
            "“Your support matters” is hard to picture. Here the donor moves a slider, and water runs down the hill. At Rs 2,500 it reaches one home. Slide on, and the next house gets its tap.",
            "Under it, a hundred drops show where a hundred rupees go: how many to pipes, how many to getting there, how many to the office.",
        ],
        looks: [
            { title: "All the way down", text: "The largest gift takes the water to the last house in the village." },
            { title: "From every 100 rupees", text: "One hundred drops, coloured by what they pay for." },
            { title: "The people at the tap", text: "Photos and one quote, in the words of someone who uses the water." },
        ],
        needs: ["What a gift does, in things and not in slogans", "Where the money goes, and yearly reports", "Giving from Nepal and from abroad", "Stories and photos with permission"],
        keywords: ["NGO website design Nepal", "charity website design", "non-profit website Nepal", "donation website", "foundation website design"],
    },
    {
        slug: "handicraft-export",
        name: "Tantu Works",
        sector: "Handicraft export",
        plural: "handicraft makers and exporters",
        group: "shops",
        colour: "#b5173f",
        line: "The buyer weaves a shawl on the page, then sees the price for three hundred of them.",
        title: "Handicraft and Export Website Design",
        description: "A handicraft and export website design where buyers weave their own shawl on a loom, then see price, weeks and boxes for their order. Try it live.",
        about: [
            "A buyer in another country cannot touch the wool. So the website gives them the loom. Pick colours and a pattern, and the shawl is woven thread by thread in front of them.",
            "The same shawl then goes into the order. Slide to three hundred pieces and see the price for each, the total, the weeks and the boxes.",
        ],
        looks: [
            { title: "Weave your own", text: "Five sets of colours and four patterns, drawn thread by thread." },
            { title: "Three hundred like this", text: "Price, weeks and boxes for the exact shawl the buyer made." },
            { title: "Made by people you can ring", text: "The hands, the dye pots and the shelf, with a caption under each." },
        ],
        needs: ["Smallest order, price steps and time to make", "Samples: how to get one and what it costs", "Export papers and shipping, in clear words", "Prices in your buyer's currency"],
        keywords: ["handicraft website design Nepal", "export company website", "pashmina website design", "manufacturer website design", "wholesale website Nepal"],
    },
    {
        slug: "news-portal",
        name: "Bihani Patra",
        sector: "News portal",
        plural: "newspapers and magazines",
        group: "services",
        colour: "#f58a1f",
        line: "“How long is your tea?” Two, five or fifteen minutes, and the paper lays itself out.",
        title: "News Portal Website Design in Nepal",
        description: "A news portal website design that asks how long you have. Two, five or fifteen minutes, and the front page lays itself out to fit. Try the live sample.",
        about: [
            "News websites show everything to everyone. This one asks how long your tea is. Two minutes gives you headlines, five gives you short stories, fifteen gives you a front page like a real paper.",
            "A small ring counts the minutes down as the reader scrolls, so the news has an end. People come back to things that end.",
        ],
        looks: [
            { title: "Two minutes", text: "Numbered headlines in large letters, and nothing else." },
            { title: "Fifteen minutes", text: "A lead story in columns, a side rail and the day's weather." },
            { title: "Five minutes", text: "Short stories with one photo each, and the time left at the top." },
        ],
        needs: ["A simple desk where writers publish without help", "Pages that open fast on a slow phone", "Nepali text that is comfortable to read", "Places for advertising that do not cover the news"],
        keywords: ["news portal website design Nepal", "online newspaper website", "news website development Nepal", "magazine website design", "Nepali news portal"],
    },
    {
        slug: "manpower-the-folder",
        demo: "the-folder",
        name: "The Folder",
        sector: "Manpower agency",
        plural: "manpower and recruitment agencies",
        group: "manpower",
        colour: "#d98a3d",
        line: "An office folder that opens on the screen. Sheets turn, and stamps say what is done.",
        title: "Manpower Agency Website Design: The Folder",
        description: "A manpower agency website design that looks like a tidy office folder. Sheets turn, stamps land, and employers watch their demand letter being written.",
        about: [
            "Hiring from abroad is paperwork, and employers fear it. This design puts the whole job into one folder: cover, demand letter, shortlist, visa papers and boarding pass, each on its own sheet.",
            "Every sheet that is finished gets a stamp. The coloured tabs at the edge are the menu, so finding a page feels like finding a paper.",
        ],
        looks: [
            { title: "One letter starts everything", text: "The employer picks a country and a number, and sees about how many days it takes." },
            { title: "Pull a file, see the pay", text: "Jobs are files in a drawer, sorted by region, with the pay on the front." },
            { title: "Received", text: "The demand letter has its own sheet, and a stamp says when it has arrived." },
        ],
        needs: ["Your licence number where everyone can see it", "The steps, with who does what", "Papers a worker must bring, as a list to tick off", "A phone number that is answered"],
        keywords: ["manpower consultancy website", "recruitment company website design", "manpower website Nepal", "HR agency website design", "labour agency website"],
    },
];

export const getDesign = (slug: string) => DESIGNS.find((d) => d.slug === slug);
export const designPath = (slug: string) => `${DESIGNS_PATH}/${slug}`;
export const demoPath = (d: Pick<Design, "slug" | "demo">) => `/website-demos/${d.demo ?? d.slug}`;
export const photo = (slug: string, name: "home" | "long" | "phone" | "a" | "b" | "c") => `/website-designs/${slug}/${name}.webp`;
export const sharePhoto = (slug: string) => `/website-designs/${slug}/share.jpg`;
/** "Restaurant website design" */
export const heading = (d: Design) => `${d.sector} website design`;
/** Three designs to look at next: the same kind of business first, then the next ones in the list. */
export function nextDesigns(slug: string): Design[] {
    const i = DESIGNS.findIndex((d) => d.slug === slug);
    const rest = [...DESIGNS.slice(i + 1), ...DESIGNS.slice(0, i)];
    return [...rest.filter((d) => d.group === DESIGNS[i].group), ...rest.filter((d) => d.group !== DESIGNS[i].group)].slice(0, 3);
}
