// ===== الأسعار والمنتجات هنا: عدّل السعر من الرقم اللي جنب price =====
// عشان تضيف منتج جديد: انسخ أي سطر من اللي تحت، غيّر الاسم والسعر والصورة،
// وهو هيظهر في الموقع تلقائيًا. cat: veg=خضار, fruit=فاكهة, poultry=فراخ وطيور, meat=لحوم, fish=أسماك
// أو ضيفه من تاب «إدارة المحل» جوه الموقع نفسه.
// ملحوظة: كل صورة تحت متأكد منها بصريًا إنها نفس المنتج بالظبط.
const PRODUCTS = [
 {id:'tomato', cat:'veg', ar:'طماطم', en:'Tomatoes', price:17, img:'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=600&q=80'},
 {id:'cucumber', cat:'veg', ar:'خيار', en:'Cucumber', price:26, img:'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?w=600&q=80'},
 {id:'potato', cat:'veg', ar:'بطاطس', en:'Potatoes', price:29, img:'https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600&q=80'},
 {id:'onion', cat:'veg', ar:'بصل', en:'Onions', price:27, img:'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=600&q=80'},
 {id:'carrot', cat:'veg', ar:'جزر', en:'Carrots', price:22, img:'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=600&q=80'},
 {id:'pepper', cat:'veg', ar:'فلفل', en:'Peppers', price:24, img:'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=600&q=80'},
 {id:'zucchini', cat:'veg', ar:'كوسة', en:'Zucchini', price:24, img:'https://gardenbeast.com/wp-content/uploads/2021/06/Fresh-zucchini.jpg'},
 {id:'eggplant', cat:'veg', ar:'باذنجان', en:'Eggplant', price:20, img:'https://www.mashed.com/img/gallery/you-should-think-twice-before-eating-eggplant-heres-why/intro-1593380083.jpg'},
 {id:'molokhia', cat:'veg', ar:'ملوخية', en:'Molokhia', price:22, img:'https://preview.tallaby.com/_next/image?url=https%3A%2F%2Fsakwqwocbccpyrmwjowq.supabase.co%2Fstorage%2Fv1%2Fobject%2Fpublic%2Flibrary-media%2Feditions%2Ffresh-produce%2Fmolokhia-leaves-bunch.webp&w=1920&q=75'},
 {id:'okra', cat:'veg', ar:'بامية', en:'Okra', price:72, img:'https://kinsyfresh.com/wp-content/uploads/2026/11/okra-lady-finger-fresh-farm-uae.webp'},
 {id:'greenbeans', cat:'veg', ar:'فاصوليا خضراء', en:'Green Beans', price:32, img:'https://thegardenbox.com.au/wp-content/uploads/2026/09/green-beans-complete.png'},
 {id:'peas', cat:'veg', ar:'بسلة', en:'Peas', price:30, img:'https://thumbnails.yayimages.com/12/284/12284050.jpg'},
 {id:'cabbage', cat:'veg', unit:'piece', ar:'كرنب', en:'Cabbage', price:27, img:'https://chowhound.com/img/gallery/when-cabbage-in-season-best-time-buy/intro-1770908547.sm.webp'},
 {id:'cauliflower', cat:'veg', unit:'piece', ar:'قرنبيط', en:'Cauliflower', price:30, img:'https://stlistoprodjzp6wl.blob.core.windows.net/uploads/listing/70c1db4d07264129bdf5a07ad90fb8e0-480.webp'},
 {id:'lettuce', cat:'veg', unit:'piece', ar:'خس', en:'Lettuce', price:12, img:'https://static.vecteezy.com/system/resources/previews/052/680/732/non_2x/fresh-green-lettuce-head-free-png.png'},
 {id:'garlic', cat:'veg', ar:'ثوم', en:'Garlic', price:42, img:'https://blogchef.net/wp-content/uploads/2021/11/Substitutes-for-Garlic-Cloves-2-1536x1024.jpg'},
 {id:'lemon', cat:'veg', ar:'ليمون', en:'Lemons', price:35, img:'https://www.lacademie.com/wp-content/uploads/2022/07/lemon-fresh.jpg'},
 {id:'sweetpotato', cat:'veg', ar:'بطاطا', en:'Sweet Potatoes', price:18, img:'https://positivebloom.com/wp-content/uploads/2023/07/Raw-sweet-potatoes.jpg'},
 {id:'taro', cat:'veg', ar:'قلقاس', en:'Taro', price:17, img:'https://almaher-produce.pages.dev/assets/products/gen_taro.jpg'},
 {id:'spinach', cat:'veg', ar:'سبانخ', en:'Spinach', price:17, img:'https://www.nutritionadvance.com/wp-content/uploads/2018/01/bunch-of-raw-fresh-spinach-leaves.jpg'},
 {id:'beetroot', cat:'veg', ar:'بنجر', en:'Beetroot', price:20, img:'https://dms.rasanbazaar.co.uk/products/0a21c665-c363-4ff7-932b-328f10bd0364/beetroot-bunch-primary-1200w-1770039975597.png'},
 {id:'turnip', cat:'veg', ar:'لفت', en:'Turnips', price:12, img:'https://meaningwire.com/wp-content/uploads/2026/12/article-6a92e7aa3fab4deb.png'},
 {id:'radish', cat:'veg', ar:'فجل', en:'Radish', price:5, img:'https://www.vegnfruit.com.au/cdn/shop/files/radish-bunch_720x.png?v=1782206084'},
 {id:'arugula', cat:'veg', ar:'جرجير', en:'Arugula', price:5, img:'https://chefadora-production.s3.ap-southeast-2.amazonaws.com/medium_ingredient_arugula_46eba60e94.png'},
 {id:'parsley', cat:'veg', ar:'بقدونس', en:'Parsley', price:5, img:'https://demo-foods1.storehippo.com/s/5a952a63d7c98aa11bd7447d/ms.products/5ab1e3e46d0a990c8712f4ff/images/5ab1e65fa6454909acea043a/5ab1e652a6454909acea041f/5ab1e652a6454909acea041f-480x480.png'},
 {id:'coriander', cat:'veg', ar:'كزبرة', en:'Coriander', price:5, img:'https://mincerecipes.sfo3.digitaloceanspaces.com/wp-content/uploads/2022/10/12122215/big-bunch-of-fresh-green-cilantro-isolated.jpg'},
 {id:'dill', cat:'veg', ar:'شبت', en:'Dill', price:5, img:'https://cdn.shopify.com/s/files/1/0591/8923/1784/products/Fresh_dill_bunch_016b323f-9222-4a58-a43c-0fcb14ed412d_6.jpg?v=1649638999&width=1946'},
 {id:'mint', cat:'veg', ar:'نعناع', en:'Mint', price:5, img:'https://www.veeraajinternationaal.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fdwtppffgt%2Fimage%2Fupload%2Fv1774423902%2FChatGPT_Image_Mar_25_2026_01_00_40_PM_bxr6wa.png&w=3840&q=75'},
 {id:'banana', cat:'fruit', ar:'موز', en:'Bananas', price:35, img:'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&q=80'},
 {id:'apple', cat:'fruit', ar:'تفاح', en:'Apples', price:65, img:'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&q=80'},
 {id:'orange', cat:'fruit', ar:'برتقال', en:'Oranges', price:25, img:'https://images.unsplash.com/photo-1547514701-42782101795e?w=600&q=80'},
 {id:'grapes', cat:'fruit', ar:'عنب', en:'Grapes', price:55, img:'https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=600&q=80'},
 {id:'mango', cat:'fruit', ar:'مانجو', en:'Mango', price:42, img:'https://zameenblog.s3.amazonaws.com/blog/wp-content/uploads/2019/07/image-3-1-5.jpg'},
 {id:'strawberry', cat:'fruit', ar:'فراولة', en:'Strawberries', price:28, img:'https://www.champagneandcoffeestains.com/wp-content/uploads/2024/07/Fresh-Strawberries.jpg'},
 {id:'watermelon', cat:'fruit', ar:'بطيخ', en:'Watermelon', price:12, img:'https://stylesatlife.com/wp-content/uploads/2022/07/Watermelons.jpg'},
 {id:'cantaloupe', cat:'fruit', ar:'شمام', en:'Cantaloupe', price:17, img:'https://static.vecteezy.com/system/resources/previews/060/360/051/non_2x/fresh-yellow-cantaloupe-melon-sliced-and-displayed-against-a-clean-transparent-background-for-nutritional-highlights-yellow-cantaloupe-melon-isolated-on-transparent-background-free-png.png'},
 {id:'peach', cat:'fruit', ar:'خوخ', en:'Peaches', price:77, img:'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Autumn_Red_peaches.jpg/960px-Autumn_Red_peaches.jpg'},
 {id:'apricot', cat:'fruit', ar:'مشمش', en:'Apricots', price:82, img:'https://cdn.tantefanny.com/assets/rezeptsammlungen_bilder/obst-saisonkalender/Marille.jpg?width=1536&height=1536&format=webp&quality=80'},
 {id:'pear', cat:'fruit', ar:'كمثرى', en:'Pears', price:152, img:'https://www.tastingtable.com/img/gallery/before-you-freeze-pears-be-sure-theyre-perfectly-ripe/freeze-ripened-pears-like-a-pro-1702404130.jpg'},
 {id:'pomegranate', cat:'fruit', ar:'رمان', en:'Pomegranate', price:29, img:'https://img1.exportersindia.com/product_images/bc-full/dir_67/1985810/pomegranate-1137369.jpg'},
 {id:'guava', cat:'fruit', ar:'جوافة', en:'Guava', price:15, img:'https://5.imimg.com/data5/EA/GJ/MY-29773055/fresh-guava-500x500.png'},
 {id:'kiwi', cat:'fruit', ar:'كيوي', en:'Kiwi', price:152, img:'https://stylesatlife.com/wp-content/uploads/2019/09/Proven-Kiwi-Benefits-For-Health-Hair-Skin.jpg'},
 {id:'pineapple', cat:'fruit', ar:'أناناس', en:'Pineapple', price:77, img:'https://static.vecteezy.com/system/resources/thumbnails/029/713/564/small/pineapple-transparent-background-png.png'},
 {id:'mandarin', cat:'fruit', ar:'يوسفي', en:'Mandarins', price:16, img:'http://uscitrus.com/cdn/shop/articles/benefits-of-mandarin.jpg?v=1568933090'},
 {id:'dates', cat:'fruit', ar:'بلح', en:'Dates', price:26, img:'https://cyprusnutsonline.com/img/c/53_thumb.jpg'},
 {id:'chicken', cat:'poultry', ar:'فراخ بيضاء (وزارة)', en:'White Chicken', price:122, img:'https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=600&q=80'},
 {id:'baladi', cat:'poultry', ar:'فراخ بلدي', en:'Baladi Chicken', price:165, img:'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&q=80'},
 {id:'pigeon', cat:'poultry', ar:'حمام', en:'Pigeons', price:190, img:'https://images.pexels.com/photos/596792/pexels-photo-596792.jpeg?auto=compress&cs=tinysrgb&h=650&w=940'},
 {id:'duck', cat:'poultry', ar:'بط', en:'Duck', price:175, img:'https://kids.spcaeducation.org.nz/UserFiles/spcakidseducation/Image/magdalena-smolnicka-t15aAVGglwE-unsplash.jpg'},
 {id:'goose', cat:'poultry', ar:'وز', en:'Goose', price:185, img:'https://liza.ua/wp-content/uploads/2021/02/lukas-boekhout-byy42etlmc4-unsplash.jpg'},
 {id:'turkey', cat:'poultry', ar:'رومي', en:'Turkey', price:210, img:'https://bworldonline.com/wp-content/uploads/2022/11/mark-olsen-wo39JBLqzo8-unsplash-1536x1024.jpg'},
 {id:'orak', cat:'poultry', pieces:false, ar:'أوراك', en:'Chicken Leg Quarters', price:127, img:'https://www.halalfreshmeatz.com/images/chicken_leg_quarters.png'},
 {id:'banieh', cat:'poultry', pieces:false, ar:'بانيه', en:'Chicken Breast Fillet', price:242, img:'https://albarakahmeats.com/wp-content/uploads/2022/06/chicken-breast-fillet.jpg'},
 {id:'kabd', cat:'poultry', pieces:false, ar:'كبد وقوانص', en:'Chicken Liver & Gizzards', price:112, img:'https://pantry-uploads-314694590912.s3.us-east-1.amazonaws.com/images/produce/chicken-livers-and-gizzards-mxgabbgd-full.jpg'},
 {id:'wings', cat:'poultry', pieces:false, ar:'أجنحة فراخ', en:'Chicken Wings', price:77, img:'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Raw_chicken_wings.jpg/960px-Raw_chicken_wings.jpg'},
 {id:'rabbit', cat:'poultry', ar:'أرانب', en:'Rabbit', price:152, img:'https://nsrabbitmeat.com/cdn/shop/files/natural_state_rabbit_product_whole_rabbit_mature.jpg?v=1746567012&width=1280'},
 {id:'quail', cat:'poultry', ar:'سمان', en:'Quail', price:82, img:'https://www.duropac.com/wp-content/uploads/2026/12/Preparing-for-2027_poultry.jpg'},
 {id:'beef', cat:'meat', pieces:false, ar:'لحمة بقري', en:'Beef', price:449, img:'https://www.adamafro.co.uk/cdn/shop/files/beefslices.jpg?v=1787343549&width=600'},
 {id:'lamb', cat:'meat', pieces:false, ar:'لحمة ضاني', en:'Lamb', price:481, img:'https://www.halalfreshmeatz.com/images/lamb_mix.jpg'},
 {id:'minced', cat:'meat', pieces:false, ar:'لحمة مفرومة', en:'Minced Meat', price:402, img:'https://nourishfoodclub.com/cdn/shop/files/Primal_Ground_Beef_0e62b288-1849-4c35-a8c1-ed6fde0849ea.jpg?v=1752092664&width=533'},
 {id:'liver', cat:'meat', pieces:false, ar:'كبدة بقري', en:'Beef Liver', price:497, img:'https://mymeatshop-business.co.uk/wp-content/uploads/2024/12/BEEF-LIVER-scaled-2-2048x1365.jpg'},
 {id:'sausage', cat:'meat', pieces:false, ar:'سجق بلدي', en:'Baladi Sausage', price:352, img:'https://storage.googleapis.com/grazecart-images-prod/images/babab3d0-eb94-461c-8b2b-942bb738a786.png'},
 {id:'boftik', cat:'meat', pieces:false, ar:'بوفتيك', en:'Boftik (Beef Slices)', price:552, img:'https://www.adamafro.co.uk/cdn/shop/files/beefslices.jpg?v=1787343549&width=600'},
 {id:'kofta', cat:'meat', pieces:false, ar:'كفتة بلدي', en:'Baladi Kofta', price:382, img:'https://www.joesfreshpoultry.com.au/cdn/shop/files/WebsiteProduct-LambKofta.png?v=1686890567&width=533'},
 {id:'moza', cat:'meat', pieces:false, ar:'موزة بقري', en:'Beef Shank (Moza)', price:502, img:'https://foodiosity.com/wp-content/uploads/2020/11/beef-shank.jpg'},
 {id:'lambribs', cat:'meat', pieces:false, ar:'ريش ضاني', en:'Lamb Ribs', price:577, img:'https://sowtheland.com/cdn/shop/files/iStock-1339430305.jpg?v=1777316661&width=533'},
 {id:'camel', cat:'meat', pieces:false, ar:'لحمة جملي', en:'Camel Meat', price:362, img:'https://www.amarkets.com.sa/assets/imgs/shop/product/01M1GDJ55V3BJ3KCCEKRXBYGDC.jpg'},
 {id:'tilapia', cat:'fish', pieces:false, ar:'بلطي', en:'Tilapia', price:107, img:'https://platicasdecafe.com.mx/wp-content/uploads/2022/09/tilapia-pexels-kindel-media-.jpg'},
 {id:'mullet', cat:'fish', pieces:false, ar:'بوري', en:'Mullet', price:202, img:'https://images.deliveryhero.io/image/talabat/MenuItems/mmw_638311086216407882'},
 {id:'mackerel', cat:'fish', pieces:false, ar:'ماكريل', en:'Mackerel', price:219, img:'https://images.lowcarbcheck.com/cms/canva-fresh-raw-mackerel-1.jpg?w=800'},
 {id:'shrimp', cat:'fish', pieces:false, ar:'جمبري', en:'Shrimp', price:404, img:'https://api.recipeowl.com/storage/v1/object/public/ingredient-icons/raw-shrimp.jpg'},
 {id:'crab', cat:'fish', pieces:false, ar:'كابوريا', en:'Crab', price:176, img:'https://images.pexels.com/photos/32987810/pexels-photo-32987810/free-photo-of-fresh-blue-crabs-at-seafood-market.jpeg?auto=compress&cs=tinysrgb&w=600&loading=lazy'},
 {id:'fillet', cat:'fish', pieces:false, ar:'فيليه', en:'Fish Fillet', price:191, img:'https://pastureprovisionsco.com/cdn/shop/files/white-fish-filet-on-wooden-table.png?v=1773944403&width=580'},
 {id:'seabream', cat:'fish', pieces:false, ar:'دنيس', en:'Sea Bream', price:427, img:'https://farmhouseguide.com/wp-content/uploads/2021/08/uncooked-sea-bream-ee220513-1080x630.jpg'},
 {id:'seabass', cat:'fish', pieces:false, ar:'قاروص', en:'Sea Bass', price:252, img:'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Dicentrarchus_labrax_%28Belgium%29.jpg/960px-Dicentrarchus_labrax_%28Belgium%29.jpg'},
 {id:'sardine', cat:'fish', pieces:false, ar:'سردين', en:'Sardines', price:62, img:'https://amseafoodimports.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-19-at-7.13.55-AM-1024x768.webp'},
 {id:'makarona', cat:'fish', pieces:false, ar:'مكرونة', en:'Lizard Fish (Makarona)', price:152, img:'https://www.sharjahcoop.ae/medias/2500332000000-1200Wx1200H-001.jpg?context=bWFzdGVyfHNjc3w3MzAxNHxpbWFnZS9qcGVnfGFHWXlMMmd3WVM4NU1UZzFOVFF4TURrMU5EVTBMekkxTURBek16SXdNREF3TURCZk1USXdNRmQ0TVRJd01FaGZNREF4TG1wd1p3fDYzODBkZDM1NjczN2MyMDJjODVmY2E0NmIwMjM4ZDE1NTFmZmEzM2IyY2E4MWIzYzAwNGM3ZTRlNGUyNWRlNDI'},
 {id:'squid', cat:'fish', pieces:false, ar:'سبيط', en:'Squid', price:383, img:'https://www.oceanfresh.com.my/wp-content/uploads/2024/07/Squid2.jpg'},
 {id:'nileperch', cat:'fish', pieces:false, ar:'قشر بياض', en:'Nile Perch (Qeshr Bayad)', price:337, img:'https://masrseafood.com/fish/qeshr-bayad-v5.jpg'},
];
const SHOP_WHATSAPP = '201551985995'; // رقم واتساب المحل اللي بتوصله الطلبات
// ===== الرقم السري (PIN) بتاع دخول «إدارة المحل» =====
// غيّره من هنا: حط الرقم اللي انت عايزه مكان 1234 بين علامتين التنصيص،
// وبعدين ارفع ملف script.js على GitHub تاني. الدخول: دوس على لوجو «بااامو»
// 5 دوسات ورا بعض، أو افتح اللينك وآخره ?admin=1
const ADMIN_PIN = '1234';
// ===== إيميل الـ admin (صاحب المحل) =====
// اللي يسجل دخول بالإيميل ده (مع الـ PIN بتاعه) يظهر له تاب «إدارة المحل»،
// وأي إيميل تاني عميل عادي من غير داشبورد. لو الإملاء مختلف عدّله من هنا.
const ADMIN_EMAIL = '2ahmed2shaban3@gmail.com';
const FALLBACK_IMG = 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600&q=80';
const KG_STEP = 0.5; // الخضار والفاكهة من نص كيلو، والفراخ واللحوم والأسماك من كيلو كامل وبعدها بالنص

function load(k, d){ try{ const v = JSON.parse(localStorage.getItem(k)); return v ?? d; }catch(e){ return d; } }
function save(k, v){ localStorage.setItem(k, JSON.stringify(v)); }

let priceOverrides = load('baaamo_prices', {});
let customProducts = load('baaamo_custom_products', []);
let hiddenProducts = load('baaamo_hidden_products', []); // منتجات مشيولة من المتجر (على الجهاز ده بس)
let fees = load('baaamo_fees', {});
// التوصيل بالمسافة (5 جنيه للكيلو): حلوان 4 كيلو بـ20 و5 كيلو بـ25،
// و15 مايو وأطلس 6 كيلو بـ30 و7 كيلو بـ35، ومن 800 بنص التمن
fees = {feeHelwan4: fees.feeHelwan4 != null ? fees.feeHelwan4 : 20,
        feeHelwan5: fees.feeHelwan5 != null ? fees.feeHelwan5 : 25,
        feeMayAtlas6: fees.feeMayAtlas6 != null ? fees.feeMayAtlas6 : 30,
        feeMayAtlas7: fees.feeMayAtlas7 != null ? fees.feeMayAtlas7 : 35,
        halfFrom: (fees.halfFrom != null && fees.halfFrom !== 700) ? fees.halfFrom : 800}; // نص التمن من 800
let area = load('baaamo_area', 'helwan'); // helwan | may | atlas
if(!['helwan','may','atlas'].includes(area)) area = 'helwan';
const AREA_NAMES = {helwan:{ar:'حلوان',en:'Helwan'}, may:{ar:'15 مايو',en:'15 May'}, atlas:{ar:'أطلس',en:'Atlas'}};
const DISTANCES = {helwan:[4,5], may:[6,7], atlas:[6,7]}; // مسافات كل منطقة بالكيلو
let distance = load('baaamo_distance', DISTANCES[area][0]);
if(!DISTANCES[area].includes(distance)) distance = DISTANCES[area][0];
function distFee(a, d){
  if(a === 'helwan') return d === 5 ? fees.feeHelwan5 : fees.feeHelwan4;
  return d === 7 ? fees.feeMayAtlas7 : fees.feeMayAtlas6;
}
function areaFee(){ return distFee(area, distance); } // رسوم المسافة المختارة
function areaRange(a){ const f = DISTANCES[a].map(d => distFee(a, d)); return [Math.min(...f), Math.max(...f)]; }
function setArea(a){
  area = a; save('baaamo_area', area);
  if(!DISTANCES[area].includes(distance)){ // أقرب مسافة صالحة للمنطقة الجديدة
    distance = DISTANCES[area].reduce((best, d) => Math.abs(d - distance) < Math.abs(best - distance) ? d : best, DISTANCES[area][0]);
    save('baaamo_distance', distance);
  }
  updateTotalsUI();
}
function setDistance(d){ distance = d; save('baaamo_distance', distance); updateTotalsUI(); }
let orders = load('baaamo_orders', []);
let customer = load('baaamo_customer', null);
let isAdmin = false; // بيتحسب من إيميل اللي سجل دخول: إيميل صاحب المحل بس
function computeAdmin(){
  isAdmin = !!(customer && (customer.email || '').trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()
               && sessionStorage.getItem('baaamo_admin_off') !== '1');
}

function allProducts(includeHidden){
  return PRODUCTS.concat(customProducts)
    .filter(p => includeHidden || !hiddenProducts.includes(p.id))
    .map(p => priceOverrides[p.id] != null ? {...p, price: priceOverrides[p.id]} : p);
}

const cart = {};
let cat = 'all', lang = 'ar', view = 'store';
const T = {
 ar:{store:'المتجر',cart:'السلة',myOrders:'طلباتي',admin:'إدارة المحل',logout:'خروج',all:'الكل',veg:'خضار',fruit:'فاكهة',poultry:'فراخ وطيور',meat:'لحوم',fish:'أسماك',subtotal:'المجموع',delivery:'التوصيل',total:'الإجمالي (الدفع عند الاستلام)',yourData:'بياناتك',confirm:'أكّد الطلب على واتساب',confirmShort:'أكّد الطلب ✅',stickyTotal:'إجمالي السلة',kg:'كيلو',piece:'قطعة',perKg:'ج / كيلو',empty:'السلة فاضية، اختار حاجة من المتجر',free:'التوصيل بنص التمن 🎉',todaySales:'مبيعات النهارده',ordersCount:'عدد الطلبات',orders:'الطلبات',prices:'أسعار المنتجات',addProduct:'ضيف منتج جديد',add:'ضيف المنتج',deliveryFees:'رسوم التوصيل',feeHelwan4Label:'توصيل حلوان — 4 كيلو (جنيه)',feeHelwan5Label:'توصيل حلوان — 5 كيلو (جنيه)',feeMayAtlas6Label:'توصيل 15 مايو وأطلس — 6 كيلو (جنيه)',feeMayAtlas7Label:'توصيل 15 مايو وأطلس — 7 كيلو (جنيه)',areaLabel:'منطقتك',distanceLabel:'المسافة من المحل',halfFrom:'التوصيل بنص التمن من (جنيه)',save:'حفظ',noOrders:'لسه مفيش طلبات',noResults:'مفيش منتجات مطابقة لبحثك',fresh:'فريش',chipFresh:'🥬 خضار وفاكهة فريش',chipPoultry:'🐔 فراخ وطيور بلدي',chipMeat:'🥩 لحوم بلدي',chipFish:'🐟 أسماك فريش',chipHalf:'⚖️ الخضار والفاكهة من نص كيلو بس!',qtyHint:'⚖️ الخضار والفاكهة من نص كيلو — والفراخ واللحوم والأسماك من كيلو كامل',minHalf:'من نص كيلو ⚖️',minKg:'من كيلو',perPiece:'ج / واحدة',byPiece:'بالواحدة',onePiece:'واحدة',chipFree:'🚚 اطلب بـ800 جنيه أو أكتر والتوصيل بنص التمن!',footerNote:'خضار وفاكهة فريش وفراخ وطيور ولحوم بلدي وأسماك — الخضار والفاكهة بالنص كيلو، والباقي من كيلو، والدفع عند الاستلام.',footerDelivery:'التوصيل داخل حلوان و15 مايو وأطلس فقط، وبيتحسب بالمسافة: حلوان 4 كيلو بـ20 ج و5 كيلو بـ25 ج، و15 مايو وأطلس 6 كيلو بـ30 ج و7 كيلو بـ35 ج — واطلب بـ800 جنيه أو أكتر والتوصيل بنص التمن 🎉',loginSlogan:'مكسل تنزل؟ بااامو يجيبلك السوق كله لحد عندك',loginTitle:'سجّل دخولك بـ Gmail',loginHint:'اكتب بياناتك مرة واحدة، وبعدها هتدخل على طول من نفس الجهاز',loginBtn:'ادخل واطلب',adminExit:'خروج من وضع الإدارة',pinTitle:'دخول الإدارة',pinHint:'اكتب الرقم السري بتاع صاحب المحل',pinEnter:'ادخل',pinCancel:'إلغاء',pinWrong:'الرقم السري غلط',note:'ملحوظة (اختياري)',notePh:'عايز الفرخة سليمة ولا متقطعة؟ الطماطم ناشفة ولا طرية؟ عايز حاجة أجيبها لك معايا وأنا جاي؟ اكتب ملحوظتك هنا',adminNote:'ملحوظة: التعديلات هنا بتتحفظ على الجهاز ده بس، لأن الموقع ثابت من غير Database.',removeProduct:'شيل المنتج',restoreProduct:'رجّع المنتج',hiddenProducts:'منتجات مشيولة من المتجر',noHidden:'مفيش منتجات مشيولة',hiddenHint:'المنتج المشيول بيختفي من المتجر، وتقدر ترجّعه من هنا أي وقت.',deliveryArea:'📍 التوصيل داخل حلوان و15 مايو وأطلس فقط',freeBanner:'🎉 اطلب بـ800 جنيه أو أكتر والتوصيل بنص التمن!',heroCta:'اطلب دلوقتي 🛒',heroNote:'الدفع عند الاستلام 💵',feat1t:'🥬 فريش كل يوم',feat1:'بنختار لك من السوق زي ما تختار بنفسك',feat2t:'🚚 توصيل لحد الباب',feat3t:'💵 الدفع عند الاستلام',feat3:'ادفع كاش وانت بتستلم طلبك',feat4t:'📝 اكتب ملحوظتك',feat4:'الفرخة سليمة ولا متقطعة؟ قولنا وإحنا ننفذ'},
 en:{store:'Store',cart:'Cart',myOrders:'My Orders',admin:'Shop Dashboard',logout:'Log out',all:'All',veg:'Vegetables',fruit:'Fruits',poultry:'Poultry',meat:'Meat',fish:'Fish',subtotal:'Subtotal',delivery:'Delivery',total:'Total (cash on delivery)',yourData:'Your details',confirm:'Confirm order on WhatsApp',confirmShort:'Confirm order ✅',stickyTotal:'Cart total',kg:'kg',piece:'pieces',perKg:'EGP / kg',empty:'Your cart is empty',free:'Delivery at half price 🎉',todaySales:"Today's sales",ordersCount:'Orders',orders:'Orders',prices:'Product prices',addProduct:'Add a new product',add:'Add product',deliveryFees:'Delivery fees',feeHelwan4Label:'Helwan delivery — 4 km (EGP)',feeHelwan5Label:'Helwan delivery — 5 km (EGP)',feeMayAtlas6Label:'15 May & Atlas delivery — 6 km (EGP)',feeMayAtlas7Label:'15 May & Atlas delivery — 7 km (EGP)',areaLabel:'Your area',distanceLabel:'Distance from the shop',halfFrom:'Half-price delivery from (EGP)',save:'Save',noOrders:'No orders yet',noResults:'No products match your search',fresh:'Fresh',chipFresh:'🥬 Fresh vegetables & fruits',chipPoultry:'🐔 Baladi poultry',chipMeat:'🥩 Baladi meat',chipFish:'🐟 Fresh fish',chipHalf:'⚖️ Veg & fruit from just half a kilo!',qtyHint:'⚖️ Veg & fruit from half a kilo — poultry, meat & fish from 1 kg',minHalf:'From ½ kg ⚖️',minKg:'From 1 kg',perPiece:'EGP / piece',byPiece:'By piece',onePiece:'piece',chipFree:'🚚 Order 800 EGP or more and delivery is half price!',footerNote:'Fresh vegetables, fruits, baladi poultry and meat, and fish — veg & fruit by half kilo, the rest from 1 kg, cash on delivery.',footerDelivery:'Delivery in Helwan, 15 May & Atlas only, priced by distance: Helwan 4 km 20 EGP / 5 km 25 EGP, 15 May & Atlas 6 km 30 EGP / 7 km 35 EGP — orders of 800 EGP or more get delivery at half price 🎉',loginSlogan:'Too lazy to go out? Baaamo brings the whole market to you',loginTitle:'Log in with your Gmail',loginHint:'Enter your details once, then you stay logged in on this device',loginBtn:'Enter and order',adminExit:'Exit admin mode',pinTitle:'Admin login',pinHint:'Enter the shop owner PIN',pinEnter:'Enter',pinCancel:'Cancel',pinWrong:'Wrong PIN',note:'Note (optional)',notePh:'Chicken whole or cut? Tomatoes firm or soft? Want anything brought along on the way? Write your note here',adminNote:'Note: changes here are saved on this device only, since this is a static site with no database.',removeProduct:'Remove',restoreProduct:'Restore',hiddenProducts:'Removed products',noHidden:'No removed products',hiddenHint:'A removed product disappears from the store, and you can restore it here anytime.',deliveryArea:'📍 Delivery in Helwan, 15 May & Atlas only',freeBanner:'🎉 Order 800 EGP or more and delivery is half price!',heroCta:'Order now 🛒',heroNote:'Cash on delivery 💵',feat1t:'🥬 Fresh every day',feat1:'Picked from the market like you would yourself',feat2t:'🚚 Delivered to your door',feat3t:'💵 Cash on delivery',feat3:'Pay cash when your order arrives',feat4t:'📝 Add your note',feat4:'Chicken whole or cut? Tell us and we will do it'}
};

// عرض الكمية بالعربي: نص كيلو، كيلو، كيلو ونص، اتنين كيلو، اتنين ونص...
function kgLabel(kg){
  if(lang !== 'ar') return kg + ' ' + T.en.kg;
  const whole = Math.floor(kg), half = kg - whole === 0.5;
  const names = {0:'',1:'كيلو',2:'اتنين كيلو',3:'تلاتة كيلو',4:'أربعة كيلو',5:'خمسة كيلو'};
  if(kg === 0) return '0 كيلو';
  if(whole === 0) return 'نص كيلو';
  const base = names[whole] || (whole + ' كيلو');
  return half ? base + ' ونص' : base;
}
function money(n){ return (Math.round(n * 100) / 100).toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US') + (lang === 'ar' ? ' ج' : ' EGP'); }

function isPiece(p){ return p && p.unit === 'piece'; }
function isPoultryPieces(p){ return p && p.cat === 'poultry' && p.pieces !== false; }
function lineTotal(p,it){ if(isPiece(p)) return it.pieces * p.price; const n = isPoultryPieces(p) ? Math.max(it.pieces,1) : 1; return it.kg * n * p.price; }
function qtyText(p,it){ if(isPiece(p)) return it.pieces + ' ' + (lang==='ar'?'واحدة':'piece(s)'); if(isPoultryPieces(p) && it.pieces>0) return it.pieces + ' × ' + kgLabel(it.kg) + ' = ' + kgLabel(it.kg*it.pieces); return kgLabel(it.kg); }
function item(id){ if(!cart[id]) cart[id] = {kg:0, pieces:0}; return cart[id]; }
function esc(v){ return String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function change(id, field, d){
  const it = item(id);
  const prod = allProducts().find(x => x.id === id);
  if(field === 'kg' && prod && prod.cat !== 'veg' && prod.cat !== 'fruit'){
    // الفراخ واللحوم والأسماك: أول دوسة زائد = كيلو كامل، مفيش نص كيلو، وبعدها كيلو ونص، اتنين...
    if(it.kg === 0 && d > 0) it.kg = 1;
    else if(it.kg <= 1 && d < 0) it.kg = 0;
    else it.kg = Math.max(0, +(it.kg + d).toFixed(2));
  }else{
    it[field] = Math.max(0, +(it[field] + d).toFixed(2));
  }
  if(isPoultryPieces(prod)){
    if(it.kg > 0 && it.pieces === 0) it.pieces = 1;
    if(it.pieces > 0 && it.kg === 0) it.kg = 1;
    if(it.kg === 0) it.pieces = 0;
  }
  updateCard(id);   // حدّث الكارت ده بس، من غير إعادة رسم الصفحة
  updateTotalsUI();
}
// تحديث كمية وسعر كارت واحد في مكانه، من غير ما الصفحة تتحرك أو الأنيميشن يتعاد
function updateCard(id){
  const card = document.querySelector('.card[data-id="' + id + '"]');
  if(!card) return;
  const it = item(id);
  const prod = allProducts().find(x => x.id === id);
  const kgEl = card.querySelector('.qty-kg');
  if(kgEl) kgEl.textContent = kgLabel(it.kg);
  const pcEl = card.querySelector('.qty-pieces');
  if(pcEl) pcEl.textContent = it.pieces + ' ' + T[lang].piece;
  const lt = card.querySelector('.line-total');
  if(lt && prod) lt.textContent = lineTotal(prod,it) > 0 ? '= ' + money(lineTotal(prod,it)) : '';
}
function goShop(c){ showView('store'); filterCat(c); document.querySelector('.tabs').scrollIntoView({behavior:'smooth'}); }
function filterCat(c){ cat = c; document.querySelectorAll('.cat').forEach(b => b.classList.toggle('on', b.dataset.cat === c)); render(); }
function showView(v){
  if(v === 'admin' && !isAdmin){ promptPin(); return; } // الداشبورد لصاحب المحل بس
  view = v;
  document.body.dataset.view = v;
  document.querySelectorAll('.tab[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === v));
  ['store','cart','orders','admin'].forEach(x => document.getElementById('view-' + x).classList.toggle('hidden', x !== v));
  render();
  if(v === 'cart'){
    const el = document.getElementById('view-cart');
    window.scrollTo({top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - 70), behavior:'smooth'});
  }else{
    window.scrollTo({top:0, behavior:'smooth'});
  }
}
// ===== دخول الإدارة السري: 5 دوسات على اللوجو أو ?admin=1، وبعدها الـ PIN =====
let logoTaps = 0, logoTapTimer;
function logoTap(){
  logoTaps++;
  clearTimeout(logoTapTimer);
  logoTapTimer = setTimeout(() => logoTaps = 0, 2000);
  if(logoTaps >= 5){
    logoTaps = 0;
    if(isAdmin) showView('admin'); else if(customer && (customer.email||'').trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()) promptPin();
  }
}
function promptPin(){
  document.getElementById('pinOverlay').classList.remove('hidden');
  const inp = document.getElementById('pinInput');
  inp.value = '';
  setTimeout(() => inp.focus(), 50);
}
function closePin(){ document.getElementById('pinOverlay').classList.add('hidden'); }
function submitPin(){
  // بنحوّل الأرقام العربية (١٢٣٤) لإنجليزية عشان الـ PIN يشتغل بأي كيبورد
  const pin = document.getElementById('pinInput').value.trim()
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
  if(pin === ADMIN_PIN && customer && (customer.email || '').trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()){
    sessionStorage.removeItem('baaamo_admin_off');
    computeAdmin();
    closePin();
    applyAdminUI();
    showView('admin');
    toast(lang === 'ar' ? 'أهلًا بيك يا صاحب المحل 👋' : 'Welcome, boss 👋');
  }else{
    toast(T[lang].pinWrong);
    document.getElementById('pinInput').value = '';
  }
}
function adminLogout(){
  sessionStorage.setItem('baaamo_admin_off', '1');
  computeAdmin();
  applyAdminUI();
  showView('store');
  toast(lang === 'ar' ? 'خرجت من وضع الإدارة. دوس على اللوجو 5 مرات عشان ترجع' : 'Admin mode off. Tap the logo 5 times to return');
}
function applyAdminUI(){
  document.getElementById('adminTab').classList.toggle('hidden', !isAdmin);
  if(!isAdmin && view === 'admin') showView('store');
}
// ===== تسجيل الدخول بـ Gmail + PIN (محلي على الجهاز) =====
function normDigits(v){
  return v.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
          .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
}
function pinHash(v){ let x = 5381; for(const ch of v) x = ((x << 5) + x + ch.charCodeAt(0)) >>> 0; return String(x); }
function doLogin(){
  const name = document.getElementById('loginName').value.trim();
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const phone = normDigits(document.getElementById('loginPhone').value.trim());
  const address = document.getElementById('loginAddress').value.trim();
  const pin = normDigits(document.getElementById('loginPin').value.trim());
  if(!name) return toast(lang === 'ar' ? 'اكتب اسمك' : 'Enter your name');
  if(!/^[^\s@]+@gmail\.com$/.test(email)) return toast(lang === 'ar' ? 'اكتب Gmail صح، آخره @gmail.com' : 'Enter a valid @gmail.com address');
  if(!phone) return toast(lang === 'ar' ? 'اكتب رقم الموبايل' : 'Enter your mobile number');
  if(!address) return toast(lang === 'ar' ? 'اكتب العنوان' : 'Enter your address');
  if(pin.length < 4) return toast(lang === 'ar' ? 'الكود السري 4 أرقام أو أكتر' : 'PIN must be at least 4 characters');
  customer = {name, email, phone, address, pin: pinHash(pin)};
  save('baaamo_customer', customer);
  sessionStorage.removeItem('baaamo_admin_off');
  enterSite();
  toast(isAdmin ? (lang === 'ar' ? 'أهلًا بيك يا صاحب المحل 👋' : 'Welcome, boss 👋')
                : (lang === 'ar' ? 'أهلًا بيك في بااامو 👋' : 'Welcome to Baaamo 👋'));
}
function enterSite(){
  computeAdmin();
  document.getElementById('loginOverlay').classList.add('hidden');
  if(customer){
    document.getElementById('name').value = customer.name || '';
    document.getElementById('phone').value = customer.phone || '';
    document.getElementById('address').value = customer.address || '';
    document.getElementById('email').value = customer.email || '';
  }
  applyAdminUI();
  showView('store');
}
function requireLogin(){
  document.getElementById('loginOverlay').classList.remove('hidden');
  if(customer){
    document.getElementById('loginName').value = customer.name || '';
    document.getElementById('loginEmail').value = customer.email || '';
    document.getElementById('loginPhone').value = customer.phone || '';
    document.getElementById('loginAddress').value = customer.address || '';
  }
}
function logout(){
  localStorage.removeItem('baaamo_customer');
  sessionStorage.removeItem('baaamo_admin_off');
  customer = null;
  computeAdmin();
  ['name','phone','address','email','loginPin'].forEach(id => document.getElementById(id).value = '');
  Object.keys(cart).forEach(k => delete cart[k]);
  applyAdminUI();
  showView('store');
  requireLogin(); // يرجع لشاشة تسجيل الدخول
}
function totals(){
  let sub = 0; const lines = [];
  for(const p of allProducts()){
    const it = cart[p.id];
    if(!it || lineTotal(p,it) <= 0) continue;
    const line = lineTotal(p,it);
    sub += line; lines.push({p, it, line});
  }
  const del = sub === 0 ? 0 : sub >= fees.halfFrom ? areaFee() / 2 : areaFee();
  return {sub, del, total: sub + del, lines};
}
function orderRow(o){
  const items = o.items.map(i => `${esc(i.name)} ${esc(i.qty || kgLabel(i.kg))}`).join('، ');
  return `<div class="row"><span>${new Date(o.at).toLocaleString('ar-EG')}${o.area ? `<br><span class="muted">📍 المنطقة: ${esc(AREA_NAMES[o.area] ? AREA_NAMES[o.area].ar : o.area)}${o.distance ? ` — المسافة: ${o.distance} كيلو` : ''}${o.delivery != null ? ` — التوصيل: ${o.delivery} ج` : ''}</span>` : ''}<br><span class="muted">${items}</span>${o.note ? `<br><span class="muted">📝 ${esc(o.note)}</span>` : ''}</span><b>${o.total} ج</b></div>`;
}
let toastTimer;
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
}

function render(){
  const q = document.getElementById('search').value.trim();
  const list = allProducts()
    .filter(p => (cat === 'all' || p.cat === cat) && (p.ar.includes(q) || (p.en || '').toLowerCase().includes(q.toLowerCase())));
  document.getElementById('grid').innerHTML = list.map((p, i) => {
    const it = item(p.id);
    const name = lang === 'ar' ? p.ar : (p.en || p.ar);
    const catName = T[lang][p.cat] || '';
    return `<div class="card" data-id="${p.id}" style="animation-delay:${Math.min(i * 40, 400)}ms">
      <div class="img-wrap">
        <img src="${p.img || FALLBACK_IMG}" alt="${name}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'">
        <span class="badge fresh">${T[lang].fresh}</span>
        <span class="badge" style="inset-inline-start:auto;inset-inline-end:10px">${catName}</span>
      </div>
      <div class="b">
        <div class="name">${name}</div>
        <div class="price-row"><div class="price">${p.price} ${isPiece(p)?T[lang].perPiece:T[lang].perKg}</div><span class="min-badge${(p.cat==='veg'||p.cat==='fruit')?' gold':''}">${isPiece(p)?T[lang].byPiece:((p.cat==='veg'||p.cat==='fruit')?T[lang].minHalf:T[lang].minKg)}</span></div>
        ${isPiece(p) ? `<div class="step">
          <button type="button" aria-label="+" onclick="change('${p.id}','pieces',1)">+</button>
          <span class="qty-pieces">${it.pieces} ${T[lang].onePiece}</span>
          <button type="button" aria-label="−" onclick="change('${p.id}','pieces',-1)">−</button>
        </div>` : `<div class="step">
          <button type="button" aria-label="+" onclick="change('${p.id}','kg',${KG_STEP})">+</button>
          <span class="qty-kg">${kgLabel(it.kg)}</span>
          <button type="button" aria-label="−" onclick="change('${p.id}','kg',-${KG_STEP})">−</button>
        </div>`}
        ${p.cat === 'poultry' && p.pieces !== false ? `<div class="step pieces">
          <button type="button" aria-label="+" onclick="change('${p.id}','pieces',1)">+</button>
          <span class="qty-pieces">${it.pieces} ${T[lang].piece}</span>
          <button type="button" aria-label="−" onclick="change('${p.id}','pieces',-1)">−</button>
        </div>` : ''}
        <div class="line-total">${it.kg > 0 ? '= ' + money(it.kg * p.price) : ''}</div>
      </div>
    </div>`;
  }).join('');
  document.getElementById('noResults').classList.toggle('hidden', list.length > 0);
  updateTotalsUI();
  renderOrdersAdmin();
}

// السلة والشريط الثابت والعداد بس — من غير لمس شبكة المنتجات
function updateTotalsUI(){
  const t = totals();
  document.getElementById('cart').innerHTML = t.lines.length
    ? t.lines.map(l => `<div class="row"><span>${lang === 'ar' ? l.p.ar : (l.p.en || l.p.ar)} — ${qtyText(l.p,l.it)}</span><b>${money(l.line)}</b></div>`).join('')
    : `<p class="muted">${T[lang].empty}</p>`;
  document.getElementById('sub').textContent = money(t.sub);
  document.getElementById('del').textContent = money(t.del);
  document.getElementById('tot').textContent = money(t.total);
  document.querySelectorAll('.area-btn[data-area]').forEach(b => {
    const a = b.dataset.area;
    const r = areaRange(a);
    b.classList.toggle('on', a === area);
    b.innerHTML = `<span class="area-name">📍 ${AREA_NAMES[a][lang]}</span><b class="area-price">${lang === 'ar' ? 'التوصيل' : 'Delivery'} ${r[0]}–${r[1]} ${lang === 'ar' ? 'جنيه' : 'EGP'}</b>`;
  });
  document.getElementById('distOpts').innerHTML = DISTANCES[area].map(d =>
    `<button type="button" class="area-btn dist-btn${d === distance ? ' on' : ''}" onclick="setDistance(${d})"><span class="area-name">🚚 ${d} ${lang === 'ar' ? 'كيلو' : 'km'}</span><b class="area-price">${distFee(area, d)} ${lang === 'ar' ? 'جنيه' : 'EGP'}</b></button>`).join('');
  document.getElementById('delNote').textContent = lang === 'ar'
    ? `📍 منطقتك: ${AREA_NAMES[area].ar} — المسافة ${distance} كيلو — التوصيل ${areaFee()} ج${t.sub >= fees.halfFrom && t.sub > 0 ? `، وبقى بنص التمن (${areaFee() / 2} ج) عشان طلبك ${fees.halfFrom} جنيه أو أكتر 🎉` : `، واطلب بـ${fees.halfFrom} جنيه أو أكتر والتوصيل بنص التمن (${areaFee() / 2} ج) 🎉`}`
    : `📍 Your area: ${AREA_NAMES[area].en} — distance ${distance} km — delivery ${areaFee()} EGP${t.sub >= fees.halfFrom && t.sub > 0 ? `, now half price (${areaFee() / 2} EGP) since your order is ${fees.halfFrom} EGP or more 🎉` : `, and orders of ${fees.halfFrom} EGP or more get delivery at half price (${areaFee() / 2} EGP) 🎉`}`;

  // الشريط الثابت تحت + عداد السلة
  const bar = document.getElementById('stickyBar');
  bar.classList.toggle('show', t.lines.length > 0 && view !== 'cart');
  document.getElementById('stickyTotal').textContent = money(t.total);
  document.getElementById('stickyCount').textContent = t.lines.length
    ? (lang === 'ar' ? `${t.lines.length} منتج في السلة` : `${t.lines.length} item(s) in cart`) : '';
  const badge = document.getElementById('cartCount');
  badge.textContent = t.lines.length;
  badge.classList.toggle('hidden', t.lines.length === 0);

}

function myOrders(){
  if(!customer) return [];
  return orders.filter(o => o.customer && (o.customer.email
    ? o.customer.email.toLowerCase() === (customer.email || '').toLowerCase()
    : o.customer.phone === customer.phone));
}
function renderOrdersAdmin(){
  const mine = myOrders();
  document.getElementById('ordersList').innerHTML = mine.length
    ? mine.slice().reverse().map(orderRow).join('') : `<p class="muted">${T[lang].noOrders}</p>`;
  const ordersHtml = orders.length ? orders.slice().reverse().map(orderRow).join('')
                                    : `<p class="muted">${T[lang].noOrders}</p>`;
  if(!isAdmin) return; // العميل العادي آخره طلباته هو بس، مفيش داشبورد
  document.getElementById('adminOrders').innerHTML = ordersHtml;
  const today = new Date().toDateString();
  document.getElementById('statSales').textContent =
    money(orders.filter(o => new Date(o.at).toDateString() === today).reduce((s, o) => s + o.total, 0));
  document.getElementById('statOrders').textContent = orders.length;
  document.getElementById('adminPrices').innerHTML = allProducts().map(p =>
    `<div class="adminrow"><img src="${p.img || FALLBACK_IMG}" onerror="this.src='${FALLBACK_IMG}'">
     <span class="nm">${lang === 'ar' ? p.ar : (p.en || p.ar)}</span>
     <input type="number" value="${p.price}" onchange="setPrice('${p.id}',this.value)"><span class="muted">ج/كيلو</span>
     <button type="button" class="remove-btn" onclick="hideProduct('${p.id}')">${T[lang].removeProduct}</button></div>`).join('');
  const hiddenList = allProducts(true).filter(p => hiddenProducts.includes(p.id));
  document.getElementById('adminHidden').innerHTML = hiddenList.length ? hiddenList.map(p =>
    `<div class="adminrow"><img src="${p.img || FALLBACK_IMG}" onerror="this.src='${FALLBACK_IMG}'">
     <span class="nm">${lang === 'ar' ? p.ar : (p.en || p.ar)}</span>
     <span class="muted">${p.price} ج/كيلو</span>
     <button type="button" class="restore-btn" onclick="restoreProduct('${p.id}')">${T[lang].restoreProduct}</button></div>`).join('')
    : `<p class="muted">${T[lang].noHidden}</p>`;
  document.getElementById('feeHelwan4').value = fees.feeHelwan4;
  document.getElementById('feeHelwan5').value = fees.feeHelwan5;
  document.getElementById('feeMayAtlas6').value = fees.feeMayAtlas6;
  document.getElementById('feeMayAtlas7').value = fees.feeMayAtlas7;
  document.getElementById('halfFrom').value = fees.halfFrom;
}

function confirmFromBar(){
  if(!totals().lines.length) return toast(lang === 'ar' ? 'السلة فاضية، اختار حاجة الأول' : 'Your cart is empty');
  showView('cart');
}
function setPrice(id, v){
  if(!isAdmin) return;
  const n = parseFloat(v);
  if(isNaN(n) || n < 0) return;
  priceOverrides[id] = n;
  save('baaamo_prices', priceOverrides);
  render();
}
function hideProduct(id){
  if(!isAdmin) return;
  const p = allProducts(true).find(x => x.id === id);
  const name = p ? (lang === 'ar' ? p.ar : (p.en || p.ar)) : id;
  const msg = lang === 'ar' ? `تشيل «${name}» من المتجر؟ تقدر ترجّعه بعدين من «منتجات مشيولة من المتجر».`
                            : `Remove "${name}" from the store? You can restore it later from "Removed products".`;
  if(!confirm(msg)) return;
  if(!hiddenProducts.includes(id)) hiddenProducts.push(id);
  save('baaamo_hidden_products', hiddenProducts);
  delete cart[id];
  render();
  toast(lang === 'ar' ? `اتشال «${name}» من المتجر` : `"${name}" removed from the store`);
}
function restoreProduct(id){
  if(!isAdmin) return;
  const p = allProducts(true).find(x => x.id === id);
  const name = p ? (lang === 'ar' ? p.ar : (p.en || p.ar)) : id;
  hiddenProducts = hiddenProducts.filter(x => x !== id);
  save('baaamo_hidden_products', hiddenProducts);
  render();
  toast(lang === 'ar' ? `رجع «${name}» للمتجر ✅` : `"${name}" is back in the store ✅`);
}
function addProduct(){
  if(!isAdmin) return;
  const name = document.getElementById('newName').value.trim();
  const price = parseFloat(document.getElementById('newPrice').value);
  if(!name || isNaN(price)) return toast(lang === 'ar' ? 'اكتب اسم المنتج وسعره' : 'Enter product name and price');
  customProducts.push({id:'custom-' + Date.now(), cat:document.getElementById('newCat').value,
    ar:name, en:name, price, img:document.getElementById('newImg').value.trim() || FALLBACK_IMG});
  save('baaamo_custom_products', customProducts);
  document.getElementById('newName').value = '';
  document.getElementById('newPrice').value = '';
  document.getElementById('newImg').value = '';
  render();
  toast(lang === 'ar' ? 'المنتج اتضاف وظهر في المتجر ✅' : 'Product added ✅');
}
function saveFees(){
  if(!isAdmin) return;
  fees = {feeHelwan4: parseFloat(document.getElementById('feeHelwan4').value) || 0,
          feeHelwan5: parseFloat(document.getElementById('feeHelwan5').value) || 0,
          feeMayAtlas6: parseFloat(document.getElementById('feeMayAtlas6').value) || 0,
          feeMayAtlas7: parseFloat(document.getElementById('feeMayAtlas7').value) || 0,
          halfFrom: parseFloat(document.getElementById('halfFrom').value) || 800};
  save('baaamo_fees', fees);
  render();
  toast(lang === 'ar' ? 'اتحفظت ✅' : 'Saved ✅');
}
function toggleTheme(){
  document.body.classList.toggle('light');
  document.getElementById('themeBtn').textContent = document.body.classList.contains('light') ? 'ليلي 🌙' : 'نهاري ☀️';
}
function setLang(l){
  lang = l;
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('langAr').classList.toggle('on', l === 'ar');
  document.getElementById('langEn').classList.toggle('on', l === 'en');
  document.getElementById('slogan').textContent = l === 'ar' ? 'مكسل تنزل؟ بااامو يجيبلك السوق كله لحد عندك' : 'Too lazy to go out? Baaamo brings the whole market to you';
  document.getElementById('heroSub').textContent = l === 'ar' ? 'خضار وفاكهة وفراخ ولحوم بلدي وأسماك فريش — اطلب من مكانك وإحنا نجهّز ونوصّل لحد بابك' : 'Fresh vegetables, fruits, poultry, baladi meat and fish — order from home and we deliver to your door';
  document.getElementById('heroBadge').textContent = l === 'ar' ? '📍 التوصيل داخل حلوان و15 مايو وأطلس فقط — الدفع عند الاستلام' : '📍 Delivery in Helwan, 15 May & Atlas only — cash on delivery';
  document.getElementById('footerSlogan').textContent = document.getElementById('slogan').textContent;
  document.getElementById('search').placeholder = l === 'ar' ? 'دوّر... طماطم، فراخ بلدي، لحمة، بلطي' : 'Search... tomatoes, chicken, meat, tilapia';
  document.getElementById('name').placeholder = l === 'ar' ? 'الاسم' : 'Name';
  document.getElementById('phone').placeholder = l === 'ar' ? 'رقم الموبايل' : 'Mobile number';
  document.getElementById('address').placeholder = l === 'ar' ? 'العنوان بالتفصيل' : 'Full address';
  document.getElementById('email').placeholder = l === 'ar' ? 'الإيميل (اختياري)' : 'Email (optional)';
  document.getElementById('loginName').placeholder = l === 'ar' ? 'الاسم' : 'Name';
  document.getElementById('loginEmail').placeholder = l === 'ar' ? 'Gmail بتاعك (example@gmail.com)' : 'Your Gmail (example@gmail.com)';
  document.getElementById('loginPhone').placeholder = l === 'ar' ? 'رقم الموبايل' : 'Mobile number';
  document.getElementById('loginAddress').placeholder = l === 'ar' ? 'العنوان بالتفصيل' : 'Full address';
  document.getElementById('loginPin').placeholder = l === 'ar' ? 'كود سري PIN (4 أرقام أو أكتر)' : 'Secret PIN (4+ characters)';
  document.getElementById('orderNote').placeholder = T[l].notePh;
  document.querySelectorAll('[data-i18n]').forEach(e => e.textContent = T[l][e.dataset.i18n]);
  render();
}
function order(){
  if(!customer){ requireLogin(); return toast(lang === 'ar' ? 'سجّل دخولك الأول' : 'Log in first'); }
  const t = totals();
  const name = document.getElementById('name').value.trim(),
        phone = document.getElementById('phone').value.trim(),
        address = document.getElementById('address').value.trim(),
        email = document.getElementById('email').value.trim();
  if(!t.lines.length) return toast(lang === 'ar' ? 'السلة فاضية' : 'Cart is empty');
  if(!name || !phone || !address) return toast(lang === 'ar' ? 'اكتب الاسم والموبايل والعنوان' : 'Fill name, phone and address');
  customer = {...customer, name, phone, address, email: email || customer.email};
  save('baaamo_customer', customer);
  computeAdmin(); applyAdminUI();
  const note = document.getElementById('orderNote').value.trim();
  orders.push({at: Date.now(), total: t.total, note, area, distance, delivery: t.del, customer:{name, phone, address, email: customer.email},
    items: t.lines.map(l => ({name: l.p.ar, kg: l.it.kg, pieces: l.it.pieces, qty: qtyText(l.p,l.it), line: l.line}))});
  save('baaamo_orders', orders);
  const lines = t.lines.map(l => `- ${l.p.ar}: ${qtyText(l.p,l.it)} = ${l.line} ج`).join('\n');
  const msg = `طلب جديد من موقع بااامو 🛒\n${lines}\nالمجموع: ${t.sub} ج\nالمنطقة: ${AREA_NAMES[area].ar}\nالمسافة: ${distance} كيلو\nالتوصيل: ${t.del} ج\nالإجمالي (الدفع عند الاستلام): ${t.total} ج${note ? `\n\n📝 ملحوظة: ${note}` : ''}\n\nالاسم: ${name}\nالموبايل: ${phone}\nالعنوان: ${address}${email ? `\nالإيميل: ${email}` : ''}`;
  document.getElementById('orderNote').value = '';
  window.open('https://wa.me/' + SHOP_WHATSAPP + '?text=' + encodeURIComponent(msg), '_blank');
  render();
}

computeAdmin();
applyAdminUI();
render();
if(customer && customer.email && customer.pin){
  enterSite(); // مسجل قبل كده على الجهاز ده، يدخل على طول
}else{
  requireLogin(); // أول مرة: شاشة تسجيل الدخول قبل المتجر
}
if(new URLSearchParams(location.search).get('admin') === '1' && customer
   && (customer.email || '').trim().toLowerCase() === ADMIN_EMAIL.toLowerCase()){
  if(isAdmin) showView('admin'); else promptPin();
}
