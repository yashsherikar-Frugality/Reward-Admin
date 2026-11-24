function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ================================================================
// 1. MASTER DATA – ISSUERS, PRODUCTS, NETWORKS, SUBNETWORKS
// ================================================================

const ISSUER_PRODUCTS = {
    "HDFC Bank": [
        "6E Rewards Indigo", "6E Rewards Indigo XL", "AllMiles", "Best Price Save Max", "Best Price Save Smart", "Bharat CashBack", "BizBlack Metal", "BizFirst", "BizGrow", "BizPower", "Business Bharat CashBack", "Business Freedom", "Business Moneyback", "Business Platinum", "Business Program", "Business Regalia", "Business Regalia First", "CSC Small Business MoneyBack", "Diners Black", "Diners Black Metal Edition", "Diners Club Miles", "Diners Club Premium", "Diners Club Rewardz", "Diners Privilege", "Doctor's Regalia", "Doctors Superia", "Easy EMI", "Equitas Elegance", "Equitas Excite", "Flipkart Wholesale", "Freedom", "GIGA Business", "H.O.G Diners Club", "Harley-Davidson Diners Club", "Indian Oil", "Infinia", "Infinia (Metal Edition)", "InterMiles Diners Club", "InterMiles Platinum", "InterMiles Signature", "IRCTC", "Marriott Bonvoy", "Micro Enterprise", "Millennia", "MoneyBack", "MoneyBack+", "Paytm", "Paytm Business", "Paytm Digital", "Paytm Select", "Paytm Select Business", "Pharmeasy", "PhonePe Ultimo", "PhonePe Uno", "Pine Labs", "Pine Labs Pro", "PIXEL Go", "PIXEL Play", "Platinum Edge", "Regalia", "Regalia Activ", "Regalia First", "Regalia Gold", "Retailio", "Shoppers Stop", "Shoppers Stop Black", "Small Business Moneyback", "Snapdeal", "Solitaire", "Superia", "Swiggy", "Swiggy BLCK", "Swiggy Ornge", "Tata Neu Infinity", "Tata Neu Plus", "Teacher's Platinum", "Times Card Credit Platinum", "Times Platinum", "Times Titanium", "UPI RuPay", "UPI RuPay Biz", "UPI RuPay Mega Saver"
    ],
    "ICICI Bank": [
        "Accelero", "Adani One Platinum", "Adani One Signature", "Air Deccan Gold", "Airtel Gold", "Airtel Silver", "Alumni", "Amazon Pay", "American Express Green", "Amway", "Ascent Amex", "Big Bazaar Gold", "Big Bazaar Shakti", "Big Bazaar Silver", "British Airways Classic", "British Airways Premium", "Business Advantage Black", "Business Advantage Blue", "Business Ascent Amex", "Business Essential Amex", "Business Micro", "Carbon", "Central Gold", "CESC Co-Branded", "Chennai Super Kings", "Classic Business", "Coral", "Coral against FD", "Corporate Gold", "Corporate Platinum", "CTA", "Diamant", "Diamant World", "Dual Billing Purchase", "Emeralde", "Emeralde Private", "Emeralde Private Metal", "Emirates Skywards Emeralde", "Emirates Skywards Rubyx", "Emirates Skywards Sapphiro", "Expressions", "Federal Bank Gold", "Federal Bank Silver", "Ferrari Platinum", "Ferrari Signature", "Future Gold", "Future Silver", "Gitanjali Jewellery", "Gold Business", "HelpAge India Affinity", "HPCL Coral", "HPCL Coral American Express", "HPCL Coral Visa Contactless", "HPCL Gold", "HPCL Platinum", "HPCL Silver", "HPCL Super Saver", "Indiatimes", "Instant Platinum", "InterMiles Coral", "InterMiles Rubyx", "InterMiles Sapphiro", "Jet Airways Business Advantage", "Kingfisher Airlines Platinum", "Kingfisher Airlines Titanium", "Kingfisher Airlines World", "LEADTHENEW Coral", "MakeMyTrip", "MakeMyTrip Platinum", "MakeMyTrip Signature", "Manchester United Platinum", "Manchester United Signature", "Megamart", "Mine Credit Card by", "NRI Coral", "NRI Sapphiro", "Orchid on Ecotel", "Parakram", "Parakram Select", "Platinum Business", "Platinum Chip", "Platinum Identity", "Plus (Add-on)", "Preferred Gold", "Preferred Silver", "PRU Life", "Punjab & Sind Blue", "Punjab & Sind Gold", "Punjab & Sind Silver", "Purchase", "Rubyx", "Rubyx against FD", "Sapphiro", "Sarovar Hotels", "Signature", "Singapore Airlines Visa Platinum", "Times Black", "Titanium", "Toyota Co-Branded", "Unifare", "Unifare Bangalore Metro", "Unifare Mumbai Metro", "Utility Purchase", "XBOX360"
    ],
    "SBI Card": [
        "Air India Platinum", "Air India Signature", "AURUM", "Central Bank of India ELITE", "Central Bank of India PRIME", "Central Select", "Club Vistara", "Club Vistara PRIME", "Delhi Metro", "ELITE", "ELITE Advantage", "Etihad Guest", "Etihad Guest Premier", "Fabindia", "Fabindia SELECT", "FBB Styleup", "MILES", "MILES ELITE", "MILES PRIME", "OLA Money", "PRIME", "PRIME Advantage", "PRIME NRI Secured", "PRIME Pro", "PSB SimplySAVE", "PULSE", "Reliance", "Reliance PRIME", "Shaurya", "Shaurya Select", "SimplyCLICK", "SimplyCLICK Advantage", "SimplySAVE", "SimplySAVE Advantage", "SimplySAVE Merchant", "SimplySAVE UPI", "South Indian Bank Platinum", "South Indian Bank Prime", "South Indian Bank SimplySAVE", "Tata", "Tata Card SELECT", "Tata Croma", "Tata Croma Card SELECT", "Tata Neu Infinity", "Tata Neu Plus", "Tata Star", "Tata Star Card SELECT", "Titan", "UCO Bank ELITE", "UCO Bank Prime", "UCO Bank SimplySAVE", "Unnati", "Vyapaar Unnati", "Yatra"
    ],
    "Axis Bank": [
        "ACE", "Airtel", "Atlas", "AURA", "Burgundy Private - The One", "Cashback", "Fibe", "Flipkart", "Flipkart Super Elite", "Freecharge", "Freecharge Plus", "Google Pay Flex", "HORIZON", "INDIANOIL", "IndianOil Easy", "IndianOil Premium", "IndiGo", "IndiGo Premium", "Kwik", "LIC Platinum", "LIC Signature", "MAGNUS", "Miles & More World Select", "Miles and More", "My Zone", "MY Zone Easy", "Neo", "Olympus", "Pride Platinum", "Pride Signature", "Primus", "Privilege", "Privilege Easy", "Reserve", "REWARDS", "Samsung Infinite", "Samsung Signature", "Scapia", "Select", "Shoppers Stop", "SpiceJet Voyage", "SpiceJet Voyage Black", "super.money RuPay", "Titanium Smart Traveller", "VISTARA", "Vistara Infinite", "VISTARA SIGNATURE"
    ],
    "Kotak Mahindra Bank": [
        "811", "811 Dream Different", "Air", "Air+", "Air+ Prime", "Amazon Pay Business", "Biz", "Biz Edge", "Cashback+", "Cashback+ Prime", "Corporate Gold", "Corporate Platinum", "Corporate Wealth Signature", "IndianOil", "IndiGo", "IndiGo Premium", "IndiGo XL", "Infinite", "Kotak811 Super Money", "League Platinum", "Mojo Platinum", "NRI Royale Signature", "Private", "Privy League Signature", "Purchase", "PVR", "PVR Gold", "PVR INOX", "PVR Platinum", "Royale Signature", "Solitaire", "Solitaire Business", "UPI RuPay", "Urbane Gold", "White", "White Reserve", "Zen"
    ],
    "IndusInd Bank": [
        "Pioneer Heritage Metal", "Pioneer Heritage", "Pioneer Private", "Legend",
        "EazyDiner Platinum", "EazyDiner Signature", "Nexxt", "Platinum Aura Edge",
        "Platinum RuPay", "Platinum Visa", "Tiger Credit Card", "Tiger RuPay",
        "Club Vistara Explorer", "Club Vistara Pioneer", "Crest", "Duo Plus",
        "Celesta", "Avios Visa Infinite", "Avios Visa Platinum", "Samman RuPay",
        "Business Gold", "Corporate Credit Card"
    ],
    "IDFC FIRST Bank": [
        "Ashva", "Business", "Business Max", "Business Multiplier", "Classic", "Club Vistara IDFC", "Corporate", "Diamond Reserve", "Digital RuPay", "EA₹N", "Fastag", "Gaj", "Gaj Digital RuPay", "Hello Cashback", "IndiGo IDFC", "LIC Classic", "LIC Select", "Mayura", "Millennia", "Power", "Power+", "Private", "Purchase", "Quantum", "Select", "SWYP", "Wealth", "WOW!", "WOW! Black"
    ],
    "YES BANK": [
        "ACE", "AI Inside", "AI Inside RuPay", "Anq Phi", "Build Your Own Card (BYOC)", "ELITE+", "EMI", "Essence", "FinBooster", "First Business", "First Preferred", "FREO", "Klick RuPay", "MARQUEE", "Niyo", "Novio", "Novio RuPay", "Paisabazaar PaisaSave", "Paisabazaar PaisaSave RuPay", "POP-CLUB", "Private", "Private Credit Card for NRI", "Private Prime", "Prosperity Business", "Prosperity Cashback", "Prosperity Cashback Plus", "Prosperity Rewards", "RESERV", "RESERV Credit Card for NRI", "RuPay", "SELECT", "SELECT Credit Card for NRI", "Uni", "UNI RuPay", "Wellness", "Wellness Plus", "Zagg"
    ],
    "RBL Bank": [
        "Apex", "Aspire Banking", "Bankbazaar SaveMax", "Bankbazaar SaveMax Pro", "Binge", "Blockbuster", "Cookies", "DMI Finance", "EasySaver", "Fun+", "Icon", "iGlobe", "IndianOil", "IndianOil XTRA", "Insignia Preferred Banking", "IRCTC", "Jalsa", "Lumière", "MoCash", "MoneyTap", "MoneyTap Black", "Monthly Treats", "Movies and More", "MyFirst", "Nova", "Paisabazaar Duet", "Paisabazaar Duet Plus", "Patanjali Swarn", "Patanjali Vishisht", "Platinum Advantage", "Platinum Bonus", "Platinum Choice", "Platinum Classic", "Platinum Delight", "Platinum Edge", "Platinum LifeEasy", "Platinum Max", "Platinum Maxima", "Platinum Maxima Plus", "Platinum Plus", "Platinum Prime", "Platinum ShopDaily", "Platinum Shopgain", "Platinum ShopSmart", "Platinum TravelEasy", "Platinum ValuePlus", "Play", "Popcorn", "QuickPay", "SalarySe UP", "Shoppers Stop Black", "Shoppers Stop Gold", "Shoppers Stop Platinum", "Shoprite", "Signature Banking", "Titanium Delight", "TVS Credit", "TVS Credit Gold", "World Max", "World Plus", "World Prime", "World Safari", "World Safari Lite", "World Safari Plus"
    ],
    "HSBC India": [
        "Premier Metal", "Premier", "TravelOne", "Live+",
        "Platinum", "Visa Platinum", "Cashback", "Smart Value",
        "Gold", "Rewards", "Corporate Credit Card", "Business Credit Card"
    ],
    "Standard Chartered Bank": [
        "Ultimate", "Ultimate 2.0", "Smart", "DigiSmart",
        "EaseMyTrip", "Emirates World", "Emirates Platinum", "Platinum Rewards",
        "Super Value Titanium", "Titanium", "Manhattan Platinum", "Rewards",
        "Priority Visa Infinite", "Visa Infinite", "Platinum", "Corporate Card",
        "Business Card"
    ],
    "American Express": [
        "Platinum Charge Card", "Platinum Reserve", "Platinum Travel", "Gold Charge Card",
        "SmartEarn", "Membership Rewards", "MRCC", "Green Card",
        "Corporate Card", "Business Card", "Centurion", "Gold Corporate",
        "Business Gold", "Corporate Platinum"
    ],
    "AU Small Finance Bank": [
        "Zenith+", "Zenith", "Vetta", "Altura+",
        "Altura", "LIT", "SPONT", "InstaPay RuPay",
        "Kiwi", "Xcite Ace", "Xcite Ultra", "NOMO",
        "BizGrow", "Corporate Credit Card"
    ],
    "Federal Bank": [
        "Celesta", "Imperio", "Signet", "Scapia",
        "OneCard", "Wave RuPay", "RuPay Credit Card", "Visa Platinum",
        "Mastercard Platinum", "Corporate Credit Card", "Business Credit Card"
    ],
    "Bank of Baroda": [
        "Assam Rifles The SENTINEL", "Cashback", "CMA One", "CORPORATE", "EASY", "EMPOWER", "ETERNA", "Etihad Guest", "Etihad Guest Premium", "HPCL Energie", "ICAI Exclusive", "ICSI Diamond", "Indian Army YODDHA", "Indian Coast Guard RAKSHAMAH", "Indian Navy VARUNAH", "Indian Navy VARUNAH Plus", "Indian Navy VARUNAH Premium", "IRCTC", "Micro Enterprise", "Nainital Bank RENAISSANCE", "One", "PM SVANidhi", "PRAGATI BGGB", "PRAGATI BRKGB", "PRAGATI BUPB", "PREMIER", "PRIME", "Scapia", "SELECT", "Snapdeal", "TIARA", "Uni GoldX", "VIKRAM"
    ],
    "Punjab National Bank": [
        "RuPay Platinum Credit Card", "RuPay Select Credit Card", "Visa Platinum Credit Card", "Visa Gold Credit Card",
        "Global Platinum Credit Card", "Global Gold Credit Card", "Kiwi", "Patanjali Credit Card",
        "Rakshak Credit Card", "Pride Credit Card", "Insta Credit Card", "Corporate Credit Card",
        "Business Credit Card"
    ],
    "Canara Bank": [
        "Visa Platinum Credit Card", "Visa Gold Credit Card", "Mastercard Platinum", "Mastercard Gold",
        "RuPay Platinum Credit Card", "RuPay Select Credit Card", "World Credit Card", "Signature Credit Card",
        "Premium Credit Card", "Corporate Credit Card", "Business Credit Card"
    ],
    "Union Bank of India": [
        "RuPay Platinum Credit Card", "RuPay Select Credit Card", "Visa Platinum Credit Card", "Visa Signature Credit Card",
        "Visa Gold Credit Card", "Mastercard Platinum", "Signature Credit Card", "Premium Credit Card",
        "Corporate Credit Card", "Business Credit Card"
    ],
    "Indian Bank": [
        "Visa Platinum Credit Card", "Visa Gold Credit Card", "Mastercard Platinum", "Mastercard Gold",
        "RuPay Platinum Credit Card", "RuPay Select Credit Card", "OneCard", "Premium Credit Card",
        "Signature Credit Card", "Corporate Credit Card", "Business Credit Card"
    ],
    "Bank of India": [
        "Visa Platinum Credit Card", "Visa Gold Credit Card", "Mastercard Platinum", "Mastercard Gold",
        "RuPay Platinum Credit Card", "RuPay Select Credit Card", "Premium Credit Card", "Signature Credit Card",
        "Corporate Credit Card", "Business Credit Card", "Global Credit Card"
    ],
    "Central Bank of India": [
        "Visa Platinum Credit Card", "Visa Gold Credit Card", "Mastercard Platinum", "Mastercard Gold",
        "RuPay Platinum Credit Card", "RuPay Select Credit Card", "World Credit Card", "Signature Credit Card",
        "Premium Credit Card", "Corporate Credit Card", "Business Credit Card"
    ],
    "UCO Bank": [
        "Visa Platinum Credit Card", "Visa Gold Credit Card", "Mastercard Platinum", "Mastercard Gold",
        "RuPay Platinum Credit Card", "RuPay Select Credit Card", "IRCTC RuPay Credit Card", "Premium Credit Card",
        "Signature Credit Card", "Corporate Credit Card", "Business Credit Card"
    ],
    "South Indian Bank": [
        "OneCard", "Visa Platinum Credit Card", "Visa Signature Credit Card", "Mastercard Platinum",
        "RuPay Platinum Credit Card", "RuPay Select Credit Card", "Premium Credit Card", "Signature Credit Card",
        "Corporate Credit Card", "Business Credit Card"
    ],
    "Karnataka Bank": [
        "Visa Platinum Credit Card", "Visa Signature Credit Card", "Mastercard Platinum", "RuPay Platinum Credit Card",
        "RuPay Select Credit Card", "Signature Credit Card", "Premium Credit Card", "Corporate Credit Card",
        "Business Credit Card"
    ],
    "Karur Vysya Bank": [
        "Visa Platinum Credit Card", "Visa Signature Credit Card", "Mastercard Platinum", "RuPay Platinum Credit Card",
        "RuPay Select Credit Card", "Signature Credit Card", "Premium Credit Card", "Corporate Credit Card",
        "Business Credit Card"
    ],
    "CSB Bank": [
        "Visa Platinum Credit Card", "Visa Signature Credit Card", "Mastercard Platinum", "RuPay Platinum Credit Card",
        "RuPay Select Credit Card", "OneCard", "Premium Credit Card", "Signature Credit Card",
        "Corporate Credit Card", "Business Credit Card"
    ],
    "Dhanlaxmi Bank": [
        "Visa Platinum Credit Card", "Visa Signature Credit Card", "Mastercard Platinum", "RuPay Platinum Credit Card",
        "RuPay Select Credit Card", "Premium Credit Card", "Signature Credit Card", "Corporate Credit Card",
        "Business Credit Card"
    ],
    "Jammu & Kashmir Bank": [
        "Visa Platinum Credit Card", "Visa Gold Credit Card", "RuPay Platinum Credit Card", "RuPay Select Credit Card",
        "Mastercard Platinum", "Signature Credit Card", "Premium Credit Card", "Corporate Credit Card",
        "Business Credit Card"
    ],
    "DBS Bank India": [
        "Vantage Credit Card", "Spark Credit Card", "Altitude Visa Signature", "Black Visa Card",
        "Treasures Black Elite", "Insignia Card", "Live Fresh Card", "Business Card",
        "Corporate Card"
    ],
    "Citi India": [
        "Prestige", "PremierMiles", "Rewards", "Cashback",
        "Simplicity", "IndianOil", "Air India Platinum", "Air India Signature",
        "Ultima", "Corporate Card", "Business Card"
    ],
    "SBM Bank": [
        "Visa Platinum Credit Card", "Visa Signature Credit Card", "Mastercard Platinum", "RuPay Platinum Credit Card",
        "RuPay Select Credit Card", "OneCard", "Premium Credit Card", "Signature Credit Card",
        "Corporate Credit Card", "Business Credit Card"
    ]
};

const COUNTRIES = [
    "India","United States","United Kingdom","United Arab Emirates","Singapore","Canada","Australia",
    "Germany","France","Switzerland","Netherlands","Hong Kong","Japan","China","South Korea",
    "Saudi Arabia","Qatar","Kuwait","Bahrain","Oman","South Africa","Nigeria","Kenya","Brazil",
    "Mexico","New Zealand","Ireland","Spain","Italy","Sweden","Norway","Denmark","Malaysia",
    "Indonesia","Thailand","Philippines","Vietnam","Sri Lanka","Bangladesh","Nepal","Russia","Turkey","Others"
];

const NETWORKS = {
    "Visa": ["Visa Classic","Visa Gold","Visa Platinum","Visa Signature","Visa Infinite","Visa Infinite Privilege","Visa Business","Visa Corporate","Visa Purchasing","Visa Commercial"],
    "Mastercard": ["Mastercard Standard","Mastercard Gold","Mastercard Platinum","World Mastercard","World Elite Mastercard","Titanium Mastercard","Business Mastercard","Corporate Mastercard","Mastercard Commercial"],
    "Maestro": ["Maestro Standard","Maestro Gold","Maestro Debit","Maestro International"],
    "RuPay": ["RuPay Classic","RuPay Platinum","RuPay Select","RuPay Platinum Plus","RuPay JCB","RuPay Business","RuPay Corporate","RuPay Credit on UPI","RuPay Commercial"],
    "Amex": ["Green Card","Gold Card","Gold Charge","Membership Rewards","Platinum Travel","Platinum Reserve","Platinum Charge","Centurion","Business Gold","Corporate Platinum"],
    "Diners Club": ["Diners Club Privilege","Diners Club Black","Diners Club Black Metal","Diners Club Premium"],
    "JCB": ["JCB Standard","JCB Gold","JCB Platinum","JCB World"],
    "UnionPay": ["UnionPay Classic","UnionPay Platinum","UnionPay Diamond","UnionPay Business","UnionPay Commercial"],
    "Discover": ["Discover Standard","Discover Platinum","Discover Business","Discover Commercial"]
};

// ================================================================
// 2. CATEGORY → SUB CATEGORY → MERCHANT HIERARCHY
// ================================================================

const CATEGORY_HIERARCHY = {
    'Shopping': {
        subCategories: ['Fashion','Electronics','Home & Furniture','Beauty & Personal Care','Sports & Fitness','Jewellery','Books & Stationery','Toys & Baby Products','Luxury Shopping','Department Stores'],
        merchants: {
            'Fashion': ['Myntra','Ajio','Nykaa','Shoppers Stop','Lifestyle','Westside'],
            'Electronics': ['Reliance Digital','Croma','Vijay Sales','Apple Store','Samsung','Tata CLiQ'],
            'Home & Furniture': ['IKEA','Home Centre','Pepperfry'],
            'Beauty & Personal Care': ['Nykaa','Shoppers Stop','Lifestyle'],
            'Sports & Fitness': ['Decathlon'],
            'Jewellery': ['Tanishq','Kalyan Jewellers'],
            'Books & Stationery': ['Amazon','Flipkart'],
            'Toys & Baby Products': ['Hamleys','FirstCry'],
            'Luxury Shopping': ['Amazon Luxury','Flipkart Luxe'],
            'Department Stores': ['Shoppers Stop','Lifestyle','Westside']
        }
    },
    'Travel': {
        subCategories: ['Flights','Hotels','Bus','Train','Cab','Holiday Packages','Visa Services','Travel Insurance'],
        merchants: {
            'Flights': ['MakeMyTrip','EaseMyTrip','Yatra','Cleartrip','Goibibo','ixigo','Air India','IndiGo','Akasa Air','SpiceJet'],
            'Hotels': ['MakeMyTrip','EaseMyTrip','Yatra','Cleartrip','Goibibo','Marriott','Taj Hotels','ITC Hotels','OYO'],
            'Bus': ['RedBus','AbhiBus','Paytm Bus'],
            'Train': ['IRCTC','ConfirmTkt','RailYatri'],
            'Cab': ['Uber','Ola'],
            'Holiday Packages': ['MakeMyTrip','EaseMyTrip','Yatra','Cleartrip','Goibibo'],
            'Visa Services': ['VFS Global','Atlys'],
            'Travel Insurance': ['HDFC ERGO','ICICI Lombard','Bajaj Allianz','TATA AIG']
        }
    },
    'Dining': {
        subCategories: ['Restaurants','Cafe','Food Delivery','Fine Dining','Fast Food','Cloud Kitchen'],
        merchants: {
            'Restaurants': ['Zomato','Swiggy','Barbeque Nation','Mainland China'],
            'Cafe': ['Starbucks','Cafe Coffee Day'],
            'Food Delivery': ['Swiggy','Zomato'],
            'Fine Dining': ['Barbeque Nation','Mainland China'],
            'Fast Food': ['Domino\'s','Pizza Hut','McDonald\'s','Burger King','KFC','Subway'],
            'Cloud Kitchen': ['Zomato','Swiggy']
        }
    },
    'Grocery': {
        subCategories: ['Online Grocery','Supermarket','Hypermarket','Organic Store','Wholesale'],
        merchants: {
            'Online Grocery': ['BigBasket','Blinkit','Zepto','Instamart','JioMart'],
            'Supermarket': ['DMart','Reliance Fresh','More','Nature\'s Basket','Spencer\'s'],
            'Hypermarket': ['DMart','Reliance Fresh','More'],
            'Organic Store': ['Nature\'s Basket'],
            'Wholesale': ['DMart']
        }
    },
    'Fuel': {
        subCategories: ['Petrol','Diesel','CNG','EV Charging','FASTag Recharge'],
        merchants: {
            'Petrol': ['IndianOil','HPCL','BPCL','Shell','Nayara','Jio-bp'],
            'Diesel': ['IndianOil','HPCL','BPCL','Shell','Nayara','Jio-bp'],
            'CNG': ['Indraprastha Gas','Mahanagar Gas'],
            'EV Charging': ['Ather Grid','Tata Power EZ Charge','ChargeZone','Statiq'],
            'FASTag Recharge': ['ICICI FASTag','SBI FASTag','Paytm FASTag']
        }
    },
    'Movies': {
        subCategories: ['Movie Tickets','OTT','Cinema Food'],
        merchants: {
            'Movie Tickets': ['BookMyShow','Paytm Movies','PVR INOX','Cinepolis'],
            'OTT': ['Netflix','Amazon Prime Video','Disney+ Hotstar','Sony LIV','ZEE5'],
            'Cinema Food': ['PVR INOX','Cinepolis']
        }
    },
    'Entertainment': {
        subCategories: ['Music','Gaming','OTT','Events','Theme Parks'],
        merchants: {
            'Music': ['Spotify','JioSaavn','Gaana','YouTube Premium'],
            'Gaming': ['Dream11','Steam','PlayStation Store'],
            'OTT': ['Netflix','Prime Video','Disney+ Hotstar'],
            'Events': ['BookMyShow','Paytm Tickets'],
            'Theme Parks': ['Imagicaa','Wonderla']
        }
    },
    'Lounge': {
        subCategories: ['Domestic Airport','International Airport','Railway Lounge'],
        merchants: {
            'Domestic Airport': ['DreamFolks','Priority Pass','Visa Airport Companion','Mastercard Travel Pass','Adani Lounge','Plaza Premium','Encalm Lounge'],
            'International Airport': ['DreamFolks','Priority Pass','Plaza Premium','Visa Airport Companion','Mastercard Travel Pass'],
            'Railway Lounge': ['IRCTC Lounge']
        }
    },
    'Golf': {
        subCategories: ['Golf Courses','Golf Coaching','Golf Equipment'],
        merchants: {
            'Golf Courses': ['DLF Golf','Prestige Golfshire','KGA','Oxford Golf','Jaypee Greens'],
            'Golf Coaching': ['DLF Golf','Prestige Golfshire'],
            'Golf Equipment': ['Sports18','Decathlon']
        }
    },
    'Wallet': {
        subCategories: ['Mobile Wallet','UPI Wallet','Gift Wallet','Transit Wallet'],
        merchants: {
            'Mobile Wallet': ['Paytm','PhonePe','Amazon Pay','Mobikwik','Freecharge','PayZapp','Samsung Wallet'],
            'UPI Wallet': ['Google Wallet','PhonePe','Paytm','Amazon Pay'],
            'Gift Wallet': ['Amazon Pay','Paytm','Samsung Wallet'],
            'Transit Wallet': ['Google Wallet']
        }
    },
    'Insurance': {
        subCategories: ['Health','Life','Motor','Travel','Accident','Home'],
        merchants: {
            'Health': ['HDFC ERGO','ICICI Lombard','Bajaj Allianz','Star Health','Niva Bupa','ACKO','TATA AIG'],
            'Life': ['LIC','HDFC Life','ICICI Prudential','SBI Life'],
            'Motor': ['HDFC ERGO','ICICI Lombard','Bajaj Allianz','TATA AIG','ACKO'],
            'Travel': ['HDFC ERGO','ICICI Lombard','Bajaj Allianz','TATA AIG'],
            'Accident': ['HDFC ERGO','ICICI Lombard','Bajaj Allianz','TATA AIG'],
            'Home': ['HDFC ERGO','ICICI Lombard','Bajaj Allianz','TATA AIG']
        }
    },
    'Utilities': {
        subCategories: ['Electricity','Water','Gas','Broadband','Maintenance'],
        merchants: {
            'Electricity': ['Tata Power','Adani Electricity','BESCOM','MSEB'],
            'Water': ['Municipal Water Board'],
            'Gas': ['Indraprastha Gas','Mahanagar Gas','Adani Gas'],
            'Broadband': ['Airtel Xstream','JioFiber','ACT Fibernet'],
            'Maintenance': ['Sulekha','NoBroker','Urban Company']
        }
    },
    'Healthcare': {
        subCategories: ['Hospital','Pharmacy','Diagnostics','Health Checkup'],
        merchants: {
            'Hospital': ['Apollo Hospitals','Fortis','Max Healthcare'],
            'Pharmacy': ['MedPlus','Apollo Pharmacy','PharmEasy','1mg'],
            'Diagnostics': ['Redcliffe Labs','Lal PathLabs'],
            'Health Checkup': ['Apollo Hospitals','Fortis','Max Healthcare','Redcliffe Labs','Lal PathLabs']
        }
    },
    'Education': {
        subCategories: ['School Fees','College Fees','Online Learning','Books','Certification'],
        merchants: {
            'School Fees': ['School Direct','PayU'],
            'College Fees': ['College Direct','PayU'],
            'Online Learning': ['Byju\'s','Unacademy','Coursera','Udemy','upGrad','Physics Wallah','Vedantu'],
            'Books': ['Amazon','Flipkart'],
            'Certification': ['Coursera','Udemy','upGrad','Physics Wallah','Vedantu']
        }
    },
    'Online Shopping': {
        subCategories: ['Marketplace','Brand Store','Fashion','Electronics'],
        merchants: {
            'Marketplace': ['Amazon','Flipkart'],
            'Brand Store': ['Apple','Samsung','Croma'],
            'Fashion': ['Myntra','Ajio','Nykaa'],
            'Electronics': ['Reliance Digital','Croma','Vijay Sales','Apple','Samsung']
        }
    },
    'Offline Shopping': {
        subCategories: ['Mall','Supermarket','Retail Store','Luxury Store'],
        merchants: {
            'Mall': ['Shoppers Stop','Lifestyle','Westside'],
            'Supermarket': ['DMart','Reliance Fresh','More','Nature\'s Basket'],
            'Retail Store': ['Shoppers Stop','Lifestyle','Westside','Reliance Trends'],
            'Luxury Store': ['Shoppers Stop','Lifestyle','Westside']
        }
    },
    'EMI': {
        subCategories: ['No Cost EMI','Bank EMI','Merchant EMI','Consumer Durable EMI'],
        merchants: {
            'No Cost EMI': ['Amazon','Flipkart','Croma','Reliance Digital','Vijay Sales','Apple','Samsung'],
            'Bank EMI': ['HDFC Bank','ICICI Bank','Axis Bank','SBI Card'],
            'Merchant EMI': ['Amazon','Flipkart','Croma','Reliance Digital','Vijay Sales'],
            'Consumer Durable EMI': ['Amazon','Flipkart','Croma','Reliance Digital','Vijay Sales']
        }
    },
    'Government Payments': {
        subCategories: ['Taxes','Passport','Driving License','FASTag','Municipal Tax'],
        merchants: {
            'Taxes': ['Income Tax','GST Portal'],
            'Passport': ['Passport Seva'],
            'Driving License': ['Parivahan'],
            'FASTag': ['ICICI FASTag','SBI FASTag','Paytm FASTag'],
            'Municipal Tax': ['BBMP','GHMC']
        }
    },
    'Rent': {
        subCategories: ['House Rent','Office Rent','Hostel Rent'],
        merchants: {
            'House Rent': ['Housing.com','NoBroker','MagicBricks','Paytm Rent','Cred RentPay','RedGiraffe'],
            'Office Rent': ['Housing.com','NoBroker','MagicBricks','Paytm Rent'],
            'Hostel Rent': ['Housing.com','NoBroker','MagicBricks']
        }
    },
    'Telecom': {
        subCategories: ['Mobile Recharge','Postpaid','Broadband','DTH'],
        merchants: {
            'Mobile Recharge': ['Jio','Airtel','Vi','BSNL'],
            'Postpaid': ['Jio','Airtel','Vi','BSNL'],
            'Broadband': ['ACT','Airtel Xstream','JioFiber','BSNL'],
            'DTH': ['Tata Play','Dish TV','Sun Direct']
        }
    },
    'International': {
        subCategories: ['International Shopping','International Travel','International Dining','Foreign Currency'],
        merchants: {
            'International Shopping': ['Amazon US','AliExpress'],
            'International Travel': ['Booking.com','Expedia','Airbnb'],
            'International Dining': ['Uber Eats','Zomato','Swiggy'],
            'Foreign Currency': ['BookMyForex','Thomas Cook','ICICI Forex','HDFC Forex']
        }
    },
    'Others': {
        subCategories: ['Donations','Subscriptions','Professional Services','Miscellaneous'],
        merchants: {
            'Donations': ['CRED','Google Pay','PhonePe'],
            'Subscriptions': ['Google Play','Apple App Store','Microsoft','Adobe','Canva','GitHub','ChatGPT'],
            'Professional Services': ['Sulekha','NoBroker','Urban Company'],
            'Miscellaneous': ['CRED','Paytm','PhonePe']
        }
    }
};

// ================================================================
// 3. REWARD TYPE DEEP HIERARCHIES
// ================================================================

const REWARD_TYPE_FIELDS = {
    'Reward Points': [
        { id: 'rp_pointType', label: 'Point Type', options: ['Base Points','Accelerated Points','Bonus Points','Welcome Points','Milestone Points','Promotional Points'] },
        { id: 'rp_calc', label: 'Calculation Basis', options: ['Per ₹100 Spend','Per ₹150 Spend','Per ₹200 Spend','Fixed Points','Multiplier (2X)','Multiplier (3X)','Multiplier (5X)','Multiplier (10X)'] }
    ],
    'Cashback': [
        { id: 'cb_type', label: 'Cashback Type', options: ['Flat Cashback','Percentage Cashback','Tiered Cashback','Category Cashback','Merchant Cashback'] },
        { id: 'cb_credit', label: 'Credit Method', options: ['Statement Credit','Reward Balance','Direct Bank Credit','Wallet Credit'] },
        { id: 'cb_limit', label: 'Limit', options: ['Unlimited','₹100','₹250','₹500','₹1000','₹2000','Custom'] },
        { id: 'cb_freq', label: 'Frequency', options: ['Instant','Monthly','Quarterly','Annual'] }
    ],
    'Instant Discount': [
        { id: 'id_partner', label: 'Offer Partner', options: ['Amazon','Flipkart','Myntra','Croma','Reliance Digital','Apple','Samsung','Vijay Sales','Tata CLiQ','Ajio','Swiggy','Zomato','BookMyShow','EaseMyTrip','MakeMyTrip','Yatra'] },
        { id: 'id_discount', label: 'Discount Type', options: ['5%','10%','15%','20%','25%','Flat ₹100','Flat ₹500','Flat ₹1000','Custom'] },
        { id: 'id_paymode', label: 'Payment Mode', options: ['Credit Card','EMI','No Cost EMI','Full Swipe','Tap & Pay','UPI'] },
        { id: 'id_max', label: 'Maximum Discount', options: ['₹250','₹500','₹1000','₹1500','₹2000','₹5000','Custom'] }
    ],
    'Variable Discount': [
        { id: 'vd_slab', label: 'Spend Slab', options: ['₹500+','₹1000+','₹2000+','₹5000+','₹10000+','₹25000+','₹50000+','Custom'] },
        { id: 'vd_pct', label: 'Discount %', options: ['2%','5%','7.5%','10%','12.5%','15%','20%','Custom'] },
        { id: 'vd_max', label: 'Maximum Discount', options: ['₹100','₹250','₹500','₹1000','₹2000','₹5000','Unlimited'] }
    ],
    'Voucher': [
        { id: 'v_brand', label: 'Voucher Brand', options: ['Amazon','Flipkart','Myntra','Lifestyle','Shoppers Stop','Croma','Reliance Digital','Tata CLiQ','Ajio','Swiggy','Zomato','BookMyShow','BigBasket','Blinkit','Domino\'s','Pizza Hut','Starbucks'] },
        { id: 'v_type', label: 'Voucher Type', options: ['Gift Voucher','Gift Card','Promo Code','Coupon','E-Voucher','Physical Voucher'] },
        { id: 'v_value', label: 'Voucher Value', options: ['₹100','₹250','₹500','₹1000','₹2000','₹5000','Custom'] },
        { id: 'v_delivery', label: 'Delivery Mode', options: ['Email','SMS','App','Physical Delivery'] }
    ],
    'Air Miles': [
        { id: 'am_airline', label: 'Airline Partner', options: ['Air India','IndiGo','Vistara','Singapore Airlines','British Airways','Qatar Airways','Emirates','Etihad','Lufthansa','Virgin Atlantic','Air France'] },
        { id: 'am_program', label: 'Mileage Program', options: ['Flying Returns','Club Vistara','KrisFlyer','Executive Club','Privilege Club','Skywards','Guest','Miles & More','Flying Club','Flying Blue'] },
        { id: 'am_ratio', label: 'Conversion Ratio', options: ['1:1','2:1','3:1','4:1','5:2','Custom'] },
        { id: 'am_time', label: 'Transfer Time', options: ['Instant','24 Hours','48 Hours','3-5 Days','7 Days'] }
    ],
    'Hotel Points': [
        { id: 'hp_chain', label: 'Hotel Chain', options: ['Marriott','Hilton','IHG','Accor','Hyatt','Taj','ITC','Radisson','Choice Hotels','Best Western'] },
        { id: 'hp_program', label: 'Loyalty Program', options: ['Marriott Bonvoy','Hilton Honors','IHG One Rewards','ALL Accor Live Limitless','World of Hyatt','Taj InnerCircle','Club ITC','Radisson Rewards'] },
        { id: 'hp_ratio', label: 'Conversion Ratio', options: ['1:1','2:1','3:1','4:1','5:1','Custom'] },
        { id: 'hp_time', label: 'Transfer Time', options: ['Instant','24 Hours','48 Hours','3 Days','7 Days'] }
    ],
    'Coins': [
        { id: 'c_program', label: 'Coin Program', options: ['NeuCoins','Amazon Pay Balance','Flipkart SuperCoins','Paytm Cashback Points','PhonePe Rewards','CRED Coins','PayZapp CashPoints','Magicpin Coins'] },
        { id: 'c_type', label: 'Coin Type', options: ['Reward Coins','Cash Coins','Shopping Coins','Travel Coins','Lifestyle Coins'] },
        { id: 'c_conv', label: 'Conversion', options: ['1 Coin = ₹1','1 Coin = ₹0.50','1 Coin = ₹0.25','100 Coins = ₹100','Custom'] },
        { id: 'c_validity', label: 'Validity', options: ['No Expiry','6 Months','12 Months','24 Months','Custom'] }
    ]
};

// ================================================================
// 4. HELPER FUNCTIONS
// ================================================================

function formatIndianNumber(value) {
    if (!value) return "";
    const digits = value.toString().replace(/[^\d]/g, "");
    return digits ? Number(digits).toLocaleString("en-IN") : "";
}

function getRawNumber(value) {
    return value.replace(/,/g, "");
}

function attachIndianNumberFormatting() {
    const inputs = document.querySelectorAll('#formPanel input[type="text"]');
    inputs.forEach(input => {
        const oninputAttr = input.getAttribute('oninput') || '';
        if (/replace\(\/\[\^0-9\]\/g/.test(oninputAttr) && !input.dataset.indianFormatted) {
            input.addEventListener('focus', function() {
                this.value = getRawNumber(this.value);
            });
            input.addEventListener('blur', function() {
                this.value = formatIndianNumber(this.value);
            });
            input.dataset.indianFormatted = 'true';
        }
    });
}

function createVisitOptions(selectedVal) {
    let opts = '';
    for(let i = 0; i <= 24; i++) {
        opts += `<option value="${i}" ${selectedVal == i ? 'selected' : ''}>${i}</option>`;
    }
    opts += `<option value="Unlimited" ${selectedVal == 'Unlimited' ? 'selected' : ''}>Unlimited</option>`;
    return opts;
}

// ================================================================
// 5. INITIAL PAGE & SEARCH
// ================================================================
function showInitialPage() {
    const container = document.getElementById('wizardContainer');
    let html = `
    <div id="searchPanel" class="p-3 bg-white rounded shadow-sm border">
        <h5 class="fw-bold mb-3"><i class="fas fa-search text-primary me-2"></i>Define / Retrieve Card</h5>
        <div class="row g-2 mb-3 align-items-end">
            <div class="col-md-4">
                <div class="form-floating">
                    <input type="text" id="search_card_id" class="form-control form-control-sm" placeholder="Card ID">
                    <label for="search_card_id">Card ID</label>
                </div>
            </div>
            <div class="col-md-8 d-flex align-items-center gap-2">
                <span class="text-muted small fw-bold">OR</span>
            </div>
        </div>
        <div class="row g-2 mb-3">
            <div class="col-md-2">${createSelectField('search_instrument', 'Type', ['Credit Card','Debit Card','UPI','Bank Account','Wallet','Digi Wallet','Crypto Wallet'])}</div>
            <div class="col-md-3">${createSelectField('search_issuer', 'Issuer/Bank', Object.keys(ISSUER_PRODUCTS))}</div>
            <div class="col-md-2">${createSelectField('search_product', 'Variant', [])}</div>
            <div class="col-md-3">${createSelectField('search_network', 'Network', Object.keys(NETWORKS))}</div>
            <div class="col-md-2">${createSelectField('search_subNetwork', 'Sub Network', [])}</div>
        </div>
        <div class="d-flex gap-2 justify-content-end">
            <button class="btn btn-outline-primary btn-sm" onclick="performSearch()"><i class="fas fa-download me-1"></i> Retrieve Existing</button>
            <button class="btn btn-success btn-sm" onclick="startNewCard()"><i class="fas fa-plus me-1"></i> Add New Card</button>
        </div>
    </div>
    <div id="formPanel" style="display:none;"></div>
    `;
    container.innerHTML = html;

    document.getElementById('search_issuer').addEventListener('change', function() {
        const products = ISSUER_PRODUCTS[this.value] || [];
        populateDropdown('search_product', products);
        document.getElementById('search_product').value = '';
    });
    document.getElementById('search_network').addEventListener('change', function() {
        populateDropdown('search_subNetwork', subNetOptions(this.value));
        document.getElementById('search_subNetwork').value = '';
    });
    document.getElementById('search_instrument').addEventListener('change', toggleSearchCardFields);
}

function startNewCard() {
    document.getElementById('searchPanel').style.display = 'none';
    document.getElementById('formPanel').style.display = 'block';
    document.getElementById('formPanel').innerHTML = buildFormPanel(null, [], false);
    attachAllListeners();
}

function performSearch() {
    document.getElementById('searchPanel').style.display = 'none';
    document.getElementById('formPanel').style.display = 'block';
    document.getElementById('formPanel').innerHTML = buildFormPanel(null, [], false);
    attachAllListeners();
}

// ================================================================
// 6. BUILD FORM PANEL (UPDATED with new detail fields)
// ================================================================
let offers = [];
let editingOfferIndex = -1;
let milestoneCount = 1;
let partnerCount = 1;

function buildFormPanel(cardData, offersData, importMode = false) {
    const data = cardData || {};
    const dataOffers = offersData || [];
    offers = dataOffers;
    editingOfferIndex = -1;
    milestoneCount = (data.benefits && data.benefits.milestoneDetails && data.benefits.milestoneDetails.length) ? data.benefits.milestoneDetails.length : 1;
    partnerCount = (data.benefits && data.benefits.partnerProgramDetails && data.benefits.partnerProgramDetails.length) ? data.benefits.partnerProgramDetails.length : 1;

    let html = '';
    
    // TOP ACTION BAR
    html += `
    <div class="row g-2 mb-3 border-bottom pb-2 bg-light p-2 rounded">
        <div class="col-md-4">
            <div class="input-group input-group-sm">
                <div class="form-floating">
                    <input type="text" id="product_id" class="form-control form-control-sm" readonly
                           data-auto="${data.id ? '0' : '1'}" value="${escapeHtml(data.id || '')}">
                    <label for="product_id">Card ID (auto)</label>
                </div>
                <button class="btn btn-outline-secondary" type="button" title="Regenerate Card ID" onclick="regenerateCardId()"><i class="fas fa-rotate"></i></button>
            </div>
            <span id="cardStatusBadge" class="badge bg-light text-dark border mt-1" style="font-size:.62rem;">No status</span>
        </div>
        <div class="col-md-8 d-flex align-items-end justify-content-end gap-2">
            ${importMode ? `
                <div class="import-btn-wrapper">
                    <span class="badge bg-info text-dark">Import Mode</span>
                    <button class="btn btn-outline-primary btn-sm" onclick="document.getElementById('excelFileInput').click()">
                        <i class="fas fa-file-import me-1"></i> Import Excel
                    </button>
                    <input type="file" id="excelFileInput" accept=".xlsx,.xls" style="display:none;" onchange="handleExcelImport(event)">
                </div>
            ` : ''}
            ${!importMode ? `<button class="btn btn-outline-success btn-sm" onclick="resetForm()"><i class="fas fa-plus me-1"></i> New Card</button>` : ''}
            <button class="btn btn-outline-secondary btn-sm" onclick="location.reload()"><i class="fas fa-redo-alt me-1"></i> Reset</button>
        </div>
    </div>`;

    // ============================================
    // SECTION 1: Card Details
    // ============================================
    html += `
    <div class="row g-3 mb-4">
        <div class="col-12">
            <div class="section-box">
                <h6><i class="fas fa-id-card me-2"></i> Card Details</h6>
                <div class="row g-2 mb-2">
                    <div class="col-md-2">${createSelectField('instrument_type', 'Type', ['Credit Card','Debit Card','UPI','Bank Account','Wallet','Digi Wallet','Crypto Wallet'], data.instrumentType)}</div>
                    <div class="col-md-3">${createSelectField('issuer', 'Issuer/Bank', Object.keys(ISSUER_PRODUCTS), data.issuer)}</div>
                    <div class="col-md-2">${createSelectField('product', 'Variant', data.issuer ? ISSUER_PRODUCTS[data.issuer] || [] : [], data.product)}</div>
                    <div class="col-md-2">${createSelectField('network', 'Network', Object.keys(NETWORKS), data.network)}</div>
                    <div class="col-md-3">${createSelectField('subNetwork', 'Sub Network', data.network ? subNetOptions(data.network) : [], data.subNetwork)}</div>
                </div>
                <div class="row g-2 mt-2 pt-2 border-top">
                    <div class="col-12"><h6 class="text-primary small fw-bold mb-2"><i class="fas fa-images me-2"></i>Brand & Images</h6></div>
                    ${createUploadField('cardImg', 'Card Image')}
                    ${createUploadField('issuerImg', 'Issuer Image')}
                    ${createUploadField('networkImg', 'Network Image')}
                    ${createUploadField('onePager', 'One Pager')}
                </div>
                <div class="row g-2 mt-2">
                    <div class="col-md-4">${createSelectField('issuerCountry', 'Issuer Country', COUNTRIES, data.issuerCountry || 'India')}</div>
                    <div class="col-md-4">${createSelectField('cardStatus', 'Card Status', ['Active','Functional','Discontinued','Upcoming','ToBeDiscontinued'], data.cardStatus || '')}</div>
                    <div class="col-md-4" id="cardStatusDateWrapper" style="${(data.cardStatus === 'Coming Soon' || data.cardStatus === 'Expired' || data.cardStatus === 'Discontinued') ? '' : 'display:none;'}">
                        <div class="form-floating">
                            <input type="date" id="cardStatusDate" class="form-control form-control-sm" value="${escapeHtml(data.cardStatusDate || '')}" placeholder="Effective Date">
                            <label for="cardStatusDate">Effective Date</label>
                        </div>
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-6">
                        <div class="form-floating">
                            <input type="url" id="cardWebLink" class="form-control form-control-sm" placeholder="https://..." pattern="https?://.+" oninput="validateUrl(this)" value="${escapeHtml(data.webLink || '')}">
                            <label for="cardWebLink">Card Web Link</label>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-floating">
                            <input type="url" id="cardAltLink" class="form-control form-control-sm" placeholder="https://..." pattern="https?://.+" oninput="validateUrl(this)" value="${escapeHtml(data.altLink || '')}">
                            <label for="cardAltLink">Application / Landing Page Link</label>
                        </div>
                    </div>
                </div>
                <div class="row g-2 mt-2 border-top pt-2">
                    <div class="col-md-3">
                        <div class="form-floating">
                            <input type="text" id="card_spend_per_point" class="form-control form-control-sm" value="${escapeHtml(data.spendPerPoint || '100')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 2, 6)" placeholder="Spend per Reward Point (₹)">
                            <label for="card_spend_per_point">Spend per Reward Point (₹)</label>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="form-floating">
                            <input type="text" id="card_rp_conversion" class="form-control form-control-sm" value="${escapeHtml(data.rpConversion || '0.25')}" oninput="this.value = this.value.replace(/[^0-9.]/g, '').slice(0, 6);" placeholder="RP Conversion Value (₹)">
                            <label for="card_rp_conversion">RP Conversion Value (₹)</label>
                        </div>
                    </div>
                    <div class="col-md-3">
                        <div class="form-floating">
                            <input type="text" id="card_apr" class="form-control form-control-sm" placeholder="e.g. 42" value="${escapeHtml(data.apr || '')}" oninput="this.value = this.value.replace(/[^0-9.]/g, '').slice(0, 6);" title="Annual Percentage Rate charged on revolving/unpaid balance">
                            <label for="card_apr">APR %</label>
                        </div>
                    </div>
                    <div class="col-md-3">
                        ${createSelectField('card_bill_cycle_duration', 'Billing Cycle Duration', ['15 Days','18 Days','20 Days','25 Days','30 Days (Monthly)','Custom'], data.billingCycleDuration)}
                    </div>
                </div>
                <div class="row g-2">
                    <div class="col-md-4">
                        <div class="form-floating multi-select">
                            <select id="card_bill_date" class="form-select form-select-sm" multiple>
                                ${Array.from({length: 28}, (_, i) => i + 1).map(d => `<option value="${d}" ${data.billingDate && data.billingDate.split(',').includes(String(d)) ? 'selected' : ''}>${d}${d===1?'st':d===2?'nd':d===3?'rd':'th'}</option>`).join('')}
                            </select>
                            <label for="card_bill_date">Bill / Statement Date <small class="text-muted">(pick up to 5)</small></label>
                        </div>
                    </div>
                </div>
                <div class="row g-2 mt-2">
                    <div class="col-md-6">
                        <div class="form-floating">
                            <input type="text" id="cobrand" class="form-control form-control-sm" placeholder="Co-brand" value="${escapeHtml(data.cobrand || '')}">
                            <label for="cobrand">Co-brand</label>
                        </div>
                    </div>
                    <div class="col-md-6">
                        <div class="form-floating">
                            <input type="text" id="rewardProgram" class="form-control form-control-sm" placeholder="Reward Program" value="${escapeHtml(data.rewardProgram || '')}">
                            <label for="rewardProgram">Reward Program</label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

    // ============================================
    // SECTION 2: Eligibility, Benefits, and Detail Sections (UPDATED)
    // ============================================
    const elig = data.eligibility || {};
    html += `
    <div class="row g-3 mb-4">
        <!-- LEFT COLUMN -->
        <div class="col-md-6 d-flex flex-column order-md-1 order-2">
            <div class="section-box">
                <h6><i class="fas fa-check-circle me-2"></i> Eligibility</h6>
                <div class="row g-2 mb-2">
                    <div class="col-md-4">${createSelectField('ageMin', 'Age Min', ['13', '18', '21', '30'], elig.ageMin)}</div>
                    <div class="col-md-4">${createSelectField('ageMax', 'Age Max', ['40', '45', '50', '55', '60', '65', '70', '75', '80'], elig.ageMax)}</div>
                    <div class="col-md-4">${createSelectField('creditScore', 'Credit Score', ['600', '650', '700', '750', '800', '850'], elig.creditScore)}</div>
                </div>
                <div class="row g-2 mb-2">
                    <div class="col-md-4">${createSelectField('empType', 'Employment Type', ['Salaried','Business','Self Employed','All'], elig.empType)}</div>
                    <div class="col-md-4">${createSelectField('salary', 'Salary', ['180000', '240000', '300000', '360000', '600000', '1000000', '1200000', '1800000', '2400000', '3000000'], elig.salary)}</div>
                    <div class="col-md-4">${createSelectField('productType', 'Product Type', ['General','Retail','Consumer','Business','Commercial','Corporate','FD backed','Invite Only','Others'], elig.productType)}</div>
                </div>
                <div class="row g-2">
                    <div class="col-md-4">${createSelectField('nationality', 'Nationality', ['Resident Indian','NRI','Foreign National','OCI / PIO','Any'], elig.nationality)}</div>
                </div>
            </div>

            <div id="feeBlockContainer" class="section-box benefit-fees-container">
                <div class="row g-2">
                    <div class="col-12 p-2 bg-light rounded border mb-2">
                        <h6 class="text-primary small fw-bold mb-1">Fees</h6>
                        <div class="row g-1">
                            <div class="col-md-4">
                                <div class="form-floating">
                                    <div class="input-group input-group-sm">
                                        <select id="fee_joining_type" class="form-select form-select-sm" style="max-width: 90px;" onchange="toggleJoiningFee()">
                                            <option value="Custom" ${data.fees && data.fees.joiningType === 'Custom' ? 'selected' : ''}>Custom</option>
                                            <option value="LTF" ${data.fees && data.fees.joiningType === 'LTF' ? 'selected' : ''}>LTF</option>
                                        </select>
                                        <input type="text" id="fee_joining" class="form-control form-control-sm" placeholder="0" value="${escapeHtml(data.fees ? data.fees.joining : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 2, 6)">
                                    </div>
                                    <label for="fee_joining">Joining Fee</label>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="form-floating">
                                    <input type="text" id="fee_annual" class="form-control form-control-sm" placeholder="0" value="${escapeHtml(data.fees ? data.fees.annual : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 2, 6)">
                                    <label for="fee_annual">Annual Fee</label>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="form-floating">
                                    <input type="text" id="fee_renewal" class="form-control form-control-sm" placeholder="0" value="${escapeHtml(data.fees ? data.fees.renewal : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 2, 6)">
                                    <label for="fee_renewal">Renewal Fee</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="section-box">
                <div class="row g-2">
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_feeWaiver_details">
                        <h6 class="text-primary small fw-bold mb-1">Fee Waiver Details</h6>
                        <div class="row g-1">
                            <div class="col-md-6">
                                <div class="form-floating">
                                    <input type="text" id="fee_waiver_spend" class="form-control form-control-sm" placeholder="e.g. 5000" value="${escapeHtml(data.benefits && data.benefits.feeWaiverDetails ? data.benefits.feeWaiverDetails.spend : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 2, 6)">
                                    <label for="fee_waiver_spend">Spend Condition (₹)</label>
                                </div>
                            </div>
                            <div class="col-md-6">${createSelectField('fee_waiver_period', 'Period', ['Monthly','Quarterly','Half-Yearly','Yearly','Birthday','Anniversary','Festival'], data.benefits && data.benefits.feeWaiverDetails ? data.benefits.feeWaiverDetails.period : '')}</div>
                        </div>
                    </div>

                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_fuel_details">
                        <h6 class="text-primary small fw-bold mb-1">Fuel Surcharge Details</h6>
                        <div class="row g-1">
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="number" id="fuel_rate" class="form-control form-control-sm" placeholder="1" min="0" value="${escapeHtml(data.benefits && data.benefits.fuelDetails ? data.benefits.fuelDetails.rate : '')}" oninput="if(parseFloat(this.value) < 0) this.value = 0;">
                                    <label for="fuel_rate">Fuel Waiver Rate (%)</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="fuel_max_waiver" class="form-control form-control-sm" placeholder="500" value="${escapeHtml(data.benefits && data.benefits.fuelDetails ? data.benefits.fuelDetails.maxWaiver : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 1, 6)">
                                    <label for="fuel_max_waiver">Max Waiver (₹)</label>
                                </div>
                            </div>
                            <div class="col-md-3">${createSelectField('fuel_waiver_period', 'Fuel Waiver Period', ['Monthly','Quarterly','Half-Yearly','Yearly'], data.benefits && data.benefits.fuelDetails ? data.benefits.fuelDetails.period : '')}</div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="text" id="fuel_min_tx" class="form-control form-control-sm" placeholder="500" value="${escapeHtml(data.benefits && data.benefits.fuelDetails ? data.benefits.fuelDetails.minTx : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 1, 6)">
                                    <label for="fuel_min_tx">Min Tx (₹)</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="fuel_max_tx" class="form-control form-control-sm" placeholder="4000" value="${escapeHtml(data.benefits && data.benefits.fuelDetails ? data.benefits.fuelDetails.maxTx : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 1, 6)">
                                    <label for="fuel_max_tx">Max Tx (₹)</label>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="text" id="fuel_max_tx_count" class="form-control form-control-sm" placeholder="e.g. 5" value="${escapeHtml(data.benefits && data.benefits.fuelDetails ? (data.benefits.fuelDetails.maxTxCount || '') : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 4);">
                                    <label for="fuel_max_tx_count">Max Transaction Count</label>
                                </div>
                            </div>
                            <div class="col-md-3">${createSelectField('fuel_count_period', 'Count Period', ['Per Day','Weekly','Monthly','Quarterly','Half-Yearly','Yearly'], data.benefits && data.benefits.fuelDetails ? (data.benefits.fuelDetails.countPeriod || '') : '')}</div>
                        </div>
                    </div>

                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_welcome_details">
                        <h6 class="text-primary small fw-bold mb-1">Welcome Bonus Details</h6>
                        <div class="row g-1">
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="text" id="welcome_value" class="form-control form-control-sm" placeholder="500" value="${escapeHtml(data.benefits && data.benefits.welcomeDetails ? data.benefits.welcomeDetails.value : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 2, 6)">
                                    <label for="welcome_value">Value</label>
                                </div>
                            </div>
                            <div class="col-md-3">${createSelectField('welcome_benefit_type', 'Type', ['Voucher','Rs','RP','Cashback'], data.benefits && data.benefits.welcomeDetails ? data.benefits.welcomeDetails.type : '')}</div>
                            <div class="col-md-6">
                                <div class="form-floating">
                                    <input type="text" id="welcome_free_text" class="form-control form-control-sm" placeholder="e.g., 5000 Spend in 90 Days" value="${escapeHtml(data.benefits && data.benefits.welcomeDetails ? data.benefits.welcomeDetails.freeText : '')}">
                                    <label for="welcome_free_text">Free Text</label>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- RIGHT COLUMN -->
        <div class="col-md-6 d-flex flex-column order-md-2 order-1">
            <div class="section-box">
                <div class="d-flex justify-content-between align-items-center">
                    <h6><i class="fas fa-gift me-2"></i> Preferred Benefits</h6>
                </div>
                ${renderBenefitChecklist(data)}
                <div id="benefitImportTables" style="margin-top: 10px;"></div>
                <div id="benefitSpecHost" class="mt-2"></div>
            </div>

            <div class="section-box">
                <div class="row g-2">
                    <!-- CONCIERGE -->
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_concierge_details">
                        <h6 class="text-primary small fw-bold mb-1">Concierge Service Details</h6>
                        <div class="row g-1">
                            <div class="col-12">
                                <div class="form-floating">
                                    <input type="text" id="concierge_notes" class="form-control form-control-sm" placeholder="e.g. 24/7 premium concierge" value="${escapeHtml(data.benefits && data.benefits.conciergeDetails ? data.benefits.conciergeDetails.notes : '')}">
                                    <label for="concierge_notes">Description / Notes</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- DINING – updated with structured fields -->
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_dining_details">
                        <h6 class="text-primary small fw-bold mb-1">Dining Discounts Details</h6>
                        <div class="row g-1">
                            <div class="col-md-3">${createSelectField('dining_platform', 'Platform', ['Zomato','Swiggy','Merchant','Other'], data.benefits && data.benefits.diningDetails ? data.benefits.diningDetails.platform : '')}</div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="text" id="dining_partner" class="form-control form-control-sm" placeholder="e.g. EazyDiner, Dineout" value="${escapeHtml(data.benefits && data.benefits.diningDetails ? data.benefits.diningDetails.partner : '')}">
                                    <label for="dining_partner">Partner</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="dining_discount_type" class="form-control form-control-sm" placeholder="% or Flat" value="${escapeHtml(data.benefits && data.benefits.diningDetails ? data.benefits.diningDetails.discountType : '')}">
                                    <label for="dining_discount_type">Discount Type</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="dining_discount_value" class="form-control form-control-sm" placeholder="e.g. 20% / ₹300" value="${escapeHtml(data.benefits && data.benefits.diningDetails ? (data.benefits.diningDetails.discountValue || '') : '')}">
                                    <label for="dining_discount_value">Discount Type Value</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="dining_max_discount" class="form-control form-control-sm" placeholder="₹500" value="${escapeHtml(data.benefits && data.benefits.diningDetails ? data.benefits.diningDetails.maxDiscount : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);">
                                    <label for="dining_max_discount">Max Discount (₹)</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="dining_frequency" class="form-control form-control-sm" placeholder="Monthly" value="${escapeHtml(data.benefits && data.benefits.diningDetails ? data.benefits.diningDetails.frequency : '')}">
                                    <label for="dining_frequency">Frequency</label>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="text" id="dining_min_spend" class="form-control form-control-sm" placeholder="₹1000" value="${escapeHtml(data.benefits && data.benefits.diningDetails ? data.benefits.diningDetails.minSpend : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);">
                                    <label for="dining_min_spend">Min Spend (₹)</label>
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="form-floating">
                                    <input type="text" id="dining_restaurant_mapping" class="form-control form-control-sm" placeholder="Restaurant mapping (for future)" value="${escapeHtml(data.benefits && data.benefits.diningDetails ? (data.benefits.diningDetails.restaurantMapping || '') : '')}">
                                    <label for="dining_restaurant_mapping">Restaurant Mapping (for future)</label>
                                </div>
                            </div>
                            <div class="col-12">
                                <div class="form-floating">
                                    <input type="text" id="dining_notes" class="form-control form-control-sm" placeholder="Additional notes" value="${escapeHtml(data.benefits && data.benefits.diningDetails ? data.benefits.diningDetails.notes : '')}">
                                    <label for="dining_notes">Notes</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- GOLF (unchanged) -->
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_golf_details">
                        <h6 class="text-primary small fw-bold mb-1">Golf Benefits Details</h6>
                        <div class="row g-1">
                            <div class="col-md-4">${createSelectField('golf_courses', 'Golf Course/Program', ['DLF Golf','Prestige Golfshire','KGA','Oxford Golf','Jaypee Greens','All Partner Courses'], data.benefits && data.benefits.golfDetails ? data.benefits.golfDetails.courses : '')}</div>
                            <div class="col-md-4">
                                <div class="form-floating">
                                    <select id="golf_rounds" class="form-select form-select-sm">${createVisitOptions(data.benefits && data.benefits.golfDetails ? data.benefits.golfDetails.rounds : '')}</select>
                                    <label for="golf_rounds">Complimentary Rounds</label>
                                </div>
                            </div>
                            <div class="col-md-4">${createSelectField('golf_period', 'Period', ['Monthly','Quarterly','Half-Yearly','Yearly'], data.benefits && data.benefits.golfDetails ? data.benefits.golfDetails.period : '')}</div>
                            <div class="col-12">
                                <div class="form-floating">
                                    <input type="text" id="golf_notes" class="form-control form-control-sm" placeholder="e.g. Complimentary rounds at select courses" value="${escapeHtml(data.benefits && data.benefits.golfDetails ? data.benefits.golfDetails.notes : '')}">
                                    <label for="golf_notes">Description / Notes</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- MOVIE – updated with structured fields -->
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_movie_details">
                        <h6 class="text-primary small fw-bold mb-1">Movie BOGO Details</h6>
                        <div class="row g-1">
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="text" id="movie_partner" class="form-control form-control-sm" placeholder="e.g. BookMyShow, PVR" value="${escapeHtml(data.benefits && data.benefits.movieDetails ? data.benefits.movieDetails.partner : '')}">
                                    <label for="movie_partner">Partner</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="movie_discount_type" class="form-control form-control-sm" placeholder="BOGO, %" value="${escapeHtml(data.benefits && data.benefits.movieDetails ? data.benefits.movieDetails.discountType : '')}">
                                    <label for="movie_discount_type">Discount Type</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="movie_max_discount" class="form-control form-control-sm" placeholder="₹250" value="${escapeHtml(data.benefits && data.benefits.movieDetails ? data.benefits.movieDetails.maxDiscount : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);">
                                    <label for="movie_max_discount">Max Discount (₹)</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="movie_frequency" class="form-control form-control-sm" placeholder="Monthly" value="${escapeHtml(data.benefits && data.benefits.movieDetails ? data.benefits.movieDetails.frequency : '')}">
                                    <label for="movie_frequency">Frequency</label>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="text" id="movie_ticket_limit" class="form-control form-control-sm" placeholder="2" value="${escapeHtml(data.benefits && data.benefits.movieDetails ? data.benefits.movieDetails.ticketLimit : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 2);">
                                    <label for="movie_ticket_limit">Ticket Limit</label>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="form-floating">
                                    <input type="text" id="movie_days" class="form-control form-control-sm" placeholder="Fri, Sat" value="${escapeHtml(data.benefits && data.benefits.movieDetails ? data.benefits.movieDetails.days : '')}">
                                    <label for="movie_days">Applicable Days</label>
                                </div>
                            </div>
                            <div class="col-md-8">
                                <div class="form-floating">
                                    <input type="text" id="movie_notes" class="form-control form-control-sm" placeholder="Additional notes" value="${escapeHtml(data.benefits && data.benefits.movieDetails ? data.benefits.movieDetails.notes : '')}">
                                    <label for="movie_notes">Notes</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- SPA – NEW structured fields -->
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_spa_details">
                        <h6 class="text-primary small fw-bold mb-1">Spa/Wellness Privileges Details</h6>
                        <div class="row g-1">
                            <div class="col-md-4">
                                <div class="form-floating">
                                    <input type="text" id="spa_partner" class="form-control form-control-sm" placeholder="e.g. The Spa, Four Seasons" value="${escapeHtml(data.benefits && data.benefits.spaDetails ? data.benefits.spaDetails.partner : '')}">
                                    <label for="spa_partner">Partner Spa</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="spa_discount" class="form-control form-control-sm" placeholder="20%" value="${escapeHtml(data.benefits && data.benefits.spaDetails ? data.benefits.spaDetails.discount : '')}">
                                    <label for="spa_discount">Discount (%)</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="spa_max_discount" class="form-control form-control-sm" placeholder="₹1000" value="${escapeHtml(data.benefits && data.benefits.spaDetails ? data.benefits.spaDetails.maxDiscount : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);">
                                    <label for="spa_max_discount">Max Discount (₹)</label>
                                </div>
                            </div>
                            <div class="col-md-2">
                                <div class="form-floating">
                                    <input type="text" id="spa_frequency" class="form-control form-control-sm" placeholder="Monthly" value="${escapeHtml(data.benefits && data.benefits.spaDetails ? data.benefits.spaDetails.frequency : '')}">
                                    <label for="spa_frequency">Frequency</label>
                                </div>
                            </div>
                            <div class="col-md-12">
                                <div class="form-floating">
                                    <input type="text" id="spa_notes" class="form-control form-control-sm" placeholder="Additional notes" value="${escapeHtml(data.benefits && data.benefits.spaDetails ? data.benefits.spaDetails.notes : '')}">
                                    <label for="spa_notes">Notes</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- LOUNGE (unchanged) -->
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_lounge_details">
                        <h6 class="text-primary small fw-bold mb-1">Lounge Access Details</h6>
                        <div class="row g-2 mb-2">
                            <div class="col-md-4">${createSelectField('lounge_program', 'Lounge Program', ['All','Priority Pass','DreamFolks','LoungeKey','Visa Airport Companion','Mastercard Airport Experiences','DragonPass'], data.benefits && data.benefits.loungeDetails ? data.benefits.loungeDetails.program : '')}</div>
                            <div class="col-md-4">${createSelectField('lounge_usage_type', 'Usage Type', ['Card Swipe','Voucher','PP','Other','TBC'], data.benefits && data.benefits.loungeDetails ? data.benefits.loungeDetails.usageType : '')}</div>
                        </div>
                        <div class="row g-2 border-bottom pb-2 mb-2">
                            <div class="col-12"><span class="badge bg-secondary rounded-pill">Domestic Lounge</span></div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <select id="lounge_dom_visits" class="form-select form-select-sm">${createVisitOptions(data.benefits && data.benefits.loungeDetails ? data.benefits.loungeDetails.domestic.visits : '')}</select>
                                    <label for="lounge_dom_visits">Visits</label>
                                </div>
                            </div>
                            <div class="col-md-3">${createSelectField('lounge_dom_period', 'Period', ['Monthly','Quarterly','Half-Yearly','Yearly'], data.benefits && data.benefits.loungeDetails ? data.benefits.loungeDetails.domestic.period : '')}</div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <select id="lounge_dom_frequency" class="form-select form-select-sm">
                                        <option value="">Select</option>
                                        <option value="Monthly" ${data.benefits && data.benefits.loungeDetails && data.benefits.loungeDetails.domestic.frequency === 'Monthly' ? 'selected' : ''}>Monthly</option>
                                        <option value="Quarterly" ${data.benefits && data.benefits.loungeDetails && data.benefits.loungeDetails.domestic.frequency === 'Quarterly' ? 'selected' : ''}>Quarterly</option>
                                        <option value="Half-Yearly" ${data.benefits && data.benefits.loungeDetails && data.benefits.loungeDetails.domestic.frequency === 'Half-Yearly' ? 'selected' : ''}>Half-Yearly</option>
                                        <option value="Annually" ${data.benefits && data.benefits.loungeDetails && data.benefits.loungeDetails.domestic.frequency === 'Annually' ? 'selected' : ''}>Annually</option>
                                    </select>
                                    <label for="lounge_dom_frequency">Frequency</label>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="text" id="lounge_dom_criteria" class="form-control form-control-sm" placeholder="Enter amount" value="${escapeHtml(data.benefits && data.benefits.loungeDetails ? data.benefits.loungeDetails.domestic.criteria : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 2, 6)">
                                    <label for="lounge_dom_criteria">Spend Amount (₹)</label>
                                </div>
                            </div>
                        </div>
                        <div class="row g-2">
                            <div class="col-12"><span class="badge bg-secondary rounded-pill">International Lounge</span></div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <select id="lounge_int_visits" class="form-select form-select-sm">${createVisitOptions(data.benefits && data.benefits.loungeDetails ? data.benefits.loungeDetails.international.visits : '')}</select>
                                    <label for="lounge_int_visits">Visits</label>
                                </div>
                            </div>
                            <div class="col-md-3">${createSelectField('lounge_int_period', 'Period', ['Monthly','Quarterly','Half-Yearly','Yearly'], data.benefits && data.benefits.loungeDetails ? data.benefits.loungeDetails.international.period : '')}</div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <select id="lounge_int_frequency" class="form-select form-select-sm">
                                        <option value="">Select</option>
                                        <option value="Monthly" ${data.benefits && data.benefits.loungeDetails && data.benefits.loungeDetails.international.frequency === 'Monthly' ? 'selected' : ''}>Monthly</option>
                                        <option value="Quarterly" ${data.benefits && data.benefits.loungeDetails && data.benefits.loungeDetails.international.frequency === 'Quarterly' ? 'selected' : ''}>Quarterly</option>
                                        <option value="Half-Yearly" ${data.benefits && data.benefits.loungeDetails && data.benefits.loungeDetails.international.frequency === 'Half-Yearly' ? 'selected' : ''}>Half-Yearly</option>
                                        <option value="Annually" ${data.benefits && data.benefits.loungeDetails && data.benefits.loungeDetails.international.frequency === 'Annually' ? 'selected' : ''}>Annually</option>
                                    </select>
                                    <label for="lounge_int_frequency">Frequency</label>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="text" id="lounge_int_criteria" class="form-control form-control-sm" placeholder="Enter amount" value="${escapeHtml(data.benefits && data.benefits.loungeDetails ? data.benefits.loungeDetails.international.criteria : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 6);" onblur="validateMinMax(this, 2, 6)">
                                    <label for="lounge_int_criteria">Spend Amount (₹)</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- MILESTONE (unchanged) -->
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_milestone_details">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <h6 class="text-primary small fw-bold m-0">Milestone Details</h6>
                            <button type="button" class="btn btn-outline-primary btn-sm py-0 px-2" onclick="addMilestoneSlab()"><i class="fas fa-plus me-1"></i>Additional Milestone</button>
                        </div>
                        <div id="milestoneSlabsContainer">
                            ${(data.benefits && data.benefits.milestoneDetails && data.benefits.milestoneDetails.length ? data.benefits.milestoneDetails : [null]).map((slab, i) => createMilestoneSlab(i + 1, slab)).join('')}
                        </div>
                    </div>

                    <!-- INSURANCE (unchanged) -->
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_insurance_details">
                        <h6 class="text-primary small fw-bold mb-1">Insurance Benefits Details</h6>
                        <div class="row g-1 mb-1">
                            <div class="col-6">${createCheckbox('ins_travel', 'Travel Insurance', data.benefits && data.benefits.insuranceDetails && data.benefits.insuranceDetails.travel)}</div>
                            <div class="col-6">${createCheckbox('ins_purchaseProtection', 'Purchase Protection', data.benefits && data.benefits.insuranceDetails && data.benefits.insuranceDetails.purchaseProtection)}</div>
                            <div class="col-6">${createCheckbox('ins_personalAccident', 'Personal Accident Cover', data.benefits && data.benefits.insuranceDetails && data.benefits.insuranceDetails.personalAccident)}</div>
                            <div class="col-6">${createCheckbox('ins_extendedWarranty', 'Extended Warranty', data.benefits && data.benefits.insuranceDetails && data.benefits.insuranceDetails.extendedWarranty)}</div>
                            <div class="col-6">${createCheckbox('ins_lostCardLiability', 'Lost Card / Fraud Liability', data.benefits && data.benefits.insuranceDetails && data.benefits.insuranceDetails.lostCardLiability)}</div>
                        </div>
                        <div class="row g-1">
                            <div class="col-md-5">
                                <div class="form-floating">
                                    <input type="text" id="ins_provider" class="form-control form-control-sm" placeholder="e.g. TATA AIG, ICICI Lombard" value="${escapeHtml(data.benefits && data.benefits.insuranceDetails ? data.benefits.insuranceDetails.provider : '')}">
                                    <label for="ins_provider">Insurance Provider</label>
                                </div>
                            </div>
                            <div class="col-md-4">
                                <div class="form-floating">
                                    <input type="text" id="ins_coverage" class="form-control form-control-sm" placeholder="e.g. 5000000" value="${escapeHtml(data.benefits && data.benefits.insuranceDetails ? data.benefits.insuranceDetails.coverage : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 9);">
                                    <label for="ins_coverage">Coverage Amount (₹)</label>
                                </div>
                            </div>
                            <div class="col-md-3">
                                <div class="form-floating">
                                    <input type="url" id="ins_policyLink" class="form-control form-control-sm" placeholder="https://..." value="${escapeHtml(data.benefits && data.benefits.insuranceDetails ? data.benefits.insuranceDetails.policyLink : '')}">
                                    <label for="ins_policyLink">Policy Doc Link</label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- PARTNER PROGRAM (unchanged) -->
                    <div class="col-12 p-2 bg-light rounded border mb-2" id="benefit_partnerProgram_details">
                        <div class="d-flex justify-content-between align-items-center mb-1">
                            <h6 class="text-primary small fw-bold m-0">Partner Program Details <small class="text-muted">(e.g. Marriott Bonvoy)</small></h6>
                            <button type="button" class="btn btn-outline-primary btn-sm py-0 px-2" onclick="addPartnerRow()"><i class="fas fa-plus me-1"></i>Add Partner</button>
                        </div>
                        <div id="partnerProgramContainer">
                            ${(data.benefits && data.benefits.partnerProgramDetails && data.benefits.partnerProgramDetails.length ? data.benefits.partnerProgramDetails : [null]).map((p, i) => createPartnerRow(i + 1, p)).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;

    // ============================================
    // SECTION 3: Offers / Rewards
    // ============================================
    html += `
    <div class="mt-3 border-top pt-3">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="fw-bold text-primary m-0"><i class="fas fa-tags me-2"></i> Manage Offers</h5>
            <div>
                <button type="button" class="btn btn-primary" onclick="openOfferTypeModal()"><i class="fas fa-plus me-2"></i> Add Offer</button>
            </div>
        </div>
        <div id="offersContainer"></div>
    </div>
    <div id="offerTableContainer" class="mt-3" style="display:none;">
        <h6 class="fw-bold text-dark mb-2">Saved Offers</h6>
        <div class="table-custom">
            <table class="table table-hover mb-0" id="offerTable">
                <thead><tr><th>#</th><th>Category</th><th>Reward Type</th><th>Min-Max Tx</th><th>Max Benefit</th><th>Date Range</th><th>Link</th><th>Actions</th></tr></thead>
                <tbody id="offerTableBody"></tbody>
            </table>
        </div>
    </div>
    <div class="mt-3 text-end">
        <button class="btn btn-success" onclick="saveAllToDatabase()"><i class="fas fa-save me-2"></i> Save Card & All Offers to Database</button>
    </div>`;

    return html;
}

// ================================================================
// 7. HELPER FUNCTIONS
// ================================================================

// Every dropdown option list renders alphabetically (number-aware, case-insensitive).
// "ALL" / "All" sentinels stay pinned to the top.
const cmpAlpha = (a, b) => String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
// A–Z for every dropdown. "All"/"Any" stay pinned at the top (select-all
// sentinels); "Other", "Others", "Custom", "None", "N/A", "Unknown", "etc."
// sink to the bottom. Everything else is plain alphabetical.
function sortOptions(options) {
    const s = v => String(v).trim();
    const isHead = v => /^(all|any)$/i.test(s(v));
    const isTail = v => /^(other|others|etc\.?|custom|none|n\/?a|unknown|not applicable|others? \(specify\))$/i.test(s(v));
    const bucket = v => isHead(v) ? 0 : isTail(v) ? 2 : 1;
    return [...options].sort((a, b) => bucket(a) - bucket(b) || cmpAlpha(a, b));
}

// PM catalog lists (js/schema_catalog.js) are the source of truth for dropdown options.
const CAT_SELECT_IDS = { instrument_type: 'instrument_type', issuerCountry: 'issuer_country', cardStatus: 'card_status', empType: 'employment_type', productType: 'product_type' };
function catSelectOptions(id, options) {
    const L = (window.SCHEMA_CATALOG || {}).lists || [];
    let t = 'cards', col = CAT_SELECT_IDS[id];
    const m = String(id).match(/^offer_\d+_(frequency|status)$/);
    if (m) { t = 'offers'; col = m[1]; }
    const l = col && L.find(x => x.t === t && x.col === col);
    return l ? l.items : options;
}
function createSelectField(id, label, options, value = '', onChange = '') {
    options = catSelectOptions(id, options);
    let opts = sortOptions(options).map(o => `<option value="${escapeHtml(o)}" ${value === o ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('');
    let placeholderOpt = `<option value="" ${!value ? 'selected' : ''}></option>`;
    const changeAttr = onChange ? ` onchange="${onChange}"` : '';
    return `<div class="form-floating mb-1${value ? ' filled' : ''}">
        <select id="${id}" class="form-select form-select-sm"${changeAttr}>${placeholderOpt}${opts}</select>
        <label for="${id}">${label}</label>
    </div>`;
}

function createUploadField(id, label) {
    return `
    <div class="col-3">
        <div class="upload-zone" onclick="document.getElementById('file_${id}').click()">
            <button class="remove-btn" id="remove_${id}" onclick="event.stopPropagation(); removeImage('${id}')"><i class="fas fa-times"></i></button>
            <div id="preview_${id}" style="display:none;"><img id="img_${id}" style="max-width:100%;max-height:80px;"></div>
            <div id="placeholder_${id}" class="text-muted small"><i class="fas fa-cloud-upload-alt fa-2x mb-1"></i><br>${label}</div>
            <input type="file" id="file_${id}" accept="image/*" style="display:none;" onchange="previewImage(this, '${id}')">
        </div>
    </div>`;
}

function createCheckbox(id, label, isChecked) {
    return `<div class="form-check"><input class="form-check-input" type="checkbox" id="${id}" ${isChecked ? 'checked' : ''}><label class="form-check-label small fw-semibold" for="${id}">${label}</label></div>`;
}

function createMilestoneSlab(num, slabData = null) {
    return `
    <div class="row g-1 border-bottom pb-1 mb-1 milestone-slab-row" data-slab="${num}">
        <div class="col-12 d-flex justify-content-between align-items-center">
            <small class="fw-bold text-secondary">Slab ${num}</small>
            <button type="button" class="btn btn-outline-danger btn-sm py-0 px-1" onclick="removeMilestoneSlab(${num})" title="Delete this slab"><i class="fas fa-trash"></i></button>
        </div>
        <div class="col-md-3">
            <div class="form-floating">
                <input type="text" id="milestone_amt_${num}" class="form-control form-control-sm" placeholder="e.g. 100" value="${escapeHtml(slabData ? slabData.amount : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 7);" onblur="validateMinMax(this, 3, 7)">
                <label for="milestone_amt_${num}">Amount Spent</label>
            </div>
        </div>
        <div class="col-md-3">${createSelectField(`milestone_period_${num}`, 'Duration / Period', ['Monthly','Quarterly','Half-Yearly','Yearly'], slabData ? slabData.period : '')}</div>
        <div class="col-md-2">
            <div class="form-floating">
                <input type="text" id="milestone_benefit_val_${num}" class="form-control form-control-sm" placeholder="500" value="${escapeHtml(slabData ? slabData.benefitValue : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 7);" onblur="validateMinMax(this, 2, 7)">
                <label for="milestone_benefit_val_${num}">Value</label>
            </div>
        </div>
        <div class="col-md-2">${createSelectField(`milestone_benefit_type_${num}`, 'Type', ['Voucher','Rs','RP','Cashback'], slabData ? slabData.benefitType : '')}</div>
        <div class="col-md-2">
            <div class="form-floating">
                <input type="text" id="milestone_benefit_comment_${num}" class="form-control form-control-sm" placeholder="Free text" value="${escapeHtml(slabData ? slabData.benefitComment : '')}">
                <label for="milestone_benefit_comment_${num}">Comment</label>
            </div>
        </div>
    </div>
    `;
}

function createPartnerRow(num, rowData = null) {
    const hotelPrograms = REWARD_TYPE_FIELDS['Hotel Points'][1].options;
    const airlinePrograms = REWARD_TYPE_FIELDS['Air Miles'][1].options;
    return `
    <div class="row g-1 border-bottom pb-1 mb-1 partner-row" data-partner="${num}">
        <div class="col-12 d-flex justify-content-between align-items-center">
            <small class="fw-bold text-secondary">Partner ${num}</small>
            <button type="button" class="btn btn-outline-danger btn-sm py-0 px-1" onclick="removePartnerRow(${num})" title="Delete this partner"><i class="fas fa-trash"></i></button>
        </div>
        <div class="col-md-4">${createSelectField(`partner_program_${num}`, 'Partner Program', ['', ...hotelPrograms, ...airlinePrograms, 'Amex Membership Rewards','Citi PremierMiles','Others'], rowData ? rowData.program : '')}</div>
        <div class="col-md-3">${createSelectField(`partner_ratio_${num}`, 'Conversion Ratio', ['1:1','2:1','3:1','4:1','5:1','5:2','Custom'], rowData ? rowData.ratio : '')}</div>
        <div class="col-md-3">
            <div class="form-floating">
                <input type="text" id="partner_minTransfer_${num}" class="form-control form-control-sm" placeholder="e.g. 1000" value="${escapeHtml(rowData ? rowData.minTransfer : '')}" oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 7);">
                <label for="partner_minTransfer_${num}">Min Transfer (Points)</label>
            </div>
        </div>
        <div class="col-md-2">${createSelectField(`partner_transferTime_${num}`, 'Transfer Time', ['Instant','24 Hours','48 Hours','3-5 Days','7 Days'], rowData ? rowData.transferTime : '')}</div>
    </div>
    `;
}

function addPartnerRow() {
    partnerCount++;
    document.getElementById('partnerProgramContainer').insertAdjacentHTML('beforeend', createPartnerRow(partnerCount));
}

function removePartnerRow(num) {
    const row = document.querySelector(`.partner-row[data-partner="${num}"]`);
    if (row) row.remove();
}

function addMilestoneSlab() {
    const overlay = document.getElementById('milestoneModalOverlay');
    const input = document.getElementById('milestoneCountInput');
    input.value = 1;
    overlay.style.display = 'flex';
    input.focus();
}

function closeMilestoneModal() {
    document.getElementById('milestoneModalOverlay').style.display = 'none';
}

function confirmAddMilestones() {
    const input = document.getElementById('milestoneCountInput');
    const count = parseInt(input.value, 10);
    if (!count || count < 1) {
        input.classList.add('is-invalid');
        return;
    }
    const container = document.getElementById('milestoneSlabsContainer');
    for (let i = 0; i < count; i++) {
        milestoneCount++;
        container.insertAdjacentHTML('beforeend', createMilestoneSlab(milestoneCount));
    }
    closeMilestoneModal();
}

function removeMilestoneSlab(num) {
    const row = document.querySelector(`.milestone-slab-row[data-slab="${num}"]`);
    if (row) row.remove();
}

function validateMinMax(input, min, max) {
    const val = input.value;
    const len = val.length;
    if (val && (len < min || len > max)) {
        input.classList.add('is-invalid');
    } else {
        input.classList.remove('is-invalid');
    }
}

function validateUrl(input) {
    if (input.value && !input.value.match(/^https?:\/\/.+/)) {
        input.classList.remove('is-valid');
        input.classList.add('is-invalid');
    } else if (input.value) {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
    } else {
        input.classList.remove('is-valid', 'is-invalid');
    }
}

function previewImage(input, id) {
    const file = input.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById(`img_${id}`).src = e.target.result;
            document.getElementById(`preview_${id}`).style.display = 'block';
            document.getElementById(`placeholder_${id}`).style.display = 'none';
            document.getElementById(`remove_${id}`).style.display = 'flex';
        };
        reader.readAsDataURL(file);
    }
}

function removeImage(id) {
    document.getElementById(`file_${id}`).value = '';
    document.getElementById(`preview_${id}`).style.display = 'none';
    document.getElementById(`placeholder_${id}`).style.display = 'block';
    document.getElementById(`remove_${id}`).style.display = 'none';
}

// ================================================================
// 8. LOGIC FUNCTIONS
// ================================================================

function toggleCardFields() {
    const instrument = document.getElementById('instrument_type').value;
    setFieldEnabled('issuer', true);
    setFieldEnabled('product', true);
    setFieldEnabled('network', true);
    setFieldEnabled('subNetwork', true);
    if (instrument === 'UPI') {
        setFieldEnabled('product', false); clearFieldValue('product');
        setFieldEnabled('network', false); clearFieldValue('network');
        setFieldEnabled('subNetwork', false); clearFieldValue('subNetwork');
    } else if (['Bank Account', 'Wallet', 'Digi Wallet', 'Crypto Wallet'].includes(instrument)) {
        setFieldEnabled('network', false); clearFieldValue('network');
        setFieldEnabled('subNetwork', false); clearFieldValue('subNetwork');
    }
}

function toggleSearchCardFields() {
    const instrument = document.getElementById('search_instrument').value;
    const product = document.getElementById('search_product');
    const network = document.getElementById('search_network');
    const subNetwork = document.getElementById('search_subNetwork');
    product.disabled = false;
    network.disabled = false;
    subNetwork.disabled = false;
    if (instrument === 'UPI') {
        product.disabled = true; product.value = '';
        network.disabled = true; network.value = '';
        subNetwork.disabled = true; subNetwork.value = '';
    } else if (['Bank Account', 'Wallet', 'Digi Wallet', 'Crypto Wallet'].includes(instrument)) {
        network.disabled = true; network.value = '';
        subNetwork.disabled = true; subNetwork.value = '';
    }
}

function toggleJoiningFee() {
    const type = document.getElementById('fee_joining_type').value;
    const joiningFeeInput = document.getElementById('fee_joining');
    const annualFeeInput = document.getElementById('fee_annual');
    const renewalFeeInput = document.getElementById('fee_renewal');
    const feeWaiverDetails = document.getElementById('benefit_feeWaiver_details');
    const fuelDetails = document.getElementById('benefit_fuel_details');
    const fuelCheckbox = document.getElementById('benefit_fuel');
    const feeWaiverCheckbox = document.getElementById('benefit_feeWaiver');
    if (type === 'LTF') {
        joiningFeeInput.disabled = true; joiningFeeInput.value = '';
        annualFeeInput.disabled = true; annualFeeInput.value = '';
        renewalFeeInput.disabled = true; renewalFeeInput.value = '';
        feeWaiverDetails.style.display = 'none';
        feeWaiverDetails.querySelectorAll('input, select').forEach(el => el.disabled = true);
        fuelDetails.style.display = 'none';
        fuelDetails.querySelectorAll('input, select').forEach(el => el.disabled = true);
    } else {
        joiningFeeInput.disabled = false;
        annualFeeInput.disabled = false;
        renewalFeeInput.disabled = false;
        toggleBenefitTable(feeWaiverCheckbox, feeWaiverDetails);
        toggleBenefitTable(fuelCheckbox, fuelDetails);
    }
}

let billDateChoicesInstance = null;

function initBillDateChoices(selectedValues = []) {
    const el = document.getElementById('card_bill_date');
    if (!el) return;
    if (billDateChoicesInstance) { billDateChoicesInstance.destroy(); billDateChoicesInstance = null; }
    if (typeof Choices !== 'undefined') {
        billDateChoicesInstance = new Choices(el, {
            removeItemButton: true,
            searchEnabled: true,
            searchPlaceholderValue: 'Search date...',
            placeholder: true,
            placeholderValue: '— Select up to 5 dates —',
            maxItemCount: 5,
            maxItemText: (max) => `Only ${max} bill dates can be selected`,
            shouldSort: false,
            allowHTML: true,
            itemSelectText: ''
        });
        if (selectedValues.length) billDateChoicesInstance.setChoiceByValue(selectedValues);
    } else if (selectedValues.length) {
        Array.from(el.options).forEach(o => { o.selected = selectedValues.includes(o.value); });
    }
}

const singleChoicesInstances = {};

function initSearchableSelect(id, placeholderText) {
    const el = document.getElementById(id);
    if (!el || typeof Choices === 'undefined') return null;
    if (singleChoicesInstances[id]) {
        try { singleChoicesInstances[id].destroy(); } catch (e) {}
        delete singleChoicesInstances[id];
    }
    singleChoicesInstances[id] = new Choices(el, {
        searchEnabled: true,
        searchPlaceholderValue: 'Search...',
        placeholder: true,
        placeholderValue: placeholderText || '',
        shouldSort: false,
        allowHTML: true,
        itemSelectText: ''
    });
    return singleChoicesInstances[id];
}

function setSelectOptions(id, options, selectedValue = '') {
    const choicesArr = [{ value: '', label: '', selected: !selectedValue }].concat(sortOptions(options).map(o => ({ value: o, label: o, selected: o === selectedValue })));
    const inst = singleChoicesInstances[id];
    if (inst) {
        inst.clearStore();
        inst.setChoices(choicesArr, 'value', 'label', true);
    } else {
        const el = document.getElementById(id);
        if (el) el.innerHTML = choicesArr.map(c => `<option value="${escapeHtml(c.value)}" ${c.selected ? 'selected' : ''}>${escapeHtml(c.label)}</option>`).join('');
    }
}

function setFieldEnabled(id, enabled) {
    const el = document.getElementById(id);
    const inst = singleChoicesInstances[id];
    if (inst) { enabled ? inst.enable() : inst.disable(); }
    if (el) el.disabled = !enabled;
}

function clearFieldValue(id) {
    const el = document.getElementById(id);
    const inst = singleChoicesInstances[id];
    if (inst) { inst.removeActiveItems(); }
    if (el) el.value = '';
}

// Sub Network options = NETWORKS[net] with the network word stripped
// ("Mastercard Platinum" -> "Platinum", "World Mastercard" -> "World").
function stripNetworkWord(sub, net) {
    if (!sub || !net) return sub;
    const out = String(sub).replace(new RegExp('\\b' + net.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi'), '')
        .replace(/\s{2,}/g, ' ').trim();
    return out || sub;
}
function subNetOptions(net) {
    const pm = ((window.SCHEMA_CATALOG || {}).lists || []).find(x => x.t === 'cards' && x.col === 'sub_network');
    if (pm) return pm.items;
    return (NETWORKS[net] || []).map(v => stripNetworkWord(v, net));
}

function attachCardListeners() {
    document.getElementById('issuer').addEventListener('change', function() {
        const products = ISSUER_PRODUCTS[this.value] || [];
        setSelectOptions('product', products);
        autoFillCardId();
    });
    document.getElementById('network').addEventListener('change', function() {
        setSelectOptions('subNetwork', subNetOptions(this.value));
        autoFillCardId();
    });
    ['product', 'subNetwork', 'instrument_type'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('change', autoFillCardId);
    });
    document.getElementById('instrument_type').addEventListener('change', toggleCardFields);
    document.getElementById('cardStatus').addEventListener('change', () => { toggleCardStatusDate(); updateCardStatusBadge(); });
    autoFillCardId();
    updateCardStatusBadge();
}

// ---- Auto Card ID  (style: ISSUER-VAR-NET-NNNN, all caps) --------
// Explicit issuer short codes; anything else falls back to an acronym of the
// name's words (Bank of India -> BOI), or the first 4 letters.
// Every issuer code is exactly 3 letters, hand-picked so none collide
// (e.g. IndusInd Bank / Indian Bank both naturally shorten toward "IND").
// Codes below are pulled from CheckKar_Master_Entity_Code_Registry_v1.xlsx
// (Issuer_Master / Network_Master / Variant_Master / Product_Master_Starter).
// Anything that registry doesn't cover falls back to the same mechanical
// shortCode() generation as before — nothing is ever left un-codeable.
const ISSUER_CODE = {
    'HDFC Bank': 'HDFC', 'ICICI Bank': 'ICIC', 'SBI Card': 'SBI1', 'Axis Bank': 'UTIB',
    'Kotak Mahindra Bank': 'KOTA', 'IndusInd Bank': 'INDB', 'IDFC FIRST Bank': 'IDFB',
    'YES BANK': 'YESB', 'RBL Bank': 'RBLB', 'HSBC India': 'HSBC', 'Standard Chartered Bank': 'SCBL',
    'American Express': 'AMEX', 'AU Small Finance Bank': 'AUBL', 'Federal Bank': 'FEDB',
    'Bank of Baroda': 'BARB', 'Punjab National Bank': 'PUNB', 'Canara Bank': 'CNRB',
    'Union Bank of India': 'UBIN', 'Indian Bank': 'IDIB', 'Bank of India': 'BKID',
    'Central Bank of India': 'CBIN', 'UCO Bank': 'UCBA', 'South Indian Bank': 'SIBL',
    'Karnataka Bank': 'KARB', 'Karur Vysya Bank': 'KVBL', 'CSB Bank': 'CSBK',
    'Dhanlaxmi Bank': 'DHBL', 'Jammu & Kashmir Bank': 'JAKA', 'DBS Bank India': 'DBSS'
    // Citi India, SBM Bank: not in the registry — fall back to mechanical below.
};
const NETWORK_CODE = {
    'Visa': 'VIS', 'Mastercard': 'MST', 'RuPay': 'RUP', 'Diners Club': 'DIN',
    'American Express': 'AMX', 'Amex': 'AMX', 'Diners': 'DIN', 'JCB': 'JCB',
    'UnionPay': 'UNP', 'Discover': 'DSC', 'Maestro': 'MAE'
};
// Variant_Master — generic tier code, independent of network (matches our
// subNetwork field far better than the network-locked SubNetwork_Master sheet,
// since the same tier word shows up under every network: "Platinum" on Visa,
// Mastercard and RuPay alike).
const VARIANT_CODE = {
    'Standard': 'STND', 'Gold': 'GOLD', 'Platinum': 'PLAT', 'Signature': 'SIGN',
    'Infinite': 'INFI', 'Classic': 'CLAS', 'Select': 'SELC', 'Premium': 'PREM',
    'Metal': 'METL', 'Metal Private': 'MPRV', 'World': 'WRLD', 'World Elite': 'WELT',
    'Titanium': 'TITN', 'Corporate': 'CORP', 'Business': 'BUSN', 'Commercial': 'COMM',
    'Secured': 'SECU', 'Lifetime Free': 'LIFE', 'Zero Annual Fee': 'ZERO',
    'Co-branded': 'COBR', 'Co-brand': 'COBR', 'Virtual': 'VIRT', 'Physical': 'PHYS',
    'Youth': 'YOUN',
    // Added — real tiers our 9 banks use that the registry's 24-entry starter
    // list doesn't cover yet. Same 4-char convention as the registry's own.
    'Black': 'BLAK', 'Black Metal': 'BLKM', 'Business Gold': 'BGLD', 'Centurion': 'CENT',
    'Corporate Platinum': 'CPLT', 'Credit on UPI': 'CUPI', 'Debit': 'DEBT', 'Diamond': 'DIAM',
    'Gold Card': 'GOLC', 'Gold Charge': 'GLDC', 'Green Card': 'GRCD', 'Infinite Privilege': 'INPR',
    'International': 'INTL', 'Membership Rewards': 'MREW', 'Platinum Charge': 'PLTC',
    'Platinum Plus': 'PLTP', 'Platinum Reserve': 'PLTR', 'Platinum Travel': 'PLTT',
    'Privilege': 'PRIV', 'Purchasing': 'PURC'
};
// Product_Master_Starter — card product codes, issuer-scoped (two banks can
// each have a "Gold" product with unrelated codes). Only the registry's sample
// set is here; anything else falls back to mechanical shortCode(product, 4).
const PRODUCT_CODE = {
    'HDFC Bank': {
        'Infinia': 'INFI', 'Infinia Metal': 'INFM', 'Regalia Gold': 'REGG', 'Millennia': 'MILL',
        'Diners Club Black': 'DCBK', 'Tata Neu Infinity': 'TNUI', 'Tata Neu Plus': 'TNUP', 'Swiggy': 'SWIG'
    },
    'ICICI Bank': {
        'Emeralde': 'EMER', 'Emeralde Private Metal': 'EPMT', 'Sapphiro': 'SAPH',
        'Rubyx': 'RUBX', 'Coral': 'CORL', 'Amazon Pay': 'AMZN'
    },
    'Axis Bank': {
        'Magnus': 'MAGN', 'Magnus Burgundy': 'MAGB', 'Atlas': 'ATLS',
        'Reserve': 'RSRV', 'Airtel': 'AIRT', 'ACE': 'ACEE'
    },
    'SBI Card': {
        'Cashback': 'CBCK', 'Elite': 'ELIT', 'Prime': 'PRIM', 'SimplyCLICK': 'SCLK',
        'SimplySAVE': 'SSAV', 'Aurum': 'AURM', 'BPCL Octane': 'BPOC', 'IRCTC': 'IRCT'
    }
};
const PRODUCT_CODE_OVERRIDE = {
    "811": "8110",
    "Kotak811 Super Money": "811S",
    "AI Inside": "AINS",
    "AI Inside RuPay": "AINS",
    "Air India Platinum": "AIPL",
    "Air Deccan Gold": "AIDG",
    "Air India Signature": "AISI",
    "Ascent Amex": "ASCE",
    "Punjab & Sind Blue": "BLUE",
    "Business Ascent Amex": "BUSA",
    "Business Essential Amex": "BUSE",
    "Business Program": "BUSG",
    "Business Advantage Blue": "BUSL",
    "Business Micro": "BUSO",
    "Business Regalia First": "BUST",
    "Club Vistara IDFC": "CLUV",
    "Club Vistara": "CLUV",
    "Digital RuPay": "DIGI",
    "Equitas Elegance": "ELEG",
    "Central Bank of India ELITE": "CENE",
    "UCO Bank ELITE": "UCOE",
    "Equitas Excite": "EXCI",
    "Freecharge Plus": "FRGX",
    "Gaj Digital RuPay": "GAJD",
    "Central Gold": "CENG",
    "Federal Bank Gold": "FEDG",
    "Punjab & Sind Gold": "PUNG",
    "American Express Green": "GREE",
    "HPCL Coral": "HPCC",
    "HPCL Coral American Express": "HPCC",
    "HPCL Coral Visa Contactless": "HPCC",
    "Indian Navy VARUNAH Plus": "INDX",
    "IndiGo": "INGO",
    "IndiGo IDFC": "INGO",
    "Klick RuPay": "KLIC",
    "Novio": "NOVI",
    "Novio RuPay": "NOVI",
    "Paisabazaar Duet Plus": "PAIX",
    "South Indian Bank Platinum": "SOUP",
    "Plus (Add-on)": "PLUX",
    "Paisabazaar PaisaSave": "PPAI",
    "Paisabazaar PaisaSave RuPay": "PPAI",
    "PRAGATI BGGB": "PRAB",
    "PRAGATI BRKGB": "PRAR",
    "PRAGATI BUPB": "PRAU",
    "Pride Platinum": "PRDP",
    "Pride Signature": "PRDS",
    "Central Bank of India PRIME": "CENP",
    "South Indian Bank Prime": "SPRI",
    "UCO Bank Prime": "UCOP",
    "PRIME NRI Secured": "PRIN",
    "Prosperity Cashback Plus": "PROX",
    "Platinum Maxima Plus": "PTMX",
    "Platinum Plus": "PTPX",
    "Platinum ShopDaily": "PTSD",
    "Platinum ShopSmart": "PTSS",
    "Platinum ValuePlus": "PTVX",
    "Dual Billing Purchase": "PURD",
    "Utility Purchase": "PURU",
    "Nainital Bank RENAISSANCE": "NAIR",
    "Reserve": "RESE",
    "Central Select": "SELE",
    "Shoprite": "SHOR",
    "Federal Bank Silver": "FEDS",
    "Punjab & Sind Silver": "PUNS",
    "Singapore Airlines Visa Platinum": "SINP",
    "PSB SimplySAVE": "PSBS",
    "South Indian Bank SimplySAVE": "SOUS",
    "UCO Bank SimplySAVE": "UCOS",
    "super.money RuPay": "SUPM",
    "Tata Card SELECT": "TATS",
    "Tata Croma": "TCRO",
    "Times Platinum": "TIMP",
    "Tata Neu Plus": "TNUX",
    "Uni": "UNI0",
    "UNI RuPay": "UNI0",
    "UPI RuPay": "UPI0",
    "UPI RuPay Biz": "UPIB",
    "UPI RuPay Mega Saver": "UPIM",
    "Wellness Plus": "WELX",
    "World Max": "WOMA",
    "World Plus": "WOPX",
    "World Safari Plus": "WOSX",
    "ACE": "ACE0",
    "Airtel": "AIRT",
    "Atlas": "ATLS",
    "AURA": "AURA",
    "Burgundy Private - The One": "BURO",
    "Cashback": "CASH",
    "Fibe": "FIBE",
    "Flipkart": "FLIP",
    "Flipkart Super Elite": "FLIE",
    "Freecharge": "FRGE",
    "Google Pay Flex": "GOOF",
    "HORIZON": "HORI",
    "INDIANOIL": "INDL",
    "IndianOil Easy": "INDE",
    "IndianOil Premium": "INDM",
    "IndiGo Premium": "INGP",
    "Kwik": "KWIK",
    "LIC Platinum": "LICP",
    "LIC Signature": "LICE",
    "MAGNUS": "MAGN",
    "Miles & More World Select": "MILW",
    "Miles and More": "MILM",
    "My Zone": "MYZO",
    "MY Zone Easy": "MYZE",
    "Neo": "NEO0",
    "Olympus": "OLYM",
    "Primus": "PRUS",
    "Privilege": "PRGE",
    "Privilege Easy": "PRGY",
    "REWARDS": "REWA",
    "Samsung Infinite": "SAMI",
    "Samsung Signature": "SAMS",
    "Scapia": "SCAP",
    "Select": "SELE",
    "Shoppers Stop": "SHOS",
    "SpiceJet Voyage": "SPIV",
    "SpiceJet Voyage Black": "SPIB",
    "Titanium Smart Traveller": "TITT",
    "VISTARA": "VIST",
    "Vistara Infinite": "VISI",
    "VISTARA SIGNATURE": "VISS",
    "Assam Rifles The SENTINEL": "ASSS",
    "CMA One": "CMAO",
    "CORPORATE": "CORP",
    "EASY": "EASY",
    "EMPOWER": "EMPO",
    "ETERNA": "ETER",
    "Etihad Guest": "ETIG",
    "Etihad Guest Premium": "ETIP",
    "HPCL Energie": "HPCE",
    "ICAI Exclusive": "ICAE",
    "ICSI Diamond": "ICSD",
    "Indian Army YODDHA": "INDY",
    "Indian Coast Guard RAKSHAMAH": "INDR",
    "Indian Navy VARUNAH": "INDV",
    "Indian Navy VARUNAH Premium": "IPRE",
    "IRCTC": "IRCT",
    "Micro Enterprise": "MICE",
    "One": "ONE0",
    "PM SVANidhi": "PSVA",
    "PREMIER": "PREM",
    "PRIME": "PRIM",
    "SELECT": "SELE",
    "Snapdeal": "SNAP",
    "TIARA": "TIAR",
    "Uni GoldX": "UNIG",
    "VIKRAM": "VIKR",
    "6E Rewards Indigo": "6ERE",
    "6E Rewards Indigo XL": "6ERL",
    "AllMiles": "ALLM",
    "Best Price Save Max": "BESM",
    "Best Price Save Smart": "BESS",
    "Bharat CashBack": "BHAC",
    "BizBlack Metal": "BIZM",
    "BizFirst": "BIZF",
    "BizGrow": "BIZG",
    "BizPower": "BIZP",
    "Business Bharat CashBack": "BUSC",
    "Business Freedom": "BUSF",
    "Business Moneyback": "BUSM",
    "Business Platinum": "BUSP",
    "Business Regalia": "BUSR",
    "CSC Small Business MoneyBack": "CSCM",
    "Diners Black": "DIBK",
    "Diners Black Metal Edition": "DIBM",
    "Diners Club Miles": "DCMI",
    "Diners Club Premium": "DCPR",
    "Diners Club Rewardz": "DCRE",
    "Diners Privilege": "DIPR",
    "Doctor's Regalia": "DOCR",
    "Doctors Superia": "DOCS",
    "Easy EMI": "EASE",
    "Flipkart Wholesale": "FLIW",
    "Freedom": "FREE",
    "GIGA Business": "GIGB",
    "H.O.G Diners Club": "HOGD",
    "Harley-Davidson Diners Club": "HARD",
    "Indian Oil": "INDL",
    "Infinia": "INFI",
    "Infinia (Metal Edition)": "INFM",
    "InterMiles Diners Club": "INTD",
    "InterMiles Platinum": "INTP",
    "InterMiles Signature": "INTS",
    "Marriott Bonvoy": "MARB",
    "Millennia": "MILL",
    "MoneyBack": "MONE",
    "MoneyBack+": "MONX",
    "Paytm": "PAYT",
    "Paytm Business": "PAYU",
    "Paytm Digital": "PAYD",
    "Paytm Select": "PAYS",
    "Paytm Select Business": "PAYB",
    "Pharmeasy": "PHAR",
    "PhonePe Ultimo": "PHOU",
    "PhonePe Uno": "PHON",
    "Pine Labs": "PINL",
    "Pine Labs Pro": "PINP",
    "PIXEL Go": "PIXG",
    "PIXEL Play": "PIXP",
    "Platinum Edge": "PTED",
    "Regalia": "REGA",
    "Regalia Activ": "REGV",
    "Regalia First": "REGF",
    "Regalia Gold": "REGG",
    "Retailio": "RETA",
    "Shoppers Stop Black": "SHOB",
    "Small Business Moneyback": "SMAM",
    "Solitaire": "SOLI",
    "Superia": "SUPE",
    "Swiggy": "SWIG",
    "Swiggy BLCK": "SWBK",
    "Swiggy Ornge": "SWOR",
    "Tata Neu Infinity": "TNUI",
    "Teacher's Platinum": "TEAP",
    "Times Card Credit Platinum": "TIMP",
    "Times Titanium": "TIMT",
    "Accelero": "ACCE",
    "Adani One Platinum": "ADAP",
    "Adani One Signature": "ADAS",
    "Airtel Gold": "AIRG",
    "Airtel Silver": "AIRS",
    "Alumni": "ALUM",
    "Amazon Pay": "AMAZ",
    "Amway": "AMWA",
    "Big Bazaar Gold": "BIGG",
    "Big Bazaar Shakti": "BIGS",
    "Big Bazaar Silver": "BIGR",
    "British Airways Classic": "BRIC",
    "British Airways Premium": "BRIP",
    "Business Advantage Black": "BUSB",
    "Carbon": "CARB",
    "CESC Co-Branded": "CESB",
    "Chennai Super Kings": "CHEK",
    "Classic Business": "CLAB",
    "Coral": "CORL",
    "Coral against FD": "CORF",
    "Corporate Gold": "CORG",
    "Corporate Platinum": "CORM",
    "CTA": "CTA0",
    "Diamant": "DIAM",
    "Diamant World": "DIAW",
    "Emeralde": "EMER",
    "Emeralde Private": "EMEP",
    "Emeralde Private Metal": "EMEM",
    "Emirates Skywards Emeralde": "EMIE",
    "Emirates Skywards Rubyx": "EMIR",
    "Emirates Skywards Sapphiro": "EMIS",
    "Expressions": "EXPR",
    "Ferrari Platinum": "FERP",
    "Ferrari Signature": "FERS",
    "Future Gold": "FUTG",
    "Future Silver": "FUTS",
    "Gitanjali Jewellery": "GITJ",
    "Gold Business": "GOLB",
    "HelpAge India Affinity": "HELA",
    "HPCL Gold": "HPCG",
    "HPCL Platinum": "HPCP",
    "HPCL Silver": "HPCS",
    "HPCL Super Saver": "HPCR",
    "Indiatimes": "INDI",
    "Instant Platinum": "INSP",
    "InterMiles Coral": "INTC",
    "InterMiles Rubyx": "INTR",
    "InterMiles Sapphiro": "INTO",
    "Jet Airways Business Advantage": "JETA",
    "Kingfisher Airlines Platinum": "KINP",
    "Kingfisher Airlines Titanium": "KINT",
    "Kingfisher Airlines World": "KINW",
    "LEADTHENEW Coral": "LEAC",
    "MakeMyTrip": "MAKE",
    "MakeMyTrip Platinum": "MAKP",
    "MakeMyTrip Signature": "MAKS",
    "Manchester United Platinum": "MANP",
    "Manchester United Signature": "MANS",
    "Megamart": "MEGA",
    "Mine Credit Card by": "MINB",
    "NRI Coral": "NRIC",
    "NRI Sapphiro": "NRIS",
    "Orchid on Ecotel": "ORCE",
    "Parakram": "PARA",
    "Parakram Select": "PARS",
    "Platinum Business": "PTBU",
    "Platinum Chip": "PTCI",
    "Platinum Identity": "PTID",
    "Preferred Gold": "PREG",
    "Preferred Silver": "PRES",
    "PRU Life": "PRUL",
    "Purchase": "PURC",
    "Rubyx": "RUBX",
    "Rubyx against FD": "RUBF",
    "Sapphiro": "SAPH",
    "Sarovar Hotels": "SARH",
    "Signature": "SIGN",
    "Times Black": "TIMB",
    "Titanium": "TITA",
    "Toyota Co-Branded": "TOYB",
    "Unifare": "UNIF",
    "Unifare Bangalore Metro": "UNIB",
    "Unifare Mumbai Metro": "UNIM",
    "XBOX360": "XBOX",
    "Ashva": "ASHV",
    "Business": "BUSI",
    "Business Max": "BMAX",
    "Business Multiplier": "BMUL",
    "Classic": "CLAS",
    "Corporate": "CORP",
    "Diamond Reserve": "DIAR",
    "EA₹N": "EARN",
    "Fastag": "FAST",
    "Gaj": "GAJ0",
    "Hello Cashback": "HELC",
    "LIC Classic": "LICC",
    "LIC Select": "LICS",
    "Mayura": "MAYU",
    "Power": "POWE",
    "Power+": "POWX",
    "Private": "PRIV",
    "Quantum": "QUAN",
    "SWYP": "SWYP",
    "Wealth": "WEAL",
    "WOW!": "WOWX",
    "WOW! Black": "WOWB",
    "811 Dream Different": "811D",
    "Air": "AIR0",
    "Air+": "AIRX",
    "Air+ Prime": "AIRP",
    "Amazon Pay Business": "AMAB",
    "Biz": "BIZ0",
    "Biz Edge": "BIZE",
    "Cashback+": "CASX",
    "Cashback+ Prime": "CASP",
    "Corporate Wealth Signature": "CORS",
    "IndianOil": "INDL",
    "IndiGo XL": "INGL",
    "Infinite": "INFE",
    "League Platinum": "LEAP",
    "Mojo Platinum": "MOJP",
    "NRI Royale Signature": "NRIR",
    "Privy League Signature": "PRIS",
    "PVR": "PVR0",
    "PVR Gold": "PVRG",
    "PVR INOX": "PVRI",
    "PVR Platinum": "PVRP",
    "Royale Signature": "ROYS",
    "Solitaire Business": "SOLB",
    "Urbane Gold": "URBG",
    "White": "WHIT",
    "White Reserve": "WHIR",
    "Zen": "ZEN0",
    "Apex": "APEX",
    "Aspire Banking": "ASPB",
    "Bankbazaar SaveMax": "BANS",
    "Bankbazaar SaveMax Pro": "BANP",
    "Binge": "BING",
    "Blockbuster": "BLOC",
    "Cookies": "COOK",
    "DMI Finance": "DMIF",
    "EasySaver": "EASR",
    "Fun+": "FUNX",
    "Icon": "ICON",
    "iGlobe": "IGLO",
    "IndianOil XTRA": "IXTR",
    "Insignia Preferred Banking": "INSB",
    "Jalsa": "JALS",
    "Lumière": "LUMI",
    "MoCash": "MOCA",
    "MoneyTap": "MONP",
    "MoneyTap Black": "MONB",
    "Monthly Treats": "MONT",
    "Movies and More": "MOVM",
    "MyFirst": "MYFI",
    "Nova": "NOVA",
    "Paisabazaar Duet": "PAID",
    "Patanjali Swarn": "PATS",
    "Patanjali Vishisht": "PATV",
    "Platinum Advantage": "PTAD",
    "Platinum Bonus": "PTBO",
    "Platinum Choice": "PTCH",
    "Platinum Classic": "PTCL",
    "Platinum Delight": "PTDE",
    "Platinum LifeEasy": "PTLE",
    "Platinum Max": "PTMA",
    "Platinum Maxima": "PTMI",
    "Platinum Prime": "PTPR",
    "Platinum Shopgain": "PTSG",
    "Platinum TravelEasy": "PTTE",
    "Play": "PLAY",
    "Popcorn": "POPC",
    "QuickPay": "QUIC",
    "SalarySe UP": "SALU",
    "Shoppers Stop Gold": "SHOG",
    "Shoppers Stop Platinum": "SHOP",
    "Signature Banking": "SIGB",
    "Titanium Delight": "TITD",
    "TVS Credit": "TVSC",
    "TVS Credit Gold": "TVSG",
    "World Prime": "WOPR",
    "World Safari": "WOSA",
    "World Safari Lite": "WOSL",
    "AURUM": "AURM",
    "Club Vistara PRIME": "CLUP",
    "Delhi Metro": "DELM",
    "ELITE": "ELIT",
    "ELITE Advantage": "ELIA",
    "Etihad Guest Premier": "ETIR",
    "Fabindia": "FABI",
    "Fabindia SELECT": "FABS",
    "FBB Styleup": "FBBS",
    "MILES": "MILE",
    "MILES ELITE": "MILI",
    "MILES PRIME": "MILP",
    "OLA Money": "OLAM",
    "PRIME Advantage": "PRIA",
    "PRIME Pro": "PRIP",
    "PULSE": "PULS",
    "Reliance": "RELI",
    "Reliance PRIME": "RELP",
    "Shaurya": "SHAU",
    "Shaurya Select": "SHAS",
    "SimplyCLICK": "SCLK",
    "SimplyCLICK Advantage": "SCLA",
    "SimplySAVE": "SSAV",
    "SimplySAVE Advantage": "SSAA",
    "SimplySAVE Merchant": "SSAM",
    "SimplySAVE UPI": "SSAU",
    "Tata": "TATA",
    "Tata Croma Card SELECT": "TCRS",
    "Tata Star": "TSTA",
    "Tata Star Card SELECT": "TSTS",
    "Titan": "TITN",
    "Unnati": "UNNA",
    "Vyapaar Unnati": "VYAU",
    "Yatra": "YATR",
    "Anq Phi": "ANQP",
    "Build Your Own Card (BYOC)": "BYOC",
    "ELITE+": "ELIX",
    "EMI": "EMI0",
    "Essence": "ESSE",
    "FinBooster": "FINB",
    "First Business": "FIRB",
    "First Preferred": "FIRP",
    "FREO": "FREO",
    "POP-CLUB": "PCLU",
    "Private Credit Card for NRI": "PRIV",
    "Private Prime": "PRPR",
    "Prosperity Business": "PROB",
    "Prosperity Cashback": "PROC",
    "Prosperity Rewards": "PROR",
    "RESERV": "RESE",
    "RESERV Credit Card for NRI": "RESE",
    "RuPay": "RUPA",
    "SELECT Credit Card for NRI": "SELE",
    "Wellness": "WELL",
    "Zagg": "ZAGG"
};
const issuerCode = (v) => {
    if (!v) return '';
    if (ISSUER_CODE[v]) return ISSUER_CODE[v];
    const ac = v.replace(/&/g, ' ').split(/\s+/).filter(Boolean).map(w => w[0]).join('').toUpperCase();
    return (ac.length >= 2 ? ac : v.replace(/[^A-Za-z0-9]/g, '').toUpperCase()).slice(0, 4);
};
const shortCode = (v, n = 3) => String(v || '').replace(/[^A-Za-z0-9]/g, '').slice(0, n).toUpperCase();
const networkCode = (v) => NETWORK_CODE[v] || shortCode(v, 3);
const variantCode = (v) => VARIANT_CODE[v] || shortCode(v, 3);
// Smarter fallback than a blind first-4-letters substring, which collapses any
// product family sharing a first word ("BOBCARD Eterna" / "BOBCARD Premier" /
// "BOBCARD Select" all -> "BOBC"). The LAST word is usually the actual
// distinguishing part of a "<Brand> <Variant>" name, so lead with that instead:
// "BOBCARD Eterna" -> ETER, "BOBCARD Premier" -> PREM, "BOBCARD Select" -> SELE.
// Pads from earlier words only if the last word alone is under 4 letters.
// Generic trailing filler ("... Credit Card") is skipped first, since it's
// not distinguishing at all — without this, every "<X> Credit Card" product
// collapses onto the same "CARD" code and the dedup guard just numbers them
// CARD/CAR2/CAR3.../CAR15, which is meaningless.
const PRODUCT_CODE_STOPWORDS = new Set(['CARD', 'CARDS', 'CREDIT']);
const productFallbackCode = (v) => {
    let words = String(v || '').split(/[^A-Za-z0-9]+/).filter(Boolean);
    while (words.length > 1 && PRODUCT_CODE_STOPWORDS.has(words[words.length - 1].toUpperCase())) words = words.slice(0, -1);
    if (!words.length) return '';
    // Exactly 2 words: use both (2 letters each) instead of just the last
    // word — "Paytm Business" -> PABU, "GIGA Business" -> GIBU. Using only
    // the last word would collapse both onto the same generic "BUSI".
    if (words.length === 2) {
        const code = (words[0].toUpperCase().slice(0, 2) + words[1].toUpperCase().slice(0, 2)).replace(/[^A-Z0-9]/g, '');
        if (code.length === 4) return code;
    }
    let code = words[words.length - 1].toUpperCase().slice(0, 4);
    for (let i = words.length - 2; code.length < 4 && i >= 0; i--) code += words[i].toUpperCase();
    return code.replace(/[^A-Z0-9]/g, '').slice(0, 4) || shortCode(v, 4);
};
const productCode = (issuer, product) => PRODUCT_CODE_OVERRIDE[product] || (PRODUCT_CODE[issuer] && PRODUCT_CODE[issuer][product]) || productFallbackCode(product);

// Belt-and-suspenders on top of productFallbackCode: within one import batch,
// if two DIFFERENT product names would still land on the same issuer+network+
// productCode, bump the code's last character until it's free. `seen` is a
// plain object the caller keeps for the whole batch — {issuer|network|code: product}.
function dedupeProductCode(seen, issuer, network, product, code) {
    const scope = `${issuer}|${network}`.toLowerCase();
    let c = code, n = 2;
    while (seen[`${scope}|${c}`] && seen[`${scope}|${c}`] !== product) {
        c = code.slice(0, 3) + n;
        n++;
    }
    seen[`${scope}|${c}`] = product;
    return c;
}

// ISSUER-NETWORK-PRODUCT-VARIANT, minus the running number — matches the
// CheckKar Master Entity Code Registry's Composite_ID_Examples field order.
// e.g. HDFC Bank + Visa + Infinia + Platinum -> HDFC-VIS-INFI-PLAT
function cardIdPrefix() {
    const g = id => (document.getElementById(id) || {}).value || '';
    const issuer = g('issuer'), product = g('product');
    const parts = [issuerCode(issuer), productCode(issuer, product), networkCode(g('network')), variantCode(g('subNetwork'))].filter(Boolean);
    return parts.length ? parts.join('-') : 'CARD';
}

// Highest NNN already used for this prefix, in cards + wb_card_details.
async function nextCardSeq(prefix) {
    let max = 0;
    try {
        if (window.RGDB && RGDB.configured) {
            const rowsA = await RGDB.fetchWhere('cards', 'card_id', prefix + '-%');
            const rowsB = await RGDB.fetchWhere('wb_card_details', 'card_id', prefix + '-%');
            [...rowsA, ...rowsB].forEach(r => {
                const m = String(r.card_id || '').match(/-(\d+)$/);
                if (m) max = Math.max(max, parseInt(m[1], 10));
            });
        }
    } catch { /* offline -> start at 1 */ }
    return max + 1;
}

// Fill #product_id. Skips if the user retrieved an existing card (data-auto="0"); `force` overrides.
async function autoFillCardId(force) {
    const el = document.getElementById('product_id');
    if (!el) return;
    if (!force && el.dataset.auto !== '1') return;
    el.value = 'generating…';
    const prefix = cardIdPrefix();
    const seq = String(await nextCardSeq(prefix)).padStart(3, '0');
    el.value = `${prefix}-${seq}`;
    el.dataset.auto = '1';
}

// What a real generated Card ID looks like: ISSUER-NETWORK-SUBNET-VARIANT-NNN.
// A raw temp ID from a sheet (just "151", or an old-style long descriptive id
// typed by an analyst) never matches this — used right before Save to catch
// un-generated IDs before they reach the database.
const GENERATED_CARD_ID_RE = /^[A-Za-z0-9]+-[A-Za-z0-9]+-[A-Za-z0-9]+-[A-Za-z0-9]+-\d{3}$/;
// Returns the distinct bad (non-generated) id values found in `rows` under `idKey`.
function findUngeneratedCardIds(rows, idKey) {
    const bad = new Set();
    (rows || []).forEach(r => {
        const v = String((r && r[idKey]) || '').trim();
        if (v && !GENERATED_CARD_ID_RE.test(v)) bad.add(v);
    });
    return [...bad];
}
// Shows a blocking confirm if any row's card id isn't one we generated.
// Returns true to proceed, false to abort the save.
function confirmGeneratedCardIds(bad) {
    if (!bad.length) return true;
    const sample = bad.slice(0, 8).join(', ') + (bad.length > 8 ? `, +${bad.length - 8} more` : '');
    return confirm(
        `${bad.length} row(s) have a Card ID that doesn't look auto-generated (e.g. ${sample}).\n\n` +
        `This usually means the file was uploaded straight to this page instead of through ` +
        `"Import From Excel" (which generates real Card IDs and links every sheet to them).\n\n` +
        `Save anyway?`
    );
}
function regenerateCardId() { autoFillCardId(true); }

function updateCardStatusBadge() {
    const b = document.getElementById('cardStatusBadge');
    if (!b) return;
    const s = (document.getElementById('cardStatus') || {}).value || '';
    const map = {
        Active:           ['bg-success', 'ACTIVE'],
        Functional:       ['bg-success', 'FUNCTIONAL'],
        'Coming Soon':    ['bg-primary', 'COMING SOON'],
        Expired:          ['bg-warning text-dark', 'EXPIRED'],
        Draft:            ['bg-secondary', 'DRAFT'],
        Discontinued:     ['bg-secondary', 'DISCONTINUED'],
    };
    const [cls, txt] = map[s] || ['bg-light text-dark border', 'No status'];
    b.className = 'badge mt-1 ' + cls;
    b.style.fontSize = '.62rem';
    b.textContent = txt;
}

function toggleCardStatusDate() {
    const status = document.getElementById('cardStatus').value;
    const dateWrapper = document.getElementById('cardStatusDateWrapper');
    if (status === 'Coming Soon' || status === 'Expired' || status === 'Discontinued') {
        dateWrapper.style.display = '';
    } else {
        dateWrapper.style.display = 'none';
        document.getElementById('cardStatusDate').value = '';
    }
}

function toggleFeesBlock() {
    const checkbox = document.getElementById('benefit_fees');
    const feeBlock = document.getElementById('feeBlockContainer');
    if (!checkbox || !feeBlock) return;
    if (checkbox.checked) {
        feeBlock.classList.remove('benefit-hidden');
        feeBlock.querySelectorAll('input, select').forEach(el => el.disabled = false);
    } else {
        feeBlock.classList.add('benefit-hidden');
        feeBlock.querySelectorAll('input, select').forEach(el => el.disabled = true);
    }
}

function toggleBenefitTable(checkbox, container) {
    if (container.id === 'benefit_feeWaiver_details' && document.getElementById('fee_joining_type').value === 'LTF') {
        container.style.display = 'none';
        container.querySelectorAll('input, select').forEach(inp => inp.disabled = true);
        return;
    }
    if (checkbox.checked) {
        container.style.display = '';
        container.querySelectorAll('input, select').forEach(inp => inp.disabled = false);
    } else {
        container.style.display = 'none';
        container.querySelectorAll('input, select').forEach(inp => inp.disabled = true);
    }
}

function attachBenefitListeners() {
    const benefits = [
        { id: 'benefit_concierge', detailsId: 'benefit_concierge_details' },
        { id: 'benefit_dining', detailsId: 'benefit_dining_details' },
        { id: 'benefit_golf', detailsId: 'benefit_golf_details' },
        { id: 'benefit_movie', detailsId: 'benefit_movie_details' },
        { id: 'benefit_spa', detailsId: 'benefit_spa_details' },
        { id: 'benefit_feeWaiver', detailsId: 'benefit_feeWaiver_details' },
        { id: 'benefit_fuel', detailsId: 'benefit_fuel_details' },
        { id: 'benefit_lounge', detailsId: 'benefit_lounge_details' },
        { id: 'benefit_milestone', detailsId: 'benefit_milestone_details' },
        { id: 'benefit_welcome', detailsId: 'benefit_welcome_details' },
        { id: 'benefit_insurance', detailsId: 'benefit_insurance_details' },
        { id: 'benefit_partnerProgram', detailsId: 'benefit_partnerProgram_details' }
    ];
    benefits.forEach(b => {
        const checkbox = document.getElementById(b.id);
        const details = document.getElementById(b.detailsId);
        if (checkbox && details) {
            toggleBenefitTable(checkbox, details);
            checkbox.addEventListener('change', function() {
                toggleBenefitTable(checkbox, details);
            });
        }
    });
    const feesCheckbox = document.getElementById('benefit_fees');
    if (feesCheckbox) {
        toggleFeesBlock();
        feesCheckbox.addEventListener('change', toggleFeesBlock);
    }
    mountWizardBenefitSpecPanels();
}

// Every benefit checkbox in the wizard -> a spec-driven detail panel (spec §8).
// Checkboxes that already had a hand-coded panel get the spec fields as an extra
// "Full detail (spec §8)" block; the ones that opened nothing now open this.
const WIZARD_BENEFIT_SPEC_MAP = {
    benefit_concierge: 'Concierge',
    benefit_dining: 'Dining',
    benefit_golf: 'Golf',
    benefit_movie: 'Movie',
    benefit_spa: 'SPA / Wellness',
    benefit_insurance: 'Insurance / Protection',
    benefit_welcome: 'Welcome',
    benefit_feeWaiver: 'Fee Waiver',
    benefit_fuel: 'Fuel',
    benefit_lounge: 'Lounge',
    benefit_milestone: 'Milestone',
    benefit_partnerProgram: 'Partner & Transfer',
    // §8 benefit types that had no wizard checkbox — added to #extraBenefitChecks.
    benefit_rewardPoints: 'Reward Points',
    benefit_renewalBenefit: 'Renewal Benefit',
    benefit_travelInsurance: 'Travel Insurance',
    benefit_travel: 'Travel',
    benefit_hotel: 'Hotel',
    benefit_airline: 'Airline',
    benefit_airportTransfer: 'Airport Transfer',
    benefit_shopping: 'Shopping',
    benefit_ott: 'OTT / Subscription',
    benefit_purchaseProtection: 'Purchase Protection',
    benefit_personalAccident: 'Personal Accident',
    benefit_roadsideAssistance: 'Roadside Assistance',
    benefit_statusBenefits: 'Status Benefits'
};

// Full wizard benefit checklist, grouped. Every §8 benefit + the card-feature
// flags. Checkbox ids are unchanged so the hand-coded detail panels and the
// save mapping keep working.
const WIZARD_BENEFIT_GROUPS = [
    { title: 'Travel & Lounge', items: [
        ['benefit_lounge', 'Lounge Access'],
        ['benefit_airportTransfer', 'Airport Transfer'],
        ['benefit_travel', 'Travel Benefits'],
        ['benefit_hotel', 'Hotel Benefits'],
        ['benefit_airline', 'Airline Benefits'],
        ['benefit_forex', 'Forex / International'],
    ]},
    { title: 'Rewards & Spend', items: [
        ['benefit_rewardPoints', 'Reward Points'],
        ['benefit_milestone', 'Milestone Bonus'],
        ['benefit_welcome', 'Welcome Benefits / Bonus'],
        ['benefit_renewalBenefit', 'Renewal Benefit'],
        ['benefit_feeWaiver', 'Fee Waiver'],
        ['benefit_partnerProgram', 'Partner Program (Transfer)'],
        ['benefit_fuel', 'Fuel Surcharge Waiver'],
    ]},
    { title: 'Lifestyle', items: [
        ['benefit_dining', 'Dining Discounts'],
        ['benefit_golf', 'Golf Benefits'],
        ['benefit_movie', 'Movie BOGO'],
        ['benefit_spa', 'Spa / Wellness'],
        ['benefit_concierge', 'Concierge Service'],
        ['benefit_shopping', 'Shopping / Merchant Offers'],
        ['benefit_ott', 'OTT / Subscription'],
    ]},
    { title: 'Protection & Insurance', items: [
        ['benefit_insurance', 'Insurance Benefits'],
        ['benefit_travelInsurance', 'Travel Insurance'],
        ['benefit_purchaseProtection', 'Purchase Protection'],
        ['benefit_personalAccident', 'Personal Accident'],
        ['benefit_roadsideAssistance', 'Roadside Assistance'],
    ]},
    { title: 'Card Features', items: [
        ['benefit_ltf', 'LTF (Lifetime Free)'],
        ['benefit_statusBenefits', 'Status Benefits'],
        ['benefit_upiSupported', 'UPI Supported'],
        ['benefit_contactless', 'Contactless'],
        ['benefit_tokenEnabled', 'Token Enabled'],
        ['benefit_fees', 'Fees'],
    ]},
];

const allWizardBenefitIds = () => WIZARD_BENEFIT_GROUPS.flatMap(g => g.items.map(i => i[0]));

function renderBenefitChecklist(data) {
    const b = (data && data.benefits) || {};
    const camel = (id) => id.replace('benefit_', '');
    return `<div class="row g-3">` + WIZARD_BENEFIT_GROUPS.map(g => `
        <div class="col-md-4 col-sm-6">
            <div class="fw-bold text-secondary text-uppercase mb-1" style="font-size:0.62rem; letter-spacing:0.5px;">${g.title}</div>
            ${g.items.map(([id, label]) => createCheckbox(id, label, b[camel(id)])).join('')}
        </div>`).join('') + `</div>`;
}

// §8 has no detail table for these — small controlled panel so the checkbox still
// opens usable inputs.
const WIZARD_BENEFIT_MINI_SPEC = {
    benefit_fees: { label: 'Fees', fields: [['fee_type', 'select', 'fee_type'], 'fee_amount', 'fee_frequency', 'exclusions', 'source_id'] },
    benefit_contactless: { label: 'Contactless', fields: [['available', 'bool'], ['network', 'select', 'network'], 'per_txn_limit', 'notes', 'source_id'] },
    benefit_tokenEnabled: { label: 'Token Enabled', fields: [['available', 'bool'], ['supported_networks', 'multi', 'network'], 'token_provider', 'notes', 'source_id'] },
    benefit_partnerProgram: { label: 'Partner & Transfer', fields: [
        ['redemption_mode', 'select', 'partner_redemption_mode'],
        'partner_name',
        'conversion_ratio',
        'minimum_transfer', 'transfer_increment', 'transfer_fee', 'transfer_time', 'notes'
    ] },
    benefit_upiSupported: { label: 'UPI', fields: ['notes'] },
    benefit_ltf: { label: 'LTF (Lifetime Free)', fields: ['notes'] },
    benefit_forex: { label: 'Forex / International', fields: ['forex_ccy_markup', 'conversion_charge'] }
};

// One detail box per benefit. If the benefit already has a hand-coded panel
// (benefit_<x>_details), the spec §8 fields are appended INSIDE it — so a click
// opens a single box. Benefits with no hand-coded panel get one standalone box
// in #benefitSpecHost, toggled by the checkbox.
function mountWizardBenefitSpecPanels() {
    const host = document.getElementById('benefitSpecHost');
    if (!host || !window.BENEFIT_DETAIL_SPEC) return;
    host.innerHTML = '';

    const keys = [...new Set([...Object.keys(WIZARD_BENEFIT_SPEC_MAP), ...Object.keys(WIZARD_BENEFIT_MINI_SPEC)])];

    // Benefits whose existing box isn't named <id>_details.
    const PANEL_ALIAS = { benefit_fees: 'feeBlockContainer' };

    keys.forEach(cbId => {
        const cb = document.getElementById(cbId);
        if (!cb) return;
        const def = (WIZARD_BENEFIT_SPEC_MAP[cbId] && window.BENEFIT_DETAIL_SPEC[WIZARD_BENEFIT_SPEC_MAP[cbId]])
            || WIZARD_BENEFIT_MINI_SPEC[cbId];
        if (!def) return;

        const fieldsHtml = def.fields.map(f => benefitFieldControl(f)
            .replace('data-bfield=', `data-wspec="${cbId}" data-bfield=`)).join('');

        const existing = document.getElementById(cbId + '_details')
            || (PANEL_ALIAS[cbId] && document.getElementById(PANEL_ALIAS[cbId]));
        if (existing) {
            // merge into the existing box — no second box, no extra listener
            if (!existing.querySelector('.wspec-extra')) {
                existing.insertAdjacentHTML('beforeend', `
                    <div class="wspec-extra mt-2 pt-2 border-top">
                        <div class="fw-bold text-primary mb-1" style="font-size:0.7rem; text-transform:uppercase; letter-spacing:0.4px;">Additional details</div>
                        <div class="row g-1">${fieldsHtml}</div>
                    </div>`);
            }
        } else {
            const panelId = 'wspec_' + cbId;
            host.insertAdjacentHTML('beforeend', `
                <div id="${panelId}" class="p-2 bg-light rounded border mb-2" style="display:none;">
                    <div class="fw-bold text-primary mb-1" style="font-size:0.7rem; text-transform:uppercase; letter-spacing:0.4px;">${def.label} details</div>
                    <div class="row g-1">${fieldsHtml}</div>
                </div>`);
            const panel = document.getElementById(panelId);
            const sync = () => { panel.style.display = cb.checked ? '' : 'none'; };
            sync();
            cb.addEventListener('change', sync);
        }
    });
}

// Values from every wizard spec field, grouped by benefit checkbox id.
function collectWizardBenefitSpec() {
    const out = {};
    document.querySelectorAll('[data-wspec][data-bfield]').forEach(el => {
        const g = el.dataset.wspec;
        let v = el.multiple ? [...el.selectedOptions].map(o => o.value) : el.value;
        if (v === '' || (Array.isArray(v) && !v.length)) return;
        (out[g] = out[g] || {})[el.dataset.bfield] = v;
    });
    return out;
}

function populateDropdown(id, options) {
    const el = document.getElementById(id);
    if(!el) return;
    el.innerHTML = '<option value=""></option>' + sortOptions(options).map(o => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('');
}

function attachAllListeners() {
    attachCardListeners();
    attachBenefitListeners();
    attachIndianNumberFormatting();
    toggleJoiningFee();
    renderOfferTable();
    initBillDateChoices([]);
    initSearchableSelect('issuer', 'Search Issuer/Bank...');
    initSearchableSelect('product', 'Search Variant...');
    initSearchableSelect('network', 'Search Network...');
    initSearchableSelect('subNetwork', 'Search Sub Network...');
    initSearchableSelect('issuerCountry', 'Search Country...');
    initSearchableSelect('cardStatus', 'Select Status...');
    toggleCardFields();
    toggleFeesBlock();
    toggleCardStatusDate();
    enableOtherOnSelects(document.getElementById('formPanel') || document);
    if (offers.length > 0) {
        document.getElementById('offerTableContainer').style.display = 'block';
    }

    document.querySelectorAll('.form-floating select').forEach(sel => {
        sel.addEventListener('change', function() {
            this.closest('.form-floating').classList.toggle('filled', this.value !== '');
        });
        if (sel.value !== '') {
            sel.closest('.form-floating').classList.add('filled');
        }
    });
}

// ================================================================
// 9. OFFER ROW ENGINE
// ================================================================

// "Add Offer" -> pick one or more reward types, then open only those offer forms.
const OFFER_TYPE_GROUPS = {
    'Currency returned (₹)': ['Cashback', 'Instant Discount', 'Variable Discount', 'Voucher'],
    'Points / units (non-currency)': ['Reward Points', 'Air Miles', 'Hotel Points', 'Coins'],
};

function openOfferTypeModal() {
    let el = document.getElementById('offerTypeModal');
    if (!el) {
        el = document.createElement('div');
        el.id = 'offerTypeModal';
        el.className = 'custom-modal-overlay';
        document.body.appendChild(el);
    }
    const groups = Object.entries(OFFER_TYPE_GROUPS).map(([title, types]) => `
        <div class="mb-2">
            <div class="fw-bold text-secondary text-uppercase mb-1" style="font-size:0.62rem; letter-spacing:0.5px;">${title}</div>
            ${types.map(t => createCheckbox('otm_' + t.replace(/\W+/g, '_'), t, false)
                .replace('type="checkbox"', `type="radio" name="offerRewardType" value="${escapeHtml(t)}"`)).join('')}
        </div>`).join('');
    el.innerHTML = `
        <div class="custom-modal-box">
            <h6 class="fw-bold text-primary mb-2"><i class="fas fa-tags me-2"></i>Choose reward type</h6>
            <div id="offerTypeChecks">${groups}</div>
            <div class="d-flex justify-content-end gap-2 mt-3">
                <button type="button" class="btn btn-outline-secondary btn-sm" onclick="closeOfferTypeModal()">Cancel</button>
                <button type="button" class="btn btn-primary btn-sm" onclick="confirmOfferTypes()"><i class="fas fa-plus me-1"></i>Add offer form</button>
            </div>
        </div>`;
    el.style.display = 'flex';
}
function closeOfferTypeModal() {
    const el = document.getElementById('offerTypeModal');
    if (el) el.style.display = 'none';
}
function confirmOfferTypes() {
    const picked = (document.querySelector('#offerTypeChecks input[name="offerRewardType"]:checked') || {}).value;
    if (!picked) { alert('Pick a reward type.'); return; }
    closeOfferTypeModal();
    addOfferRow({
        rewardTypes: [picked], category: '', subCategory: '', paymentScopeType: '',
        paymentScopeValue: [], merchant: [], rewardFields: {}, platform: ''
    });
}

const OFFER_ROW_DEFAULTS = {
    category: '', subCategory: '', merchant: [], mcc: '', rewardType: '', frequency: '',
    status: '', days: '', instancePeriod: '', person: '', minTx: '', maxTx: '', maxBenefit: '',
    startDate: '', endDate: '', weblink: '', paymentScopeType: '', paymentScopeValue: [],
    rpExpiry: '', rewardCap: '', couponCode: '', platform: '', customPlatform: '', rewardFields: {}
};

function addOfferRow(data = null) {
    if (data) data = { ...OFFER_ROW_DEFAULTS, ...data };   // no "undefined" placeholders
    const container = document.getElementById('offersContainer');
    const index = document.querySelectorAll('.offer-row').length;
    const isEdit = !!(data && (data.id || data.offerId));
    const row = document.createElement('div');
    row.className = 'offer-row';
    row.dataset.index = index;
    // one or more reward types (from the Add-Offer picker or a saved "A, B" string)
    let rewardTypes = [];
    if (data && Array.isArray(data.rewardTypes) && data.rewardTypes.length) rewardTypes = data.rewardTypes.slice();
    else if (data && data.rewardType) rewardTypes = String(data.rewardType).split(/\s*,\s*/).filter(Boolean);
    if (rewardTypes.length) row.dataset.rewardTypes = rewardTypes.join(',');
    const multiReward = rewardTypes.length > 1;
    let html = `
    <div class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
        <div class="d-flex align-items-center gap-2 flex-wrap">
            <h6 class="fw-bold text-success m-0">${isEdit ? 'Edit' : 'New'} Offer #${index + 1}</h6>
            <span class="badge bg-success text-white" style="font-size:0.7rem;">
                ${rewardTypes.length > 1 ? 'Reward types' : 'Reward type'}: ${rewardTypes.join(' + ') || '—'}
            </span>
            <input type="hidden" id="offer_${index}_rewardType" value="${rewardTypes.join(', ')}">
        </div>
        <button class="btn btn-outline-danger btn-sm" onclick="removeOfferRow(${index})"><i class="fas fa-trash"></i></button>
    </div>

    <div class="offer-sec">
        <div class="offer-sec-h">Applies to</div>
        <div class="row g-2">
            <div class="col-md-3">${createSelectField(`offer_${index}_category`, 'Category', ['ALL', ...Object.keys(CATEGORY_HIERARCHY)], data ? data.category : '', `onOfferCategoryChange(${index})`)}</div>
            <div class="col-md-3">${createSelectField(`offer_${index}_subCategory`, 'Sub Category', [])}</div>
            <div class="col-md-3" id="offer_${index}_scopeTypeWrap">${createSelectField(`payment_scope_${index}`, 'Apply Rule By', ['Category','Payment Mode','Location','Merchant'], data ? data.paymentScopeType : '')}</div>
            <div class="col-md-3" id="offer_${index}_scopeValWrap">
                <div class="form-floating"><select id="scope_value_${index}" class="form-select form-select-sm" multiple></select><label>Apply Value</label></div>
            </div>
            <div class="col-md-6">
                <div class="form-floating">
                    <input type="text" id="offer_${index}_mcc" class="form-control form-control-sm" placeholder="e.g. 5411, 5812" value="${escapeHtml(data ? (data.mcc || '') : '')}" onblur="validateMcc(this)">
                    <label for="offer_${index}_mcc">MCC Code(s) — optional</label>
                </div>
            </div>
            <div class="col-md-6">
                <div class="form-floating"><select id="offer_${index}_merchant" class="form-select form-select-sm" multiple></select><label>Merchant — optional</label></div>
            </div>
        </div>
    </div>

    <div class="offer-sec">
        <div class="offer-sec-h">Reward details</div>
        <div id="offer_${index}_rewardFields"></div>
    </div>

    <div class="offer-sec">
        <div class="offer-sec-h">Limits &amp; timing</div>
        <div class="row g-2">
            <div class="col-md-3"><div class="form-floating">
                <input type="text" id="offer_${index}_minTx" class="form-control form-control-sm" placeholder="0" value="${escapeHtml(data ? data.minTx : '')}" oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,7);">
                <label for="offer_${index}_minTx">Min Transaction (₹)</label></div></div>
            <div class="col-md-3"><div class="form-floating">
                <input type="text" id="offer_${index}_maxTx" class="form-control form-control-sm" placeholder="999999" value="${escapeHtml(data ? data.maxTx : '')}" oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,7);">
                <label for="offer_${index}_maxTx">Max Transaction (₹)</label></div></div>
            <div class="col-md-3" id="offer_${index}_maxBenefitWrap"><div class="form-floating">
                <input type="text" id="offer_${index}_maxBenefit" class="form-control form-control-sm" placeholder="1000" value="${escapeHtml(data ? data.maxBenefit : '')}" oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,7);">
                <label for="offer_${index}_maxBenefit">Max Benefit (₹)</label></div></div>
            <div class="col-md-3" id="offer_${index}_rpExpiryWrap">${createSelectField(`global_rp_expiry_${index}`, 'RP Expiry', ['No Expiry','12 Months','24 Months','36 Months','Custom'], data ? data.rpExpiry : '')}</div>
            <div class="col-md-3" id="offer_${index}_rewardCapWrap" style="display:none;"><div class="form-floating">
                <input type="text" id="offer_${index}_rewardCap" class="form-control form-control-sm" placeholder="e.g. 5000" value="${escapeHtml(data ? (data.rewardCap || '') : '')}" oninput="this.value=this.value.replace(/[^0-9]/g,'').slice(0,9);">
                <label for="offer_${index}_rewardCap">Reward Cap (points / units)</label></div></div>
            <div class="col-md-2">${createSelectField(`offer_${index}_frequency`, 'Frequency', ['One Time','Monthly','Quarterly','Yearly'], data ? data.frequency : '')}</div>
            <div class="col-md-2">${createSelectField(`offer_${index}_instance_period`, 'Instance Period', ['Per Transaction','Daily','Weekly','Monthly','Quarterly','Half-Yearly','Yearly'], data ? data.instancePeriod : '')}</div>
            <div class="col-md-3">${createSelectField(`offer_${index}_days`, 'Applicable Days', ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday','Weekdays','Weekends','All Days'], data ? data.days : '')}</div>
            <div class="col-md-3">${createSelectField(`offer_${index}_person`, 'Applicable Person', ['Primary','Family','Cardholder','Spouse','Children','All Members'], data ? data.person : '')}</div>
            <div class="col-md-2">${createSelectField(`offer_${index}_status`, 'Status', ['Active','Inactive'], data ? data.status : '')}</div>
        </div>
    </div>

    <div class="offer-sec">
        <div class="offer-sec-h">Validity &amp; link</div>
        <div class="row g-2">
            <div class="col-md-3"><div class="form-floating">
                <input type="date" id="offer_${index}_startDate" class="form-control form-control-sm" value="${escapeHtml(data ? data.startDate : '')}" placeholder="Start Date">
                <label for="offer_${index}_startDate">Start Date</label></div></div>
            <div class="col-md-3"><div class="form-floating">
                <input type="date" id="offer_${index}_endDate" class="form-control form-control-sm" value="${escapeHtml(data ? data.endDate : '')}" placeholder="End Date">
                <label for="offer_${index}_endDate">End Date</label></div></div>
            <div class="col-md-3"><div class="form-floating">
                <input type="url" id="offer_${index}_weblink" class="form-control form-control-sm" placeholder="https://..." value="${escapeHtml(data ? data.weblink : '')}">
                <label for="offer_${index}_weblink">Web Link</label></div></div>
            <div class="col-md-3"><div class="form-floating">
                <input type="text" id="offer_${index}_couponCode" class="form-control form-control-sm" placeholder="e.g. SUMMER20" value="${escapeHtml(data ? data.couponCode || '' : '')}">
                <label for="offer_${index}_couponCode">Coupon Code</label></div></div>
            <div class="col-md-3">${createSelectField(`offer_${index}_platform`, 'Platform', ['Zomato Gold','Smart Buy','Other'], data ? data.platform : '', `toggleCustomPlatform(${index})`)}</div>
            <div class="col-md-3" id="offer_${index}_customPlatformRow" style="${data && data.platform === 'Other' ? '' : 'display:none;'}">
                <div class="form-floating">
                    <input type="text" id="offer_${index}_customPlatform" class="form-control form-control-sm" placeholder="Enter platform name" value="${escapeHtml(data && data.platform === 'Other' ? (data.customPlatform || '') : '')}">
                    <label for="offer_${index}_customPlatform">Custom Platform</label>
                </div>
            </div>
        </div>
    </div>

    <div class="d-flex justify-content-end pt-2 border-top">
        <button class="btn btn-success btn-sm" onclick="saveOffer(${index})"><i class="fas fa-save me-1"></i> Save to List</button>
    </div>`;
    row.innerHTML = html;
    container.appendChild(row);
    attachIndianNumberFormatting();
    initMerchantChoices(index);
    initScopeValueChoices(index);
    wireFloatingLabels(row);
    if (data) {
        document.getElementById(`payment_scope_${index}`).value = data.paymentScopeType || '';
        document.getElementById(`global_rp_expiry_${index}`).value = data.rpExpiry || 'No Expiry';
        const scopeValues = Array.isArray(data.paymentScopeValue) ? data.paymentScopeValue : (data.paymentScopeValue ? [data.paymentScopeValue] : []);
        updateScopeValue(index, scopeValues);
        const merchantValues = Array.isArray(data.merchant) ? data.merchant : (data.merchant ? [data.merchant] : []);
        onOfferCategoryChange(index, data.category, merchantValues);
        document.getElementById(`offer_${index}_subCategory`).value = data.subCategory;
        setMerchantOptions(index, data.category, data.subCategory, merchantValues);
        onRewardTypeChange(index, data.rewardType);
        applyRewardFieldValues(index, data.rewardType, data.rewardFields);
        toggleCustomPlatform(index);
        refreshFloatingLabels(row);
    } else {
        updateScopeValue(index);
    }
}

// Keeps the floating-label "filled" state in sync for dynamically injected rows.
function wireFloatingLabels(root) {
    if (!root) return;
    root.querySelectorAll('.form-floating select').forEach(sel => {
        if (sel.dataset.floatWired) return;
        sel.dataset.floatWired = 'true';
        sel.addEventListener('change', function() {
            const fl = this.closest('.form-floating');
            if (fl) fl.classList.toggle('filled', this.value !== '');
        });
    });
    refreshFloatingLabels(root);
    enableOtherOnSelects(root);
}

// Any <select> that has an "Other" / "Others" option gets an inline text box:
// choosing Other reveals it, and what you type becomes the select's value
// (a dynamic <option>), so every existing `select.value` read still works.
function enableOtherOnSelects(root) {
    (root || document).querySelectorAll('select').forEach(sel => {
        if (sel.dataset.otherWired) return;
        const isOtherOpt = (v) => /^others?$/i.test(String(v).trim());
        if (![...sel.options].some(o => isOtherOpt(o.value))) return;
        sel.dataset.otherWired = '1';

        const anchor = sel.closest('.form-floating') || sel;
        const box = document.createElement('input');
        box.type = 'text';
        box.className = 'form-control form-control-sm mt-1 other-inline-box';
        box.placeholder = 'Specify…';
        box.style.display = 'none';
        anchor.insertAdjacentElement('afterend', box);

        const dyn = () => sel.querySelector('option.__dynother');
        const clearDyn = () => { const d = dyn(); if (d) d.remove(); };
        const currentIsOther = () => isOtherOpt(sel.value) || !!dyn();

        // preselect state (edit mode): value not among fixed options -> treat as custom
        const fixed = [...sel.options].map(o => o.value);
        if (sel.value && !fixed.includes(sel.value)) {
            const custom = sel.value;
            const o = document.createElement('option');
            o.className = '__dynother'; o.value = custom; o.textContent = custom; o.selected = true;
            sel.appendChild(o);
            box.value = custom; box.style.display = '';
        }

        sel.addEventListener('change', () => {
            if (isOtherOpt(sel.value)) { box.style.display = ''; box.focus(); }
            else { clearDyn(); box.value = ''; box.style.display = 'none'; }
        });
        box.addEventListener('input', () => {
            clearDyn();
            const v = box.value.trim();
            if (v) {
                const o = document.createElement('option');
                o.className = '__dynother'; o.value = v; o.textContent = v; o.selected = true;
                sel.appendChild(o);
            } else {
                [...sel.options].forEach(op => { if (isOtherOpt(op.value)) op.selected = true; });
            }
            const fl = sel.closest('.form-floating');
            if (fl) fl.classList.toggle('filled', sel.value !== '');
        });

        if (currentIsOther()) box.style.display = '';
    });
}

function refreshFloatingLabels(root) {
    if (!root) return;
    root.querySelectorAll('.form-floating select').forEach(sel => {
        const fl = sel.closest('.form-floating');
        if (fl) fl.classList.toggle('filled', sel.value !== '');
    });
}

function toggleCustomPlatform(index) {
    const platformSelect = document.getElementById(`offer_${index}_platform`);
    const customRow = document.getElementById(`offer_${index}_customPlatformRow`);
    if (platformSelect.value === 'Other') {
        customRow.style.display = '';
    } else {
        customRow.style.display = 'none';
        document.getElementById(`offer_${index}_customPlatform`).value = '';
    }
}

function removeOfferRow(index) {
    const row = document.querySelector(`.offer-row[data-index="${index}"]`);
    if (merchantChoicesInstances[index]) {
        merchantChoicesInstances[index].destroy();
        delete merchantChoicesInstances[index];
    }
    if (scopeValueChoicesInstances[index]) {
        scopeValueChoicesInstances[index].destroy();
        delete scopeValueChoicesInstances[index];
    }
    if(row) row.remove();
}

const scopeValueChoicesInstances = {};
const merchantChoicesInstances = {};

function initScopeValueChoices(index) {
    const valSelect = document.getElementById(`scope_value_${index}`);
    if (!valSelect || typeof Choices === 'undefined') return;
    if (scopeValueChoicesInstances[index]) return;
    scopeValueChoicesInstances[index] = new Choices(valSelect, {
        removeItemButton: true,
        searchEnabled: true,
        searchPlaceholderValue: 'Search...',
        placeholder: true,
        placeholderValue: '— Select Value(s) —',
        shouldSort: false,
        allowHTML: true,
        itemSelectText: '',
        maxItemCount: 5,
        maxItemText: (max) => `Only ${max} values can be selected`,
        choices: []
    });
}

function updateScopeValue(index, selectedValues = []) {
    const scope = document.getElementById(`payment_scope_${index}`).value;
    const valSelect = document.getElementById(`scope_value_${index}`);
    let options = [];
    if (scope === 'Category') options = Object.keys(CATEGORY_HIERARCHY);
    else if (scope === 'Payment Mode') options = ['Credit Card','UPI','Wallet','EMI','Debit Card','Net Banking'];
    else if (scope === 'Location') options = ['Hyderabad', 'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad', 'Goa', 'Kochi'];
    else if (scope === 'Merchant') {
        let m = new Set();
        Object.values(CATEGORY_HIERARCHY).forEach(cat => Object.values(cat.merchants).forEach(arr => arr.forEach(mName => m.add(mName))));
        options = Array.from(m);
    }
    options = sortOptions(options);
    const choicesArr = options.map(o => ({ value: o, label: o, selected: selectedValues.includes(o) }));
    const inst = scopeValueChoicesInstances[index];
    if (inst) {
        inst.clearStore();
        inst.setChoices(choicesArr, 'value', 'label', true);
    } else if (valSelect) {
        valSelect.innerHTML = options.map(o => `<option value="${escapeHtml(o)}" ${selectedValues.includes(o) ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('');
    }
    const subSel = document.getElementById(`offer_${index}_subCategory`);
    if (scope === 'Merchant') {
        subSel.disabled = true;
        subSel.value = '';
        if (merchantChoicesInstances[index]) merchantChoicesInstances[index].disable();
    } else {
        subSel.disabled = false;
        if (merchantChoicesInstances[index]) merchantChoicesInstances[index].enable();
    }
}

function buildMerchantChoicesArray(category, subVal, selectedValues = []) {
    const arr = [{ value: 'ALL', label: 'All Merchants', selected: selectedValues.includes('ALL') }];
    const hierarchy = CATEGORY_HIERARCHY[category];
    if (!hierarchy) return arr;
    if (subVal && subVal !== 'ALL' && hierarchy.merchants[subVal]) {
        sortOptions(hierarchy.merchants[subVal]).forEach(m => arr.push({ value: m, label: m, selected: selectedValues.includes(m) }));
    } else {
        sortOptions(Object.keys(hierarchy.merchants)).forEach(sub => {
            const merchants = hierarchy.merchants[sub] || [];
            if (!merchants.length) return;
            arr.push({
                label: sub,
                id: sub,
                choices: sortOptions(merchants).map(m => ({ value: m, label: m, selected: selectedValues.includes(m) }))
            });
        });
    }
    return arr;
}

function initMerchantChoices(index) {
    const merchSel = document.getElementById(`offer_${index}_merchant`);
    if (!merchSel || typeof Choices === 'undefined') return;
    if (merchantChoicesInstances[index]) return;
    merchantChoicesInstances[index] = new Choices(merchSel, {
        removeItemButton: true,
        searchEnabled: true,
        searchPlaceholderValue: 'Search merchant...',
        placeholder: true,
        placeholderValue: '— Select Merchant(s) —',
        shouldSort: false,
        allowHTML: true,
        itemSelectText: '',
        choices: [{ value: 'ALL', label: 'All Merchants' }]
    });
}

function setMerchantOptions(index, category, subVal, selectedValues = []) {
    const choicesArr = buildMerchantChoicesArray(category, subVal, selectedValues);
    const inst = merchantChoicesInstances[index];
    if (inst) {
        inst.clearStore();
        inst.setChoices(choicesArr, 'value', 'label', true);
    } else {
        const merchSel = document.getElementById(`offer_${index}_merchant`);
        if (merchSel) merchSel.innerHTML = buildMerchantOptionsHtml(category, subVal);
    }
}

function buildMerchantOptionsHtml(category, subVal) {
    let html = '<option value="ALL">All Merchants</option>';
    const hierarchy = CATEGORY_HIERARCHY[category];
    if (!hierarchy) return html;
    if (subVal && subVal !== 'ALL' && hierarchy.merchants[subVal]) {
        html += sortOptions(hierarchy.merchants[subVal]).map(m => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('');
    } else {
        sortOptions(Object.keys(hierarchy.merchants)).forEach(sub => {
            const merchants = hierarchy.merchants[sub] || [];
            if (!merchants.length) return;
            html += `<optgroup label="${escapeHtml(sub)}">` + sortOptions(merchants).map(m => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`).join('') + `</optgroup>`;
        });
    }
    return html;
}

function onOfferCategoryChange(index, setValue = null, selectedMerchants = []) {
    const category = document.getElementById(`offer_${index}_category`).value;
    const subSel = document.getElementById(`offer_${index}_subCategory`);
    if (category && CATEGORY_HIERARCHY[category]) {
        const subCategories = CATEGORY_HIERARCHY[category].subCategories || [];
        subSel.innerHTML = '<option value=""></option><option value="ALL">All</option>' + sortOptions(subCategories).map(o => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('');
        if (setValue) subSel.value = setValue;
        subSel.onchange = function() {
            setMerchantOptions(index, category, this.value);
        };
        setMerchantOptions(index, category, subSel.value, selectedMerchants);
    } else {
        subSel.innerHTML = '<option value=""></option>';
        setMerchantOptions(index, category, null, selectedMerchants);
    }
}

function validateMcc(input) {
    const raw = input.value.split(',').map(s => s.trim()).filter(Boolean);
    const valid = raw.every(code => /^\d{4}$/.test(code));
    if (raw.length && !valid) {
        input.classList.add('is-invalid');
    } else {
        input.classList.remove('is-invalid');
    }
}

// True when a reward sub-field offers a free-text "Custom" choice.
function rewardFieldHasCustom(field) {
    return (field.options || []).some(o => String(o).trim().toLowerCase() === 'custom');
}

function isCustomValue(value) {
    return String(value || '').trim().toLowerCase() === 'custom';
}

// Opens the reward-specific dropdown panel for the chosen Reward Type.
// The reward type(s) attached to an offer row.
function offerRewardTypes(index) {
    const rowEl = document.querySelector(`.offer-row[data-index="${index}"]`);
    if (rowEl && rowEl.dataset.rewardTypes) return rowEl.dataset.rewardTypes.split(',').filter(Boolean);
    const sel = document.getElementById(`offer_${index}_rewardType`);
    return sel && sel.value ? sel.value.split(/\s*,\s*/).filter(Boolean) : [];
}

function onRewardTypeChange(index, setValue = null) {
    const rewardSelect = document.getElementById(`offer_${index}_rewardType`);
    const container = document.getElementById(`offer_${index}_rewardFields`);
    if (!container) return;
    if (rewardSelect && setValue !== null && setValue !== undefined && setValue !== '') {
        rewardSelect.value = setValue;
    }
    const types = offerRewardTypes(index);
    if (rewardSelect) {
        const floating = rewardSelect.closest('.form-floating');
        if (floating) floating.classList.toggle('filled', types.length > 0);
    }

    // Currency-return types don't use RP Expiry / Apply Rule By / Apply Value.
    const CURRENCY = OFFER_TYPE_GROUPS['Currency returned (₹)'];
    const POINTS = OFFER_TYPE_GROUPS['Points / units (non-currency)'];
    const allCurrency = types.length > 0 && types.every(t => CURRENCY.includes(t));
    const anyPoints = types.some(t => POINTS.includes(t));
    [['rpExpiryWrap', `global_rp_expiry_${index}`],
     ['scopeTypeWrap', `payment_scope_${index}`],
     ['scopeValWrap', `scope_value_${index}`]].forEach(([wrapId, fieldId]) => {
        const w = document.getElementById(`offer_${index}_${wrapId}`);
        if (w) w.style.display = allCurrency ? 'none' : '';
        if (allCurrency) { const f = document.getElementById(fieldId); if (f) f.value = ''; }
    });
    // Points-type offers: show Reward Cap (points/units), hide Max Benefit (₹).
    const capWrap = document.getElementById(`offer_${index}_rewardCapWrap`);
    if (capWrap) {
        capWrap.style.display = anyPoints ? '' : 'none';
        if (!anyPoints) { const c = document.getElementById(`offer_${index}_rewardCap`); if (c) c.value = ''; }
    }
    const mbWrap = document.getElementById(`offer_${index}_maxBenefitWrap`);
    if (mbWrap) {
        mbWrap.style.display = anyPoints ? 'none' : '';
        if (anyPoints) { const m = document.getElementById(`offer_${index}_maxBenefit`); if (m) m.value = ''; }
    }

    // One headed panel per reward type.
    let html = '';
    types.forEach(rt => {
        if (!REWARD_TYPE_FIELDS[rt]) return;
        html += `<div class="reward-fields-panel mb-2">
            <div class="offer-sec-h">${rt} details</div>
            <div class="row g-2">`;
        REWARD_TYPE_FIELDS[rt].forEach(f => {
            html += `<div class="col-md-4">${createSelectField(`offer_${index}_${f.id}`, f.label, f.options, '', `onRewardFieldChange(${index}, '${f.id}')`)}</div>`;
            if (rewardFieldHasCustom(f)) {
                html += `<div class="col-md-4 reward-custom-col" id="offer_${index}_${f.id}_customWrap" style="display:none;">
                    <div class="form-floating">
                        <input type="text" id="offer_${index}_${f.id}_custom" class="form-control form-control-sm" placeholder="Enter ${f.label}">
                        <label for="offer_${index}_${f.id}_custom">Custom ${f.label}</label>
                    </div>
                </div>`;
            }
        });
        html += `</div></div>`;
    });
    container.innerHTML = html;
    wireFloatingLabels(container);
}

// Shows/hides the free-text box that belongs to a reward sub-field when "Custom" is picked.
function onRewardFieldChange(index, fieldId, focusInput = true) {
    const sel = document.getElementById(`offer_${index}_${fieldId}`);
    if (!sel) return;
    const floating = sel.closest('.form-floating');
    if (floating) floating.classList.toggle('filled', sel.value !== '');

    const wrap = document.getElementById(`offer_${index}_${fieldId}_customWrap`);
    const input = document.getElementById(`offer_${index}_${fieldId}_custom`);
    if (!wrap || !input) return;
    if (isCustomValue(sel.value)) {
        wrap.style.display = '';
        if (focusInput) input.focus();
    } else {
        wrap.style.display = 'none';
        input.value = '';
    }
}

// Restores saved sub-field values (including any Custom free text) into an open offer row.
function applyRewardFieldValues(index, rewardType, rewardFields) {
    if (!rewardFields || !REWARD_TYPE_FIELDS[rewardType]) return;
    Object.keys(rewardFields).forEach(key => {
        const el = document.getElementById(`offer_${index}_${key}`);
        if (el) el.value = rewardFields[key];
    });
    REWARD_TYPE_FIELDS[rewardType].forEach(f => onRewardFieldChange(index, f.id, false));
    // Re-apply custom text: the toggle above clears boxes whose select is not "Custom".
    REWARD_TYPE_FIELDS[rewardType].forEach(f => {
        if (!isCustomValue(rewardFields[f.id])) return;
        const el = document.getElementById(`offer_${index}_${f.id}_custom`);
        if (el) el.value = rewardFields[`${f.id}_custom`] || '';
    });
}

// Human-readable reward detail string; swaps "Custom" for whatever the user typed.
function rewardFieldsDisplay(offer) {
    const rf = offer && offer.rewardFields;
    if (!rf) return '';
    const fields = REWARD_TYPE_FIELDS[offer.rewardType];
    if (!fields) return Object.values(rf).filter(Boolean).join(' · ');
    return fields.map(f => {
        const v = rf[f.id];
        if (!v) return '';
        return isCustomValue(v) ? (rf[`${f.id}_custom`] || 'Custom') : v;
    }).filter(Boolean).join(' · ');
}

// ================================================================
// 10. SAVE OFFER TO TABLE
// ================================================================

function saveOffer(index) {
    const prefix = `offer_${index}`;
    const row = document.querySelector(`.offer-row[data-index="${index}"]`);
    if(!row) return;
    const merchantSelectEl = document.getElementById(`${prefix}_merchant`);
    const platformSelect = document.getElementById(`${prefix}_platform`);
    const platformValue = platformSelect.value;
    const customPlatform = platformValue === 'Other' ? document.getElementById(`${prefix}_customPlatform`).value : '';
    const offerData = {
        category: document.getElementById(`${prefix}_category`).value,
        subCategory: document.getElementById(`${prefix}_subCategory`).value,
        merchant: Array.from(merchantSelectEl.selectedOptions).map(o => o.value),
        mcc: document.getElementById(`${prefix}_mcc`).value,
        rewardType: (offerRewardTypes(index).join(', ') || document.getElementById(`${prefix}_rewardType`).value),
        rewardTypes: offerRewardTypes(index),
        frequency: document.getElementById(`${prefix}_frequency`).value,
        status: document.getElementById(`${prefix}_status`).value,
        days: document.getElementById(`${prefix}_days`).value,
        instancePeriod: document.getElementById(`${prefix}_instance_period`).value,
        person: document.getElementById(`${prefix}_person`).value,
        minTx: document.getElementById(`${prefix}_minTx`).value,
        maxTx: document.getElementById(`${prefix}_maxTx`).value,
        maxBenefit: document.getElementById(`${prefix}_maxBenefit`).value,
        startDate: document.getElementById(`${prefix}_startDate`).value,
        endDate: document.getElementById(`${prefix}_endDate`).value,
        weblink: document.getElementById(`${prefix}_weblink`).value,
        paymentScopeType: document.getElementById(`payment_scope_${index}`).value,
        paymentScopeValue: Array.from(document.getElementById(`scope_value_${index}`).selectedOptions).map(o => o.value),
        rpExpiry: document.getElementById(`global_rp_expiry_${index}`).value,
        rewardCap: (document.getElementById(`${prefix}_rewardCap`) || {}).value || '',
        couponCode: document.getElementById(`${prefix}_couponCode`).value,
        platform: platformValue,
        customPlatform: customPlatform,
        rewardFields: {}
    };
    const typesToSave = offerData.rewardTypes.length ? offerData.rewardTypes : [document.getElementById(`${prefix}_rewardType`).value].filter(Boolean);
    let missingCustom = null;
    typesToSave.forEach(rt => {
        (REWARD_TYPE_FIELDS[rt] || []).forEach(f => {
            const sel = document.getElementById(`${prefix}_${f.id}`);
            const val = sel ? sel.value : '';
            offerData.rewardFields[f.id] = val;
            if (isCustomValue(val)) {
                const customEl = document.getElementById(`${prefix}_${f.id}_custom`);
                const customVal = customEl ? customEl.value.trim() : '';
                offerData.rewardFields[`${f.id}_custom`] = customVal;
                if (!customVal && !missingCustom) missingCustom = f.label;
            }
        });
    });
    if (missingCustom) {
        alert(`Please enter a value in the "Custom ${missingCustom}" box.`);
        return;
    }

    // ---- validation ----
    row.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    const errs = [];
    const mark = (id) => { const el = document.getElementById(id); if (el) el.classList.add('is-invalid'); };
    const num = (v) => v === '' ? null : Number(v);

    if (!typesToSave.length) errs.push('Pick at least one reward type.');
    if (!offerData.category) { errs.push('Category is required.'); mark(`${prefix}_category`); }

    // every reward sub-field must be chosen
    typesToSave.forEach(rt => (REWARD_TYPE_FIELDS[rt] || []).forEach(f => {
        if (!String(offerData.rewardFields[f.id] || '').trim()) {
            errs.push(`${rt}: "${f.label}" is required.`);
            mark(`${prefix}_${f.id}`);
        }
    }));

    const mn = num(offerData.minTx), mx = num(offerData.maxTx), mb = num(offerData.maxBenefit);
    if (mn !== null && mx !== null && mn > mx) { errs.push('Min Transaction cannot exceed Max Transaction.'); mark(`${prefix}_minTx`); mark(`${prefix}_maxTx`); }
    if (mb !== null && mb <= 0) { errs.push('Max Benefit must be greater than 0.'); mark(`${prefix}_maxBenefit`); }
    const rc = num(offerData.rewardCap);
    if (rc !== null && rc <= 0) { errs.push('Reward Cap must be greater than 0.'); mark(`${prefix}_rewardCap`); }

    if (offerData.startDate && offerData.endDate && offerData.startDate > offerData.endDate) {
        errs.push('Start Date must be on or before End Date.'); mark(`${prefix}_startDate`); mark(`${prefix}_endDate`);
    }
    if (offerData.weblink && !/^https?:\/\/.+/i.test(offerData.weblink)) { errs.push('Web Link must start with http:// or https://'); mark(`${prefix}_weblink`); }
    if (offerData.mcc && !/^\s*\d{4}(\s*[,;]\s*\d{4})*\s*$/.test(offerData.mcc)) { errs.push('MCC Code(s) must be 4-digit numbers, comma-separated.'); mark(`${prefix}_mcc`); }
    if (offerData.platform === 'Other' && !String(offerData.customPlatform).trim()) { errs.push('Custom Platform name is required.'); mark(`${prefix}_customPlatform`); }
    if (offerData.paymentScopeType && !offerData.paymentScopeValue.length) { errs.push(`Pick at least one "Apply Value" for ${offerData.paymentScopeType}.`); }

    if (errs.length) {
        alert('Please fix:\n\n• ' + errs.join('\n• '));
        return;
    }

    if (editingOfferIndex !== -1) {
        offers[editingOfferIndex] = offerData;
        editingOfferIndex = -1;
    } else {
        offerData.id = Date.now();
        offers.push(offerData);
    }
    renderOfferTable();
    row.remove();
}

function generateOfferSummary(o) {
    const merchants = Array.isArray(o.merchant) ? o.merchant : (o.merchant ? [o.merchant] : []);
    const merchantText = merchants.length ? (merchants.includes('ALL') ? 'All Merchants' : merchants.join(', ')) : 'Not specified';
    const rewardFieldsText = rewardFieldsDisplay(o);
    const platformText = o.platform === 'Other' ? (o.customPlatform || 'Other') : o.platform;
    return `
        <div class="p-2 small">
            <p class="mb-1"><strong>Earn:</strong> ${escapeHtml(o.rewardType || '—')} ${rewardFieldsText ? `(${escapeHtml(rewardFieldsText)})` : ''}</p>
            <p class="mb-1"><strong>On:</strong> ${escapeHtml(o.category || '—')} ${o.subCategory && o.subCategory !== 'ALL' ? '› ' + escapeHtml(o.subCategory) : ''} — Merchant(s): ${escapeHtml(merchantText)}</p>
            <p class="mb-1"><strong>MCC:</strong> ${escapeHtml(o.mcc || 'Not specified')}</p>
            <p class="mb-1"><strong>Transaction Range:</strong> ₹${escapeHtml(o.minTx || 0)} – ₹${escapeHtml(o.maxTx || 'No Limit')} &nbsp; | &nbsp; <strong>Max Benefit:</strong> ₹${escapeHtml(o.maxBenefit || 0)}${o.rewardCap ? ` &nbsp; | &nbsp; <strong>Reward Cap:</strong> ${escapeHtml(o.rewardCap)} pts/units` : ''}</p>
            <p class="mb-1"><strong>Frequency:</strong> ${escapeHtml(o.frequency || '—')} &nbsp; | &nbsp; <strong>Instance Period:</strong> ${escapeHtml(o.instancePeriod || '—')} &nbsp; | &nbsp; <strong>Applicable Days:</strong> ${escapeHtml(o.days || 'All Days')}</p>
            <p class="mb-1"><strong>Applicable To:</strong> ${escapeHtml(o.person || '—')} &nbsp; | &nbsp; <strong>RP Expiry:</strong> ${escapeHtml(o.rpExpiry || 'No Expiry')} &nbsp; | &nbsp; <strong>Status:</strong> ${escapeHtml(o.status || '—')}</p>
            <p class="mb-1"><strong>Validity:</strong> ${escapeHtml(o.startDate || 'N/A')} → ${escapeHtml(o.endDate || 'N/A')}</p>
            <p class="mb-1"><strong>Coupon Code:</strong> ${escapeHtml(o.couponCode || '—')} &nbsp; | &nbsp; <strong>Platform:</strong> ${escapeHtml(platformText || '—')}</p>
            <p class="mb-0"><strong>Rule Applied By:</strong> ${escapeHtml(o.paymentScopeType || '—')} ${(() => { const v = Array.isArray(o.paymentScopeValue) ? o.paymentScopeValue : (o.paymentScopeValue ? [o.paymentScopeValue] : []); return v.length ? '(' + escapeHtml(v.join(', ')) + ')' : ''; })()}</p>
        </div>`;
}

function toggleOfferReview(idx) {
    const el = document.getElementById(`offerReviewRow_${idx}`);
    if (el) el.style.display = el.style.display === 'none' ? 'table-row' : 'none';
}

function renderOfferTable() {
    const container = document.getElementById('offerTableContainer');
    const tbody = document.getElementById('offerTableBody');
    // The saved-offers table lives on the Add Reward Rule page. Saving from the
    // Import Offers page reaches here with that DOM absent — nothing to draw.
    if (!container || !tbody) return;
    if (offers.length > 0) {
        container.style.display = 'block';
        tbody.innerHTML = offers.map((o, idx) => {
            const merchants = Array.isArray(o.merchant) ? o.merchant : (o.merchant ? [o.merchant] : []);
            const merchantBadge = merchants.length ? (merchants.includes('ALL') ? 'All' : (merchants.length > 2 ? `${merchants.slice(0,2).join(', ')} +${merchants.length - 2}` : merchants.join(', '))) : '-';
            const safeLink = /^https?:\/\//i.test(String(o.weblink || '').trim()) ? escapeHtml(o.weblink) : '';
            const platformText = o.platform === 'Other' ? (o.customPlatform || 'Other') : o.platform;
            return `
            <tr>
                <td>${idx + 1}</td>
                <td><span class="badge bg-primary-subtle text-primary">${escapeHtml(o.category)}</span> / ${escapeHtml(o.subCategory)}<br><small class="text-muted">${escapeHtml(merchantBadge)}${o.mcc ? ' · MCC: ' + escapeHtml(o.mcc) : ''}</small></td>
                <td><span class="badge bg-success-subtle text-success">${escapeHtml(o.rewardType)}</span></td>
                <td>₹${escapeHtml(o.minTx || 0)} - ₹${escapeHtml(o.maxTx || 999999)}</td>
                <td><strong>₹${escapeHtml(o.maxBenefit || 0)}</strong></td>
                <td>${escapeHtml(o.startDate || 'N/A')} → ${escapeHtml(o.endDate || 'N/A')}</td>
                <td><a href="${safeLink}" target="_blank" rel="noopener noreferrer" class="text-primary small">${safeLink ? 'Link' : '-'}</a></td>
                <td>
                    <button class="btn btn-outline-secondary btn-sm" title="Review" onclick="toggleOfferReview(${idx})"><i class="fas fa-eye"></i></button>
                    <button class="btn btn-outline-info btn-sm" onclick="editOffer(${idx})"><i class="fas fa-edit"></i></button>
                    <button class="btn btn-outline-danger btn-sm" onclick="deleteOffer(${idx})"><i class="fas fa-times"></i></button>
                </td>
            </tr>
            <tr id="offerReviewRow_${idx}" style="display:none;">
                <td colspan="8" class="bg-light">${generateOfferSummary(o)}</td>
            </tr>`;
        }).join('');
    } else {
        container.style.display = 'none';
    }
}

function editOffer(index) {
    editingOfferIndex = index;
    const data = offers[index];
    offers.splice(index, 1);
    renderOfferTable();
    addOfferRow(data);
}

function deleteOffer(index) {
    if (confirm('Delete this offer?')) {
        offers.splice(index, 1);
        renderOfferTable();
    }
}

function resetForm() {
    document.getElementById('formPanel').innerHTML = buildFormPanel(null, [], false);
    attachAllListeners();
}

// ================================================================
// 11. IMPORT OFFERS STANDALONE PAGE
// ================================================================

let importedOffersData = [];

const OFFER_GROUP_LABELS = {
    'offergrp-1': 'Core Info',
    'offergrp-2': 'Reward Rule',
    'offergrp-3': 'Limits',
    'offergrp-4': 'Validity & Link',
    'offergrp-5': 'Payment & Coupon',
    'offergrp-6': 'Reward Details'
};

const OFFER_GROUP_COLORS = {
    'offergrp-1': '#2563eb', 'offergrp-2': '#2563eb', 'offergrp-3': '#2563eb',
    'offergrp-4': '#2563eb', 'offergrp-5': '#2563eb', 'offergrp-6': '#16a34a'
};
const OFFER_GROUP_TEXTCOLORS = { 'offergrp-1': '#fff', 'offergrp-2': '#fff', 'offergrp-3': '#fff', 'offergrp-4': '#fff', 'offergrp-5': '#fff', 'offergrp-6': '#fff' };

// Every reward sub-field id declared in REWARD_TYPE_FIELDS, plus its "_custom" twin.
const REWARD_SUB_FIELD_IDS = (() => {
    const ids = new Set();
    Object.keys(REWARD_TYPE_FIELDS).forEach(rt => {
        REWARD_TYPE_FIELDS[rt].forEach(f => {
            ids.add(f.id);
            if (rewardFieldHasCustom(f)) ids.add(`${f.id}_custom`);
        });
    });
    return ids;
})();

function isRewardSubFieldColumn(key) {
    return REWARD_SUB_FIELD_IDS.has(String(key).trim());
}

function getOfferColumnGroup(key) {
    const groupMap = {
        'cardId': 'offergrp-1',
        'offerId': 'offergrp-1',
        'category': 'offergrp-1',
        'subCategory': 'offergrp-1',
        'rewardType': 'offergrp-2',
        'frequency': 'offergrp-2',
        'status': 'offergrp-2',
        'days': 'offergrp-2',
        'instancePeriod': 'offergrp-2',
        'person': 'offergrp-2',
        'minTx': 'offergrp-3',
        'maxTx': 'offergrp-3',
        'maxBenefit': 'offergrp-3',
        'rewardCap': 'offergrp-3',
        'startDate': 'offergrp-4',
        'endDate': 'offergrp-4',
        'weblink': 'offergrp-4',
        'paymentScopeType': 'offergrp-5',
        'paymentScopeValue': 'offergrp-5',
        'rpExpiry': 'offergrp-5',
        'couponCode': 'offergrp-5',
        'platform': 'offergrp-5',
        'customPlatform': 'offergrp-5'
    };
    if (groupMap[key]) return groupMap[key];
    if (isRewardSubFieldColumn(key)) return 'offergrp-6';
    return '';
}

// Reward sub-field columns actually worth showing, derived from the reward types
// present in the imported rows (in REWARD_TYPE_FIELDS declaration order).
function getRewardSubFieldColumns(data) {
    const rows = data || [];
    const typesPresent = new Set();
    rows.forEach(r => {
        const rt = String(genericVal(r, 'rewardType') || '').trim();
        if (REWARD_TYPE_FIELDS[rt]) typesPresent.add(rt);
    });
    const cols = [];
    Object.keys(REWARD_TYPE_FIELDS).forEach(rt => {
        if (!typesPresent.has(rt)) return;
        REWARD_TYPE_FIELDS[rt].forEach(f => {
            if (!cols.includes(f.id)) cols.push(f.id);
            if (!rewardFieldHasCustom(f)) return;
            const customKey = `${f.id}_custom`;
            const anyCustom = rows.some(r => String(genericVal(r, customKey) || '').trim() !== '');
            if (anyCustom && !cols.includes(customKey)) cols.push(customKey);
        });
    });
    return cols;
}

function getOfferImportColumns(data) {
    return OFFER_IMPORT_COLUMNS.concat(getRewardSubFieldColumns(data));
}

// ================================================================
// 11a. OFFER FIELD CATALOGUE — the single source of truth used by the
//      Excel template generator and by the column-mapping screen.
// ================================================================

const OFFER_COLUMN_LABELS = {
    cardId: 'Card ID', offerId: 'Offer ID', category: 'Category', subCategory: 'Sub Category',
    rewardType: 'Reward Type', frequency: 'Frequency', status: 'Status', days: 'Applicable Days',
    instancePeriod: 'Instance Period', person: 'Applicable Person', minTx: 'Min Transaction',
    maxTx: 'Max Transaction', maxBenefit: 'Max Benefit', rewardCap: 'Reward Cap', startDate: 'Start Date',
    endDate: 'End Date', weblink: 'Web Link', paymentScopeType: 'Apply Rule By',
    paymentScopeValue: 'Apply Value', rpExpiry: 'RP Expiry', couponCode: 'Coupon Code',
    platform: 'Platform', customPlatform: 'Custom Platform'
};

// Allowed values for the base (non reward-specific) columns, mirroring the form dropdowns.
function getOfferBaseOptions() {
    return {
        category: ['ALL', ...Object.keys(CATEGORY_HIERARCHY)],
        rewardType: Object.keys(REWARD_TYPE_FIELDS),
        frequency: ['One Time', 'Monthly', 'Quarterly', 'Yearly'],
        status: ['Active', 'Inactive'],
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Weekdays', 'Weekends', 'All Days'],
        instancePeriod: ['Per Transaction', 'Daily', 'Weekly', 'Monthly', 'Quarterly', 'Half-Yearly', 'Yearly'],
        person: ['Primary', 'Family', 'Cardholder', 'Spouse', 'Children', 'All Members'],
        paymentScopeType: ['Category', 'Payment Mode', 'Location', 'Merchant'],
        rpExpiry: ['No Expiry', '12 Months', '24 Months', '36 Months', 'Custom'],
        platform: ['Zomato Gold', 'Smart Buy', 'Other']
    };
}

// Every field an Excel column can be mapped onto.
// rewardType is null for base columns, or the owning reward type for sub-fields.
function getOfferFieldCatalogue() {
    const baseOptions = getOfferBaseOptions();
    const list = OFFER_IMPORT_COLUMNS.map(k => ({
        key: k,
        label: OFFER_COLUMN_LABELS[k] || k,
        rewardType: null,
        options: baseOptions[k] || []
    }));
    Object.keys(REWARD_TYPE_FIELDS).forEach(rt => {
        REWARD_TYPE_FIELDS[rt].forEach(f => {
            list.push({ key: f.id, label: f.label, rewardType: rt, options: f.options.slice() });
            if (rewardFieldHasCustom(f)) {
                list.push({ key: `${f.id}_custom`, label: `Custom ${f.label}`, rewardType: rt, options: [] });
            }
        });
    });
    return list;
}

function normalizeHeaderKey(text) {
    return String(text === undefined || text === null ? '' : text).toLowerCase().replace(/[^a-z0-9]/g, '');
}

// Header spellings teams commonly use, pointed at the field they mean.
const OFFER_HEADER_ALIASES = {
    persontype: 'person', applicableto: 'person', cardholder: 'person',
    applicabledays: 'days', validdays: 'days',
    validfrom: 'startDate', datefrom: 'startDate', offerstart: 'startDate',
    validto: 'endDate', validtill: 'endDate', dateto: 'endDate', offerend: 'endDate',
    link: 'weblink', url: 'weblink', offerlink: 'weblink', weburl: 'weblink',
    offerstatus: 'status', activestatus: 'status',
    mintxn: 'minTx', minspend: 'minTx', minamount: 'minTx',
    maxtxn: 'maxTx', maxspend: 'maxTx', maxamount: 'maxTx',
    maxcap: 'maxBenefit', cap: 'maxBenefit', benefitcap: 'maxBenefit',
    subcat: 'subCategory', subcategoryname: 'subCategory',
    reward: 'rewardType', rewardcategory: 'rewardType',
    coupon: 'couponCode', promocode: 'couponCode',
    applyruleby: 'paymentScopeType', scopetype: 'paymentScopeType',
    applyvalue: 'paymentScopeValue', scopevalue: 'paymentScopeValue',
    channel: 'platform'
};

// Guesses which catalogue field an Excel header refers to.
// Order: exact field id -> known alias -> "Reward Type Label" -> bare label (only when unambiguous).
function autoMatchOfferHeader(header, catalogue) {
    const n = normalizeHeaderKey(header);
    if (!n) return '';

    const byKey = catalogue.find(c => normalizeHeaderKey(c.key) === n);
    if (byKey) return byKey.key;

    const aliased = OFFER_HEADER_ALIASES[n];
    if (aliased && catalogue.some(c => c.key === aliased)) return aliased;

    const byQualified = catalogue.find(c => c.rewardType && normalizeHeaderKey(`${c.rewardType} ${c.label}`) === n);
    if (byQualified) return byQualified.key;

    // A bare label is only safe when exactly one field carries it — "Conversion Ratio"
    // belongs to both Air Miles and Hotel Points, so that one must stay unmapped.
    const byLabel = catalogue.filter(c => normalizeHeaderKey(c.label) === n);
    if (byLabel.length === 1) return byLabel[0].key;

    const contained = catalogue.filter(c => {
        const ln = normalizeHeaderKey(c.label);
        return ln.length >= 5 && n.includes(ln);
    });
    if (contained.length === 1) return contained[0].key;

    return '';
}

const OFFER_IMPORT_COLUMNS = [
    'cardId', 'offerId', 'category', 'subCategory', 'rewardType', 'frequency', 'status', 'days',
    'instancePeriod', 'person', 'minTx', 'maxTx', 'maxBenefit', 'rewardCap',
    'startDate', 'endDate', 'weblink', 'paymentScopeType', 'paymentScopeValue',
    'rpExpiry', 'couponCode', 'platform', 'customPlatform'
];

// Validates rewardType against REWARD_TYPE_FIELDS, plus each reward-type-specific
// sub-field (rp_pointType, cb_type, etc.) against its own option list when present.
function validateOfferRow(row) {
    const invalid = new Set();

    // Base columns — value must be in the allowed dropdown list (same idea as the
    // Cards import page's IMPORT_VALID_OPTIONS check).
    const base = getOfferBaseOptions();
    Object.keys(base).forEach(col => {
        const v = String(genericVal(row, col) || '').trim();
        if (v && !base[col].includes(v)) invalid.add(col);
    });

    const rewardType = String(genericVal(row, 'rewardType') || '').trim();
    if (rewardType && !REWARD_TYPE_FIELDS[rewardType]) { invalid.add('rewardType'); return invalid; }
    if (rewardType && REWARD_TYPE_FIELDS[rewardType]) {
        REWARD_TYPE_FIELDS[rewardType].forEach(f => {
            const v = String(genericVal(row, f.id) || '').trim();
            if (v && !f.options.includes(v)) { invalid.add(f.id); return; }
            // "Custom" is only valid when the matching *_custom column carries a value.
            if (isCustomValue(v)) {
                const customVal = String(genericVal(row, `${f.id}_custom`) || '').trim();
                if (!customVal) { invalid.add(f.id); invalid.add(`${f.id}_custom`); }
            }
        });
    }
    return invalid;
}

function validateMccRow(row) {
    const invalid = new Set();
    const mcc = String(genericVal(row, 'MCC') || '').trim();
    if (mcc && !/^\d{4}$/.test(mcc)) invalid.add('MCC');
    const card = String(genericVal(row, 'Card') || '').trim();
    if (card && !GENERATED_CARD_ID_RE.test(card)) invalid.add('Card');
    return invalid;
}

// ===== Generic diff engine, reused by Offers / Benefits / MCC compare (Cards page
// has its own richer version above with column-group coloring) =====
function diffCompare(dataArr, dbArr, matchKeyFn, fieldKeys, getVal) {
    return dataArr.map(row => {
        const match = dbArr.find(dbRow => matchKeyFn(dbRow) === matchKeyFn(row));
        if (!match) return { ...row, _status: 'new', _dbMatch: null };
        const changed = fieldKeys.some(f => String(getVal(row, f)).trim() !== String(getVal(match, f)).trim());
        return { ...row, _status: changed ? 'updated' : 'unchanged', _dbMatch: match };
    });
}
function genericVal(row, col) {
    if (!row) return '';
    if (row[col] !== undefined && row[col] !== null) return row[col];
    const m = Object.keys(row).find(k => k.toLowerCase() === col.toLowerCase());
    return m ? (row[m] ?? '') : '';
}
function diffSummaryHtml(list, statusVarName, colVarName, columns, renderFn, clearFn, validateFn) {
    const n = list.filter(r => r._status === 'new').length;
    const u = list.filter(r => r._status === 'updated').length;
    const s = list.filter(r => r._status === 'unchanged' || !r._status).length;
    const invHtml = validateFn ? `<span><span class="badge bg-danger">Invalid</span> ${list.filter(r => validateFn(r).size > 0).length}</span>` : '';
    const invOption = validateFn ? `<option value="invalid">Invalid</option>` : '';
    return `<div class="d-flex gap-3 align-items-center flex-wrap">
        <span><span class="badge bg-success">New</span> ${n}</span>
        <span><span class="badge bg-warning text-dark">Updated</span> ${u}</span>
        <span><span class="badge bg-secondary">Unchanged</span> ${s}</span>
        ${invHtml}
        <select class="form-select form-select-sm" style="width:auto;" onchange="${statusVarName}=this.value; ${renderFn};">
            <option value="all">All</option><option value="new">New</option><option value="updated">Updated</option><option value="unchanged">Unchanged</option>${invOption}
        </select>
        <select class="form-select form-select-sm" style="width:auto;" onchange="${colVarName}=this.value; ${renderFn};">
            <option value="all">All Columns</option>${columns.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
        </select>
        <button class="btn btn-sm btn-outline-danger" onclick="${clearFn}">Clear Comparison</button>
    </div>`;
}
function diffRowsHtml(list, columns, hasStatus, validateFn, groupFn, fixFn) {
    const fmt = (v) => { let d = (v === undefined || v === null) ? '' : v; if (typeof d === 'string' && d.length > 50) d = d.substring(0, 50) + '...'; return escapeHtml(d); };
    const edgeCls = (i) => {
        if (!groupFn) return '';
        const g = groupFn(columns[i]);
        const prev = i > 0 ? groupFn(columns[i - 1]) : null;
        const next = i < columns.length - 1 ? groupFn(columns[i + 1]) : null;
        return `${g || ''} ${g !== prev ? 'grp-start ' : ''}${g !== next ? 'grp-end' : ''}`;
    };
    let html = '';
    list.forEach(row => {
        const dbRow = row._dbMatch;
        const showOld = (row._status === 'updated' || row._status === 'unchanged') && dbRow;
        const invalid = validateFn ? validateFn(row) : new Set();
        html += `<tr class="${showOld ? 'diff-new-row' : ''} ${invalid.size > 0 ? 'row-invalid' : ''}">`;
        if (hasStatus) html += `<td class="status-cell"><span class="badge bg-success">New</span></td>`;
        const listIdx = list.indexOf(row);
        columns.forEach((col, i) => {
            const bad = invalid.has(col);
            const cellCls = bad ? 'cell-invalid' : '';
            const canFix = bad && fixFn && fixFn(col);       // fixFn(col) -> true if a dropdown exists
            const attrs = canFix
                ? ` data-fixidx="${listIdx}" data-fixcol="${escapeHtml(col)}" onclick="openDiffCellDropdown(this)"`
                : '';
            html += `<td class="${edgeCls(i)} ${cellCls} ${canFix ? 'clickable-fix' : ''}"${attrs} style="font-size:0.75rem;" title="${bad ? (canFix ? 'Invalid — click to pick a valid value' : 'Invalid value') : ''}">${fmt(genericVal(row, col))}</td>`;
        });
        html += '</tr>';
        if (showOld) {
            html += `<tr class="diff-old-row">`;
            if (hasStatus) html += `<td class="status-cell"><span class="badge bg-secondary">Old</span></td>`;
            columns.forEach(col => {
                const newStr = String(genericVal(row, col)).trim();
                const oldVal = genericVal(dbRow, col);
                const oldStr = String(oldVal).trim();
                let cls = '';
                if (oldStr === '' && newStr !== '') cls = 'diff-added';
                else if (oldStr !== '' && newStr === '') cls = 'diff-removed';
                else if (oldStr !== newStr) cls = 'diff-changed';
                html += `<td class="${cls}" style="font-size:0.75rem;">${oldStr === '' ? '<span class="text-muted">—</span>' : fmt(oldVal)}</td>`;
            });
            html += '</tr>';
        }
    });
    return html;
}

// ---- Offers ----
let offerDatabaseData = [], offerStatusFilter = 'all', offerColumnFilter = 'all';
function getOfferMatchKey(row) {
    const oid = String(genericVal(row, 'offerId')).trim().toLowerCase();
    return oid ? 'oid:' + oid : 'combo:' + ['cardId', 'category', 'rewardType'].map(k => String(genericVal(row, k)).trim().toLowerCase()).join('|');
}
async function compareOffersWithDatabase(silent) {
    if (importedOffersData.length === 0) { if (!silent) alert('No offers to compare. Import an Excel file first.'); return; }
    offerDatabaseData = await RGDB.fetchOffers();
    const compareColumns = getOfferImportColumns(importedOffersData);
    importedOffersData = diffCompare(importedOffersData, offerDatabaseData, getOfferMatchKey, compareColumns, genericVal);
    renderOfferImportTable(importedOffersData);
    document.getElementById('offerComparisonSummary').innerHTML = diffSummaryHtml(importedOffersData, 'offerStatusFilter', 'offerColumnFilter', compareColumns, 'renderOfferImportTable(importedOffersData)', 'clearOfferComparison()', validateOfferRow);
    document.getElementById('offerComparisonSummary').style.display = 'block';
}
function clearOfferComparison() {
    importedOffersData = importedOffersData.map(r => { const c = { ...r }; delete c._status; delete c._dbMatch; return c; });
    offerStatusFilter = 'all'; offerColumnFilter = 'all';
    renderOfferImportTable(importedOffersData);
    document.getElementById('offerComparisonSummary').style.display = 'none';
}

// ---- MCC ----
let mccDatabaseData = [], mccStatusFilter = 'all', mccColumnFilter = 'all';
function getMccMatchKey(row) { return 'combo:' + ['Card', 'Offer ID', 'MCC'].map(k => String(genericVal(row, k)).trim().toLowerCase()).join('|'); }
async function compareMccWithDatabase(silent) {
    if (importedMccData.length === 0) { if (!silent) alert('No MCC data to compare. Import an Excel file first.'); return; }
    mccDatabaseData = await RGDB.fetchMcc();
    importedMccData = diffCompare(importedMccData, mccDatabaseData, getMccMatchKey, MCC_IMPORT_COLUMNS, genericVal);
    renderMccImportTable(importedMccData);
    document.getElementById('mccComparisonSummary').innerHTML = diffSummaryHtml(importedMccData, 'mccStatusFilter', 'mccColumnFilter', MCC_IMPORT_COLUMNS, 'renderMccImportTable(importedMccData)', 'clearMccComparison()', validateMccRow);
    document.getElementById('mccComparisonSummary').style.display = 'block';
}
function clearMccComparison() {
    importedMccData = importedMccData.map(r => { const c = { ...r }; delete c._status; delete c._dbMatch; return c; });
    mccStatusFilter = 'all'; mccColumnFilter = 'all';
    renderMccImportTable(importedMccData);
    document.getElementById('mccComparisonSummary').style.display = 'none';
}

// ---- Preferred Benefits (compares each card's main row; slabs/partners shown as-is) ----
let benefitDatabaseData = [];
function getBenefitMatchKey(row) { return String(genericVal(row, 'cardId') || genericVal(row, 'id')).trim().toLowerCase(); }
async function compareBenefitsWithDatabase(silent) {
    if (!importedBenefitsData || !importedBenefitsData.mains || importedBenefitsData.mains.length === 0) {
        if (!silent) alert('No benefits to compare. Import an Excel file first.'); return;
    }
    benefitDatabaseData = await RGDB.fetchBenefits();
    const benefitCols = ['lounge_program','lounge_dom_visits','lounge_dom_period','lounge_dom_frequency','lounge_dom_criteria','lounge_int_visits','lounge_int_period','lounge_int_frequency','lounge_int_criteria','golf_courses','golf_rounds','golf_period','golf_notes','ins_provider','ins_coverage','ins_policyLink','dining_partner','dining_notes','movie_partner','movie_notes','spa_partner','spa_notes'];
    importedBenefitsData.mains = diffCompare(importedBenefitsData.mains, benefitDatabaseData, getBenefitMatchKey, benefitCols, genericVal);
    renderBenefitImportTablesStandalone(importedBenefitsData);
    document.getElementById('benefitComparisonSummary').innerHTML = diffSummaryHtml(importedBenefitsData.mains, 'benefitStatusFilterNoop', 'benefitColumnFilterNoop', [], 'renderBenefitImportTablesStandalone(importedBenefitsData)', 'clearBenefitComparison()').replace(/<select[\s\S]*?<\/select>/g, '');
    document.getElementById('benefitComparisonSummary').style.display = 'block';
}
function clearBenefitComparison() {
    if (importedBenefitsData && importedBenefitsData.mains) {
        importedBenefitsData.mains = importedBenefitsData.mains.map(r => { const c = { ...r }; delete c._status; delete c._dbMatch; return c; });
    }
    renderBenefitImportTablesStandalone(importedBenefitsData);
    document.getElementById('benefitComparisonSummary').style.display = 'none';
}

// ---- Master button on the Cards/Import-From-Excel page: compares everything at once ----
async function compareAllWithDatabase() {
    // Cards only — Offers / Benefits / MCC now compare on their own pages
    // against their wb_* tables (see compareSheetImport).
    await compareWithDatabase();
}

function buildImportOffersPanel() {
    return `
    <div class="import-panel">
        <div class="row g-3 mb-4">
            <div class="col-12" style="margin-top: 0;">
                <div class="upload-layout">
                    <div class="upload-zone-button-wrapper">
                    <div>
                        <div class="upload-icon-badge"><i class="fas fa-cloud-arrow-up"></i></div>
                        <button class="btn btn-primary btn-upload" onclick="document.getElementById('offerExcelImportInput').click()">
                            <i class="fas fa-file-arrow-up me-2"></i> Choose Offer Excel File
                        </button>
                        <small class="text-muted d-block mt-1">Upload your Excel file to preview offer data</small>
                        <input type="file" id="offerExcelImportInput" accept=".xlsx,.xls" style="display:none;" onchange="handleOfferExcelImportTable(event)">
                    </div>
                    </div>
                    ${DIFF_COLOR_LEGEND_HTML}
                </div>
            </div>
        </div>
        <div id="offerImportTableContainer">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h6 class="fw-bold">Imported Offers <span id="offerRecordCount" class="badge bg-primary">0 records</span></h6>
                <div class="d-flex gap-2">
                    <button class="btn btn-primary btn-sm" onclick="compareOffersWithDatabase()"><i class="fas fa-code-compare me-1"></i>Compare with Database</button>
                    <button class="btn btn-outline-success btn-sm" onclick="exportOfferImportData()"><i class="fas fa-download me-1"></i>Export CSV</button>
                    <button class="btn btn-outline-secondary btn-sm" onclick="clearOfferImportData()"><i class="fas fa-times me-1"></i>Clear</button>
                </div>
            </div>
            <div id="offerComparisonSummary" style="display:none;" class="mb-3"></div>
            <div class="mb-3">
                <input type="text" id="offerImportSearchInput" class="form-control form-control-sm" placeholder="Search imported offers..." oninput="filterOfferImportTable(this.value)">
            </div>
            <div id="offerGroupToggleBar" class="group-toggle-bar mb-3"></div>
            <div class="table-responsive" style="max-height: 500px; overflow-y: auto; border: 1px solid #e2e8f0; border-radius: 8px;">
                <table class="table table-bordered table-striped table-hover mb-0" id="offerImportTable">
                    <thead id="offerImportTableHead" class="sticky-top bg-white"></thead>
                    <tbody id="offerImportTableBody"></tbody>
                </table>
            </div>
            <div class="d-flex justify-content-end mt-3">
                <small class="text-muted">Saving happens on the <strong>Import From Excel</strong> page.</small>
            </div>
        </div>
    </div>
    `;
}

function renderOfferGroupToggleBar() {
    const bar = document.getElementById('offerGroupToggleBar');
    if (!bar) return;
    // "Reward Details" only makes sense once reward sub-field columns exist.
    const hasRewardDetailCols = getRewardSubFieldColumns(importedOffersData).length > 0;
    let html = '';
    Object.keys(OFFER_GROUP_LABELS).forEach(g => {
        if (g === 'offergrp-6' && !hasRewardDetailCols) return;
        const active = groupVisibility[g];
        const color = OFFER_GROUP_COLORS[g];
        const textcolor = OFFER_GROUP_TEXTCOLORS[g];
        const style = active
            ? `background-color:${color}; border-color:${color}; color:${textcolor};`
            : `border-color:${color};`;
        html += `<button type="button" class="btn btn-sm group-btn ${active ? 'is-active' : 'is-inactive'} me-2 mb-2" style="${style}" onclick="toggleColumnGroup('${g}')">
            <i class="fas ${active ? 'fa-eye' : 'fa-eye-slash'} me-1"></i>${OFFER_GROUP_LABELS[g]}
        </button>`;
    });
    bar.innerHTML = html;
}

function renderOfferImportTable(data) {
    const thead = document.getElementById('offerImportTableHead');
    const tbody = document.getElementById('offerImportTableBody');
    if (!thead || !tbody) return;   // Offers page now uses the generic sheet importer
    renderOfferGroupToggleBar();
    let filtered = data;
    if (offerStatusFilter === 'invalid') filtered = filtered.filter(r => validateOfferRow(r).size > 0);
    else if (offerStatusFilter !== 'all') filtered = filtered.filter(r => r._status === offerStatusFilter);
    if (offerColumnFilter !== 'all') filtered = filtered.filter(r => r._status === 'new' || !r._dbMatch || String(genericVal(r, offerColumnFilter)).trim() !== String(genericVal(r._dbMatch, offerColumnFilter)).trim());
    const hasStatus = data.some(r => r._status);

    // Columns come from the full imported set, so searching/filtering never drops a column.
    const columns = getOfferImportColumns(importedOffersData.length ? importedOffersData : data);
    const colCount = columns.length + (hasStatus ? 1 : 0);
    let theadHtml = hasStatus ? diffLegendStickyRow(colCount) : '';
    theadHtml += '<tr style="border:3px solid black;">';
    if (hasStatus) theadHtml += `<th class="status-col-header" style="font-size:0.75rem; font-weight:600; color:#475569;">Status</th>`;
    columns.forEach((col, i) => {
        const groupClass = getOfferColumnGroup(col);
        const isHidden = groupClass && !groupVisibility[groupClass];
        const prevGroup = i > 0 ? getOfferColumnGroup(columns[i - 1]) : null;
        const nextGroup = i < columns.length - 1 ? getOfferColumnGroup(columns[i + 1]) : null;
        const edge = (groupClass !== prevGroup ? 'grp-start ' : '') + (groupClass !== nextGroup ? 'grp-end' : '');
        theadHtml += `<th class="text-nowrap ${groupClass} ${edge} ${isHidden ? 'col-group-hidden' : ''}" style="font-size:0.75rem; font-weight:600; color:#475569; border-top:2px solid black;" title="${escapeHtml(offerColumnTitle(col))}">${escapeHtml(col)}</th>`;
    });
    theadHtml += '</tr>';
    thead.innerHTML = theadHtml;
    thead.classList.toggle('has-legend-row', hasStatus);

    if (!filtered || filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${colCount}" class="text-center text-muted py-3">No offers to display. Please import an Excel file.</td></tr>`;
        return;
    }
    _diffFixList = filtered;
    _diffFixTarget = 'offer';
    tbody.innerHTML = diffRowsHtml(filtered, columns, hasStatus, validateOfferRow, getOfferColumnGroup, offerCellFixOptions);
}

// Valid-value list for a bad offer cell (base column or reward sub-field). Null = no dropdown.
function offerCellFixOptions(col) {
    const base = getOfferBaseOptions();
    if (base[col] && base[col].length) return base[col];
    const stem = String(col).replace(/_custom$/, '');
    for (const rt of Object.keys(REWARD_TYPE_FIELDS)) {
        const f = REWARD_TYPE_FIELDS[rt].find(x => x.id === stem);
        if (f && f.options.length) return f.options.slice();
    }
    return null;
}

// Shared click-to-fix for diffRowsHtml tables (Offers / MCC). Shows a <select>
// in place of the dark-red invalid text when the cell is clicked.
let _diffFixList = [], _diffFixTarget = '';
function diffFixOptionsFor(col) {
    return _diffFixTarget === 'offer' ? offerCellFixOptions(col) : null;
}
function openDiffCellDropdown(td) {
    const i = parseInt(td.dataset.fixidx, 10);
    const col = td.dataset.fixcol;
    const row = _diffFixList[i];
    const opts = diffFixOptionsFor(col);
    if (!row || !opts || !opts.length) return;
    const cur = String(genericVal(row, col) || '');
    td.innerHTML = `<select class="form-select form-select-sm" style="font-size:0.72rem;"
        onclick="event.stopPropagation()" onchange="applyDiffCellFix(this, ${i}, this.closest('td').dataset.fixcol)"
        onblur="rerenderDiffTable()">
        <option value="">-- Select --</option>
        ${sortOptions(opts).map(o => `<option value="${escapeHtml(o)}" ${o === cur ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('')}
    </select>`;
    td.querySelector('select').focus();
}
function applyDiffCellFix(sel, i, col) {
    const row = _diffFixList[i];
    if (!row) return;
    const key = Object.keys(row).find(k => k.toLowerCase() === col.toLowerCase()) || col;
    row[key] = sel.value;
    rerenderDiffTable();
}
function rerenderDiffTable() {
    if (_diffFixTarget === 'offer') renderOfferImportTable(importedOffersData);
}

// Friendly hover text for reward sub-field headers (e.g. rp_calc -> "Reward Points › Calculation Basis").
function offerColumnTitle(col) {
    const base = String(col).replace(/_custom$/, '');
    for (const rt of Object.keys(REWARD_TYPE_FIELDS)) {
        const f = REWARD_TYPE_FIELDS[rt].find(x => x.id === base);
        if (f) return `${rt} › ${f.label}${col.endsWith('_custom') ? ' (custom value)' : ''}`;
    }
    return col;
}

// ================================================================
// 11b. COLUMN MAPPING SCREEN
// Excel headers rarely match our field ids exactly, so the upload lands here
// first: auto-match what we can, let the user fix the rest, then commit.
// ================================================================

let pendingOfferImport = null;   // { fileName, headers: [], rows: [], mapping: {header: fieldKey} }

function handleOfferExcelImportTable(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const json = smartSheetToJson(pickSheet(workbook, 'Offers'));
            if (json.length === 0) {
                alert('The Excel file is empty.');
                return;
            }
            startOfferColumnMapping(json, file.name);
            document.getElementById('offerExcelImportInput').value = '';
        } catch (err) {
            alert('Error reading Excel file: ' + err.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

function startOfferColumnMapping(rows, fileName) {
    const catalogue = getOfferFieldCatalogue();
    const headers = [];
    rows.forEach(r => Object.keys(r).forEach(h => {
        const t = String(h).trim();
        if (t && !t.startsWith('__EMPTY') && !headers.includes(h)) headers.push(h);
    }));
    const mapping = {};
    const used = new Set();
    headers.forEach(h => {
        const guess = autoMatchOfferHeader(h, catalogue);
        // Never auto-assign the same target twice; the second one waits for the user.
        mapping[h] = (guess && !used.has(guess)) ? guess : '';
        if (mapping[h]) used.add(mapping[h]);
    });
    pendingOfferImport = { fileName: fileName || 'Uploaded file', headers, rows, mapping, catalogue };
    renderOfferMappingPanel();
}

function renderOfferMappingPanel() {
    const panel = document.getElementById('offerMappingPanel');
    if (!panel || !pendingOfferImport) return;
    const { headers, rows, mapping, catalogue, fileName } = pendingOfferImport;

    const optionsHtml = (selectedKey) => {
        const base = catalogue.filter(c => !c.rewardType);
        let html = `<option value="">— Ignore this column —</option>`;
        html += `<optgroup label="Offer Fields">` +
            base.map(c => `<option value="${escapeHtml(c.key)}" ${selectedKey === c.key ? 'selected' : ''}>${escapeHtml(c.label)} (${escapeHtml(c.key)})</option>`).join('') +
            `</optgroup>`;
        Object.keys(REWARD_TYPE_FIELDS).forEach(rt => {
            const group = catalogue.filter(c => c.rewardType === rt);
            html += `<optgroup label="${rt}">` +
                group.map(c => `<option value="${escapeHtml(c.key)}" ${selectedKey === c.key ? 'selected' : ''}>${escapeHtml(c.label)} (${escapeHtml(c.key)})</option>`).join('') +
                `</optgroup>`;
        });
        return html;
    };

    const sampleFor = (header) => {
        const hit = rows.find(r => String(r[header] ?? '').trim() !== '');
        const v = hit ? String(hit[header]) : '';
        return v.length > 28 ? v.slice(0, 28) + '…' : (v || '—');
    };

    const counts = { mapped: 0, ignored: 0 };
    headers.forEach(h => mapping[h] ? counts.mapped++ : counts.ignored++);
    const dupes = {};
    headers.forEach(h => { if (mapping[h]) dupes[mapping[h]] = (dupes[mapping[h]] || 0) + 1; });
    const hasDupes = Object.values(dupes).some(n => n > 1);
    const hasRewardType = Object.values(mapping).includes('rewardType');
    const hasCategory = Object.values(mapping).includes('category');

    let rowsHtml = headers.map(h => {
        const target = mapping[h];
        const isDupe = target && dupes[target] > 1;
        let badge = `<span class="badge bg-secondary-subtle text-secondary">Ignored</span>`;
        if (isDupe) badge = `<span class="badge bg-danger-subtle text-danger">Duplicate</span>`;
        else if (target) badge = `<span class="badge bg-success-subtle text-success">Mapped</span>`;
        const entry = catalogue.find(c => c.key === target);
        const owner = entry && entry.rewardType ? `<div class="text-muted" style="font-size:0.68rem;">applies to ${entry.rewardType}</div>` : '';
        return `<tr class="${isDupe ? 'table-danger' : (target ? '' : 'table-warning')}">
            <td class="fw-semibold" style="font-size:0.78rem;">${escapeHtml(h)}</td>
            <td class="text-muted" style="font-size:0.72rem;">${escapeHtml(sampleFor(h))}</td>
            <td>
                <select class="form-select form-select-sm offer-map-select" data-header="${escapeHtml(h)}" onchange="updateOfferColumnMapping(this)" style="font-size:0.75rem;">
                    ${optionsHtml(target)}
                </select>
                ${owner}
            </td>
            <td class="text-center">${badge}</td>
        </tr>`;
    }).join('');

    let warning = '';
    if (!hasRewardType || !hasCategory) {
        const miss = [!hasCategory ? 'Category' : '', !hasRewardType ? 'Reward Type' : ''].filter(Boolean).join(' and ');
        warning = `<div class="alert alert-warning py-2 px-3 mb-2" style="font-size:0.78rem;">
            <i class="fas fa-triangle-exclamation me-1"></i><strong>${miss}</strong> ${miss.includes('and') ? 'are' : 'is'} not mapped. Rows without ${miss.includes('and') ? 'them' : 'it'} cannot be saved to the database.</div>`;
    }
    if (hasDupes) {
        warning += `<div class="alert alert-danger py-2 px-3 mb-2" style="font-size:0.78rem;">
            <i class="fas fa-circle-exclamation me-1"></i>Two or more columns point at the same field. Fix the duplicates before loading.</div>`;
    }

    panel.innerHTML = `
    <div class="p-3 bg-white rounded border">
        <div class="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
            <div>
                <h6 class="fw-bold mb-0"><i class="fas fa-diagram-project text-primary me-2"></i>Map Excel Columns to Fields</h6>
                <small class="text-muted">${escapeHtml(fileName)} · ${rows.length} row(s) · ${headers.length} column(s)</small>
            </div>
            <div class="d-flex gap-2 align-items-center">
                <span class="badge bg-success-subtle text-success">${counts.mapped} mapped</span>
                <span class="badge bg-secondary-subtle text-secondary">${counts.ignored} ignored</span>
                <button class="btn btn-outline-secondary btn-sm" onclick="autoMatchOfferColumns()"><i class="fas fa-wand-magic-sparkles me-1"></i>Auto-match</button>
                <button class="btn btn-outline-danger btn-sm" onclick="cancelOfferColumnMapping()"><i class="fas fa-times me-1"></i>Cancel</button>
                <button class="btn btn-success btn-sm" ${hasDupes ? 'disabled' : ''} onclick="confirmOfferColumnMapping()"><i class="fas fa-check me-1"></i>Confirm &amp; Load</button>
            </div>
        </div>
        ${warning}
        <p class="text-muted mb-2" style="font-size:0.74rem;">
            Each row uses only the fields belonging to its own Reward Type — a Cashback row reads the Cashback fields, an Air Miles row reads the Air Miles fields.
            Values sitting under another reward type's column are ignored for that row.
        </p>
        <div class="table-responsive" style="max-height:380px; overflow-y:auto; border:1px solid #e2e8f0; border-radius:8px;">
            <table class="table table-sm table-hover mb-0">
                <thead class="sticky-top bg-light">
                    <tr>
                        <th style="font-size:0.72rem;">Excel Column</th>
                        <th style="font-size:0.72rem;">Sample Value</th>
                        <th style="font-size:0.72rem; width:38%;">Maps To</th>
                        <th style="font-size:0.72rem;" class="text-center">Status</th>
                    </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
            </table>
        </div>
    </div>`;
    panel.style.display = 'block';
}

function updateOfferColumnMapping(selectEl) {
    if (!pendingOfferImport) return;
    pendingOfferImport.mapping[selectEl.dataset.header] = selectEl.value;
    renderOfferMappingPanel();
}

function autoMatchOfferColumns() {
    if (!pendingOfferImport) return;
    const { headers, catalogue, mapping } = pendingOfferImport;
    const used = new Set();
    headers.forEach(h => {
        const guess = autoMatchOfferHeader(h, catalogue);
        mapping[h] = (guess && !used.has(guess)) ? guess : '';
        if (mapping[h]) used.add(mapping[h]);
    });
    renderOfferMappingPanel();
}

function cancelOfferColumnMapping() {
    pendingOfferImport = null;
    const panel = document.getElementById('offerMappingPanel');
    if (panel) { panel.style.display = 'none'; panel.innerHTML = ''; }
}

// Rewrites the raw rows into canonical field keys and drops sub-field values
// that belong to a reward type other than the row's own.
function confirmOfferColumnMapping() {
    if (!pendingOfferImport) return;
    const { headers, rows, mapping } = pendingOfferImport;
    const ownerOf = {};
    Object.keys(REWARD_TYPE_FIELDS).forEach(rt => {
        REWARD_TYPE_FIELDS[rt].forEach(f => {
            ownerOf[f.id] = rt;
            if (rewardFieldHasCustom(f)) ownerOf[`${f.id}_custom`] = rt;
        });
    });

    let strayCells = 0;
    const mapped = rows.map(raw => {
        const out = {};
        headers.forEach(h => {
            const target = mapping[h];
            if (!target) return;
            const val = raw[h];
            if (val === undefined || val === null || String(val).trim() === '') return;
            out[target] = typeof val === 'string' ? val.trim() : val;
        });
        const rowType = String(out.rewardType || '').trim();
        Object.keys(out).forEach(k => {
            const owner = ownerOf[k];
            if (owner && owner !== rowType) { delete out[k]; strayCells++; }
        });
        return out;
    }).filter(r => Object.keys(r).length > 0);

    if (mapped.length === 0) {
        alert('Nothing to load — every row came out empty. Check the column mapping.');
        return;
    }

    importedOffersData = mapped;
    offerStatusFilter = 'all';
    offerColumnFilter = 'all';
    const summaryEl = document.getElementById('offerComparisonSummary');
    if (summaryEl) summaryEl.style.display = 'none';
    renderOfferImportTable(importedOffersData);
    document.getElementById('offerRecordCount').textContent = `${mapped.length} records`;
    cancelOfferColumnMapping();

    if (strayCells > 0) {
        const note = document.getElementById('offerImportTableContainer');
        if (note) {
            const el = document.createElement('div');
            el.className = 'alert alert-info py-2 px-3 mb-3';
            el.style.fontSize = '0.78rem';
            el.innerHTML = `<i class="fas fa-circle-info me-1"></i>${strayCells} cell(s) were ignored because they sat under a reward type different from their row's Reward Type.`;
            note.prepend(el);
            setTimeout(() => el.remove(), 12000);
        }
    }
}

// ================================================================
// 11c. EXCEL TEMPLATE GENERATOR
// Three header rows (banner / label / field id) matching the convention
// smartSheetToJson already understands, plus an Allowed Values sheet that
// doubles as the source for the in-cell dropdowns.
// ================================================================

function buildOfferTemplateLayout() {
    const catalogue = getOfferFieldCatalogue();
    const columns = [];
    OFFER_IMPORT_COLUMNS.forEach(k => {
        const c = catalogue.find(x => x.key === k && !x.rewardType);
        columns.push({ key: k, label: c ? c.label : k, banner: OFFER_GROUP_LABELS[getOfferColumnGroup(k)] || 'Offer Fields', options: c ? c.options : [] });
    });
    Object.keys(REWARD_TYPE_FIELDS).forEach(rt => {
        REWARD_TYPE_FIELDS[rt].forEach(f => {
            columns.push({ key: f.id, label: f.label, banner: rt, options: f.options.slice() });
            if (rewardFieldHasCustom(f)) {
                columns.push({ key: `${f.id}_custom`, label: `Custom ${f.label}`, banner: rt, options: [] });
            }
        });
    });
    // Dropdowns in the exported template sort alphabetically, same as the website.
    return columns.map(c => ({ ...c, options: sortOptions(c.options) }));
}

const OFFER_TEMPLATE_BANNER_COLORS = {
    'Core Info': 'FF1E40AF', 'Reward Rule': 'FF1D4ED8', 'Limits': 'FF2563EB',
    'Validity & Link': 'FF3B82F6', 'Payment & Coupon': 'FF60A5FA',
    'Reward Points': 'FF15803D', 'Cashback': 'FF166534', 'Instant Discount': 'FF047857',
    'Variable Discount': 'FF059669', 'Voucher': 'FF0D9488', 'Air Miles': 'FF0F766E',
    'Hotel Points': 'FF115E59', 'Coins': 'FF14532D'
};

function offerTemplateExampleRows(columns) {
    const pick = (key, value) => value;
    const rowA = {
        cardId: 'CARD-100001', offerId: 'OFF-1001', category: 'Dining', subCategory: 'Restaurants',
        rewardType: 'Cashback', frequency: 'Monthly', status: 'Active', days: 'Weekends',
        instancePeriod: 'Per Transaction', person: 'Primary', minTx: '500', maxTx: '25000',
        maxBenefit: '1000', startDate: '2026-01-01', endDate: '2026-12-31',
        weblink: 'https://example.com/offer', paymentScopeType: 'Category', paymentScopeValue: 'Dining',
        rpExpiry: 'No Expiry', couponCode: 'DINE10', platform: 'Smart Buy', customPlatform: '',
        cb_type: 'Percentage Cashback', cb_credit: 'Statement Credit', cb_limit: 'Custom',
        cb_limit_custom: '7500 per month', cb_freq: 'Monthly'
    };
    const rowB = {
        cardId: 'CARD-100001', offerId: 'OFF-1002', category: 'Travel', subCategory: 'Flights',
        rewardType: 'Air Miles', frequency: 'One Time', status: 'Active', days: 'All Days',
        instancePeriod: 'Per Transaction', person: 'All Members', minTx: '5000', maxTx: '200000',
        maxBenefit: '10000', startDate: '2026-03-01', endDate: '2026-09-30',
        weblink: 'https://example.com/miles', paymentScopeType: 'Merchant', paymentScopeValue: 'IndiGo',
        rpExpiry: '24 Months', couponCode: '', platform: 'Other', customPlatform: 'Bank Travel Portal',
        am_airline: 'IndiGo', am_program: 'Flying Returns', am_ratio: '2:1', am_time: 'Instant'
    };
    return [rowA, rowB].map(r => columns.map(c => pick(c.key, r[c.key] !== undefined ? r[c.key] : '')));
}

function downloadOfferTemplate() {
    const columns = buildOfferTemplateLayout();
    if (typeof ExcelJS !== 'undefined') {
        downloadOfferTemplateRich(columns).catch(err => {
            console.warn('Rich template failed, using basic template:', err);
            downloadOfferTemplateBasic(columns);
        });
    } else {
        downloadOfferTemplateBasic(columns);
    }
}

function colLetter(n) {
    let s = '';
    while (n > 0) { const r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); }
    return s;
}

// Full-fat template: coloured banners, frozen headers and real in-cell dropdowns.
async function downloadOfferTemplateRich(columns) {
    const DATA_ROWS = 500;
    const wb = new ExcelJS.Workbook();
    wb.creator = 'RewardGenius';

    const listSheet = wb.addWorksheet('Allowed Values');
    const listRanges = {};
    let listCol = 0;
    columns.forEach(c => {
        if (!c.options || c.options.length === 0) return;
        listCol++;
        const letter = colLetter(listCol);
        listSheet.getCell(`${letter}1`).value = c.key;
        listSheet.getCell(`${letter}1`).font = { bold: true, size: 10 };
        c.options.forEach((o, i) => { listSheet.getCell(`${letter}${i + 2}`).value = String(o); });
        listSheet.getColumn(listCol).width = Math.max(14, Math.min(34, c.key.length + 8));
        listRanges[c.key] = `'Allowed Values'!$${letter}$2:$${letter}$${c.options.length + 1}`;
    });

    const ws = wb.addWorksheet('Offers', { views: [{ state: 'frozen', xSplit: 5, ySplit: 3 }] });

    // Row 1 — banner, merged per group. Row 2 — human label. Row 3 — field id (the real header).
    columns.forEach((c, i) => {
        const n = i + 1;
        ws.getCell(1, n).value = c.banner;
        ws.getCell(1, n).font = { bold: true, color: { argb: 'FFFFFFFF' }, size: 10 };
        ws.getCell(1, n).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: OFFER_TEMPLATE_BANNER_COLORS[c.banner] || 'FF475569' } };
        ws.getCell(1, n).alignment = { horizontal: 'center', vertical: 'middle' };

        ws.getCell(2, n).value = c.label;
        ws.getCell(2, n).font = { bold: true, size: 10, color: { argb: 'FF1E293B' } };
        ws.getCell(2, n).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF1F5F9' } };
        ws.getCell(2, n).alignment = { horizontal: 'center', vertical: 'middle', wrapText: true };

        ws.getCell(3, n).value = c.key;
        ws.getCell(3, n).font = { bold: true, size: 9, color: { argb: 'FF475569' } };
        ws.getCell(3, n).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE2E8F0' } };
        ws.getCell(3, n).alignment = { horizontal: 'center' };
        ws.getColumn(n).width = Math.max(14, Math.min(26, c.label.length + 4));
    });

    // Merge each run of identical banners into one wide heading.
    let start = 1;
    for (let i = 1; i <= columns.length; i++) {
        const isLast = i === columns.length;
        if (isLast || columns[i].banner !== columns[start - 1].banner) {
            if (i > start) ws.mergeCells(1, start, 1, i);
            start = i + 1;
        }
    }

    offerTemplateExampleRows(columns).forEach((vals, r) => {
        vals.forEach((v, i) => {
            const cell = ws.getCell(4 + r, i + 1);
            cell.value = v === '' ? null : v;
            cell.font = { italic: true, color: { argb: 'FF94A3B8' }, size: 10 };
        });
    });

    columns.forEach((c, i) => {
        const letter = colLetter(i + 1);
        if (!listRanges[c.key]) return;
        for (let r = 4; r <= DATA_ROWS + 3; r++) {
            ws.getCell(`${letter}${r}`).dataValidation = {
                type: 'list', allowBlank: true, formulae: [listRanges[c.key]],
                showErrorMessage: true, errorStyle: 'warning',
                errorTitle: 'Value not in list',
                error: `Pick one of the allowed values for "${c.label}", or type Custom where offered.`
            };
        }
    });

    ws.autoFilter = { from: { row: 3, column: 1 }, to: { row: 3, column: columns.length } };

    const guide = wb.addWorksheet('How To Use');
    [
        ['RewardGenius — Offer Import Template'],
        [''],
        ['1.', 'Fill one row per offer, starting at row 4 of the "Offers" sheet. The two grey italic rows are examples — overwrite or delete them.'],
        ['2.', 'Row 1 is the section banner, row 2 is the friendly label, row 3 is the field id the importer reads. Do not delete or reorder rows 1–3.'],
        ['3.', 'Category and Reward Type are required. A row missing either is skipped when saving to the database.'],
        ['4.', 'Each reward type owns its own block of green columns. Fill ONLY the block matching that row\'s Reward Type and leave the other blocks blank.'],
        ['', 'Example: a Cashback row fills cb_type / cb_credit / cb_limit / cb_freq. An Air Miles row fills am_airline / am_program / am_ratio / am_time.'],
        ['5.', 'Where a dropdown offers "Custom", pick Custom and type the real value into the matching *_custom column (e.g. cb_limit = Custom, cb_limit_custom = 7500 per month).'],
        ['6.', 'Dates use YYYY-MM-DD. Apply Value accepts a comma separated list.'],
        ['7.', 'The "Allowed Values" sheet lists every valid option per column — it powers the dropdowns, so leave it in place.'],
        [''],
        ['After uploading, the app shows a mapping screen so your own column names can be pointed at these fields. Using this template means everything auto-matches.']
    ].forEach(r => guide.addRow(r));
    guide.getRow(1).font = { bold: true, size: 14, color: { argb: 'FF1E40AF' } };
    guide.getColumn(1).width = 5;
    guide.getColumn(2).width = 130;
    guide.getColumn(2).alignment = { wrapText: true, vertical: 'top' };

    const buf = await wb.xlsx.writeBuffer();
    saveBlobAs(new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), 'offer_import_template.xlsx');
}

// Fallback when ExcelJS isn't available — same layout, no in-cell dropdowns.
function downloadOfferTemplateBasic(columns) {
    const aoa = [
        columns.map(c => c.banner),
        columns.map(c => c.label),
        columns.map(c => c.key),
        ...offerTemplateExampleRows(columns)
    ];
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(aoa);
    ws['!cols'] = columns.map(c => ({ wch: Math.max(14, Math.min(26, c.label.length + 4)) }));
    XLSX.utils.book_append_sheet(wb, ws, 'Offers');

    const maxOpts = Math.max(...columns.map(c => (c.options || []).length), 0);
    const listCols = columns.filter(c => (c.options || []).length);
    const listAoa = [listCols.map(c => c.key)];
    for (let i = 0; i < maxOpts; i++) listAoa.push(listCols.map(c => c.options[i] || ''));
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(listAoa), 'Allowed Values');

    XLSX.writeFile(wb, 'offer_import_template.xlsx');
}

function saveBlobAs(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function filterOfferImportTable(query) {
    if (!query || query.trim() === '') {
        renderOfferImportTable(importedOffersData);
        document.getElementById('offerRecordCount').textContent = `${importedOffersData.length} records`;
        return;
    }
    query = query.toLowerCase().trim();
    const filtered = importedOffersData.filter(row => {
        return Object.values(row).some(val => {
            if (val === null || val === undefined) return false;
            return String(val).toLowerCase().includes(query);
        });
    });
    renderOfferImportTable(filtered);
    document.getElementById('offerRecordCount').textContent = `${filtered.length} records (filtered)`;
}

function clearOfferImportData() {
    importedOffersData = [];
    document.getElementById('offerExcelImportInput').value = '';
    offerStatusFilter = 'all'; offerColumnFilter = 'all';
    document.getElementById('offerComparisonSummary').style.display = 'none';
    renderOfferImportTable([]);
    document.getElementById('offerRecordCount').textContent = '0 records';
    document.getElementById('offerImportSearchInput').value = '';
}

function exportOfferImportData() {
    if (importedOffersData.length === 0) {
        alert('No data to export.');
        return;
    }
    const headers = Object.keys(importedOffersData[0]);
    let csv = headers.join(',') + '\n';
    importedOffersData.forEach(row => {
        const vals = headers.map(h => {
            let val = row[h] !== undefined && row[h] !== null ? row[h] : '';
            if (typeof val === 'string' && (val.includes(',') || val.includes('"') || val.includes('\n'))) {
                val = '"' + val.replace(/"/g, '""') + '"';
            }
            return val;
        });
        csv += vals.join(',') + '\n';
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'imported_offers.csv';
    a.click();
    URL.revokeObjectURL(url);
}

async function saveOfferImportData() {
    if (importedOffersData.length === 0) {
        alert('No offers to save. Please import an Excel file first.');
        return;
    }
    const columnMap = {
        'cardId': 'cardId',
        'offerId': 'offerId',
        'category': 'category',
        'subCategory': 'subCategory',
        'rewardType': 'rewardType',
        'frequency': 'frequency',
        'status': 'status',
        'days': 'days',
        'instancePeriod': 'instancePeriod',
        'person': 'person',
        'minTx': 'minTx',
        'maxTx': 'maxTx',
        'maxBenefit': 'maxBenefit',
        'rewardCap': 'rewardCap',
        'startDate': 'startDate',
        'endDate': 'endDate',
        'weblink': 'weblink',
        'paymentScopeType': 'paymentScopeType',
        'paymentScopeValue': 'paymentScopeValue',
        'rpExpiry': 'rpExpiry',
        'couponCode': 'couponCode',
        'platform': 'platform',
        'customPlatform': 'customPlatform'
    };
    const rewardFieldPatterns = ['rp_', 'cb_', 'id_', 'vd_', 'v_', 'am_', 'hp_', 'c_'];

    let addedCount = 0;
    importedOffersData.forEach(row => {
        const offer = {
            id: Date.now() + addedCount,
            cardId: '',
            offerId: '',
            category: '',
            subCategory: '',
            rewardType: '',
            frequency: '',
            status: 'Active',
            days: 'All Days',
            instancePeriod: '',
            person: '',
            minTx: '',
            maxTx: '',
            maxBenefit: '',
            rewardCap: '',
            startDate: '',
            endDate: '',
            weblink: '',
            paymentScopeType: '',
            paymentScopeValue: [],
            rpExpiry: 'No Expiry',
            couponCode: '',
            platform: '',
            customPlatform: '',
            rewardFields: {},
        };

        for (const [col, prop] of Object.entries(columnMap)) {
            const matchedKey = Object.keys(row).find(k => k.toLowerCase() === col.toLowerCase());
            if (matchedKey && row[matchedKey] !== undefined && row[matchedKey] !== null) {
                if (prop === 'paymentScopeValue') {
                    const val = String(row[matchedKey]);
                    offer.paymentScopeValue = val.split(',').map(s => s.trim()).filter(Boolean);
                } else {
                    offer[prop] = row[matchedKey];
                }
            }
        }

        for (const key of Object.keys(row)) {
            const trimmed = String(key).trim();
            // Normalise the Excel header to the canonical sub-field id (rp_calc, cb_limit, …)
            // so display, validation and edit all read the same keys regardless of header casing.
            const canonical = [...REWARD_SUB_FIELD_IDS].find(id => id.toLowerCase() === trimmed.toLowerCase());
            if (canonical) { offer.rewardFields[canonical] = row[key]; continue; }
            for (const pattern of rewardFieldPatterns) {
                if (trimmed.toLowerCase().startsWith(pattern)) {
                    offer.rewardFields[trimmed] = row[key];
                    break;
                }
            }
        }

        if (!offer.category || !offer.rewardType) return;

        offers.push(offer);
        addedCount++;
    });

    if (addedCount === 0) {
        alert('No valid offers found. Please ensure the Excel contains "category" and "rewardType" columns.');
        return;
    }
    const newOffers = offers.slice(offers.length - addedCount);
    if (await RGDB.saveOffers(newOffers)) {
        alert(`✅ ${addedCount} offers saved to Supabase.`);
        renderOfferTable();
        const savedTable = document.getElementById('offerTableContainer');
        if (savedTable) savedTable.style.display = 'block';
        clearOfferImportData();
    }
}

// ================================================================
// 12. IMPORT PREFERRED BENEFITS STANDALONE PAGE (UPDATED)
// ================================================================

let importedBenefitsData = null;

function buildImportBenefitsPanel() {
    return `
    <div class="import-panel">
        <div class="row g-3 mb-4">
            <div class="col-12" style="margin-top: 0;">
                <div class="upload-layout">
                    <div class="upload-zone-button-wrapper">
                    <div>
                        <div class="upload-icon-badge"><i class="fas fa-cloud-arrow-up"></i></div>
                        <button class="btn btn-primary btn-upload" onclick="document.getElementById('benefitExcelImportInput').click()">
                            <i class="fas fa-file-arrow-up me-2"></i> Choose Benefits Excel File
                        </button>
                        <small class="text-muted d-block mt-1">Upload your Excel file to preview benefit data</small>
                        <input type="file" id="benefitExcelImportInput" accept=".xlsx,.xls" style="display:none;" onchange="handleBenefitExcelImportTable(event)">
                    </div>
                    </div>
                    ${DIFF_COLOR_LEGEND_HTML}
                </div>
            </div>
        </div>
        <div id="benefitImportTableContainer">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h6 class="fw-bold">Imported Preferred Benefits</h6>
                <div class="d-flex gap-2">
                    <button class="btn btn-primary btn-sm" onclick="compareBenefitsWithDatabase()"><i class="fas fa-code-compare me-1"></i>Compare with Database</button>
                    <button class="btn btn-outline-secondary btn-sm" onclick="clearBenefitImportData()"><i class="fas fa-times me-1"></i>Clear</button>
                </div>
            </div>
            <div id="benefitComparisonSummary" style="display:none;" class="mb-3"></div>
            <div id="benefitImportTablesStandalone"></div>
            <div class="d-flex justify-content-end mt-3 gap-2">
                <button class="btn btn-outline-secondary" onclick="saveBenefitImportData()"><i class="fas fa-file-import me-2"></i>Load into Form</button>
                <button class="btn btn-success" onclick="saveBenefitImportToDb()"><i class="fas fa-save me-2"></i>Save Benefits to Database</button>
            </div>
        </div>
    </div>
    `;
}

async function saveBenefitImportToDb() {
    const mains = importedBenefitsData && importedBenefitsData.mains;
    if (!mains || mains.length === 0) { alert('No benefit data to save. Import an Excel file first.'); return; }
    const allSlabs = (importedBenefitsData.slabs || []);
    const allPartners = (importedBenefitsData.partners || []);
    const cardOf = (r) => String(r.cardId || r.id || '').trim().toLowerCase();
    let ok = 0;
    for (const main of mains) {
        const cid = cardOf(main);
        const slabs = allSlabs.filter(s => !cid || cardOf(s) === cid);
        const partners = allPartners.filter(p => !cid || cardOf(p) === cid);
        if (await RGDB.saveBenefits(main, slabs, partners)) ok++;
        else break;
    }
    if (ok > 0) alert(`✅ Benefits saved to Supabase for ${ok} card(s).`);
}

function renderBenefitImportTablesStandalone(data) {
    const container = document.getElementById('benefitImportTablesStandalone');
    if (!container) return;   // Benefits page now uses the generic sheet importer
    if (!data) {
        container.innerHTML = '<p class="text-muted">No data imported yet.</p>';
        return;
    }
    // 'mains' = one row per card (Lounge/Golf/Insurance/etc. info); falls back to
    // wrapping a single legacy 'main' object so older callers still work.
    const mains = data.mains || (data.main ? [data.main] : []);
    const slabs = data.slabs || [];
    const partners = data.partners || [];

    let html = '';

    const yesNo = (val) => {
        if (val === undefined || val === null) return 'No';
        const v = String(val).toUpperCase();
        return (v === 'TRUE' || v === 'YES' || v === '1') ? 'Yes' : 'No';
    };
    const cid = (row) => escapeHtml(row.cardId || row.id || '');
    const statusBadge = (row) => row._status ? ` <span class="badge bg-${row._status==='new'?'success':row._status==='updated'?'warning text-dark':'secondary'} ms-1" style="font-size:0.6rem;">${row._status}</span>` : '';
    const BENEFIT_VALID_OPTIONS = {
        golf_courses: ['DLF Golf','Prestige Golfshire','KGA','Oxford Golf','Jaypee Greens','All Partner Courses'],
        golf_period: ['Monthly','Quarterly','Half-Yearly','Yearly'],
        lounge_program: ['All','Priority Pass','DreamFolks','LoungeKey','Visa Airport Companion','Mastercard Airport Experiences','DragonPass'],
        lounge_dom_period: ['Monthly','Quarterly','Half-Yearly','Yearly'],
        lounge_int_period: ['Monthly','Quarterly','Half-Yearly','Yearly'],
    };
    const cellCls = (val, key) => (val && BENEFIT_VALID_OPTIONS[key] && !BENEFIT_VALID_OPTIONS[key].includes(val)) ? 'cell-invalid' : '';
    const rowHasInvalid = (main, keys) => keys.some(k => cellCls(main[k], k));
    const oldRow = (main, keys) => {
        if (!main._dbMatch || (main._status !== 'updated' && main._status !== 'unchanged')) return '';
        const db = main._dbMatch;
        let cells = `<td><span class="badge bg-secondary" style="font-size:0.65rem;">Old</span></td>`;
        keys.forEach(k => {
            const newStr = String(main[k] || '').trim();
            const oldVal = db[k] || '';
            const oldStr = String(oldVal).trim();
            let cls = '';
            if (oldStr === '' && newStr !== '') cls = 'diff-added';
            else if (oldStr !== '' && newStr === '') cls = 'diff-removed';
            else if (oldStr !== newStr) cls = 'diff-changed';
            cells += `<td class="${cls}">${oldStr === '' ? '<span class=\"text-muted\">—</span>' : escapeHtml(oldVal)}</td>`;
        });
        return `<tr class="diff-old-row">${cells}</tr>`;
    };

    // Lounge
    const loungeRows = mains.filter(m => m.lounge_program || m.lounge_dom_visits);
    if (loungeRows.length) {
        html += `
        <div class="mt-2">
            <h6 class="fw-bold text-primary"><i class="fas fa-plane me-1"></i> Lounge Access</h6>
            <table class="table table-bordered table-sm" style="font-size:0.75rem;">
                <thead><tr><th>Card ID</th><th>Program</th><th>Domestic Visits</th><th>Domestic Period</th><th>Domestic Frequency</th><th>Domestic Spend</th><th>International Visits</th><th>International Period</th><th>International Frequency</th><th>International Spend</th></tr></thead>
                <tbody>
                    ${loungeRows.map(main => `
                    <tr class="${rowHasInvalid(main, ['lounge_program','lounge_dom_period','lounge_int_period']) ? 'row-invalid' : ''}">
                        <td>${cid(main)}${statusBadge(main)}</td>
                        <td class="${cellCls(main.lounge_program,'lounge_program')}">${escapeHtml(main.lounge_program)}</td>
                        <td>${escapeHtml(main.lounge_dom_visits)}</td>
                        <td class="${cellCls(main.lounge_dom_period,'lounge_dom_period')}">${escapeHtml(main.lounge_dom_period)}</td>
                        <td>${escapeHtml(main.lounge_dom_frequency)}</td>
                        <td>${escapeHtml(main.lounge_dom_criteria)}</td>
                        <td>${escapeHtml(main.lounge_int_visits)}</td>
                        <td class="${cellCls(main.lounge_int_period,'lounge_int_period')}">${escapeHtml(main.lounge_int_period)}</td>
                        <td>${escapeHtml(main.lounge_int_frequency)}</td>
                        <td>${escapeHtml(main.lounge_int_criteria)}</td>
                    </tr>` + oldRow(main, ['lounge_program','lounge_dom_visits','lounge_dom_period','lounge_dom_frequency','lounge_dom_criteria','lounge_int_visits','lounge_int_period','lounge_int_frequency','lounge_int_criteria'])).join('')}
                </tbody>
            </table>
        </div>`;
    }

    // Insurance
    const insuranceRows = mains.filter(m => ['ins_provider','ins_coverage','ins_policyLink'].some(f => m[f] !== undefined && m[f] !== ''));
    if (insuranceRows.length) {
        html += `
        <div class="mt-2">
            <h6 class="fw-bold text-primary"><i class="fas fa-shield-alt me-1"></i> Insurance Benefits</h6>
            <table class="table table-bordered table-sm" style="font-size:0.75rem;">
                <thead><tr><th>Card ID</th><th>Provider</th><th>Coverage</th><th>Policy Link</th></tr></thead>
                <tbody>
                    ${insuranceRows.map(main => `
                    <tr>
                        <td>${cid(main)}${statusBadge(main)}</td>
                        <td>${escapeHtml(main.ins_provider)}</td>
                        <td>${escapeHtml(main.ins_coverage)}</td>
                        <td>${escapeHtml(main.ins_policyLink)}</td>
                    </tr>` + oldRow(main, ['ins_provider','ins_coverage','ins_policyLink'])).join('')}
                </tbody>
            </table>
        </div>`;
    }

    // Golf
    const golfRows = mains.filter(m => m.golf_courses || m.golf_notes);
    if (golfRows.length) {
        html += `
        <div class="mt-2">
            <h6 class="fw-bold text-primary"><i class="fas fa-golf-ball me-1"></i> Golf Benefits</h6>
            <table class="table table-bordered table-sm" style="font-size:0.75rem;">
                <thead><tr><th>Card ID</th><th>Courses</th><th>Rounds</th><th>Period</th><th>Notes</th></tr></thead>
                <tbody>
                    ${golfRows.map(main => `
                    <tr class="${rowHasInvalid(main, ['golf_courses','golf_period']) ? 'row-invalid' : ''}">
                        <td>${cid(main)}${statusBadge(main)}</td>
                        <td class="${cellCls(main.golf_courses,'golf_courses')}">${escapeHtml(main.golf_courses)}</td>
                        <td>${escapeHtml(main.golf_rounds)}</td>
                        <td class="${cellCls(main.golf_period,'golf_period')}">${escapeHtml(main.golf_period)}</td>
                        <td>${escapeHtml(main.golf_notes)}</td>
                    </tr>` + oldRow(main, ['golf_courses','golf_rounds','golf_period','golf_notes'])).join('')}
                </tbody>
            </table>
        </div>`;
    }

    // Dining
    const diningRows = mains.filter(m => m.dining_partner || m.dining_notes || m.benefit_dining !== undefined);
    if (diningRows.length) {
        html += `
        <div class="mt-2">
            <h6 class="fw-bold text-primary"><i class="fas fa-utensils me-1"></i> Dining Discounts</h6>
            <table class="table table-bordered table-sm" style="font-size:0.75rem;">
                <thead><tr><th>Card ID</th><th>Partner</th><th>Discount Type</th><th>Max Discount</th><th>Frequency</th><th>Min Spend</th><th>Notes</th></tr></thead>
                <tbody>
                    ${diningRows.map(main => `
                    <tr>
                        <td>${cid(main)}${statusBadge(main)}</td>
                        <td>${escapeHtml(main.dining_partner)}</td>
                        <td>${escapeHtml(main.dining_discount_type)}</td>
                        <td>${escapeHtml(main.dining_max_discount)}</td>
                        <td>${escapeHtml(main.dining_frequency)}</td>
                        <td>${escapeHtml(main.dining_min_spend)}</td>
                        <td>${escapeHtml(main.dining_notes)}</td>
                    </tr>` + oldRow(main, ['dining_partner','dining_discount_type','dining_max_discount','dining_frequency','dining_min_spend','dining_notes'])).join('')}
                </tbody>
            </table>
        </div>`;
    }

    // Movie
    const movieRows = mains.filter(m => m.movie_partner || m.movie_notes || m.benefit_movie !== undefined);
    if (movieRows.length) {
        html += `
        <div class="mt-2">
            <h6 class="fw-bold text-primary"><i class="fas fa-film me-1"></i> Movie BOGO</h6>
            <table class="table table-bordered table-sm" style="font-size:0.75rem;">
                <thead><tr><th>Card ID</th><th>Partner</th><th>Discount Type</th><th>Max Discount</th><th>Frequency</th><th>Ticket Limit</th><th>Days</th><th>Notes</th></tr></thead>
                <tbody>
                    ${movieRows.map(main => `
                    <tr>
                        <td>${cid(main)}${statusBadge(main)}</td>
                        <td>${escapeHtml(main.movie_partner)}</td>
                        <td>${escapeHtml(main.movie_discount_type)}</td>
                        <td>${escapeHtml(main.movie_max_discount)}</td>
                        <td>${escapeHtml(main.movie_frequency)}</td>
                        <td>${escapeHtml(main.movie_ticket_limit)}</td>
                        <td>${escapeHtml(main.movie_days)}</td>
                        <td>${escapeHtml(main.movie_notes)}</td>
                    </tr>` + oldRow(main, ['movie_partner','movie_discount_type','movie_max_discount','movie_frequency','movie_ticket_limit','movie_days','movie_notes'])).join('')}
                </tbody>
            </table>
        </div>`;
    }

    // Spa
    const spaRows = mains.filter(m => m.spa_partner || m.spa_notes || m.benefit_spa !== undefined);
    if (spaRows.length) {
        html += `
        <div class="mt-2">
            <h6 class="fw-bold text-primary"><i class="fas fa-spa me-1"></i> Spa/Wellness</h6>
            <table class="table table-bordered table-sm" style="font-size:0.75rem;">
                <thead><tr><th>Card ID</th><th>Partner</th><th>Discount %</th><th>Max Discount</th><th>Frequency</th><th>Notes</th></tr></thead>
                <tbody>
                    ${spaRows.map(main => `
                    <tr>
                        <td>${cid(main)}${statusBadge(main)}</td>
                        <td>${escapeHtml(main.spa_partner)}</td>
                        <td>${escapeHtml(main.spa_discount)}</td>
                        <td>${escapeHtml(main.spa_max_discount)}</td>
                        <td>${escapeHtml(main.spa_frequency)}</td>
                        <td>${escapeHtml(main.spa_notes)}</td>
                    </tr>` + oldRow(main, ['spa_partner','spa_discount','spa_max_discount','spa_frequency','spa_notes'])).join('')}
                </tbody>
            </table>
        </div>`;
    }

    // Milestone
    html += `
    <div class="mt-2">
        <h6 class="fw-bold text-primary"><i class="fas fa-flag-checkered me-1"></i> Milestone Bonus</h6>
        <table class="table table-bordered table-sm" style="font-size:0.75rem;">
            <thead><tr><th>Card ID</th><th>Slab #</th><th>Amount Spent</th><th>Period</th><th>Benefit Value</th><th>Benefit Type</th><th>Comment</th></tr></thead>
            <tbody>
                ${slabs.length ? slabs.map((s, idx) => `
                    <tr>
                        <td>${escapeHtml(s.cardId || s.id)}</td>
                        <td>${escapeHtml(s.slab_no || idx+1)}</td>
                        <td>${escapeHtml(s.milestone_amount)}</td>
                        <td>${escapeHtml(s.milestone_period)}</td>
                        <td>${escapeHtml(s.milestone_benefit_value)}</td>
                        <td>${escapeHtml(s.milestone_benefit_type)}</td>
                        <td>${escapeHtml(s.milestone_benefit_comment)}</td>
                    </tr>
                `).join('') : `<tr><td colspan="7" class="text-muted text-center">No slabs defined</td></tr>`}
            </tbody>
        </table>
    </div>`;

    // Partner Programs
    html += `
    <div class="mt-2">
        <h6 class="fw-bold text-primary"><i class="fas fa-handshake me-1"></i> Partner Programs</h6>
        <table class="table table-bordered table-sm" style="font-size:0.75rem;">
            <thead><tr><th>Card ID</th><th>#</th><th>Program</th><th>Conversion Ratio</th><th>Min Transfer</th><th>Transfer Time</th></tr></thead>
            <tbody>
                ${partners.length ? partners.map((p, idx) => `
                    <tr>
                        <td>${escapeHtml(p.cardId || p.id)}</td>
                        <td>${escapeHtml(p.partner_no || idx+1)}</td>
                        <td>${escapeHtml(p.partner_program)}</td>
                        <td>${escapeHtml(p.partner_ratio)}</td>
                        <td>${escapeHtml(p.partner_minTransfer)}</td>
                        <td>${escapeHtml(p.partner_transferTime)}</td>
                    </tr>
                `).join('') : `<tr><td colspan="6" class="text-muted text-center">No partner programs</td></tr>`}
            </tbody>
        </table>
    </div>`;

    container.innerHTML = html;
}

function handleBenefitExcelImportTable(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const json = smartSheetToJson(pickSheet(workbook, 'Preferred Benefits'));
            if (json.length === 0) {
                alert('The Excel file is empty.');
                return;
            }
            // This is the bulk "Import Benefits" preview page — show every card in the
            // sheet, each correctly labeled by its own Card ID (not filtered to one card).
            const mainRows = json.filter(r => !r.slab_no && !r.partner_no);
            const slabRows = json.filter(r => r.slab_no);
            const partnerRows = json.filter(r => r.partner_no);

            importedBenefitsData = {
                main: mainRows[0] || {},   // kept for saveBenefitImportData() backward-compat (first card)
                mains: mainRows,           // full multi-card list used by the preview render
                slabs: slabRows,
                partners: partnerRows
            };
            renderBenefitImportTablesStandalone(importedBenefitsData);
            document.getElementById('benefitExcelImportInput').value = '';
        } catch (err) {
            alert('Error reading Excel file: ' + err.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

function handleBenefitExcelImport(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const json = smartSheetToJson(pickSheet(workbook, 'Preferred Benefits'));
            if (json.length === 0) {
                alert('The Excel file is empty.');
                return;
            }
            const mainRow = json.find(r => !r.slab_no && !r.partner_no) || json[0];
            const cid = String(mainRow.cardId || mainRow.id || '').trim().toLowerCase();
            const sameCard = (r) => !cid || String(r.cardId || r.id || '').trim().toLowerCase() === cid;
            const slabRows = json.filter(r => r.slab_no && sameCard(r));
            const partnerRows = json.filter(r => r.partner_no && sameCard(r));
            importedBenefitsData = { main: mainRow, slabs: slabRows, partners: partnerRows };
            saveBenefitImportData();
            document.getElementById('benefitExcelInput').value = '';
        } catch (err) {
            alert('Error reading Excel file: ' + err.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

function clearBenefitImportData() {
    importedBenefitsData = null;
    document.getElementById('benefitExcelImportInput').value = '';
    renderBenefitImportTablesStandalone(null);
}

function saveBenefitImportData() {
    if (!importedBenefitsData || !importedBenefitsData.main) {
        alert('No benefit data to save. Please import an Excel file first.');
        return;
    }
    const main = importedBenefitsData.main;
    const slabs = importedBenefitsData.slabs || [];
    const partners = importedBenefitsData.partners || [];

    const parseBool = (val) => {
        if (val === undefined || val === null) return false;
        const v = String(val).toUpperCase();
        return (v === 'TRUE' || v === 'YES' || v === '1');
    };

    // Activate each benefit's checkbox + details panel based on whether its
    // own detail fields are present in the imported row (the old benefit_*
    // yes/no flags were removed from this sheet since Card Details already
    // has them - presence of detail data is now what turns a section on).

    // Golf
    if (main.golf_courses !== undefined || main.golf_notes !== undefined || main.benefit_golf !== undefined) {
        const golfDetails = document.getElementById('benefit_golf_details');
        if (golfDetails) {
            document.getElementById('benefit_golf').checked = true;
            golfDetails.style.display = '';
            golfDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            const mapGolf = { 'golf_courses': 'golf_courses', 'golf_rounds': 'golf_rounds', 'golf_period': 'golf_period', 'golf_notes': 'golf_notes' };
            for (const [col, id] of Object.entries(mapGolf)) {
                const el = document.getElementById(id);
                if (el && main[col] !== undefined) el.value = main[col];
            }
        }
    }

    // Lounge
    if (main.lounge_program !== undefined || main.lounge_dom_visits !== undefined) {
        const loungeDetails = document.getElementById('benefit_lounge_details');
        if (loungeDetails) {
            document.getElementById('benefit_lounge').checked = true;
            loungeDetails.style.display = '';
            loungeDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            const mapLounge = {
                'lounge_program': 'lounge_program',
                'lounge_dom_visits': 'lounge_dom_visits',
                'lounge_dom_period': 'lounge_dom_period',
                'lounge_dom_frequency': 'lounge_dom_frequency',
                'lounge_dom_criteria': 'lounge_dom_criteria',
                'lounge_int_visits': 'lounge_int_visits',
                'lounge_int_period': 'lounge_int_period',
                'lounge_int_frequency': 'lounge_int_frequency',
                'lounge_int_criteria': 'lounge_int_criteria'
            };
            for (const [col, id] of Object.entries(mapLounge)) {
                const el = document.getElementById(id);
                if (el && main[col] !== undefined) el.value = main[col];
            }
        }
    }

    // Milestone
    if (slabs.length > 0) {
        document.getElementById('benefit_milestone').checked = true;
        document.getElementById('benefit_milestone').dispatchEvent(new Event('change'));
        const milestoneContainer = document.getElementById('milestoneSlabsContainer');
        if (milestoneContainer) {
            milestoneContainer.innerHTML = '';
            window.milestoneCount = 0;
            slabs.forEach((s) => {
                window.milestoneCount++;
                const slabData = {
                    amount: s.milestone_amount || '',
                    period: s.milestone_period || '',
                    benefitValue: s.milestone_benefit_value || '',
                    benefitType: s.milestone_benefit_type || '',
                    benefitComment: s.milestone_benefit_comment || ''
                };
                milestoneContainer.insertAdjacentHTML('beforeend', createMilestoneSlab(window.milestoneCount, slabData));
            });
        }
    }

    // Partner Programs
    if (partners.length > 0) {
        document.getElementById('benefit_partnerProgram').checked = true;
        document.getElementById('benefit_partnerProgram').dispatchEvent(new Event('change'));
        const partnerContainer = document.getElementById('partnerProgramContainer');
        if (partnerContainer) {
            partnerContainer.innerHTML = '';
            window.partnerCount = 0;
            partners.forEach((p) => {
                window.partnerCount++;
                const rowData = {
                    program: p.partner_program || '',
                    ratio: p.partner_ratio || '',
                    minTransfer: p.partner_minTransfer || '',
                    transferTime: p.partner_transferTime || ''
                };
                partnerContainer.insertAdjacentHTML('beforeend', createPartnerRow(window.partnerCount, rowData));
            });
        }
    }

    // Insurance
    const insuranceFields = ['ins_provider', 'ins_coverage', 'ins_policyLink'];
    let hasInsurance = insuranceFields.some(f => main[f] !== undefined);
    if (hasInsurance) {
        const insDetails = document.getElementById('benefit_insurance_details');
        if (insDetails) {
            document.getElementById('benefit_insurance').checked = true;
            insDetails.style.display = '';
            insDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            const textFields = ['ins_provider', 'ins_coverage', 'ins_policyLink'];
            textFields.forEach(id => {
                const el = document.getElementById(id);
                if (el && main[id] !== undefined) el.value = main[id];
            });
        }
    }

    // Fee Waiver
    if (main.fee_waiver_spend !== undefined || main.fee_waiver_period !== undefined) {
        const feeWaiverDetails = document.getElementById('benefit_feeWaiver_details');
        if (feeWaiverDetails) {
            document.getElementById('benefit_feeWaiver').checked = true;
            feeWaiverDetails.style.display = '';
            feeWaiverDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            if (main.fee_waiver_spend !== undefined) document.getElementById('fee_waiver_spend').value = main.fee_waiver_spend;
            if (main.fee_waiver_period !== undefined) document.getElementById('fee_waiver_period').value = main.fee_waiver_period;
        }
    }

    // Fuel
    if (main.fuel_rate !== undefined || main.fuel_max_waiver !== undefined) {
        const fuelDetails = document.getElementById('benefit_fuel_details');
        if (fuelDetails) {
            document.getElementById('benefit_fuel').checked = true;
            fuelDetails.style.display = '';
            fuelDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            const mapFuel = {
                'fuel_rate': 'fuel_rate',
                'fuel_max_waiver': 'fuel_max_waiver',
                'fuel_period': 'fuel_waiver_period',
                'fuel_waiver_period': 'fuel_waiver_period',
                'fuel_min_tx': 'fuel_min_tx',
                'fuel_max_tx': 'fuel_max_tx',
                'fuel_max_tx_count': 'fuel_max_tx_count',
                'fuel_count_period': 'fuel_count_period'
            };
            for (const [col, id] of Object.entries(mapFuel)) {
                const el = document.getElementById(id);
                if (el && main[col] !== undefined) el.value = main[col];
            }
        }
    }

    // Welcome
    if (main.welcome_value !== undefined || main.welcome_benefit_type !== undefined || main.welcome_free_text !== undefined) {
        const welcomeDetails = document.getElementById('benefit_welcome_details');
        if (welcomeDetails) {
            document.getElementById('benefit_welcome').checked = true;
            welcomeDetails.style.display = '';
            welcomeDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            if (main.welcome_value !== undefined) document.getElementById('welcome_value').value = main.welcome_value;
            if (main.welcome_benefit_type !== undefined) document.getElementById('welcome_benefit_type').value = main.welcome_benefit_type;
            if (main.welcome_free_text !== undefined) document.getElementById('welcome_free_text').value = main.welcome_free_text;
        }
    }

    // Concierge
    if (main.concierge_notes !== undefined) {
        const conciergeDetails = document.getElementById('benefit_concierge_details');
        if (conciergeDetails) {
            document.getElementById('benefit_concierge').checked = true;
            conciergeDetails.style.display = '';
            conciergeDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            document.getElementById('concierge_notes').value = main.concierge_notes;
        }
    }

    // Dining
    const diningFields = ['dining_partner','dining_discount_type','dining_max_discount','dining_frequency','dining_min_spend','dining_notes'];
    if (diningFields.some(f => main[f] !== undefined)) {
        const diningDetails = document.getElementById('benefit_dining_details');
        if (diningDetails) {
            document.getElementById('benefit_dining').checked = true;
            diningDetails.style.display = '';
            diningDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            diningFields.forEach(col => {
                const el = document.getElementById(col);
                if (el && main[col] !== undefined) el.value = main[col];
            });
        }
    }

    // Movie
    const movieFields = ['movie_partner','movie_discount_type','movie_max_discount','movie_frequency','movie_ticket_limit','movie_days','movie_notes'];
    if (movieFields.some(f => main[f] !== undefined)) {
        const movieDetails = document.getElementById('benefit_movie_details');
        if (movieDetails) {
            document.getElementById('benefit_movie').checked = true;
            movieDetails.style.display = '';
            movieDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            movieFields.forEach(col => {
                const el = document.getElementById(col);
                if (el && main[col] !== undefined) el.value = main[col];
            });
        }
    }

    // Spa
    const spaFields = ['spa_partner','spa_discount','spa_max_discount','spa_frequency','spa_notes'];
    if (spaFields.some(f => main[f] !== undefined)) {
        const spaDetails = document.getElementById('benefit_spa_details');
        if (spaDetails) {
            document.getElementById('benefit_spa').checked = true;
            spaDetails.style.display = '';
            spaDetails.querySelectorAll('input, select').forEach(el => el.disabled = false);
            spaFields.forEach(col => {
                const el = document.getElementById(col);
                if (el && main[col] !== undefined) el.value = main[col];
            });
        }
    }

    alert('✅ Preferred Benefits saved to the form!');
    importedBenefitsData = null;
    document.getElementById('benefitExcelInput').value = '';
}

// ================================================================
// 13. IMPORT MCC STANDALONE PAGE
// ================================================================

let importedMccData = [];
const MCC_IMPORT_COLUMNS = ['Card', 'Offer ID', 'MCC', 'Inclusion', 'Exclusion'];

function buildImportMccPanel() {
    return `
    <div class="import-panel">
        <div class="row g-3 mb-4">
            <div class="col-12" style="margin-top: 0;">
                <div class="upload-layout">
                    <div class="upload-zone-button-wrapper">
                    <div>
                        <div class="upload-icon-badge"><i class="fas fa-cloud-arrow-up"></i></div>
                        <button class="btn btn-primary btn-upload" onclick="document.getElementById('mccExcelImportInput').click()">
                            <i class="fas fa-file-arrow-up me-2"></i> Choose MCC Excel File
                        </button>
                        <small class="text-muted d-block mt-1">Upload your Excel file with MCC data</small>
                        <input type="file" id="mccExcelImportInput" accept=".xlsx,.xls" style="display:none;" onchange="handleMccExcelImportTable(event)">
                    </div>
                    </div>
                    ${DIFF_COLOR_LEGEND_HTML}
                </div>
            </div>
        </div>
        <div id="mccResearchBox" hidden>
            ${researchBankInput()}
            <div class="d-flex gap-2 mb-2">
                <button class="btn btn-success btn-sm" onclick="saveSheetImport('importMcc')"><i class="fas fa-database me-1"></i> Save to rs_mcc</button>
                <button class="btn btn-outline-secondary btn-sm" onclick="sheetImportState['importMcc']=[];document.getElementById('mccResearchBox').hidden=true;document.getElementById('mccImportTableContainer').hidden=false">Close</button>
            </div>
            <div id="si_preview_importMcc"></div>
        </div>
        <div class="mb-2"><button class="btn btn-outline-primary btn-sm" onclick="viewSavedMccResearch()"><i class="fas fa-table me-1"></i> View saved research MCC (rs_mcc)</button></div>
        <div id="mccImportTableContainer">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h6 class="fw-bold">Imported MCC Data <span id="mccRecordCount" class="badge bg-primary">0 records</span></h6>
                <div class="d-flex gap-2">
                    <button class="btn btn-primary btn-sm" onclick="compareMccWithDatabase()"><i class="fas fa-code-compare me-1"></i>Compare with Database</button>
                    <button class="btn btn-outline-success btn-sm" onclick="exportMccImportData()"><i class="fas fa-download me-1"></i>Export CSV</button>
                    <button class="btn btn-outline-secondary btn-sm" onclick="clearMccImportData()"><i class="fas fa-times me-1"></i>Clear</button>
                </div>
            </div>
            <div id="mccComparisonSummary" style="display:none;" class="mb-3"></div>
            <div class="mb-3">
                <input type="text" id="mccImportSearchInput" class="form-control form-control-sm" placeholder="Search MCC data..." oninput="filterMccImportTable(this.value)">
            </div>
            <div class="table-responsive" style="max-height: 500px; overflow-y: auto; border: 1px solid #e2e8f0; border-radius: 8px;">
                <table class="table table-bordered table-striped table-hover mb-0" id="mccImportTable">
                    <thead id="mccImportTableHead" class="sticky-top bg-white"></thead>
                    <tbody id="mccImportTableBody"></tbody>
                </table>
            </div>
            <div class="d-flex justify-content-end mt-3">
                <small class="text-muted">Saving happens on the <strong>Import From Excel</strong> page.</small>
            </div>
        </div>
    </div>
    `;
}

function renderMccImportTable(data) {
    const thead = document.getElementById('mccImportTableHead');
    const tbody = document.getElementById('mccImportTableBody');
    if (!thead || !tbody) return;   // MCC page now uses the generic sheet importer
    let filtered = data;
    if (mccStatusFilter === 'invalid') filtered = filtered.filter(r => validateMccRow(r).size > 0);
    else if (mccStatusFilter !== 'all') filtered = filtered.filter(r => r._status === mccStatusFilter);
    if (mccColumnFilter !== 'all') filtered = filtered.filter(r => r._status === 'new' || !r._dbMatch || String(genericVal(r, mccColumnFilter)).trim() !== String(genericVal(r._dbMatch, mccColumnFilter)).trim());
    const hasStatus = data.some(r => r._status);

    const colCount = MCC_IMPORT_COLUMNS.length + (hasStatus ? 1 : 0);
    let theadHtml = hasStatus ? diffLegendStickyRow(colCount) : '';
    theadHtml += '<tr>';
    if (hasStatus) theadHtml += `<th class="status-col-header" style="font-size:0.75rem; font-weight:600; color:#475569;">Status</th>`;
    MCC_IMPORT_COLUMNS.forEach(col => {
        theadHtml += `<th class="text-nowrap" style="font-size:0.75rem; font-weight:600; color:#475569;">${escapeHtml(col)}</th>`;
    });
    theadHtml += '</tr>';
    thead.innerHTML = theadHtml;
    thead.classList.toggle('has-legend-row', hasStatus);

    if (!filtered || filtered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${colCount}" class="text-center text-muted py-3">No MCC data to display. Please import an Excel file.</td></tr>`;
        return;
    }
    tbody.innerHTML = diffRowsHtml(filtered, MCC_IMPORT_COLUMNS, hasStatus, validateMccRow);
}

// Research-style MCC sheet (Card Variant / Rule Type / Category / MCC Code / Treatment, several
// codes per cell like "5462; 5812"). Explodes to one row per 4-digit code, like mcc_rules stores
// them. Rows with no numeric code ("Not published…") are skipped. Card Variant is resolved to a
// Card ID via cards.product; unmatched names are kept as typed and flagged invalid.
async function mccRowsFromResearchSheet(json, headers) {
    const h = name => headers.find(x => x.trim().toLowerCase() === name);
    const key = { card: h('card variant') || h('card'), rule: h('rule type'), cat: h('category / merchant type'),
                  code: h('mcc code'), treat: h('treatment'), cond: h('condition / rule') };
    const norm = s => String(s || '').toLowerCase().replace(/credit card|card/g, '').replace(/[^a-z0-9]/g, '');
    const cards = await RGDB.fetchCards();
    const idFor = name => { const n = norm(name); const c = n && cards.find(c => norm(c.product) === n); return c ? c.card_id : String(name || '').trim(); };
    const out = [];
    json.forEach(r => {
        const codes = String(r[key.code] || '').match(/\b\d{4}\b/g) || [];
        const variant = r[key.card], rule = String(r[key.rule] || '').toLowerCase();
        const exc = rule.includes('exclusion');
        const text = [r[key.cat], r[key.treat]].filter(Boolean).join(': ');
        const slug = String(variant || '').toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '');
        [...new Set(codes)].forEach(code => out.push({
            'Card': idFor(variant), 'Offer ID': `${slug}-MCC-${code}-${exc ? 'EXC' : 'INC'}`, 'MCC': code,
            'Inclusion': exc ? 'N/A' : text, 'Exclusion': exc ? text : 'N/A'
        }));
    });
    return out;
}

function showMccResearch() {
    document.getElementById('mccResearchBox').hidden = false;
    document.getElementById('mccImportTableContainer').hidden = true;
    renderSheetImportPreview('importMcc');
}

// Saved research MCC rows (rs_mcc), shown in the same preview
async function viewSavedMccResearch() {
    const def = window.RESEARCH_SCHEMA['MCC'];
    const rows = await RGDB.fetchTable(def.table);
    sheetImportState['importMcc'] = [{ def, sheetName: 'MCC', rows: rows.map(r => Object.fromEntries(def.cols.map(c => [c, r[c] ?? '']))), compared: false }];
    showMccResearch();
    if (!rows.length) alert('rs_mcc is empty: nothing saved yet.');
}

function handleMccExcelImportTable(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            // research layout is detected on the raw first row: smartSheetToJson would skip 2 rows
            // (template banner) when it does not recognise the header and drop real data.
            const rawHdr = (XLSX.utils.sheet_to_json(pickSheet(workbook, 'MCC'), { header: 1, defval: '' })[0] || []).map(h => String(h).trim().toLowerCase());
            const isResearch = rawHdr.includes('mcc code');
            const json = isResearch ? [{}] : smartSheetToJson(pickSheet(workbook, 'MCC'));
            if (json.length === 0) {
                alert('The Excel file is empty.');
                return;
            }
            const headers = Object.keys(json[0]);
            let mappedData;
            if (isResearch) {
                // research-format MCC sheet: store as-is in rs_mcc (separate from mcc_rules)
                const def = window.RESEARCH_SCHEMA['MCC'];
                researchMeta.file = file.name; setResearchBank(bankFromFile(file.name));
                const rows =extractSheetRowsForDef(workbook, workbook.SheetNames.find(n => n.trim().toLowerCase() === 'mcc'), def);
                sheetImportState['importMcc'] = [{ def, sheetName: 'MCC', rows, compared: false }];
                importedMccData = [];
                document.getElementById('mccExcelImportInput').value = '';
                showMccResearch();
                return;
            }
            sheetImportState['importMcc'] = [];
            if (document.getElementById('mccResearchBox')) document.getElementById('mccResearchBox').hidden = true;
            mappedData = json.map(row => {
                const newRow = {};
                MCC_IMPORT_COLUMNS.forEach(col => {
                    const matchedKey = headers.find(h => h.toLowerCase() === col.toLowerCase());
                    newRow[col] = matchedKey ? row[matchedKey] : '';
                });
                return newRow;
            });
            importedMccData = mappedData;
            renderMccImportTable(importedMccData);
            document.getElementById('mccRecordCount').textContent = `${importedMccData.length} records`;
            document.getElementById('mccExcelImportInput').value = '';
        } catch (err) {
            alert('Error reading Excel file: ' + err.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

function filterMccImportTable(query) {
    if (!query || query.trim() === '') {
        renderMccImportTable(importedMccData);
        document.getElementById('mccRecordCount').textContent = `${importedMccData.length} records`;
        return;
    }
    query = query.toLowerCase().trim();
    const filtered = importedMccData.filter(row => {
        return Object.values(row).some(val => {
            if (val === null || val === undefined) return false;
            return String(val).toLowerCase().includes(query);
        });
    });
    renderMccImportTable(filtered);
    document.getElementById('mccRecordCount').textContent = `${filtered.length} records (filtered)`;
}

function clearMccImportData() {
    importedMccData = [];
    document.getElementById('mccExcelImportInput').value = '';
    mccStatusFilter = 'all'; mccColumnFilter = 'all';
    document.getElementById('mccComparisonSummary').style.display = 'none';
    renderMccImportTable([]);
    document.getElementById('mccRecordCount').textContent = '0 records';
    document.getElementById('mccImportSearchInput').value = '';
}

function exportMccImportData() {
    if (importedMccData.length === 0) {
        alert('No data to export.');
        return;
    }
    const headers = MCC_IMPORT_COLUMNS;
    let csv = headers.join(',') + '\n';
    importedMccData.forEach(row => {
        const vals = headers.map(h => {
            let val = row[h] !== undefined && row[h] !== null ? row[h] : '';
            if (typeof val === 'string' && (val.includes(',') || val.includes('"') || val.includes('\n'))) {
                val = '"' + val.replace(/"/g, '""') + '"';
            }
            return val;
        });
        csv += vals.join(',') + '\n';
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'imported_mcc.csv';
    a.click();
    URL.revokeObjectURL(url);
}

async function saveMccImportData() {
    if (importedMccData.length === 0) {
        alert('No MCC data to save. Please import an Excel file first.');
        return;
    }
    if (await RGDB.saveMcc(importedMccData)) {
        alert(`✅ ${importedMccData.length} MCC records saved to Supabase.`);
    }
}

// ================================================================
// 13b. EXTRACT BENEFITS -> EXCEL
// ================================================================

// Extract Benefits checkboxes: one per workbook sheet, reading its wb_* table.
// Built straight from WORKBOOK_SCHEMA so it can't drift out of sync.
//   label (trimmed sheet name)  ->  { table }
const BENEFIT_EXTRACT_MAP = Object.fromEntries(
    Object.values(window.WORKBOOK_SCHEMA || {}).map(def => [def.label, { table: def.table }])
);

function getBenefitCategories() {
    return Object.keys(BENEFIT_EXTRACT_MAP);
}

function buildExtractBenefitsPanel() {
    return `
    <div class="import-panel">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h6 class="fw-bold m-0"><i class="fas fa-gift me-2"></i>Select benefits to extract</h6>
            <div class="d-flex gap-2">
                <button class="btn btn-outline-secondary btn-sm" onclick="toggleAllExtractBenefits(true)">Select all</button>
                <button class="btn btn-outline-secondary btn-sm" onclick="toggleAllExtractBenefits(false)">Deselect all</button>
            </div>
        </div>
        <div class="row g-2 mb-4" id="extractBenefitsCheckList">
            ${getBenefitCategories().map((label, i) =>
                `<div class="col-md-3 col-sm-6">${
                    createCheckbox(`extractBenefit_${i}`, label, false)
                        .replace('type="checkbox"', `type="checkbox" value="${escapeHtml(label)}"`)
                }</div>`
            ).join('')}
        </div>
        <div class="d-flex justify-content-end">
            <button class="btn btn-success" onclick="extractSelectedBenefits()">
                <i class="fas fa-file-excel me-2"></i>Extract to Excel
            </button>
        </div>
    </div>
    `;
}

function toggleAllExtractBenefits(state) {
    document.querySelectorAll('#extractBenefitsCheckList input[type="checkbox"]')
        .forEach(cb => { cb.checked = state; });
}

// Fetch each checked benefit table from Supabase, one worksheet per benefit, download .xlsx.
async function extractSelectedBenefits() {
    const selected = [...document.querySelectorAll('#extractBenefitsCheckList input[type="checkbox"]:checked')]
        .map(cb => cb.value);
    if (selected.length === 0) { alert('Select at least one benefit.'); return; }

    const wb = XLSX.utils.book_new();
    let total = 0;
    for (const label of selected) {
        const cfg = BENEFIT_EXTRACT_MAP[label];
        if (!cfg) continue;
        const rows = (await RGDB.fetchTable(cfg.table)).map(r => {
            const { id, imported_at, ...rest } = r;   // drop surrogate/audit columns
            return rest;
        });
        total += rows.length;
        const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [{ note: 'no rows' }]);
        XLSX.utils.book_append_sheet(wb, ws, label.substring(0, 31));
    }
    if (total === 0) { alert('No matching records in the database for the selected benefits.'); return; }
    XLSX.writeFile(wb, 'extracted_benefits.xlsx');
}

// ================================================================
// 13d. ALL DATA CHECK — one search box: enter a Card ID, see every table's
// rows for that card (card details, each benefit, offers, mcc) — one table each.
// ================================================================

function buildAllDataPanel() {
    const instTypes = (IMPORT_VALID_OPTIONS.instrument_type || []);
    const sel = (id, label, opts) => `
        <div class="col-md-4 col-sm-6 mb-2">
            ${createSelectField(id, label, opts, '', `allDataDepChange('${id}')`)}
        </div>`;
    return `
    <div class="import-panel">
        <h6 class="fw-bold m-0 mb-1"><i class="fas fa-magnifying-glass me-2"></i>All Data Check</h6>
        <small class="text-muted d-block mb-3">Search by Card ID, or by Type / Issuer / Variant / Network / Sub Network.</small>
        <div class="input-group mb-2" style="max-width:520px;">
            <input type="text" id="allDataSearch" class="form-control" placeholder="Card ID (e.g. HDFC-INF-DIN-0001)"
                   onkeydown="if(event.key==='Enter') runAllDataSearch()">
            <button class="btn btn-primary" onclick="runAllDataSearch()"><i class="fas fa-search me-1"></i> Search</button>
        </div>
        <div class="text-muted small mb-2">— or —</div>
        <div class="row g-2" id="allDataFilters">
            ${sel('adf_type', 'Type', instTypes)}
            ${sel('adf_issuer', 'Issuer/Bank', Object.keys(ISSUER_PRODUCTS))}
            ${sel('adf_product', 'Variant', [])}
            ${sel('adf_network', 'Network', Object.keys(NETWORKS))}
            ${sel('adf_subNetwork', 'Sub Network', [])}
            <div class="col-md-4 col-sm-6 mb-2 d-flex align-items-center gap-2">
                <button class="btn btn-primary btn-sm" onclick="runAllDataSearch()"><i class="fas fa-search me-1"></i> Search by filters</button>
                <button class="btn btn-outline-secondary btn-sm" onclick="clearAllDataFilters()">Clear</button>
            </div>
        </div>
        <div id="allDataResults" class="mt-2"><p class="text-muted">No search yet.</p></div>
    </div>`;
}

// Variant depends on Issuer; Sub Network depends on Network.
function allDataDepChange(id) {
    if (id === 'adf_issuer') {
        setSelectOptions('adf_product', ISSUER_PRODUCTS[document.getElementById('adf_issuer').value] || []);
    } else if (id === 'adf_network') {
        setSelectOptions('adf_subNetwork', subNetOptions(document.getElementById('adf_network').value));
    }
}
function clearAllDataFilters() {
    ['adf_type', 'adf_issuer', 'adf_product', 'adf_network', 'adf_subNetwork'].forEach(i => {
        const el = document.getElementById(i); if (el) el.value = '';
    });
}

// Every source table + the column that holds the card id.
function allDataSources() {
    const list = [];
    const S = window.WORKBOOK_SCHEMA || {};
    // card master first, then the rest in a sensible order
    const order = ['Card Details', 'Lounge Details', 'Golf Benefits', 'Dining Discounts', 'Movie BOGO',
        'Spa-Wellness Privileges', 'Concierge Service', 'Insurance Benefits', 'Fee Waiver',
        'Fuel Surcharge Waiver', 'Welcome Benefits-Bonus', 'Milestone Details', 'Partner Program Details',
        'Reward Structure', 'Token Enabled', 'UPI Supported', 'offers', 'mcc'];
    const byLabel = {};
    Object.values(S).forEach(d => { byLabel[d.label] = d; });
    order.forEach(lbl => { if (byLabel[lbl]) list.push(byLabel[lbl]); });
    Object.values(S).forEach(d => { if (!list.includes(d)) list.push(d); });
    return list;
}

function allDataTableHtml(def, rows) {
    const cols = def.cols.filter(c => c !== 'id' && c !== 'imported_at');
    const head = cols.map(c => `<th class="text-nowrap" style="font-size:.68rem;">${escapeHtml(c)}</th>`).join('');
    const body = rows.map(r =>
        `<tr>${cols.map(c => `<td style="font-size:.68rem;">${escapeHtml(r[c])}</td>`).join('')}</tr>`
    ).join('');
    return `
    <div class="mb-4">
        <h6 class="fw-bold text-primary mb-1">${escapeHtml(def.label)}
            <span class="badge bg-primary">${rows.length}</span>
            <span class="text-muted small">${escapeHtml(def.table)}</span></h6>
        <div class="table-responsive" style="max-height:340px; overflow:auto; border:1px solid #e2e8f0; border-radius:8px;">
            <table class="table table-bordered table-sm table-striped mb-0">
                <thead class="sticky-top bg-white"><tr>${head}</tr></thead>
                <tbody>${body}</tbody>
            </table>
        </div>
    </div>`;
}

async function runAllDataSearch() {
    const out = document.getElementById('allDataResults');
    if (!window.WORKBOOK_SCHEMA) { out.innerHTML = '<p class="text-danger">workbook_schema.js not loaded.</p>'; return; }

    const id = (document.getElementById('allDataSearch').value || '').trim();
    const fv = (i) => (document.getElementById(i) || {}).value || '';
    const filters = {
        instrument_type: fv('adf_type'), issuer: fv('adf_issuer'), product: fv('adf_product'),
        network: fv('adf_network'), sub_network: fv('adf_subNetwork'),
    };
    const anyFilter = Object.values(filters).some(Boolean);

    if (!id && !anyFilter) { out.innerHTML = '<p class="text-danger">Enter a Card ID or pick at least one filter.</p>'; return; }
    out.innerHTML = '<p class="text-muted">Searching…</p>';

    // Resolve to a set of card ids.
    let cardIds = [], label;
    if (id) {
        cardIds = [id];
        label = `Card <strong>${escapeHtml(id)}</strong>`;
    } else {
        const f = { ...filters };
        if (f.sub_network) f.sub_network = '%' + f.sub_network + '%';   // stored value may keep the network word
        const wbHits = await RGDB.fetchByFilter('wb_card_details', f);
        const cardsHits = await RGDB.fetchByFilter('cards', {
            instrument_type: filters.instrument_type, issuer: filters.issuer, product: filters.product,
            network: filters.network, sub_network: filters.sub_network ? '%' + filters.sub_network + '%' : '',
        });
        cardIds = [...new Set([
            ...wbHits.map(r => r.card_id), ...cardsHits.map(r => r.card_id),
        ].filter(Boolean).map(String))];
        const parts = Object.entries(filters).filter(([, v]) => v).map(([k, v]) => escapeHtml(`${k}=${v}`));
        label = `${parts.join(' · ')} → ${cardIds.length} card(s)`;
        if (!cardIds.length) { out.innerHTML = `<p class="text-muted">No cards match ${parts.join(' · ')}.</p>`; return; }
    }

    const sources = allDataSources();
    const results = await Promise.all(sources.map(def =>
        RGDB.fetchWhereIn(def.table, def.cardIdCol, cardIds).then(rows => ({ def, rows }))
    ));

    const withData = results.filter(r => r.rows.length);
    if (!withData.length) {
        out.innerHTML = `<p class="text-muted">No rows found (${label}).</p>`;
        return;
    }
    const totalRows = withData.reduce((n, r) => n + r.rows.length, 0);
    out.innerHTML = `<p class="small text-muted">${label} — ${totalRows} rows across ${withData.length} table(s).</p>`
        + withData.map(r => allDataTableHtml(r.def, r.rows)).join('');
}

// ================================================================
// 13c. BENEFIT DETAIL ARCHITECTURE  (Credit_Card_Data_Capture_Specification V3, §8 + §4)
// Spec config lives in js/benefit_spec.js. This renders it as forms with the
// controlled-vocabulary dropdowns.
// ================================================================

// Infer an input type from a spec field name when it isn't an explicit dropdown tuple.
function benefitFieldType(id) {
    if (/_url$/.test(id)) return 'url';
    if (/(^|_)(date|from|to|deadline)$/.test(id) || /_date$/.test(id)) return 'date';
    if (/mcc/i.test(id)) return 'text';
    if (/(_rate|_percent|_amount|_value|_fee|_cap|_count|_rounds|_sessions|_tickets|_visits|_score|_days|_limit|_threshold|_transaction|_spend|_bill|_points|_multiplier|_timeline|_duration|_period_days|_min|_max|per_rupee|per_period)$/.test(id)) return 'number';
    if (/^(min|max)_/.test(id)) return 'number';
    if (/(_required|_included|_allowed|_eligible|_excluded|_only|_enabled|_supported|_available|_match|_reversal|_waiver|_upgrade|_linkage)$/.test(id)) return 'bool';
    if (['boarding_pass_required', 'dcc_supported', 'p2p_eligible', 'room_upgrade', 'status_benefit',
        'upgrade_benefit', 'breakfast', 'caddie_included', 'guest_allowed', 'reservation_required',
        'booking_required', 'dine_in_only', 'tip_excluded', 'tax_excluded', 'international_support',
        'travel_requirement', 'automatic_waiver', 'partial_waiver_allowed', 'lesson_available',
        'merchant_transaction_eligible', 'international_reward_eligible', 'upi_enabled',
        'meet_and_greet'].includes(id)) return 'bool';
    return 'text';
}

function benefitFieldControl(spec) {
    const [id, kind, vocabKey] = Array.isArray(spec) ? spec : [spec];
    const label = id.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
    const type = kind || benefitFieldType(id);
    let control;
    if (type === 'select' || type === 'multi') {
        const opts = sortOptions(window.BENEFIT_VOCAB[vocabKey] || []).map(o => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('');
        control = `<select class="form-select form-select-sm" data-bfield="${id}" ${type === 'multi' ? 'multiple' : ''}>
            ${type === 'multi' ? '' : '<option value=""></option>'}${opts}</select>`;
    } else if (type === 'bool') {
        control = `<select class="form-select form-select-sm" data-bfield="${id}"><option value=""></option><option>Yes</option><option>No</option><option>Conditional</option></select>`;
    } else if (type === 'date') {
        control = `<input type="date" class="form-control form-control-sm" data-bfield="${id}">`;
    } else if (type === 'number') {
        control = `<input type="number" step="any" class="form-control form-control-sm" data-bfield="${id}">`;
    } else if (type === 'url') {
        control = `<input type="url" class="form-control form-control-sm" placeholder="https://..." data-bfield="${id}">`;
    } else {
        control = `<input type="text" class="form-control form-control-sm" data-bfield="${id}">`;
    }
    return `<div class="col-md-4 col-sm-6 mb-2">
        <label class="form-label-sm mb-1">${label}${(type === 'select' || type === 'multi') ? ' <span class="text-primary">▾</span>' : ''}</label>
        ${control}
    </div>`;
}

// ================================================================
// 14. COLUMN GROUP TOGGLES & DATA COMPARISON
// ================================================================

const groupVisibility = {};
for (let i = 1; i <= 11; i++) { groupVisibility[`cardgrp-${i}`] = true; }
for (let i = 1; i <= 6; i++) { groupVisibility[`offergrp-${i}`] = true; }

let currentStatusFilter = 'all';
let databaseData = [];

// Reads a FIXED_COLUMNS field from a raw imported row, matching by COLUMN_ALIASES
// (same lookup renderImportTable used to do inline — now shared so compare & render agree).
function getColVal(row, key) {
    if (!row) return '';
    const aliases = COLUMN_ALIASES[key] || [key];
    const excelColumns = Object.keys(row);
    for (const alias of aliases) {
        const matchedKey = excelColumns.find(colName => colName.toLowerCase() === alias.toLowerCase());
        if (matchedKey && row[matchedKey] !== undefined && row[matchedKey] !== null && row[matchedKey] !== '') {
            return row[matchedKey];
        }
    }
    if (row[key] !== undefined && row[key] !== null) return row[key];
    return '';
}

// Writes back to whichever actual Excel column name matched (via the same alias
// lookup getColVal uses), so an inline-edited value lands in the field the rest
// of the code already reads from — not a brand-new duplicate property.
function setColVal(row, key, newValue) {
    const aliases = COLUMN_ALIASES[key] || [key];
    const excelColumns = Object.keys(row);
    for (const alias of aliases) {
        const matchedKey = excelColumns.find(colName => colName.toLowerCase() === alias.toLowerCase());
        if (matchedKey) { row[matchedKey] = newValue; return; }
    }
    row[key] = newValue;
}

// Returns the correct dropdown option list for a field — including the
// Issuer->Product and Network->SubNetwork dependent pairs — so a click-to-fix
// dropdown always matches what the real card form would show.
function getFieldOptions(key, row) {
    if (key === 'product') return ISSUER_PRODUCTS[getColVal(row, 'issuer')] || [];
    if (key === 'subNetwork') return subNetOptions(getColVal(row, 'network'));
    if (key === 'issuer') return Object.keys(ISSUER_PRODUCTS);
    if (key === 'network') return Object.keys(NETWORKS);
    if (key.startsWith('benefit_')) return ['Yes', 'No'];
    return IMPORT_VALID_OPTIONS[key] || [];
}

// Global row-reference table rebuilt on every renderImportTable() call so a
// click-to-fix dropdown can write straight back into the real importedData row.
let importRowRefs = [];

function openCellDropdown(td) {
    const idx = parseInt(td.dataset.rowIdx, 10);
    const key = td.dataset.colKey;
    const row = importRowRefs[idx];
    if (!row) return;
    const options = getFieldOptions(key, row);
    if (options.length === 0) return;
    const current = String(getColVal(row, key) || '');
    td.innerHTML = `<select class="form-select form-select-sm" style="font-size:0.72rem;"
        onclick="event.stopPropagation()" onchange="applyCellFix(this, ${idx}, this.closest('td').dataset.colKey)" onblur="renderImportTable(importedData)">
        <option value="">-- Select --</option>
        ${sortOptions(options).map(o => `<option value="${escapeHtml(o)}" ${o === current ? 'selected' : ''}>${escapeHtml(o)}</option>`).join('')}
    </select>`;
    td.querySelector('select').focus();
}

function applyCellFix(select, idx, key) {
    const row = importRowRefs[idx];
    if (!row) return;
    setColVal(row, key, select.value);
    renderImportTable(importedData);
}

// Matches a card to the database using Card ID first; falls back to
// Type + Issuer/Bank + Variant + Network + Sub Network when Card ID is missing.
// A card row matches a DB row only when all of these agree:
// Card ID + Type + Issuer/Bank + Variant + Network + Sub Network.
function getRowMatchKey(row) {
    return ['id', 'instrument_type', 'issuer', 'product', 'network', 'subNetwork']
        .map(k => String(getColVal(row, k)).trim().toLowerCase())
        .join('|');
}

function toggleColumnGroup(groupId) {
    groupVisibility[groupId] = !groupVisibility[groupId];
    if (document.getElementById('view-import').classList.contains('active')) {
        renderImportTable(importedData);
        updateComparisonSummary();
    } else if (document.getElementById('view-importOffers').classList.contains('active')) {
        renderOfferImportTable(importedOffersData);
    }
}

function showAllGroups() {
    for (let key in groupVisibility) {
        groupVisibility[key] = true;
    }
    if (document.getElementById('view-import').classList.contains('active')) {
        renderImportTable(importedData);
        updateComparisonSummary();
    } else if (document.getElementById('view-importOffers').classList.contains('active')) {
        renderOfferImportTable(importedOffersData);
    }
}

function hideAllGroups() {
    for (let key in groupVisibility) {
        groupVisibility[key] = false;
    }
    if (document.getElementById('view-import').classList.contains('active')) {
        renderImportTable(importedData);
        updateComparisonSummary();
    } else if (document.getElementById('view-importOffers').classList.contains('active')) {
        renderOfferImportTable(importedOffersData);
    }
}

async function compareWithDatabase() {
    if (importedData.length === 0) {
        alert('No data to compare. Please import an Excel file first.');
        return;
    }
    databaseData = await RGDB.fetchCards();
    const fieldKeys = FIXED_COLUMNS.map(c => c.key);
    const comparedData = importedData.map(row => {
        const rowKey = getRowMatchKey(row);
        const match = databaseData.find(dbRow => getRowMatchKey(dbRow) === rowKey);
        if (!match) {
            return { ...row, _status: 'new', _dbMatch: null };
        }
        let isChanged = false;
        for (const f of fieldKeys) {
            if (String(getColVal(row, f)).trim() !== String(getColVal(match, f)).trim()) {
                isChanged = true;
                break;
            }
        }
        return { ...row, _status: isChanged ? 'updated' : 'unchanged', _dbMatch: match };
    });
    importedData = comparedData;
    renderImportTable(importedData);
    updateComparisonSummary();
    document.getElementById('comparisonSummary').style.display = 'block';
}

function updateComparisonSummary() {
    const summaryDiv = document.getElementById('comparisonSummary');
    if (!summaryDiv) return;
    const newCount = importedData.filter(r => r._status === 'new').length;
    const updatedCount = importedData.filter(r => r._status === 'updated').length;
    const unchangedCount = importedData.filter(r => r._status === 'unchanged' || !r._status).length;
    const invalidCount = importedData.filter(r => validateImportedRow(r).size > 0).length;
    summaryDiv.innerHTML = `
        <div class="d-flex gap-3 align-items-center">
            <span><span class="badge bg-success">New</span> ${newCount}</span>
            <span><span class="badge bg-warning text-dark">Updated</span> ${updatedCount}</span>
            <span><span class="badge bg-secondary">Unchanged</span> ${unchangedCount}</span>
            <span><span class="badge bg-danger">Invalid</span> ${invalidCount}</span>
            <select class="form-select form-select-sm" style="width:auto;" onchange="filterByStatus(this.value)">
                <option value="all">All</option>
                <option value="new">New</option>
                <option value="updated">Updated</option>
                <option value="unchanged">Unchanged</option>
                <option value="invalid">Invalid</option>
            </select>
            <button class="btn btn-sm btn-outline-danger" onclick="clearComparison()">Clear Comparison</button>
        </div>
    `;
}

function filterByStatus(status) {
    currentStatusFilter = status;
    renderImportTable(importedData);
}

function clearComparison() {
    importedData = importedData.map(row => {
        const newRow = { ...row };
        delete newRow._status;
        delete newRow._dbMatch;
        return newRow;
    });
    currentStatusFilter = 'all';
    renderImportTable(importedData);
    document.getElementById('comparisonSummary').style.display = 'none';
}

// ================================================================
// 15. MULTI-SHEET IMPORT HANDLER
// ================================================================

function handleMultiSheetExcelImport(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async function(e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const sheetNames = workbook.SheetNames;
            if (sheetNames.length === 0) {
                alert('The Excel file contains no sheets.');
                return;
            }

            let cardData = [];
            let offerData = [];
            let benefitSheets = [];   // legacy fallback — one combined old-style benefits sheet
            let mccData = [];

            // Each benefit now lives on its own sheet (Lounge, Dining, Golf, Milestone,
            // Partner & Transfer, …), matched by NAME against the workbook schema —
            // one row per card, per sheet, saved to that sheet's own wb_* table.
            // (A flat one-row-per-card merge like the old benefitColumns sniffing did
            // would clobber same-named fields across different benefit sheets.)
            const benefitDefs = schemaDefsForPage('importBenefits').filter(d => workbook.Sheets[d.sheetName]);
            const benefitSheetNames = new Set(benefitDefs.map(d => d.sheetName));
            const benefitSheetState = benefitDefs
                .map(({ sheetName, def }) => ({ def, sheetName, rows: extractSheetRowsForDef(workbook, sheetName, def), compared: false }))
                .filter(s => s.rows.length);

            const cardColumns = ['issuer', 'product', 'network', 'instrument_type'];
            const offerColumns = ['category', 'rewardType', 'minTx'];
            const benefitColumns = [
                'lounge_program', 'lounge_dom_visits', 'lounge_int_visits',
                'golf_courses', 'golf_notes', 'golf_rounds',
                'dining_partner', 'dining_notes', 'dining_discount_type',
                'movie_partner', 'movie_notes', 'movie_ticket_limit',
                'spa_partner', 'spa_notes', 'spa_discount',
                'ins_provider', 'ins_coverage', 'ins_policylink',
                'concierge_notes',
                'fee_waiver_spend', 'fee_waiver_period',
                'fuel_rate', 'fuel_max_waiver', 'fuel_period',
                'welcome_value', 'welcome_benefit_type', 'welcome_free_text',
                'slab_no', 'milestone_amount', 'milestone_benefit_value',
                'partner_no', 'partner_program', 'partner_ratio'
            ];
            const mccColumns = ['mcc', 'card', 'inclusion', 'exclusion'];

            sheetNames.forEach(sheetName => {
                if (benefitSheetNames.has(sheetName)) return;   // already pulled into benefitSheetState above
                if (sheetName === '_lists') return;             // hidden dropdown-options sheet, not data
                const sheet = workbook.Sheets[sheetName];
                const json = smartSheetToJson(sheet);
                if (json.length === 0) return;

                const headers = Object.keys(json[0]).map(h => h.toLowerCase());
                // `instrument_type` is unique to the Card Details sheet — decisive.
                const isCard = headers.includes('instrument_type') ||
                    (headers.includes('issuer') && headers.includes('product') && headers.includes('network') &&
                     benefitColumns.every(bc => !headers.includes(bc)));
                const isOffer = offerColumns.some(col => headers.includes(col.toLowerCase()));
                const isBenefit = benefitColumns.some(col => headers.includes(col.toLowerCase()));
                const isMcc = mccColumns.some(col => headers.includes(col.toLowerCase()));

                if (isCard) {
                    cardData = json;
                } else if (isOffer && !isBenefit && !isMcc) {
                    offerData = json;
                } else if (isBenefit && !isMcc) {
                    benefitSheets.push(json);
                } else if (isMcc) {
                    const mapped = json.map(row => {
                        const newRow = {};
                        MCC_IMPORT_COLUMNS.forEach(col => {
                            const matchedKey = Object.keys(row).find(k => k.toLowerCase() === col.toLowerCase());
                            newRow[col] = matchedKey ? row[matchedKey] : '';
                        });
                        return newRow;
                    });
                    mccData = mapped;
                } else {
                    console.warn(`Sheet "${sheetName}" could not be uniquely identified and was skipped.`);
                }
            });

            // --- Auto-generate Card IDs on the card sheet, re-link the rest ---
            if (cardData.length > 0) {
                const gv = (r, ...keys) => {
                    for (const k of keys) {
                        const kk = Object.keys(r).find(x => x.toLowerCase() === k.toLowerCase());
                        if (kk && String(r[kk]).trim() !== '') return String(r[kk]).trim();
                    }
                    return '';
                };
                const mkey = (i, p, n) => [i, p, n].map(x => x.toLowerCase()).join('|');
                const idMap = {};
                const seqByPrefix = {};
                const seenProductCode = {};
                for (const row of cardData) {
                    const issuer = gv(row, 'issuer'), product = gv(row, 'product', 'variant', 'cardName');
                    const network = gv(row, 'network'), subNetwork = gv(row, 'subNetwork', 'sub_network');
                    const pCode = dedupeProductCode(seenProductCode, issuer, network, product, productCode(issuer, product));
                    const prefix = [issuerCode(issuer), pCode, networkCode(network), variantCode(subNetwork)].filter(Boolean).join('-') || 'CARD';
                    if (seqByPrefix[prefix] === undefined) seqByPrefix[prefix] = await nextCardSeq(prefix);
                    const newId = `${prefix}-${String(seqByPrefix[prefix]++).padStart(3, '0')}`;
                    const oldId = gv(row, 'id', 'cardId', 'card_id');
                    if (oldId) idMap[oldId.toLowerCase()] = newId;
                    idMap[mkey(issuer, product, network)] = newId;
                    const idKey = Object.keys(row).find(x => ['id', 'cardid', 'card_id'].includes(x.toLowerCase())) || 'id';
                    row[idKey] = newId;
                }
                const relink = (rows, ...idKeys) => rows.forEach(r => {
                    const idKey = Object.keys(r).find(x => idKeys.includes(x.toLowerCase()));
                    if (!idKey) return;
                    const cur = String(r[idKey] || '').trim().toLowerCase();
                    const byMatch = idMap[mkey(gv(r, 'issuer'), gv(r, 'variant', 'product', 'cardName'), gv(r, 'network'))];
                    const to = idMap[cur] || byMatch;
                    if (to) r[idKey] = to;
                });
                relink(offerData, 'cardid', 'card_id');
                relink(mccData, 'card', 'cardid', 'card_id');
                benefitSheets.forEach(sheet => relink(sheet, 'cardid', 'card_id', 'id'));
                // The new per-sheet benefit pipeline (benefitSheetState) was never
                // relinked — it kept whatever raw temp id the sheet had. Fix that here.
                benefitSheetState.forEach(s => relink(s.rows, s.def.cardIdCol));
            }

            if (cardData.length > 0) {
                importedData = cardData;
                renderImportTable(importedData);
                document.getElementById('recordCount').textContent = `${cardData.length} records`;
            }

            if (offerData.length > 0) {
                importedOffersData = offerData;
                if (document.getElementById('view-importOffers').classList.contains('active')) {
                    renderOfferImportTable(importedOffersData);
                    document.getElementById('offerRecordCount').textContent = `${offerData.length} records`;
                }
            }

            if (benefitSheets.length) {
                // Works for one combined "Preferred Benefits" sheet OR separate
                // sheets per benefit (Lounge / Golf / Dining / … Milestone / Partner).
                const allRows = benefitSheets.flat()
                    .filter(r => Object.values(r).some(v => String(v ?? '').trim() !== ''));
                const has = (r, k) => r[k] !== undefined && String(r[k]).trim() !== '';
                const cidOf = (r) => String(r.cardId || r.cardid || r.card_id || r.id || '').trim().toLowerCase();

                const slabRows = allRows.filter(r => has(r, 'slab_no') || has(r, 'milestone_amount') || has(r, 'milestone_benefit_value'));
                const partnerRows = allRows.filter(r => !slabRows.includes(r) && (has(r, 'partner_no') || has(r, 'partner_program')));
                const mainRowsRaw = allRows.filter(r => !slabRows.includes(r) && !partnerRows.includes(r));

                // Merge every benefit sheet's columns for the same card into one row.
                const byCard = {};
                mainRowsRaw.forEach(r => {
                    const cid = cidOf(r) || ('_' + Object.keys(byCard).length);
                    byCard[cid] = Object.assign(byCard[cid] || {}, r);
                });
                const mains = Object.values(byCard);

                importedBenefitsData = { main: mains[0] || {}, mains, slabs: slabRows, partners: partnerRows };
                if (document.getElementById('view-importBenefits').classList.contains('active')) {
                    renderBenefitImportTablesStandalone(importedBenefitsData);
                }
            }

            if (benefitSheetState.length) {
                sheetImportState['importBenefits'] = benefitSheetState;
                const actions = document.getElementById('si_actions_importBenefits');
                if (actions && document.getElementById('view-importBenefits').classList.contains('active')) {
                    actions.hidden = false;
                    renderSheetImportPreview('importBenefits');
                }
            }

            if (mccData.length > 0) {
                importedMccData = mccData;
                if (document.getElementById('view-importMcc').classList.contains('active')) {
                    renderMccImportTable(importedMccData);
                    document.getElementById('mccRecordCount').textContent = `${mccData.length} records`;
                }
            }

            if (document.getElementById('view-import').classList.contains('active')) {
                renderImportTable(importedData);
                document.getElementById('recordCount').textContent = `${importedData.length} records`;
            }

            const legacyBenefitRowCount = benefitSheets.reduce((n, s) => n + s.length, 0);
            const benefitSheetCount = benefitSheetState.length + benefitSheets.length;
            const benefitRowCount = benefitSheetState.reduce((n, s) => n + s.rows.length, 0) + legacyBenefitRowCount;
            alert(`✅ Import successful!\nCard Data: ${cardData.length} rows\nOffer Data: ${offerData.length} rows\nBenefits: ${benefitSheetCount} sheet(s), ${benefitRowCount} row(s) — go to "Import Preferred Benefits" to review and save them\nMCC Data: ${mccData.length} rows`);
            document.getElementById('excelFileInputImport').value = '';
        } catch (err) {
            alert('Error reading Excel file: ' + err.message);
        }
    };
    reader.readAsArrayBuffer(file);
}

// ================================================================
// 16. IMPORT PANEL – MAIN
// ================================================================

let importedData = [];

function renderCardGroupToggleBar() {
    const bar = document.getElementById('cardGroupToggleBar');
    if (!bar) return;
    let html = '';
    Object.keys(CARD_GROUP_LABELS).forEach(g => {
        const active = groupVisibility[g];
        const color = CARD_GROUP_COLORS[g];
        const textcolor = CARD_GROUP_TEXTCOLORS[g];
        const style = active
            ? `background-color:${color}; border-color:${color}; color:${textcolor};`
            : `border-color:${color};`;
        html += `<button type="button" class="btn btn-sm group-btn ${active ? 'is-active' : 'is-inactive'} me-2 mb-2" style="${style}" onclick="toggleColumnGroup('${g}')">
            <i class="fas ${active ? 'fa-eye' : 'fa-eye-slash'} me-1"></i>${CARD_GROUP_LABELS[g]}
        </button>`;
    });
    bar.innerHTML = html;
}

// Shown on every import page (Cards, Offers, Preferred Benefits, MCC) — explains
// the Old-row diff colors used after "Compare with Database". Also repeated as a
// compact sticky strip inside each table's header (see DIFF_LEGEND_STICKY_ROW_HTML)
// so it stays visible while scrolling through rows, not just before you scroll.
const DIFF_COLOR_LEGEND_HTML = `
    <div class="diff-color-legend">
        <div class="legend-title"><i class="fas fa-circle-info me-1"></i>Color Guide — Compare with Database &amp; Validation</div>
        <div class="legend-items">
            <div class="legend-row"><span class="legend-swatch" style="background:#eab308;"></span>Yellow — value changed</div>
            <div class="legend-row"><span class="legend-swatch" style="background:#22c55e;"></span>Green — new data added (was blank)</div>
            <div class="legend-row"><span class="legend-swatch" style="background:#ef4444;"></span>Red — data removed (now blank)</div>
            <div class="legend-row"><span class="legend-swatch" style="background:#b91c1c;"></span>Dark Red (bold, blinking) — this value is invalid</div>
        </div>
    </div>`;

// Compact one-line version of the legend above, inserted as the first row of
// a table's <thead> (only once a comparison has run) so it scrolls together
// with the sticky column headers and stays visible the whole time you scroll.
function diffLegendStickyRow(colspan) {
    return `<tr class="diff-legend-sticky-row"><td colspan="${colspan}">
        <span class="legend-chip"><span class="dot" style="background:#eab308;"></span>Yellow = changed</span>
        <span class="legend-chip"><span class="dot" style="background:#22c55e;"></span>Green = added</span>
        <span class="legend-chip"><span class="dot" style="background:#ef4444;"></span>Red = removed</span>
        <span class="legend-chip"><span class="dot" style="background:#b91c1c;"></span>Dark Red = invalid value</span>
    </td></tr>`;
}

function buildImportPanel() {
    return `
    <div class="import-panel">
        <div class="row g-3 mb-4">
            <div class="col-12" style="margin-top: 0;">
                <div class="upload-layout">
                    <div class="upload-zone-button-wrapper">
                    <div>
                       <div class="upload-icon-badge"><i class="fas fa-cloud-arrow-up"></i></div>
                       <button class="btn btn-primary btn-upload" onclick="document.getElementById('excelFileInputImport').click()">
                            <i class="fas fa-file-arrow-up me-2"></i> Choose Excel File
                        </button>
                        <small class="text-muted d-block mt-1">Supports multiple sheets: Card Details, Offers, Preferred Benefits, MCC</small>
                        <input type="file" id="excelFileInputImport" accept=".xlsx,.xls" style="display:none;" onchange="handleMultiSheetExcelImport(event)">
                    </div>
                    </div>
                    ${DIFF_COLOR_LEGEND_HTML}
                </div>
            </div>
        </div>

        <div id="excelDataTableContainer">
            <div class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <div>
                    <h6 class="fw-bold d-inline me-2">Imported Data</h6>
                    <span id="recordCount" class="badge bg-primary">0 records</span>
                </div>
                <div class="d-flex gap-2">
                    <button class="btn btn-primary btn-sm" onclick="compareAllWithDatabase()" title="Compares Cards + Offers + Benefits + MCC together"><i class="fas fa-code-compare me-1"></i>Compare with Database</button>
                    <button class="btn btn-outline-success btn-sm" onclick="exportImportData()"><i class="fas fa-download me-1"></i>Export CSV</button>
                    <span class="filter-icon-group">
                        <span class="filter-icon-box"><i class="fas fa-sliders"></i></span>
                        <select class="form-select form-select-sm" style="width:auto;" onchange="if(this.value==='show')showAllGroups(); else if(this.value==='hide')hideAllGroups(); this.selectedIndex=0;">
                            <option value="" selected disabled>Filter Sheet</option>
                            <option value="show">Show All Columns</option>
                            <option value="hide">Hide All Columns</option>
                        </select>
                    </span>
                    <button class="btn btn-outline-secondary btn-sm" onclick="clearImportData()"><i class="fas fa-times me-1"></i>Clear</button>
                </div>
            </div>
            <div id="comparisonSummary" style="display:none;" class="mb-3"></div>
            <div class="mb-3">
                <input type="text" id="importSearchInput" class="form-control form-control-sm" placeholder="Search imported data..." oninput="filterImportTable(this.value)">
            </div>
            <div id="cardGroupToggleBar" class="group-toggle-bar mb-3"></div>
            <div class="table-responsive" style="max-height: 600px; overflow-y: auto; border: 1px solid #0b0b0b; border-radius: 8px;">
                <table class="table table-bordered table-striped table-hover mb-0" id="excelDataTable">
                    <thead id="excelTableHead" class="sticky-top bg-white"></thead>
                    <tbody id="excelTableBody"></tbody>
                </table>
            </div>
            <div class="d-flex justify-content-end mt-3">
                <button class="btn btn-success" onclick="saveImportData()"><i class="fas fa-save me-2"></i>Save in Database</button>
            </div>
        </div>
    </div>
    `;
}

// FIXED_COLUMNS – removed fuel detail columns, kept benefit_fuel
const FIXED_COLUMNS = [
    { key: 'id', label: 'Card ID' },
    { key: 'instrument_type', label: 'Type' },
    { key: 'issuer', label: 'Issuer/Bank' },
    { key: 'product', label: 'Variant' },
    { key: 'network', label: 'Network' },
    { key: 'subNetwork', label: 'Sub Network' },
    { key: 'issuerCountry', label: 'Issuer Country' },
    { key: 'cardStatus', label: 'Card Status' },
    { key: 'cardStatusDate', label: 'Effective Date' },
    { key: 'cardWebLink', label: 'Card Web Link' },
    { key: 'cardAltLink', label: 'Application/Landing Page' },
    { key: 'card_spend_per_point', label: 'Spend per Reward Point (₹)' },
    { key: 'card_rp_conversion', label: 'RP Conversion Value (₹)' },
    { key: 'apr', label: 'APR %' },
    { key: 'card_bill_cycle_duration', label: 'Cycle Date' },
    { key: 'card_bill_date', label: 'Bill/Statement Date' },
    { key: 'cobrand', label: 'Co-brand' },
    { key: 'rewardProgram', label: 'Reward Program' },
    { key: 'ageMin', label: 'Age Min' },
    { key: 'ageMax', label: 'Age Max' },
    { key: 'creditScore', label: 'Credit Score' },
    { key: 'empType', label: 'Employment Type' },
    { key: 'salary', label: 'Salary' },
    { key: 'productType', label: 'Product Type' },
    { key: 'nationality', label: 'Nationality' },
    { key: 'fee_joining_type', label: 'Joining Fee Type' },
    { key: 'fee_joining', label: 'Joining Fee' },
    { key: 'fee_annual', label: 'Annual Fee' },
    { key: 'fee_renewal', label: 'Renewal Fee' },
    { key: 'fee_waiver_spend', label: 'Fee Waiver Spend' },
    { key: 'fee_waiver_period', label: 'Fee Waiver Period' },
    { key: 'benefit_concierge', label: 'Concierge' },
    { key: 'benefit_dining', label: 'Dining' },
    { key: 'benefit_golf', label: 'Golf' },
    { key: 'benefit_movie', label: 'Movie' },
    { key: 'benefit_spa', label: 'Spa' },
    { key: 'benefit_insurance', label: 'Insurance' },
    { key: 'benefit_fees', label: 'Fees' },
    { key: 'benefit_contactless', label: 'Contactless' },
    { key: 'benefit_tokenEnabled', label: 'Token Enabled' },
    { key: 'benefit_upiSupported', label: 'UPI Supported' },
    { key: 'benefit_welcome', label: 'Welcome' },
    { key: 'benefit_feeWaiver', label: 'Fee Waiver' },
    { key: 'benefit_fuel', label: 'Fuel Surcharge' },
    { key: 'benefit_lounge', label: 'Lounge Access' },
    { key: 'benefit_milestone', label: 'Milestone' },
    { key: 'benefit_partnerProgram', label: 'Partner Program' },
    { key: 'benefit_airportTransfer', label: 'Airport Transfer' },
    { key: 'benefit_travel', label: 'Travel Benefits' },
    { key: 'benefit_hotel', label: 'Hotel Benefits' },
    { key: 'benefit_airline', label: 'Airline Benefits' },
    { key: 'benefit_forex', label: 'Forex / International' },
    { key: 'benefit_rewardPoints', label: 'Reward Points' },
    { key: 'benefit_renewalBenefit', label: 'Renewal Benefit' },
    { key: 'benefit_shopping', label: 'Shopping / Merchant Offers' },
    { key: 'benefit_ott', label: 'OTT / Subscription' },
    { key: 'benefit_travelInsurance', label: 'Travel Insurance' },
    { key: 'benefit_purchaseProtection', label: 'Purchase Protection' },
    { key: 'benefit_personalAccident', label: 'Personal Accident' },
    { key: 'benefit_roadsideAssistance', label: 'Roadside Assistance' },
    { key: 'benefit_ltf', label: 'LTF (Lifetime Free)' },
    { key: 'benefit_statusBenefits', label: 'Status Benefits' }
];

// COLUMN_ALIASES – removed fuel detail aliases
const COLUMN_ALIASES = {
    'id': ['id', 'card_id', 'cardid'],
    'instrument_type': ['instrument_type', 'instrument', 'type'],
    'issuer': ['issuer', 'issuer/bank', 'bank', 'issuer_bank'],
    'product': ['product', 'variant', 'card_name', 'cardname'],
    'network': ['network', 'card_network'],
    'subNetwork': ['subNetwork', 'sub_network', 'subnetwork'],
    'issuerCountry': ['issuerCountry', 'issuer_country', 'country'],
    'cardStatus': ['cardStatus', 'card_status', 'status'],
    'cardStatusDate': ['cardStatusDate', 'card_status_date', 'status_date'],
    'cardWebLink': ['cardWebLink', 'card_web_link', 'weblink'],
    'cardAltLink': ['cardAltLink', 'card_alt_link', 'altlink', 'application_link'],
    'card_spend_per_point': ['card_spend_per_point', 'spend_per_point', 'spendperpoint'],
    'card_rp_conversion': ['card_rp_conversion', 'rp_conversion', 'rpvalue'],
    'apr': ['apr', 'APR %', 'APR%'],
    'card_bill_cycle_duration': ['card_bill_cycle_duration', 'cycle_date', 'billing cycle'],
    'card_bill_date': ['card_bill_date', 'bill_date', 'billingdate'],
    'cobrand': ['cobrand', 'co_brand'],
    'rewardProgram': ['rewardProgram', 'reward_program'],
    'ageMin': ['ageMin', 'age_min', 'minage'],
    'ageMax': ['ageMax', 'age_max', 'maxage'],
    'creditScore': ['creditScore', 'credit_score'],
    'empType': ['empType', 'emp_type', 'employment'],
    'salary': ['salary', 'income'],
    'productType': ['productType', 'product_type'],
    'nationality': ['nationality'],
    'fee_joining_type': ['fee_joining_type', 'joining_type', 'feetype'],
    'fee_joining': ['fee_joining', 'joining_fee'],
    'fee_annual': ['fee_annual', 'annual_fee'],
    'fee_renewal': ['fee_renewal', 'renewal_fee'],
    'fee_waiver_spend': ['fee_waiver_spend', 'waiver_spend'],
    'fee_waiver_period': ['fee_waiver_period', 'waiver_period'],
    'benefit_concierge': ['benefit_concierge', 'concierge_check'],
    'benefit_dining': ['benefit_dining', 'dining_check'],
    'benefit_golf': ['benefit_golf', 'golf_check'],
    'benefit_movie': ['benefit_movie', 'movie_check'],
    'benefit_spa': ['benefit_spa', 'spa_check'],
    'benefit_insurance': ['benefit_insurance', 'insurance_check'],
    'benefit_fees': ['benefit_fees', 'fees_check'],
    'benefit_contactless': ['benefit_contactless', 'contactless_check', 'contactless'],
    'benefit_tokenEnabled': ['benefit_tokenEnabled', 'token_check', 'token'],
    'benefit_upiSupported': ['benefit_upiSupported', 'upi_check', 'upi'],
    'benefit_welcome': ['benefit_welcome', 'welcome_check'],
    'benefit_feeWaiver': ['benefit_feeWaiver', 'feewaiver_check'],
    'benefit_fuel': ['benefit_fuel', 'fuel_check'],
    'benefit_lounge': ['benefit_lounge', 'lounge_check'],
    'benefit_milestone': ['benefit_milestone', 'milestone_check'],
    'benefit_partnerProgram': ['benefit_partnerProgram', 'partner_check']
};

// Extra keys used by Offers / Preferred Benefits / MCC sheets (not in COLUMN_ALIASES,
// which only covers the Cards sheet) — used below to recognize a valid header row.
const EXTRA_KNOWN_KEYS = [
    'cardid', 'offerid', 'category', 'subcategory', 'rewardtype', 'mintx', 'maxtx',
    'slab_no', 'partner_no', 'lounge_program', 'golf_courses', 'milestone_amount',
    'partner_program', 'ins_provider', 'mcc', 'card', 'inclusion', 'exclusion'
].concat([...REWARD_SUB_FIELD_IDS]);
const ALL_KNOWN_KEYS = new Set(
    Object.keys(COLUMN_ALIASES)
        .flatMap(k => COLUMN_ALIASES[k])
        .concat(Object.keys(COLUMN_ALIASES))
        .concat(EXTRA_KNOWN_KEYS)
        .map(k => String(k).toLowerCase())
);

// Reads a worksheet as JSON, auto-detecting where the real header row is.
// Normal sheets (Cards/Offers/MCC) have headers on row 1, so that's tried first.
// The "Preferred Benefits" template sheet has a colored section band on row 1 and a
// friendly label on row 2 — its real column keys (cardId, slab_no, ...) sit on row 3,
// with data starting row 4. If row-1 headers don't match anything we recognize, retry
// treating row 3 as the header (SheetJS 'range: 2' = 0-indexed row 3).
// Multi-sheet template workbooks lead with a "How To Use" sheet, so SheetNames[0]
// is prose, not data. Pick the sheet whose name matches (case-insensitive); fall
// back to the first sheet for plain single-sheet uploads.
function pickSheet(workbook, preferredName) {
    const want = String(preferredName).trim().toLowerCase();
    const hit = workbook.SheetNames.find(n => String(n).trim().toLowerCase() === want);
    return workbook.Sheets[hit || workbook.SheetNames[0]];
}

function smartSheetToJson(worksheet) {
    const firstTry = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
    if (firstTry.length > 0) {
        const keys = Object.keys(firstTry[0]).map(k => String(k).toLowerCase());
        const matchCount = keys.filter(k => ALL_KNOWN_KEYS.has(k)).length;
        if (matchCount >= 2) return firstTry;
    }
    const templateTry = XLSX.utils.sheet_to_json(worksheet, { range: 2, defval: '' });
    return templateTry.length > 0 ? templateTry : firstTry;
}

// Named card groups
const CARD_GROUP_LABELS = {
    'cardgrp-1': 'Card Details',
    'cardgrp-2': 'Card Meta Data',
    'cardgrp-3': 'Pricing & Rewards',
    'cardgrp-4': 'Eligibility',
    'cardgrp-5': 'Fees',
    'cardgrp-11': 'Benefit Flags (Yes/No)'
};

const CARD_GROUP_COLORS = {
    'cardgrp-1': '#2563eb', 'cardgrp-2': '#2563eb', 'cardgrp-3': '#2563eb',
    'cardgrp-4': '#2563eb', 'cardgrp-5': '#2563eb', 'cardgrp-11': '#2563eb'
};
const CARD_GROUP_TEXTCOLORS = { 'cardgrp-1': '#fff', 'cardgrp-2': '#fff', 'cardgrp-3': '#fff', 'cardgrp-4': '#fff', 'cardgrp-5': '#fff', 'cardgrp-11': '#fff' };




function getColumnGroup(key) {
    const groupMap = {
        'id': 'cardgrp-1',
        'instrument_type': 'cardgrp-1',
        'issuer': 'cardgrp-1',
        'product': 'cardgrp-1',
        'network': 'cardgrp-1',
        'subNetwork': 'cardgrp-1',
        'issuerCountry': 'cardgrp-2',
        'cardStatus': 'cardgrp-2',
        'cardStatusDate': 'cardgrp-2',
        'cardWebLink': 'cardgrp-2',
        'cardAltLink': 'cardgrp-2',
        'card_spend_per_point': 'cardgrp-3',
        'card_rp_conversion': 'cardgrp-3',
        'apr': 'cardgrp-3',
        'card_bill_cycle_duration': 'cardgrp-3',
        'card_bill_date': 'cardgrp-3',
        'cobrand': 'cardgrp-3',
        'rewardProgram': 'cardgrp-3',
        'ageMin': 'cardgrp-4',
        'ageMax': 'cardgrp-4',
        'creditScore': 'cardgrp-4',
        'empType': 'cardgrp-4',
        'salary': 'cardgrp-4',
        'productType': 'cardgrp-4',
        'nationality': 'cardgrp-4',
        'id': '',
        'fee_joining_type': 'cardgrp-5',
        'fee_joining': 'cardgrp-5',
        'fee_annual': 'cardgrp-5',
        'fee_renewal': 'cardgrp-5',
        'fee_waiver_spend': 'cardgrp-5',
        'fee_waiver_period': 'cardgrp-5',
        'benefit_concierge': 'cardgrp-11',
        'benefit_dining': 'cardgrp-11',
        'benefit_golf': 'cardgrp-11',
        'benefit_movie': 'cardgrp-11',
        'benefit_spa': 'cardgrp-11',
        'benefit_insurance': 'cardgrp-11',
        'benefit_fees': 'cardgrp-11',
        'benefit_contactless': 'cardgrp-11',
        'benefit_tokenEnabled': 'cardgrp-11',
        'benefit_upiSupported': 'cardgrp-11',
        'benefit_welcome': 'cardgrp-11',
        'benefit_feeWaiver': 'cardgrp-11',
        'benefit_fuel': 'cardgrp-11',
        'benefit_lounge': 'cardgrp-11',
        'benefit_milestone': 'cardgrp-11',
        'benefit_partnerProgram': 'cardgrp-11'
    };
    return groupMap[key] !== undefined ? groupMap[key] : 'cardgrp-11';
}

// ===== Import validation: checks each imported row's dropdown-driven fields against
// the same option lists / dependent pairs (Issuer->Product, Network->SubNetwork) used
// in the actual card form. Returns a Set of FIXED_COLUMNS keys that are invalid. =====
const IMPORT_VALID_OPTIONS = {
    instrument_type: ['Credit Card','Debit Card','UPI','Bank Account','Wallet','Digi Wallet','Crypto Wallet'],
    cardStatus: ['Active','Functional','Discontinued','Upcoming','ToBeDiscontinued'],
    card_bill_cycle_duration: ['15 Days','18 Days','20 Days','25 Days','30 Days (Monthly)','Custom'],
    creditScore: ['Any','<600','<650','<700','<750','<800','600+','650+','700+','750+','800+','850+'],
    ageMin: ['All','13+','18+','21+','30+'],
    ageMax: ['All','<40','<45','<50','<55','<60','<65','<70','<75','<80'],
    empType: ['Salaried','Business','Self Employed','All'],
    salary: ['NA','1.8L+','2.4L+','3L+','3.6L+','6L+','10L+','12L+','18L+','24L+','30L+'],
    productType: ['General','Retail','Consumer','Business','Commercial','Corporate','FD backed','Invite Only','Others'],
    nationality: ['Resident Indian','NRI','Foreign National','OCI / PIO','Any'],
    fee_joining_type: ['Custom','LTF'],
    fee_waiver_period: ['Monthly','Quarterly','Half-Yearly','Yearly','Birthday','Anniversary','Festival'],
    welcome_benefit_type: ['Voucher','Rs','RP','Cashback'],
};
// Accept the PM's catalog (consolidated_fields_catalog-v5) dropdown values as well; existing
// legacy values stay valid until the data is normalised to the catalog lists.
(function mergeCatalogLists() {
    const ui = { card_status: 'cardStatus', employment_type: 'empType', product_type: 'productType', instrument_type: 'instrument_type', fee_joining_type: 'fee_joining_type', fee_waiver_period: 'fee_waiver_period' };
    ['creditScore', 'ageMin', 'ageMax', 'salary', 'card_bill_cycle_duration', 'nationality'].forEach(k => { delete IMPORT_VALID_OPTIONS[k]; });   // typed / free-text in the PM catalog
    ((window.SCHEMA_CATALOG || {}).lists || []).forEach(l => {
        const key = l.t === 'cards' && ui[l.col];
        if (key && IMPORT_VALID_OPTIONS[key]) IMPORT_VALID_OPTIONS[key] = l.items.slice();
    });
})();
function validateImportedRow(row) {
    const invalid = new Set();
    const val = (k) => String(getColVal(row, k) ?? '').trim();

    for (const key in IMPORT_VALID_OPTIONS) {
        const v = val(key);
        if (v && !IMPORT_VALID_OPTIONS[key].includes(v)) invalid.add(key);
    }
    FIXED_COLUMNS.forEach(col => {
        if (col.key.startsWith('benefit_')) {
            const v = val(col.key);
            if (v && !['Yes','No','TRUE','FALSE','true','false','1','0'].includes(v)) invalid.add(col.key);
        }
    });

    FIXED_COLUMNS.forEach(col => { if (window.RGDB && RGDB.checkValue('cards', col.key, val(col.key))) invalid.add(col.key); });   // PM types + lists

    const issuer = val('issuer'), product = val('product');
    if (issuer && !ISSUER_PRODUCTS[issuer]) invalid.add('issuer');
    if (product && issuer && ISSUER_PRODUCTS[issuer] && !ISSUER_PRODUCTS[issuer].includes(product)) invalid.add('product');

    const network = val('network'), subNetwork = val('subNetwork');
    if (network && !NETWORKS[network]) invalid.add('network');
    if (subNetwork && network && NETWORKS[network] && !subNetOptions(network).includes(subNetwork)) invalid.add('subNetwork');

    return invalid;
}

function renderImportTable(data) {
    const thead = document.getElementById('excelTableHead');
    const tbody = document.getElementById('excelTableBody');

    let filteredData = data;
    if (currentStatusFilter === 'invalid') {
        filteredData = data.filter(row => validateImportedRow(row).size > 0);
    } else if (currentStatusFilter !== 'all') {
        filteredData = data.filter(row => row._status === currentStatusFilter);
    }

    renderCardGroupToggleBar();

    const hasStatus = data.some(row => row._status);
    const colCount = FIXED_COLUMNS.length + (hasStatus ? 1 : 0);
    let theadHtml = hasStatus ? diffLegendStickyRow(colCount) : '';
    theadHtml += '<tr>';
    if (hasStatus) {
        theadHtml += `<th class="status-col-header" style="font-size:0.75rem; font-weight:600; color:#475569;">Status</th>`;
    }
    FIXED_COLUMNS.forEach((col, i) => {
        const groupClass = getColumnGroup(col.key);
        const isHidden = groupClass && !groupVisibility[groupClass];
        const prevGroup = i > 0 ? getColumnGroup(FIXED_COLUMNS[i - 1].key) : null;
        const nextGroup = i < FIXED_COLUMNS.length - 1 ? getColumnGroup(FIXED_COLUMNS[i + 1].key) : null;
        const edge = (groupClass !== prevGroup ? 'grp-start ' : '') + (groupClass !== nextGroup ? 'grp-end' : '');
        theadHtml += `<th class="text-nowrap ${groupClass} ${edge} ${isHidden ? 'col-group-hidden' : ''}" style="font-size:0.75rem; font-weight:600; color:#475569;">
            ${col.label}
        </th>`;
    });
    theadHtml += '</tr>';
    thead.innerHTML = theadHtml;
    thead.classList.toggle('has-legend-row', hasStatus);

    if (!filteredData || filteredData.length === 0) {
        tbody.innerHTML = `<tr><td colspan="${colCount}" class="text-center text-muted py-3">No data to display. Please import an Excel file.</td></tr>`;
        return;
    }

    const fmt = (val) => {
        let display = (val === undefined || val === null) ? '' : val;
        if (typeof display === 'string' && display.length > 50) display = display.substring(0, 50) + '...';
        return escapeHtml(display);
    };
    const boolLabel = (val) => {
        const b = (val === true || val === 'TRUE' || val === 'true' || val === '1' || val === 1 || String(val).toLowerCase() === 'yes');
        return b ? 'Yes' : 'No';
    };

    let tbodyHtml = '';
    importRowRefs = [];
    filteredData.forEach(row => {
        const rowIdx = importRowRefs.length;
        importRowRefs.push(row);
        const dbRow = row._dbMatch;
        const showOldRow = (row._status === 'updated' || row._status === 'unchanged') && dbRow;

        // ---- New / imported row ----
        const invalidFields = validateImportedRow(row);
        tbodyHtml += `<tr class="${showOldRow ? 'diff-new-row' : ''} ${invalidFields.size > 0 ? 'row-invalid' : ''}">`;
        if (hasStatus) {
            tbodyHtml += `<td class="status-cell"><span class="badge bg-success">New</span></td>`;
        }
        FIXED_COLUMNS.forEach((col, i) => {
            const groupClass = getColumnGroup(col.key);
            const isHidden = groupClass && !groupVisibility[groupClass];
            const prevGroup = i > 0 ? getColumnGroup(FIXED_COLUMNS[i - 1].key) : null;
            const nextGroup = i < FIXED_COLUMNS.length - 1 ? getColumnGroup(FIXED_COLUMNS[i + 1].key) : null;
            const edge = (groupClass !== prevGroup ? 'grp-start ' : '') + (groupClass !== nextGroup ? 'grp-end' : '');
            let val = getColVal(row, col.key);
            if (col.key.startsWith('benefit_')) val = boolLabel(val);
            const cellInvalid = invalidFields.has(col.key) ? 'cell-invalid' : '';
            const clickAttrs = cellInvalid ? `data-row-idx="${rowIdx}" data-col-key="${escapeHtml(col.key)}" onclick="openCellDropdown(this)" style="font-size:0.75rem; cursor:pointer;"` : `style="font-size:0.75rem;"`;
            tbodyHtml += `<td class="${groupClass} ${edge} ${isHidden ? 'col-group-hidden' : ''} ${cellInvalid}" ${clickAttrs} title="${cellInvalid ? 'Click to fix — pick a valid value' : ''}">${fmt(val)}</td>`;
        });
        tbodyHtml += '</tr>';

        // ---- Old / database row — cell colors show what changed vs the new row above ----
        // Yellow (diff-changed) = value updated | Green (diff-added) = was blank, new data added
        // | Red (diff-removed) = had data, new import blanks it out
        if (showOldRow) {
            tbodyHtml += `<tr class="diff-old-row">`;
            if (hasStatus) {
                tbodyHtml += `<td class="status-cell"><span class="badge bg-secondary">Old</span></td>`;
            }
            FIXED_COLUMNS.forEach((col, i) => {
                const groupClass = getColumnGroup(col.key);
                const isHidden = groupClass && !groupVisibility[groupClass];
                const prevGroup = i > 0 ? getColumnGroup(FIXED_COLUMNS[i - 1].key) : null;
                const nextGroup = i < FIXED_COLUMNS.length - 1 ? getColumnGroup(FIXED_COLUMNS[i + 1].key) : null;
                const edge = (groupClass !== prevGroup ? 'grp-start ' : '') + (groupClass !== nextGroup ? 'grp-end' : '');
                let newVal = getColVal(row, col.key);
                let oldVal = getColVal(dbRow, col.key);
                if (col.key.startsWith('benefit_')) {
                    newVal = boolLabel(newVal);
                    oldVal = boolLabel(oldVal);
                }
                const newStr = String(newVal).trim();
                const oldStr = String(oldVal).trim();
                let diffClass = '';
                if (oldStr === '' && newStr !== '') diffClass = 'diff-added';
                else if (oldStr !== '' && newStr === '') diffClass = 'diff-removed';
                else if (oldStr !== newStr) diffClass = 'diff-changed';
                const display = oldStr === '' ? '<span class="text-muted">—</span>' : fmt(oldVal);
                tbodyHtml += `<td class="${groupClass} ${edge} ${isHidden ? 'col-group-hidden' : ''} ${diffClass}" style="font-size:0.75rem;">${display}</td>`;
            });
            tbodyHtml += '</tr>';
        }
    });
    tbody.innerHTML = tbodyHtml;

    document.getElementById('recordCount').textContent = `${filteredData.length} records`;
}

function filterImportTable(query) {
    if (!query || query.trim() === '') {
        renderImportTable(importedData);
        return;
    }
    query = query.toLowerCase().trim();
    const filtered = importedData.filter(row => {
        return Object.values(row).some(val => {
            if (val === null || val === undefined) return false;
            return String(val).toLowerCase().includes(query);
        });
    });
    renderImportTable(filtered);
}

function clearImportData() {
    importedData = [];
    document.getElementById('excelFileInputImport').value = '';
    renderImportTable([]);
    document.getElementById('recordCount').textContent = '0 records';
    document.getElementById('importSearchInput').value = '';
    document.getElementById('comparisonSummary').style.display = 'none';
    databaseData = [];
    currentStatusFilter = 'all';
}

function exportImportData() {
    if (importedData.length === 0) {
        alert('No data to export.');
        return;
    }
    const headers = Object.keys(importedData[0]);
    let csv = headers.join(',') + '\n';
    importedData.forEach(row => {
        const vals = headers.map(h => {
            let val = row[h] !== undefined && row[h] !== null ? row[h] : '';
            if (typeof val === 'string' && (val.includes(',') || val.includes('"') || val.includes('\n'))) {
                val = '"' + val.replace(/"/g, '""') + '"';
            }
            return val;
        });
        csv += vals.join(',') + '\n';
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'imported_data.csv';
    a.click();
    URL.revokeObjectURL(url);
}

// Saves everything the "Import From Excel" upload found in one go: Card Details,
// Offers, MCC, and every preferred-benefit sheet — all already linked to the same
// auto-generated Card IDs by handleMultiSheetExcelImport at upload time, so this
// does NOT regenerate them (that would desync offers/benefits from their card).
async function saveImportData() {
    const benefitState = sheetImportState['importBenefits'] || [];
    if (!importedData.length && !importedOffersData.length && !importedMccData.length && !benefitState.length) {
        alert('No data to save. Please import an Excel file first.');
        return;
    }
    // Safety net: handleMultiSheetExcelImport should have already generated real
    // Card IDs for every row above — this just confirms it, in case anything
    // reached here some other way (e.g. a row added by hand after upload).
    const rowCardId = (row, candidates) => {
        const k = Object.keys(row || {}).find(x => candidates.includes(x.toLowerCase()));
        return k ? row[k] : '';
    };
    const badIds = [...new Set([
        ...importedData.map(r => rowCardId(r, ['id', 'card_id', 'cardid'])),
        ...importedOffersData.map(r => rowCardId(r, ['cardid', 'card_id'])),
        ...importedMccData.map(r => rowCardId(r, ['card', 'cardid', 'card_id'])),
        ...benefitState.flatMap(s => s.rows.map(r => r[s.def.cardIdCol])),
    ].filter(v => v && !GENERATED_CARD_ID_RE.test(String(v).trim())))];
    if (!confirmGeneratedCardIds(badIds)) return;
    const results = [];
    if (importedData.length) {
        const ok = await RGDB.saveCards(importedData);
        results.push(`${importedData.length} card record(s)` + (ok ? '' : ' — FAILED'));
    }
    if (importedOffersData.length) {
        const ok = await RGDB.saveOffers(importedOffersData);
        results.push(`${importedOffersData.length} offer(s)` + (ok ? '' : ' — FAILED'));
    }
    if (importedMccData.length) {
        const ok = await RGDB.saveMcc(importedMccData);
        results.push(`${importedMccData.length} MCC row(s)` + (ok ? '' : ' — FAILED'));
    }
    if (benefitState.length) {
        let total = 0, failed = 0;
        for (const s of benefitState) {
            const recs = s.rows.map(r => {
                const rec = {};
                s.def.cols.forEach(c => { rec[c] = (r[c] === '' || r[c] == null) ? null : r[c]; });
                return rec;
            });
            const n = await RGDB.insertRows(s.def.table, recs);
            if (n < 0) failed++; else total += n;
        }
        results.push(`${total} preferred-benefit row(s) across ${benefitState.length - failed} sheet(s)` + (failed ? `, ${failed} sheet(s) failed` : ''));
    }
    alert('✅ Saved to Supabase:\n\n• ' + results.join('\n• '));
}

// Overwrite every row's Card ID with a fresh ISSUER-NET-PRODUCT-VARIANT-NNN,
// whatever the sheet had. Sequence continues from the highest already in the DB
// per prefix.
async function assignAutoCardIds(rows) {
    const g = (row, key) => String(getColVal(row, key) || '').trim();
    const nextByPrefix = {};
    const seenProductCode = {};
    for (const row of rows) {
        const issuer = g(row, 'issuer'), product = g(row, 'product'), network = g(row, 'network');
        const pCode = dedupeProductCode(seenProductCode, issuer, network, product, productCode(issuer, product));
        const parts = [issuerCode(issuer), pCode, networkCode(network), variantCode(g(row, 'subNetwork'))].filter(Boolean);
        const prefix = parts.length ? parts.join('-') : 'CARD';
        if (nextByPrefix[prefix] === undefined) nextByPrefix[prefix] = await nextCardSeq(prefix);
        const id = `${prefix}-${String(nextByPrefix[prefix]++).padStart(3, '0')}`;
        setColVal(row, 'id', id);
    }
}

function handleExcelImport(event) {
    // Legacy – kept for compatibility
}

// ================================================================
// 17b. GENERIC SHEET IMPORT — Offers / MCC / Preferred Benefits pages.
// Each page owns a set of workbook sheets, reads every column, previews it,
// compares against and saves to that sheet's wb_* table.
// ================================================================

// page id -> workbook sheet labels it owns (labels = bank-stripped sheet names).
const PAGE_SHEET_LABELS = {
    importOffers: ['offers'],
    importMcc: ['mcc'],
    // every benefit sheet in the FINAL import template (js/benefit_spec.js + the
    // wizard checklist) — one wb_* table per sheet, kept in sync by
    // scripts/gen_workbook_schema.js.
    importBenefits: [
        'Lounge', 'Airport Transfer', 'Travel', 'Hotel', 'Airline', 'Forex - International',
        'Reward Points', 'Milestone', 'Welcome', 'Renewal Benefit', 'Fee Waiver',
        'Partner & Transfer', 'Fuel', 'Dining', 'Golf', 'Movie', 'SPA - Wellness', 'Concierge',
        'Shopping', 'OTT - Subscription', 'Insurance - Protection', 'Travel Insurance',
        'Purchase Protection', 'Personal Accident', 'Roadside Assistance', 'LTF (Lifetime Free)',
        'Status Benefits', 'UPI', 'Token Enabled', 'Fees'
    ]
};

const sheetImportState = {};   // pageId -> [{ def, sheetName, rows, compared }]

function schemaDefsForPage(pageId) {
    if (pageId === 'importResearch') return Object.entries(window.RESEARCH_SCHEMA || {}).map(([sheetName, def]) => ({ sheetName, def }));
    const want = PAGE_SHEET_LABELS[pageId] || [];
    return Object.entries(window.WORKBOOK_SCHEMA || {})
        .filter(([, d]) => want.includes(d.label))
        .map(([sheetName, def]) => ({ sheetName, def }));
}

function buildSheetImportPanel(pageId, title, blurb) {
    return `
    <div class="import-panel">
        <div class="alert alert-light border d-flex flex-wrap align-items-center justify-content-between gap-2">
            <div>
                <strong><i class="fas fa-file-import me-1"></i> ${title}</strong>
                <small class="text-muted d-block">${blurb}</small>
            </div>
            <button class="btn btn-primary btn-sm" onclick="document.getElementById('si_input_${pageId}').click()">
                <i class="fas fa-file-arrow-up me-1"></i> Choose Workbook
            </button>
            <input type="file" id="si_input_${pageId}" accept=".xlsx,.xls" style="display:none;" onchange="onSheetImportFile('${pageId}', event)">
        </div>
        <div class="d-flex gap-2 align-items-center mb-3" id="si_actions_${pageId}" hidden>
            <button class="btn btn-outline-primary btn-sm" onclick="compareSheetImport('${pageId}')"><i class="fas fa-code-compare me-1"></i> Compare with Database</button>
            <button class="btn btn-outline-secondary btn-sm" onclick="clearSheetImport('${pageId}')"><i class="fas fa-times me-1"></i> Clear</button>
            <small class="text-muted">Saving happens on the <strong>Import From Excel</strong> page.</small>
        </div>
        <div id="si_preview_${pageId}"><p class="text-muted">No file loaded.</p></div>
    </div>`;
}

// Pulls one workbook sheet's rows into { def.cols } shaped records, matched by
// header NAME (column order in the file doesn't matter; falls back to position).
// Shared by onSheetImportFile (per-page uploader) and handleMultiSheetExcelImport
// (the "Import From Excel" one-file-does-everything uploader).
const normSheet = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
// workbook sheet that matches a schema sheet name ignoring case, spaces and punctuation
const findSheet = (wb, name) => wb.SheetNames.find(n => normSheet(n) === normSheet(name));

// Research workbook meta: every bank uses the same sheets, so rows are tagged with the bank + file.
const researchMeta = { bank: '', file: '' };
const bankFromFile = (f) => String(f).replace(/\.[^.]+$/, '').replace(/\(\d+\)/g, '').replace(/[_\s]+/g, ' ')
    .replace(/\s*(credit\s*cards?|cards?)\s*$/i, '').trim();
function setResearchBank(v) { researchMeta.bank = v.trim(); document.querySelectorAll('.rsBankInput').forEach(i => { if (i.value !== v) i.value = v; }); }
const researchBankInput = () => `<div class="input-group input-group-sm mb-2" style="max-width:460px;"><span class="input-group-text">Bank</span>` +
    `<input class="form-control rsBankInput" placeholder="Bank name (filled from file name)" value="${escapeHtml(researchMeta.bank)}" oninput="setResearchBank(this.value)"></div>`;

function extractSheetRowsForDef(wb, sheetName, def) {
    const ws = wb.Sheets[findSheet(wb, sheetName)];
    if (!ws) return [];
    const norm = normSheet;
    const grid = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
    const hdrIdx = {};
    (grid[0] || []).forEach((h, i) => { hdrIdx[norm(h)] = i; });
    const srcIdx = def.cols.map((c, j) => {
        const byHdr = def.headers ? hdrIdx[norm(def.headers[j])] : undefined;
        return byHdr !== undefined ? byHdr : (hdrIdx[norm(c)] === undefined ? j : hdrIdx[norm(c)]);
    });
    const rows = [];
    for (let r = 1; r < grid.length; r++) {
        const row = grid[r];
        if (!row || row.every(c => c === '' || c == null)) continue;
        const rec = {};
        def.cols.forEach((c, j) => { const v = row[srcIdx[j]]; rec[c] = (v === '' || v == null) ? '' : String(v); });
        rows.push(rec);
    }
    return rows;
}

async function onSheetImportFile(pageId, event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (!window.WORKBOOK_SCHEMA) { alert('workbook_schema.js not loaded.'); return; }

    const defs = schemaDefsForPage(pageId);
    let wb;
    try { wb = XLSX.read(new Uint8Array(await file.arrayBuffer()), { type: 'array' }); }
    catch (e) { alert('Could not read the file: ' + e.message); return; }

    if (pageId === 'importResearch') { researchMeta.file = file.name; setResearchBank(bankFromFile(file.name)); }
    const state = [];
    for (const { sheetName, def } of defs) {
        const rows = extractSheetRowsForDef(wb, sheetName, def);
        if (rows.length) state.push({ def, sheetName, rows, compared: false });
    }
    if (!state.length) {
        alert('No matching project sheets found in that file.\nExpected sheet names like: ' +
            Object.keys(window.WORKBOOK_SCHEMA).slice(0, 6).map(s => s.trim()).join(', ') + ' …');
        return;
    }
    if (pageId === 'importResearch') {
        const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
        const notes = [];
        defs.forEach(({ sheetName, def }) => {
            if (!findSheet(wb, sheetName)) { notes.push('Missing sheet: ' + sheetName.trim()); return; }
            const have = new Set((XLSX.utils.sheet_to_json(wb.Sheets[findSheet(wb, sheetName)], { header: 1, defval: '' })[0] || []).map(norm));
            const miss = def.headers.filter((h, j) => def.cols[j] && !have.has(norm(h)) && !/^(notes|source)$/.test(def.cols[j]));
            if (miss.length) notes.push(sheetName.trim() + ': missing column(s) ' + miss.join(', '));
        });
        if (notes.length) alert('Check the file layout:\n' + notes.join('\n'));
    }
    sheetImportState[pageId] = state;
    document.getElementById('si_actions_' + pageId).hidden = false;
    renderSheetImportPreview(pageId);
}

function siStatusBadge(s) {
    if (s === 'new') return '<span class="badge bg-success">New</span>';
    if (s === 'updated') return '<span class="badge bg-warning text-dark">Updated</span>';
    if (s === 'unchanged') return '<span class="badge bg-secondary">Unchanged</span>';
    return '';
}

// per-cell validation -> returns a Set of invalid column names for a row
function sheetRowInvalid(def, row) {
    const bad = new Set();
    const val = (c) => String(row[c] ?? '').trim();
    if (def.cardIdCol && !val(def.cardIdCol)) bad.add(def.cardIdCol);      // card id required
    if (window.RGDB && def.table && !def.headers) def.cols.forEach(c => { if (RGDB.checkValue(def.table, c, val(c))) bad.add(c); });   // PM types + lists
    (def.required || []).forEach(c => { if (!val(c)) bad.add(c); });         // research sheets: name column required
    (def.flags || []).forEach(c => { if (val(c) && !/^(y|n|na)$/i.test(val(c))) bad.add(c); });   // Y / N / NA only
    (def.types || []).forEach((t, j) => { const v = val(def.cols[j]); if (v && /^numeric/.test(t) && isNaN(Number(v.replace(/,/g, '')))) bad.add(def.cols[j]); });
    def.cols.forEach(c => {
        const v = val(c);
        if (!v || def.headers) return;   // research sheets (def.headers) are free-text: only layout, Y/N/NA flags and numbers are checked
        if (/(^|_)mcc(_|$)/i.test(c) && !/^\d{4}(\s*[,;]\s*\d{4})*$/.test(v)) bad.add(c);  // MCC = 4 digits
        if (/_url$/i.test(c) && !/^https?:\/\/.+/i.test(v)) bad.add(c);                    // URL shape
        if (/(_y_n|_yn|_available|_enabled|_supported)$/i.test(c) && !/^(y|n|yes|no|true|false|1|0|conditional|n\/a)$/i.test(v)) bad.add(c);
    });
    return bad;
}

function renderSheetImportPreview(pageId) {
    const el = document.getElementById('si_preview_' + pageId);
    const state = sheetImportState[pageId] || [];
    if (!state.length) { el.innerHTML = '<p class="text-muted">No file loaded.</p>'; return; }

    const legend = `<div class="d-flex flex-wrap gap-3 small mb-2">
        <span><span class="diff-swatch diff-added"></span> new value</span>
        <span><span class="diff-swatch diff-changed"></span> changed</span>
        <span><span class="diff-swatch diff-removed"></span> removed / blank now</span>
        <span><span class="diff-swatch cell-invalid"></span> invalid</span>
    </div>`;

    el.innerHTML = legend + state.map((s) => {
        const cols = s.def.cols;
        const counts = s.compared ? (() => {
            const c = { new: 0, updated: 0, unchanged: 0 };
            s.rows.forEach(r => { c[r._status] = (c[r._status] || 0) + 1; });
            const inv = s.rows.filter(r => sheetRowInvalid(s.def, r).size).length;
            return ` <span class="badge bg-success">New ${c.new}</span> <span class="badge bg-warning text-dark">Updated ${c.updated}</span> <span class="badge bg-secondary">Unchanged ${c.unchanged}</span>` +
                (inv ? ` <span class="badge bg-danger">Invalid ${inv}</span>` : '');
        })() : (() => {
            const inv = s.rows.filter(r => sheetRowInvalid(s.def, r).size).length;
            return inv ? ` <span class="badge bg-danger">Invalid ${inv}</span>` : '';
        })();

        const head = `<th style="font-size:.68rem">#</th>${s.compared ? '<th style="font-size:.68rem">Status</th>' : ''}` +
            cols.map((c, j) => `<th class="text-nowrap" style="font-size:.68rem">${escapeHtml(s.def.headers ? s.def.headers[j] : c)}</th>`).join('');

        const body = s.rows.map((row, ri) => {
            const inv = sheetRowInvalid(s.def, row);
            const db = row._dbMatch;
            const cellCls = (c) => {
                if (inv.has(c)) return 'cell-invalid';
                if (!s.compared || !db) return '';
                const now = String(row[c] ?? '').trim(), was = String(db[c] ?? '').trim();
                if (was === '' && now !== '') return 'diff-added';
                if (was !== '' && now === '') return 'diff-removed';
                if (was !== now) return 'diff-changed';
                return '';
            };
            return `<tr><td style="font-size:.68rem">${ri + 1}</td>${s.compared ? `<td>${siStatusBadge(row._status)}</td>` : ''}` +
                cols.map(c => `<td class="${cellCls(c)}" style="font-size:.68rem">${escapeHtml(String(row[c] ?? '').slice(0, 80))}</td>`).join('') + '</tr>';
        }).join('');

        return `
        <div class="mb-3">
            <h6 class="fw-bold text-primary mb-1">${escapeHtml(s.def.label)}
                <span class="badge bg-primary">${s.rows.length} rows</span>
                <span class="text-muted small">→ ${escapeHtml(s.def.table)}</span>${counts}</h6>
            <div class="table-responsive" style="max-height:360px; overflow:auto; border:1px solid #e2e8f0; border-radius:8px;">
                <table class="table table-bordered table-sm table-hover mb-0">
                    <thead class="sticky-top bg-white"><tr>${head}</tr></thead>
                    <tbody>${body}</tbody>
                </table>
            </div>
        </div>`;
    }).join('');
}

async function compareSheetImport(pageId) {
    const state = sheetImportState[pageId] || [];
    if (!state.length) { alert('Load a file first.'); return; }
    for (const s of state) {
        let db = await RGDB.fetchTable(s.def.table);
        const idc = s.def.cardIdCol;
        // research sheets: only this bank's rows count; identity = first 3 columns, so an edited row shows as Updated, not New
        if (s.def.headers) { const bk = researchMeta.bank.toLowerCase(); db = db.filter(d => String(d.bank ?? '').trim().toLowerCase() === bk); }
        const keyCols = s.def.headers ? s.def.cols.slice(0, 3) : s.def.cols;
        const keyOf = (row) => idc ? String(row[idc] ?? '').trim().toLowerCase()
            : keyCols.map(c => String(row[c] ?? '').trim().toLowerCase()).join('|');
        const dbByKey = {};
        db.forEach(d => { (dbByKey[keyOf(d)] = dbByKey[keyOf(d)] || []).push(d); });
        s.rows.forEach(row => {
            const matches = dbByKey[keyOf(row)] || [];
            if (!matches.length) { row._status = 'new'; row._dbMatch = null; return; }
            // pick the closest match (fewest differing cells)
            let best = matches[0], bestDiff = Infinity;
            matches.forEach(m => {
                const d = s.def.cols.reduce((n, c) => n + (String(m[c] ?? '').trim() !== String(row[c] ?? '').trim() ? 1 : 0), 0);
                if (d < bestDiff) { bestDiff = d; best = m; }
            });
            row._dbMatch = best;
            row._status = bestDiff === 0 ? 'unchanged' : 'updated';
        });
        s.compared = true;
    }
    renderSheetImportPreview(pageId);
}

async function saveSheetImport(pageId) {
    const state = sheetImportState[pageId] || [];
    if (!state.length) { alert('Load a file first.'); return; }
    const badIds = [...new Set(state.flatMap(s => findUngeneratedCardIds(s.rows, s.def.cardIdCol)))];
    if (!confirmGeneratedCardIds(badIds)) return;
    const nBad = state.reduce((n, s) => n + s.rows.filter(r => sheetRowInvalid(s.def, r).size).length, 0);
    if (nBad) { alert(nBad + ' row(s) have values that do not match the PM column types / dropdown lists (marked red). Fix them in the file and re-import.'); return; }
    const research = state.some(s => s.def.headers);
    if (research && !researchMeta.bank) { alert('Enter the Bank name first (top of the page).'); return; }
    if (!confirm(`Save ${state.map(s => s.def.table).join(', ')}` + (research ? ` for "${researchMeta.bank}"? Existing rows of this bank in these tables are replaced.` : ' now?'))) return;
    let total = 0, failed = 0;
    for (const s of state) {
        const recs = s.rows.map(r => {
            const rec = {};
            s.def.cols.forEach(c => { rec[c] = (r[c] === '' || r[c] == null) ? null : r[c]; });
            if (s.def.headers) { rec.bank = researchMeta.bank; rec.source_file = researchMeta.file || null; }
            return rec;
        });
        if (s.def.headers && !(await RGDB.deleteWhere(s.def.table, 'bank', researchMeta.bank))) { failed++; continue; }
        const n = await RGDB.insertRows(s.def.table, recs);
        if (n < 0) failed++; else total += n;
    }
    renderSheetImportPreview(pageId);
    alert(`Saved ${total} rows to ${state.length - failed} table(s)${failed ? `, ${failed} failed (see console)` : ''}.`);
}

function clearSheetImport(pageId) {
    delete sheetImportState[pageId];
    const a = document.getElementById('si_actions_' + pageId);
    if (a) a.hidden = true;
    renderSheetImportPreview(pageId);
}

// ================================================================
// 18. SAVE TO DATABASE (UPDATED with new fields)
// ================================================================

async function saveAllToDatabase() {
    const cardData = {
        id: document.getElementById('product_id').value,
        issuer: document.getElementById('issuer').value,
        product: document.getElementById('product').value,
        network: document.getElementById('network').value,
        subNetwork: document.getElementById('subNetwork').value,
        issuerCountry: document.getElementById('issuerCountry').value,
        cardStatus: document.getElementById('cardStatus').value,
        cardStatusDate: document.getElementById('cardStatusDate').value,
        webLink: document.getElementById('cardWebLink').value,
        altLink: document.getElementById('cardAltLink').value,
        instrumentType: document.getElementById('instrument_type').value,
        spendPerPoint: document.getElementById('card_spend_per_point').value,
        rpConversion: document.getElementById('card_rp_conversion').value,
        apr: document.getElementById('card_apr').value,
        billingDate: Array.from(document.getElementById('card_bill_date').selectedOptions).map(o => o.value).join(','),
        billingCycleDuration: document.getElementById('card_bill_cycle_duration').value,
        cobrand: document.getElementById('cobrand').value,
        rewardProgram: document.getElementById('rewardProgram').value,
        eligibility: {
            ageMin: document.getElementById('ageMin').value,
            ageMax: document.getElementById('ageMax').value,
            creditScore: document.getElementById('creditScore').value,
            empType: document.getElementById('empType').value,
            salary: document.getElementById('salary').value,
            productType: document.getElementById('productType').value,
            nationality: document.getElementById('nationality').value
        },
        fees: {
            joiningType: document.getElementById('fee_joining_type').value,
            joining: document.getElementById('fee_joining').value,
            annual: document.getElementById('fee_annual').value,
            renewal: document.getElementById('fee_renewal').value
        },
        benefits: {
            concierge: document.getElementById('benefit_concierge').checked,
            conciergeDetails: document.getElementById('benefit_concierge').checked ? { notes: document.getElementById('concierge_notes').value } : null,
            dining: document.getElementById('benefit_dining').checked,
            diningDetails: document.getElementById('benefit_dining').checked ? {
                platform: (document.getElementById('dining_platform') || {}).value || '',
                partner: document.getElementById('dining_partner').value,
                discountType: document.getElementById('dining_discount_type').value,
                discountValue: (document.getElementById('dining_discount_value') || {}).value || '',
                maxDiscount: document.getElementById('dining_max_discount').value,
                frequency: document.getElementById('dining_frequency').value,
                minSpend: document.getElementById('dining_min_spend').value,
                restaurantMapping: (document.getElementById('dining_restaurant_mapping') || {}).value || '',
                notes: document.getElementById('dining_notes').value
            } : null,
            golf: document.getElementById('benefit_golf').checked,
            golfDetails: document.getElementById('benefit_golf').checked ? {
                courses: document.getElementById('golf_courses').value,
                rounds: document.getElementById('golf_rounds').value,
                period: document.getElementById('golf_period').value,
                notes: document.getElementById('golf_notes').value
            } : null,
            movie: document.getElementById('benefit_movie').checked,
            movieDetails: document.getElementById('benefit_movie').checked ? {
                partner: document.getElementById('movie_partner').value,
                discountType: document.getElementById('movie_discount_type').value,
                maxDiscount: document.getElementById('movie_max_discount').value,
                frequency: document.getElementById('movie_frequency').value,
                ticketLimit: document.getElementById('movie_ticket_limit').value,
                days: document.getElementById('movie_days').value,
                notes: document.getElementById('movie_notes').value
            } : null,
            spa: document.getElementById('benefit_spa').checked,
            spaDetails: document.getElementById('benefit_spa').checked ? {
                partner: document.getElementById('spa_partner').value,
                discount: document.getElementById('spa_discount').value,
                maxDiscount: document.getElementById('spa_max_discount').value,
                frequency: document.getElementById('spa_frequency').value,
                notes: document.getElementById('spa_notes').value
            } : null,
            feeWaiver: document.getElementById('benefit_feeWaiver').checked,
            feeWaiverDetails: document.getElementById('benefit_feeWaiver').checked ? {
                spend: document.getElementById('fee_waiver_spend').value,
                period: document.getElementById('fee_waiver_period').value
            } : null,
            fuel: document.getElementById('benefit_fuel').checked,
            fuelDetails: document.getElementById('benefit_fuel').checked ? {
                rate: document.getElementById('fuel_rate').value,
                maxWaiver: document.getElementById('fuel_max_waiver').value,
                period: (document.getElementById('fuel_waiver_period') || {}).value || '',
                minTx: document.getElementById('fuel_min_tx').value,
                maxTx: document.getElementById('fuel_max_tx').value,
                maxTxCount: (document.getElementById('fuel_max_tx_count') || {}).value || '',
                countPeriod: (document.getElementById('fuel_count_period') || {}).value || ''
            } : null,
            lounge: document.getElementById('benefit_lounge').checked,
            loungeDetails: document.getElementById('benefit_lounge').checked ? {
                domestic: {
                    visits: document.getElementById('lounge_dom_visits').value,
                    period: document.getElementById('lounge_dom_period').value,
                    frequency: document.getElementById('lounge_dom_frequency').value,
                    criteria: document.getElementById('lounge_dom_criteria').value
                },
                international: {
                    visits: document.getElementById('lounge_int_visits').value,
                    period: document.getElementById('lounge_int_period').value,
                    frequency: document.getElementById('lounge_int_frequency').value,
                    criteria: document.getElementById('lounge_int_criteria').value
                },
                program: document.getElementById('lounge_program').value,
                usageType: (document.getElementById('lounge_usage_type') || {}).value || ''
            } : null,
            milestone: document.getElementById('benefit_milestone').checked,
            milestoneDetails: document.getElementById('benefit_milestone').checked ?
                Array.from(document.querySelectorAll('#milestoneSlabsContainer .milestone-slab-row')).map(row => {
                    const n = row.dataset.slab;
                    return {
                        amount: document.getElementById(`milestone_amt_${n}`).value,
                        period: document.getElementById(`milestone_period_${n}`).value,
                        benefitValue: document.getElementById(`milestone_benefit_val_${n}`).value,
                        benefitType: document.getElementById(`milestone_benefit_type_${n}`).value,
                        benefitComment: document.getElementById(`milestone_benefit_comment_${n}`).value
                    };
                }) : null,
            insurance: document.getElementById('benefit_insurance').checked,
            insuranceDetails: document.getElementById('benefit_insurance').checked ? {
                travel: document.getElementById('ins_travel').checked,
                purchaseProtection: document.getElementById('ins_purchaseProtection').checked,
                personalAccident: document.getElementById('ins_personalAccident').checked,
                extendedWarranty: document.getElementById('ins_extendedWarranty').checked,
                lostCardLiability: document.getElementById('ins_lostCardLiability').checked,
                provider: document.getElementById('ins_provider').value,
                coverage: document.getElementById('ins_coverage').value,
                policyLink: document.getElementById('ins_policyLink').value
            } : null,
            welcome: document.getElementById('benefit_welcome').checked,
            welcomeDetails: document.getElementById('benefit_welcome').checked ? {
                value: document.getElementById('welcome_value').value,
                type: document.getElementById('welcome_benefit_type').value,
                freeText: document.getElementById('welcome_free_text').value
            } : null,
            partnerProgram: document.getElementById('benefit_partnerProgram').checked,
            partnerProgramDetails: document.getElementById('benefit_partnerProgram').checked ?
                Array.from(document.querySelectorAll('#partnerProgramContainer .partner-row')).map(row => {
                    const n = row.dataset.partner;
                    return {
                        program: document.getElementById(`partner_program_${n}`).value,
                        ratio: document.getElementById(`partner_ratio_${n}`).value,
                        minTransfer: document.getElementById(`partner_minTransfer_${n}`).value,
                        transferTime: document.getElementById(`partner_transferTime_${n}`).value
                    };
                }) : null,
            fees: document.getElementById('benefit_fees').checked,
            contactless: document.getElementById('benefit_contactless').checked,
            tokenEnabled: document.getElementById('benefit_tokenEnabled').checked,
            upiSupported: document.getElementById('benefit_upiSupported').checked,
            // every benefit in the grouped checklist (flag only)
            ...Object.fromEntries(allWizardBenefitIds().map(id => {
                const el = document.getElementById(id);
                return [id.replace('benefit_', ''), !!(el && el.checked)];
            }))
        },
        benefitSpec: collectWizardBenefitSpec(),   // spec §8 detail fields per benefit
        offers: offers
    };
    // Flatten the wizard's nested cardData onto FIXED_COLUMNS keys for the cards table.
    const e = cardData.eligibility || {}, f = cardData.fees || {}, b = cardData.benefits || {};
    const flatCard = {
        id: cardData.id, instrument_type: cardData.instrumentType, issuer: cardData.issuer,
        product: cardData.product, network: cardData.network, subNetwork: cardData.subNetwork,
        issuerCountry: cardData.issuerCountry, cardStatus: cardData.cardStatus, cardStatusDate: cardData.cardStatusDate,
        cardWebLink: cardData.webLink, cardAltLink: cardData.altLink,
        card_spend_per_point: cardData.spendPerPoint, card_rp_conversion: cardData.rpConversion, apr: cardData.apr,
        card_bill_cycle_duration: cardData.billingCycleDuration, card_bill_date: cardData.billingDate,
        cobrand: cardData.cobrand, rewardProgram: cardData.rewardProgram,
        ageMin: e.ageMin, ageMax: e.ageMax, creditScore: e.creditScore, empType: e.empType,
        salary: e.salary, productType: e.productType, nationality: e.nationality,
        fee_joining_type: f.joiningType, fee_joining: f.joining, fee_annual: f.annual, fee_renewal: f.renewal,
        fee_waiver_spend: b.feeWaiverDetails ? b.feeWaiverDetails.spend : '',
        fee_waiver_period: b.feeWaiverDetails ? b.feeWaiverDetails.period : '',
        // every benefit flag in the wizard checklist, not just the ones with a hand-coded panel
        ...Object.fromEntries(allWizardBenefitIds().map(id => [id, b[id.replace('benefit_', '')]]))
    };
    if (!flatCard.id) { alert('Enter a Card ID before saving.'); return; }
    const cardOk = await RGDB.saveCards([flatCard]);
    if (cardOk && offers.length) await RGDB.saveOffers(offers);
    if (cardOk) alert(`✅ Card ${flatCard.id} + ${offers.length} offer(s) saved to Supabase.`);
}

// ================================================================
// 19. SIDEBAR TOGGLE
// ================================================================

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    sidebar.classList.toggle('open');
    mainContent.classList.toggle('sidebar-open');
}

// ================================================================
// 20. PAGE NAVIGATION
// ================================================================

function showPage(pageId) {
    sessionStorage.setItem('currentPage', pageId);
    document.querySelectorAll('.page-view').forEach(el => el.classList.remove('active'));
    const target = document.getElementById('view-' + pageId);
    if (target) target.classList.add('active');

    const titles = {
        dataEntry: 'Card Details & Rewards',
        import: 'Import From Excel',
        importOffers: 'Import Offers',
        importBenefits: 'Import Preferred Benefits',
        importMcc: 'MCC Imports',
        importResearch: 'Import Research Sheets',
        extractBenefits: 'Extract Benefits',
        allData: 'All Data Check'
    };
    document.getElementById('pageTitle').innerText = titles[pageId] || 'RewardGenius';

    document.querySelectorAll('.sidebar .nav-link').forEach(link => link.classList.remove('active'));
    const navMap = {
        dataEntry: 'nav-dataEntry',
        import: 'nav-import',
        importOffers: 'nav-importOffers',
        importBenefits: 'nav-importBenefits',
        importMcc: 'nav-importMcc',
        importResearch: 'nav-importResearch',
        extractBenefits: 'nav-extractBenefits',
        allData: 'nav-allData'
    };
    const navId = navMap[pageId];
    if (navId) document.getElementById(navId).classList.add('active');

    if (pageId === 'dataEntry') {
        showInitialPage();
    } else if (pageId === 'import') {
        const container = document.getElementById('importContainer');
        container.innerHTML = buildImportPanel();
        renderImportTable(importedData);
        if (importedData.some(r => r._status)) {
            updateComparisonSummary();
            document.getElementById('comparisonSummary').style.display = 'block';
        }
    } else if (pageId === 'importOffers') {
        document.getElementById('importOffersContainer').innerHTML = buildImportOffersPanel();
        renderOfferImportTable(importedOffersData);
        document.getElementById('offerRecordCount').textContent = `${importedOffersData.length} records`;
    } else if (pageId === 'importBenefits') {
        document.getElementById('importBenefitsContainer').innerHTML = buildSheetImportPanel(
            'importBenefits', 'Import Preferred Benefits',
            'Upload the workbook — every benefit sheet (Lounge, Dining, Golf, Milestone, Partner & Transfer, Fees, …) previews, validates and saves to its own table independently.'
        );
        if ((sheetImportState['importBenefits'] || []).length) {
            document.getElementById('si_actions_importBenefits').hidden = false;
            renderSheetImportPreview('importBenefits');
        }
    } else if (pageId === 'importMcc') {
        document.getElementById('importMccContainer').innerHTML = buildImportMccPanel();
        renderMccImportTable(importedMccData);
        document.getElementById('mccRecordCount').textContent = `${importedMccData.length} records`;
        if ((sheetImportState['importMcc'] || []).length) showMccResearch();
    } else if (pageId === 'importResearch') {
        document.getElementById('importResearchContainer').innerHTML = buildSheetImportPanel(
            'importResearch', 'Import Research Sheets',
            'Research workbook (Card Fee, Clarifi Data, Card Details, categoryCondition, Rewards &amp; Benefits, MCC, Sources, Read Me, Reward Calculations). Sheet names and column headers are checked; each sheet saves to its own table.'
        ).replace('<div class="d-flex gap-2 align-items-center mb-3" id="si_actions_importResearch"', researchBankInput() + '$&') + '<div class="text-end mt-2"><button class="btn btn-success btn-sm" onclick="saveSheetImport(&quot;importResearch&quot;)"><i class="fas fa-database me-1"></i> Save Research Sheets</button></div>';
        if ((sheetImportState['importResearch'] || []).length) {
            document.getElementById('si_actions_importResearch').hidden = false;
            renderSheetImportPreview('importResearch');
        }
    } else if (pageId === 'extractBenefits') {
        document.getElementById('extractBenefitsContainer').innerHTML = buildExtractBenefitsPanel();
    } else if (pageId === 'allData') {
        document.getElementById('allDataContainer').innerHTML = buildAllDataPanel();
    }
}

// ================================================================
// 21. INIT
// ================================================================

document.addEventListener('DOMContentLoaded', () => {
    const savedPage = sessionStorage.getItem('currentPage') || 'dataEntry';
    showPage(savedPage);
});