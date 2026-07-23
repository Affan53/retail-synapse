
const BASE=[
  {id:'p001',name:'Wireless Earbuds Pro',price:2499,category:'Electronics',emoji:'🎧',stock:45,cost:1200,sku:'ELC001',rating:4.5,reviews:128},
  {id:'p002',name:'USB-C Fast Charger 65W',price:799,category:'Electronics',emoji:'🔌',stock:120,cost:400,sku:'ELC002',rating:4.2,reviews:89},
  {id:'p003',name:'Bluetooth Speaker Mini',price:1899,category:'Electronics',emoji:'🔊',stock:30,cost:900,sku:'ELC003',rating:4.7,reviews:203},
  {id:'p004',name:'LED Desk Lamp USB',price:1299,category:'Electronics',emoji:'💡',stock:55,cost:600,sku:'ELC004',rating:4.3,reviews:76},
  {id:'p005',name:'Mechanical Keyboard TKL',price:3499,category:'Electronics',emoji:'⌨️',stock:18,cost:1800,sku:'ELC005',rating:4.6,reviews:167},
  {id:'p006',name:'Smart Watch Fitness',price:4999,category:'Electronics',emoji:'⌚',stock:25,cost:2500,sku:'ELC006',rating:4.6,reviews:234},
  {id:'p007',name:'Power Bank 20000mAh',price:1599,category:'Electronics',emoji:'🔋',stock:60,cost:800,sku:'ELC007',rating:4.5,reviews:189},
  {id:'p008',name:'Noise Cancelling Headphones',price:5999,category:'Electronics',emoji:'🎵',stock:15,cost:3000,sku:'ELC008',rating:4.8,reviews:312},
  {id:'p009',name:'Laptop Stand Aluminium',price:1899,category:'Electronics',emoji:'💻',stock:40,cost:900,sku:'ELC009',rating:4.7,reviews:145},
  {id:'p010',name:'Wireless Ergonomic Mouse',price:999,category:'Electronics',emoji:'🖱️',stock:65,cost:450,sku:'ELC010',rating:4.4,reviews:112},
  {id:'p011',name:'USB Hub 7-Port',price:699,category:'Electronics',emoji:'🔌',stock:75,cost:300,sku:'ELC011',rating:4.3,reviews:88},
  {id:'p012',name:'Webcam 1080p',price:2199,category:'Electronics',emoji:'📷',stock:22,cost:1100,sku:'ELC012',rating:4.1,reviews:41},
  {id:'p013',name:'Organic Milk 1L',price:65,category:'Groceries',emoji:'🥛',stock:200,cost:45,sku:'GRC001',rating:4.8,reviews:312},
  {id:'p014',name:'Whole Wheat Bread',price:45,category:'Groceries',emoji:'🍞',stock:150,cost:25,sku:'GRC002',rating:4.3,reviews:198},
  {id:'p015',name:'Farm Fresh Eggs 12pc',price:89,category:'Groceries',emoji:'🥚',stock:180,cost:60,sku:'GRC003',rating:4.6,reviews:245},
  {id:'p016',name:'Basmati Rice 5kg',price:420,category:'Groceries',emoji:'🌾',stock:300,cost:280,sku:'GRC004',rating:4.7,reviews:421},
  {id:'p017',name:'Green Tea 25 Bags',price:149,category:'Groceries',emoji:'🍵',stock:160,cost:80,sku:'GRC005',rating:4.6,reviews:289},
  {id:'p018',name:'Dark Chocolate 70%',price:99,category:'Groceries',emoji:'🍫',stock:200,cost:55,sku:'GRC006',rating:4.5,reviews:356},
  {id:'p019',name:'Honey 500g Raw',price:349,category:'Groceries',emoji:'🍯',stock:100,cost:180,sku:'GRC007',rating:4.7,reviews:156},
  {id:'p020',name:'Oats 1kg Rolled',price:189,category:'Groceries',emoji:'🥣',stock:140,cost:90,sku:'GRC008',rating:4.6,reviews:234},
  {id:'p021',name:'Peanut Butter 400g',price:299,category:'Groceries',emoji:'🥜',stock:110,cost:150,sku:'GRC009',rating:4.4,reviews:187},
  {id:'p022',name:'Coconut Oil 500ml',price:299,category:'Groceries',emoji:'🥥',stock:75,cost:160,sku:'GRC010',rating:4.4,reviews:88},
  {id:'p023',name:'Vitamin C Face Wash',price:199,category:'Personal Care',emoji:'🧴',stock:110,cost:80,sku:'PC001',rating:4.5,reviews:234},
  {id:'p024',name:'SPF 50 Sunscreen 60ml',price:349,category:'Personal Care',emoji:'☀️',stock:75,cost:180,sku:'PC002',rating:4.6,reviews:178},
  {id:'p025',name:'Niacinamide Serum 30ml',price:599,category:'Personal Care',emoji:'✨',stock:70,cost:280,sku:'PC003',rating:4.8,reviews:345},
  {id:'p026',name:'Keratin Shampoo 200ml',price:259,category:'Personal Care',emoji:'🧼',stock:130,cost:120,sku:'PC004',rating:4.2,reviews:145},
  {id:'p027',name:'Charcoal Toothpaste',price:79,category:'Personal Care',emoji:'🦷',stock:250,cost:35,sku:'PC005',rating:4.1,reviews:189},
  {id:'p028',name:'Steel Water Bottle 1L',price:599,category:'Home & Kitchen',emoji:'🍶',stock:95,cost:250,sku:'HK001',rating:4.6,reviews:334},
  {id:'p029',name:'Non-stick Casserole 2L',price:899,category:'Home & Kitchen',emoji:'🍲',stock:40,cost:450,sku:'HK002',rating:4.8,reviews:201},
  {id:'p030',name:'Air Fryer 3.5L',price:5999,category:'Home & Kitchen',emoji:'🍳',stock:15,cost:3000,sku:'HK003',rating:4.8,reviews:456},
  {id:'p031',name:'Coffee Maker Drip',price:2999,category:'Home & Kitchen',emoji:'☕',stock:20,cost:1500,sku:'HK004',rating:4.7,reviews:234},
  {id:'p032',name:'Pressure Cooker 5L',price:1899,category:'Home & Kitchen',emoji:'🫕',stock:30,cost:900,sku:'HK005',rating:4.6,reviews:312},
  {id:'p033',name:'Bamboo Cutting Board',price:499,category:'Home & Kitchen',emoji:'🪵',stock:55,cost:200,sku:'HK006',rating:4.5,reviews:78},
  {id:'p034',name:'Dot Grid Notebook A5',price:89,category:'Stationery',emoji:'📓',stock:300,cost:40,sku:'STN001',rating:4.6,reviews:445},
  {id:'p035',name:'Gel Pen Set 12 Colors',price:129,category:'Stationery',emoji:'✒️',stock:200,cost:55,sku:'STN002',rating:4.4,reviews:231},
  {id:'p036',name:'Pastel Highlighters 6pc',price:149,category:'Stationery',emoji:'🖊️',stock:180,cost:70,sku:'STN003',rating:4.5,reviews:289},
  {id:'p037',name:'Whiteboard Markers 8pc',price:199,category:'Stationery',emoji:'🖍️',stock:150,cost:80,sku:'STN004',rating:4.2,reviews:134},
  {id:'p038',name:'Roasted Mixed Nuts 250g',price:299,category:'Snacks',emoji:'🥜',stock:120,cost:180,sku:'SNK001',rating:4.7,reviews:378},
  {id:'p039',name:'Protein Bar Chocolate',price:79,category:'Snacks',emoji:'💪',stock:250,cost:40,sku:'SNK002',rating:4.3,reviews:245},
  {id:'p040',name:'Butter Popcorn Family',price:49,category:'Snacks',emoji:'🍿',stock:300,cost:22,sku:'SNK003',rating:4.1,reviews:189},
  {id:'p041',name:'Instant Ramen Noodles',price:25,category:'Snacks',emoji:'🍜',stock:500,cost:12,sku:'SNK004',rating:4.0,reviews:567},
  {id:'p042',name:'Roasted Makhana 100g',price:129,category:'Snacks',emoji:'🤍',stock:200,cost:60,sku:'SNK005',rating:4.6,reviews:312},
  {id:'p043',name:'Yoga Mat Anti-slip 6mm',price:1299,category:'Sports',emoji:'🧘',stock:35,cost:600,sku:'SPT001',rating:4.6,reviews:223},
  {id:'p044',name:'Resistance Bands Set 5pc',price:699,category:'Sports',emoji:'🏋️',stock:60,cost:300,sku:'SPT002',rating:4.5,reviews:178},
  {id:'p045',name:'Dumbbell Set 5kg Pair',price:2499,category:'Sports',emoji:'🏋️',stock:20,cost:1200,sku:'SPT003',rating:4.7,reviews:267},
  {id:'p046',name:'Foam Roller Massage',price:899,category:'Sports',emoji:'🏊',stock:40,cost:400,sku:'SPT004',rating:4.5,reviews:156},
  {id:'p047',name:'Baby Wipes Gentle 80pc',price:189,category:'Baby',emoji:'👶',stock:150,cost:90,sku:'BBY001',rating:4.8,reviews:456},
  {id:'p048',name:'Organic Baby Lotion 200ml',price:229,category:'Baby',emoji:'🍼',stock:80,cost:100,sku:'BBY002',rating:4.7,reviews:234},
  {id:'p049',name:'Baby Shampoo No-tears',price:199,category:'Baby',emoji:'🛁',stock:100,cost:90,sku:'BBY003',rating:4.6,reviews:178},
  {id:'p050',name:'Cotton T-Shirt Round Neck',price:299,category:'Clothing',emoji:'👕',stock:200,cost:120,sku:'CLT001',rating:4.3,reviews:345},
  {id:'p051',name:'Denim Jogger Pants',price:899,category:'Clothing',emoji:'👖',stock:80,cost:400,sku:'CLT002',rating:4.4,reviews:234},
  {id:'p052',name:'Hoodie Fleece Unisex',price:1299,category:'Clothing',emoji:'🧥',stock:60,cost:600,sku:'CLT003',rating:4.6,reviews:312},
  {id:'p053',name:'Sports Shorts Dry-fit',price:499,category:'Clothing',emoji:'🩳',stock:120,cost:200,sku:'CLT004',rating:4.2,reviews:167},
  {id:'p054',name:'Paracetamol 500mg Strip',price:25,category:'Health',emoji:'💊',stock:500,cost:10,sku:'HLT001',rating:4.7,reviews:789},
  {id:'p055',name:'Vitamin D3 60 Tablets',price:349,category:'Health',emoji:'🌞',stock:120,cost:180,sku:'HLT002',rating:4.6,reviews:456},
  {id:'p056',name:'Hand Sanitizer 500ml',price:149,category:'Health',emoji:'🧴',stock:200,cost:60,sku:'HLT003',rating:4.3,reviews:345},
  {id:'p057',name:'Digital Thermometer',price:299,category:'Health',emoji:'🌡️',stock:80,cost:120,sku:'HLT004',rating:4.6,reviews:234},
  {id:'p058',name:'Scented Candle Lavender',price:399,category:'Lifestyle',emoji:'🕯️',stock:100,cost:160,sku:'LFT001',rating:4.6,reviews:234},
  {id:'p059',name:'Essential Oil Set 6pc',price:699,category:'Lifestyle',emoji:'🌺',stock:60,cost:300,sku:'LFT002',rating:4.7,reviews:178},
  {id:'p060',name:'Journal Hardcover A5',price:299,category:'Lifestyle',emoji:'📔',stock:120,cost:120,sku:'LFT003',rating:4.4,reviews:189},
];

const EXPAND=[
  {cat:'Electronics',emojis:['📺','🎮','🖥️','📻','🔦','📡'],prefix:'Smart',suffix:['Pro','Plus','Elite','Max','Ultra','Mini','Lite','Air']},
  {cat:'Groceries',emojis:['🥑','🥦','🫑','🥕','🍅','🧅','🧄','🫚'],prefix:'Organic',suffix:['Fresh','Natural','Farm','Premium','Daily','Pure','Desi','Local']},
  {cat:'Personal Care',emojis:['🧪','🌿','🌸','💎','🧊','🍃','🌊'],prefix:'Pure',suffix:['Glow','Care','Shield','Boost','Clear','Soft','Silk','Hydra']},
  {cat:'Home & Kitchen',emojis:['🫖','🍴','🥘','🫗','🪣','🧽','🔪'],prefix:'Premium',suffix:['Pro','Chef','Home','Classic','Fresh','Clean','Smart']},
  {cat:'Snacks',emojis:['🍪','🥐','🧁','🍕','🥨','🧇','🥞'],prefix:'Tasty',suffix:['Bites','Crunch','Munch','Delight','Treat','Snack','Pack']},
  {cat:'Sports',emojis:['🏃','🤸','🚴','⛹️','🎽','🏇'],prefix:'Active',suffix:['Pro','Flex','Strong','Fast','Core','Fit','Edge']},
  {cat:'Clothing',emojis:['🎀','👗','👔','🥻','🩱','🧤','🥾'],prefix:'Style',suffix:['Wear','Fit','Comfort','Trend','Classic','Urban','Casual']},
  {cat:'Health',emojis:['💉','🩺','🩹','💆','🌱','⚗️'],prefix:'Health',suffix:['Plus','Guard','Boost','Care','Vital','Pure','Pro']},
  {cat:'Lifestyle',emojis:['🎨','🎭','🎯','🎲','🎪','🎠'],prefix:'Zen',suffix:['Life','Style','Bliss','Peace','Joy','Calm','Vibe']},
  {cat:'Baby',emojis:['🎀','🧸','🪀','🎈','🎁','🪆'],prefix:'Tiny',suffix:['Care','Love','Soft','Safe','Gentle','Pure','Sweet']},
  {cat:'Stationery',emojis:['📏','📐','✏️','🖋️','📋','🗒️'],prefix:'Office',suffix:['Pro','Plus','Smart','Classic','Premium','Express']},
];

let idC=BASE.length+1;
const generated=[];
EXPAND.forEach(({cat,emojis,prefix,suffix})=>{
  for(let i=0;i<40;i++){
    const em=emojis[i%emojis.length];
    const suf=suffix[i%suffix.length];
    const price=Math.round((Math.random()*2000+50)/5)*5;
    const cost=Math.round(price*(0.4+Math.random()*0.2));
    generated.push({id:`g${String(idC).padStart(4,'0')}`,name:`${prefix} ${em} ${suf} ${i+1}`,price,category:cat,emoji:em,stock:Math.floor(Math.random()*200+10),cost,sku:`GEN${String(idC).padStart(5,'0')}`,rating:Math.round((3.5+Math.random()*1.5)*10)/10,reviews:Math.floor(Math.random()*500+10)});
    idC++;
  }
});

export const PRODUCTS=[...BASE,...generated];
export const CATEGORIES=['All',...new Set(PRODUCTS.map(p=>p.category))];
export const COUPONS={
  TECH10:{type:'pct',value:10,label:'10% off Electronics'},
  UPI5:{type:'pct',value:5,label:'5% UPI Cashback'},
  FIT20:{type:'pct',value:20,label:'20% off Sports'},
  SNACK21:{type:'pct',value:15,label:'15% off Snacks'},
  GROC100:{type:'flat',value:100,label:'Rs.100 off Groceries'},
  SAVE50:{type:'flat',value:50,label:'Rs.50 off'},
};
