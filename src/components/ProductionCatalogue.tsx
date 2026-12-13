import Image from "next/image";
import { productionGroups, productionCount } from "@/data/production-catalog";
import type { Locale } from "@/lib/i18n";

const groupNames: Record<string, [string, string]> = {
  "Cereals & pseudocereals": ["Céréales et pseudo-céréales", "الحبوب والحبوب الكاذبة"],
  "Pulses & legumes": ["Légumineuses", "البقوليات"],
  "Roots & tubers": ["Racines et tubercules", "الجذور والدرنات"],
  "Vegetables": ["Légumes", "الخضروات"],
  "Fruits & melons": ["Fruits et melons", "الفواكه والشمام"],
  "Tree nuts": ["Fruits à coque", "المكسرات"],
  "Oilseeds": ["Graines oléagineuses", "البذور الزيتية"],
  "Sugar, stimulant & beverage crops": ["Cultures sucrières, stimulantes et de boisson", "محاصيل السكر والمنبهات والمشروبات"],
  "Spices & culinary herbs": ["Épices et herbes culinaires", "التوابل وأعشاب الطهي"],
  "Fibre & industrial crops": ["Cultures de fibres et cultures industrielles", "محاصيل الألياف والمحاصيل الصناعية"],
  "Forage & fodder crops": ["Cultures fourragères", "محاصيل العلف"],
  "Livestock, poultry & aquaculture": ["Élevage, aviculture et aquaculture", "الثروة الحيوانية والدواجن والاستزراع المائي"],
};

const cropNames: Record<string, [string, string]> = {
  "Rice":["Riz","الأرز"], "Wheat":["Blé","القمح"], "Maize (corn)":["Maïs","الذرة"], "Barley":["Orge","الشعير"], "Oats":["Avoine","الشوفان"], "Rye":["Seigle","الجاودار"], "Sorghum":["Sorgho","الذرة الرفيعة"], "Millet":["Mil","الدخن"], "Quinoa":["Quinoa","الكينوا"], "Buckwheat":["Sarrasin","الحنطة السوداء"], "Triticale":["Triticale","التريتيكال"],
  "Kidney beans":["Haricots rouges","الفاصوليا الحمراء"], "Black beans":["Haricots noirs","الفاصوليا السوداء"], "Pinto beans":["Haricots pinto","فاصوليا بينتو"], "Navy beans":["Haricots blancs","الفاصوليا البيضاء"], "Lentils":["Lentilles","العدس"], "Chickpeas (garbanzo beans)":["Pois chiches","الحمص"], "Green peas":["Petits pois","البازلاء الخضراء"], "Pigeon peas":["Pois d’Angole","بازلاء الحمام"], "Cowpeas (black-eyed peas)":["Niébé","اللوبيا"], "Mung beans":["Haricots mungo","فاصوليا المونج"], "Fava beans (broad beans)":["Fèves","الفول"], "Lupins":["Lupins","الترمس"],
  "Potatoes":["Pommes de terre","البطاطس"], "Sweet potatoes":["Patates douces","البطاطا الحلوة"], "Cassava (yuca)":["Manioc","الكسافا"], "Yams":["Ignames","اليام"], "Taro":["Taro","القلقاس"], "Turnips":["Navets","اللفت"], "Sugar beets":["Betteraves sucrières","بنجر السكر"], "Table beets":["Betteraves potagères","الشمندر"], "Carrots":["Carottes","الجزر"], "Radishes":["Radis","الفجل"], "Parsnips":["Panais","الجزر الأبيض"],
  "Tomatoes":["Tomates","الطماطم"], "Onions":["Oignons","البصل"], "Garlic":["Ail","الثوم"], "Leeks":["Poireaux","الكراث"], "Cabbage":["Chou","الملفوف"], "Lettuce":["Laitue","الخس"], "Spinach":["Épinards","السبانخ"], "Kale":["Chou frisé","الكالي"], "Broccoli":["Brocoli","البروكلي"], "Cauliflower":["Chou-fleur","القرنبيط"], "Cucumbers":["Concombres","الخيار"], "Bell peppers":["Poivrons","الفلفل الحلو"], "Chili peppers":["Piments","الفلفل الحار"], "Eggplant (aubergine)":["Aubergines","الباذنجان"], "Zucchini (courgette)":["Courgettes","الكوسا"], "Pumpkins & squash":["Courges et potirons","القرع واليقطين"], "Asparagus":["Asperges","الهليون"], "Celery":["Céleri","الكرفس"], "Okra":["Gombo","البامية"], "Artichokes":["Artichauts","الخرشوف"],
  "Bananas":["Bananes","الموز"], "Plantains":["Bananes plantain","موز الطبخ"], "Apples":["Pommes","التفاح"], "Grapes":["Raisins","العنب"], "Oranges":["Oranges","البرتقال"], "Lemons & limes":["Citrons et citrons verts","الليمون"], "Grapefruit":["Pamplemousses","الجريب فروت"], "Mangoes":["Mangues","المانجو"], "Pineapples":["Ananas","الأناناس"], "Avocados":["Avocats","الأفوكادو"], "Papayas":["Papayes","البابايا"], "Watermelons":["Pastèques","البطيخ"], "Cantaloupes & honeydew":["Melons","الشمام"], "Peaches & nectarines":["Pêches et nectarines","الخوخ والنكتارين"], "Pears":["Poires","الكمثرى"], "Plums":["Prunes","البرقوق"], "Cherries":["Cerises","الكرز"], "Strawberries":["Fraises","الفراولة"], "Blueberries":["Myrtilles","التوت الأزرق"], "Raspberries":["Framboises","توت العليق"], "Dates":["Dattes","التمر"], "Figs":["Figues","التين"], "Pomegranates":["Grenades","الرمان"],
  "Almonds":["Amandes","اللوز"], "Walnuts":["Noix","الجوز"], "Cashews":["Noix de cajou","الكاجو"], "Pistachios":["Pistaches","الفستق"], "Hazelnuts":["Noisettes","البندق"], "Pecans":["Noix de pécan","جوز البيكان"], "Chestnuts":["Châtaignes","الكستناء"], "Macadamia nuts":["Noix de macadamia","مكسرات المكاديميا"], "Coconuts":["Noix de coco","جوز الهند"],
  "Soybeans":["Soja","فول الصويا"], "Oil palm":["Palmier à huile","نخيل الزيت"], "Rapeseed (canola)":["Colza","الكانولا"], "Sunflower seeds":["Graines de tournesol","بذور دوار الشمس"], "Peanuts (groundnuts)":["Arachides","الفول السوداني"], "Olives":["Olives","الزيتون"], "Sesame seeds":["Graines de sésame","بذور السمسم"], "Safflower seeds":["Graines de carthame","بذور العصفر"], "Flaxseed (linseed)":["Graines de lin","بذور الكتان"], "Castor beans":["Graines de ricin","بذور الخروع"],
  "Sugarcane":["Canne à sucre","قصب السكر"], "Coffee":["Café","القهوة"], "Tea":["Thé","الشاي"], "Cacao (cocoa)":["Cacao","الكاكاو"], "Tobacco":["Tabac","التبغ"], "Hops":["Houblon","الجنجل"], "Yerba mate":["Maté","المتة"],
  "Black pepper":["Poivre noir","الفلفل الأسود"], "Vanilla":["Vanille","الفانيليا"], "Cinnamon":["Cannelle","القرفة"], "Ginger":["Gingembre","الزنجبيل"], "Turmeric":["Curcuma","الكركم"], "Saffron":["Safran","الزعفران"], "Cumin":["Cumin","الكمون"], "Coriander":["Coriandre","الكزبرة"], "Cardamom":["Cardamome","الهيل"], "Cloves":["Clous de girofle","القرنفل"], "Nutmeg":["Noix de muscade","جوزة الطيب"], "Mint":["Menthe","النعناع"], "Basil":["Basilic","الريحان"],
  "Cotton":["Coton","القطن"], "Jute":["Jute","الجوت"], "Industrial hemp":["Chanvre industriel","القنب الصناعي"], "Flax (for linen)":["Lin textile","الكتان"], "Sisal":["Sisal","السيزال"], "Kenaf":["Kénaf","الكناف"], "Natural rubber (Hevea)":["Caoutchouc naturel (hévéa)","المطاط الطبيعي (الهيفيا)"], "Switchgrass (biofuel)":["Panic érigé (biocarburant)","عشب السويتشغراس (وقود حيوي)"],
  "Alfalfa (lucerne)":["Luzerne","البرسيم الحجازي"], "Clover":["Trèfle","البرسيم"], "Timothy grass":["Fléole des prés","عشب تيموثي"], "Ryegrass":["Ray-grass","الراي غراس"], "Bermuda grass":["Herbe de Bermudes","عشب برمودا"], "Napier grass":["Herbe Napier","عشب نابيير"],
  "Cattle (beef and dairy)":["Bovins (viande et lait)","الأبقار (اللحوم والألبان)"], "Pigs (pork)":["Porcs","الخنازير"], "Sheep (lamb, mutton, and wool)":["Ovins (agneau, mouton et laine)","الأغنام (اللحم والصوف)"], "Goats (meat and milk)":["Caprins (viande et lait)","الماعز (اللحوم والحليب)"], "Chickens (broilers and laying hens)":["Poulets de chair et poules pondeuses","دجاج اللحم والبيّاض"], "Turkeys":["Dindes","الديك الرومي"], "Ducks & geese":["Canards et oies","البط والإوز"], "Honeybees (honey and beeswax)":["Abeilles mellifères (miel et cire)","نحل العسل (العسل وشمع النحل)"], "Farmed fish (salmon, tilapia, carp, catfish)":["Poissons d’élevage (saumon, tilapia, carpe, poisson-chat)","الأسماك المستزرعة (السلمون والبلطي والشبوط والسلور)"], "Farmed shellfish (shrimp, oysters, mussels)":["Coquillages et crustacés d’élevage (crevettes, huîtres, moules)","المحار والقشريات المستزرعة (الروبيان والمحار وبلح البحر)"],
};

const filmTitles: Record<string, [string, string]> = {
 "UanIO5AbSOI":["AgriHub Congo — projet de transformation industrielle","AgriHub Congo — مشروع التصنيع الصناعي"],
 "PAXyE6z7Faw":["Expédition de machines agricoles vers le Congo","شحن الآلات الزراعية إلى الكونغو"],
 "rMogCz5N_-8":["Agriculture à grande échelle et production alimentaire","الزراعة واسعة النطاق وإنتاج الغذاء"],
 "awI5kSu9DhE":["Récoltes africaines et cultures d’exportation","المحاصيل الأفريقية والمحاصيل المخصصة للتصدير"],
 "JFaRs8L8QnY":["Agroforesterie kihamba et agriculture résiliente","الحراجة الزراعية في كيها مب والزراعة المرنة"],
 "jG_-e7y9F34":["Traditions du maïs et préparation du nsima au Malawi","تقاليد الذرة وإعداد النسيما في ملاوي"],
 "Re_NbJHOrmk":["Productrices ouest-africaines et huile de palme traditionnelle","نساء غرب أفريقيا وإنتاج زيت النخيل التقليدي"],
 "K8JKPVPBQSg":["Documentaire sur la riziculture","فيلم وثائقي عن زراعة الأرز"],
 "ZP7pCjHCm1E":["Préparation mécanisée des terres et services de récolte","إعداد الأراضي آلياً وخدمات الحصاد"],
 "0e5w74fbogU":["Unité de transformation de la farine de manioc","منشأة تصنيع دقيق الكسافا"],
 "6rlckDZSzFw":["Développement de coopératives de pêche","تطوير التعاونيات السمكية"],
 "x91aBym8iVw":["Corridors fluviaux et transport par voies navigables","الممرات النهرية والنقل عبر المجاري المائية"],
 "bY864fi0Ano":["Des productrices de manioc renforcent les chaînes de valeur","مزارعات الكسافا يعززن سلاسل القيمة"],
 "gMg73Ypwb0g":["L’élevage du poisson-chat comme activité commerciale","تربية سمك السلور كنشاط تجاري"],
 "td71UDSwGJk":["Les haricots, moteur du changement au Malawi","الفاصوليا تقود التغيير في ملاوي"],
 "AGr7DiMEFAY":["Les pisciculteurs du Zimbabwe à l’honneur","تسليط الضوء على مزارعي الأسماك في زيمبابوي"],
 "4AKiaL4UoC8":["Jardins potagers communautaires : de la pépinière à la récolte","حدائق الخضروات المجتمعية من المشتل إلى الحصاد"],
 "8t6uDyjgXkg":["Compétences agricoles en Afrique de l’Est","المهارات الزراعية في شرق أفريقيا"],
 "Mxr8VtaIruQ":["Un marché à bétail transformé au Sénégal","تحول سوق الماشية في السنغال"],
 "hf2b9FLsQcE":["L’herbe Napier, une filière fourragère au Kenya","عشب نابيير، نشاط زراعي واعد في كينيا"],
 "3fRdq40HwRY":["Réunir les communautés autour d’une tasse de thé","جمع المجتمعات حول كوب من الشاي"],
 "CIWXTwtES5I":["Derrière chaque tasse de café","وراء كل فنجان قهوة"],
 "dD0-rimvGL4":["Les producteurs de bananes améliorent la santé des sols","مزارعو الموز يحسنون صحة التربة"],
 "YOCTE6hUONQ":["Apiculture, production de miel et accès aux marchés en Ouganda","تربية النحل وإنتاج العسل والوصول إلى الأسواق في أوغندا"],
 "guLYbHUxtAo":["L’agriculture communautaire renforce la production alimentaire","الزراعة المجتمعية تعزز إنتاج الغذاء"],
 "2X5Y1abXFZ4":["Renforcer la résilience climatique grâce à la petite irrigation","تعزيز القدرة على مواجهة تغير المناخ عبر الري صغير النطاق"],
 "17H_U-wwLEc":["Pratiques efficaces de riziculture et chaînes de valeur en Afrique subsaharienne","ممارسات فعالة لزراعة الأرز وسلاسل القيمة في أفريقيا جنوب الصحراء"],
 "GFYoSxeN3Qk":["Renforcer les entreprises agricoles et les chaînes de valeur","تعزيز المؤسسات الزراعية وسلاسل القيمة"],
 "EWDjkGnD5xo":["Programme de développement des chaînes de valeur agricoles","برنامج تطوير سلاسل القيمة الزراعية"],
 "W_jJYTa2Yuo":["Recherche variétale participative sur le manioc","أبحاث أصناف الكسافا والاختبارات الميدانية التشاركية"],
 "OzFSNZfBcFc":["L’agriculture intelligente face au climat en action","الزراعة الذكية مناخياً على أرض الواقع"],
 "ouuFG1YVO5E":["Des pratiques agricoles résilientes et nutritives","ممارسات زراعية مرنة وغنية بالقيمة الغذائية"],
 "lBwhVgux9i4":["Développer une riziculture africaine durable","تطوير زراعة أرز أفريقية مستدامة"],
 "cAnKc4eoHtU":["Des pompes solaires pour alimenter les exploitations agricoles","مضخات المياه الشمسية لدعم المزارع الأفريقية"],
 "WSwdtGt1CrM":["L’irrigation solaire transforme l’agriculture en Ouganda","الري بالطاقة الشمسية يغير الزراعة في أوغندا"],
 "07L59PkD74o":["Conseils pour choisir et utiliser des aliments de qualité pour poissons","نصائح لاختيار واستخدام أعلاف الأسماك الجيدة"],
 "S3d3-wvbVcE":["Construire des étangs en terre pour l’aquaculture","إنشاء أحواض ترابية للاستزراع المائي"],
 "8VMJVrYm-Vc":["Restaurer la vallée du Tigré","إعادة تأهيل وادي تيغراي"],
 "W0Ah9thSlaE":["La pisciculture au service de la conservation et des communautés en Zambie","تربية الأسماك لدعم الحفاظ على البيئة والمجتمعات في زامبيا"],
 "QupXZIMP7sc":["Améliorer les moyens de subsistance et la résilience rurale","تحسين سبل العيش والقدرة على الصمود في المناطق الريفية"],
 "9v1xlaAJyss":["Développer la pisciculture au Burkina Faso","توسيع الاستزراع السمكي في بوركينا فاسو"],
 "qSzHKaNLEqI":["L’entrepreneuriat féminin dans l’élevage du poisson-chat","ريادة المرأة في تربية سمك السلور"],
 "-y4FVL-1jJU":["Construire des voies d’accès : travaux routiers au Kenya","إنشاء طرق الوصول: أعمال الطرق في كينيا"],
 "obuS12HuUSc":["Les grands projets d’infrastructure en RDC","مشاريع البنية التحتية الكبرى في جمهورية الكونغو الديمقراطية"],
 "kP9VZv0sBrs":["Les grands travaux du Congo — 2006–2026","مشاريع البناء الكبرى في الكونغو — 2006–2026"],
 "Y_O1ObZprp8":["Visite du deuxième pont du Niger et de ses voies d’accès","جولة في جسر النيجر الثاني والطرق المتصلة به"],
 "gH4rztuvYsg":["Construction d’une maison en Afrique : travaux de structure","بناء منزل في أفريقيا: الأعمال الإنشائية"],
 "yVhXhtpIRfM":["Les infrastructures routières renforcent les communautés en RDC","البنية التحتية للطرق تعزز المجتمعات في جمهورية الكونغو الديمقراطية"],
 "elYZ_EcGZlU":["Un projet routier porté par les communautés au Kenya","مشروع طرق تقوده المجتمعات في كينيا"],
 "Oemj8h6DA44":["Développement d’un port en eau profonde et infrastructures maritimes","تطوير ميناء للمياه العميقة والبنية التحتية البحرية"],
};

function videoKind(video: { title: string; category: string }) {
  const value = (video.title + " " + video.category).toLowerCase();
  if (/aquaculture|fish|fisher|catfish|pond|tilapia/.test(value)) return "fish";
  if (/road|bridge|infrastructure|port|construction|house|highway|dams/.test(value)) return "build";
  if (/ship|logistic|waterway|river|freight/.test(value)) return "logistics";
  if (/processing|cassava flour|palm oil|value chain/.test(value)) return "processing";
  if (/livestock|cattle|poultry|beekeep|honey|fodder|napier/.test(value)) return "livestock";
  if (/irrigation|climate|agroforest|soil|regreen|resilien/.test(value)) return "resilience";
  return "crops";
}
const videoDescriptions: Record<string, [string, string]> = {
  fish: ["Ce film présente les pratiques de pisciculture, la gestion des élevages aquatiques et les possibilités de développement des filières halieutiques.", "يعرض هذا الفيلم ممارسات تربية الأسماك وإدارة المزارع المائية وفرص تطوير سلاسل المنتجات السمكية."],
  build: ["Ce reportage présente des travaux de construction et d’infrastructures, ainsi que leur rôle dans l’amélioration des services et des liaisons territoriales.", "يعرض هذا التقرير أعمال البناء والبنية التحتية ودورها في تحسين الخدمات والربط بين المناطق."],
  logistics: ["Cette vidéo présente les opérations de transport, de manutention et de logistique qui relient les producteurs aux marchés.", "يعرض هذا الفيديو عمليات النقل والمناولة والخدمات اللوجستية التي تربط المنتجين بالأسواق."],
  processing: ["Ce film met en lumière la transformation des productions agricoles, la création de valeur et les liens entre production et débouchés commerciaux.", "يسلط هذا الفيلم الضوء على تصنيع المنتجات الزراعية وإضافة القيمة والربط بين الإنتاج والأسواق."],
  livestock: ["Cette vidéo présente des activités d’élevage, de production animale et de développement de moyens de subsistance dans les communautés rurales.", "يعرض هذا الفيديو أنشطة تربية الماشية والإنتاج الحيواني وتنمية سبل العيش في المجتمعات الريفية."],
  resilience: ["Ce reportage présente des pratiques agricoles durables qui renforcent la gestion des sols et de l’eau ainsi que la résilience des exploitations.", "يعرض هذا التقرير ممارسات زراعية مستدامة تعزز إدارة التربة والمياه وقدرة المزارع على الصمود."],
  crops: ["Ce film présente des cultures, des pratiques de production et des initiatives qui contribuent au développement des filières agricoles.", "يعرض هذا الفيلم المحاصيل وممارسات الإنتاج والمبادرات التي تسهم في تطوير سلاسل القيمة الزراعية."],
};
const videoCategories: Record<string, [string, string]> = {
  fish: ["PÊCHE ET AQUACULTURE", "مصايد الأسماك والاستزراع المائي"],
  build: ["CONSTRUCTION ET INFRASTRUCTURES", "البناء والبنية التحتية"],
  logistics: ["TRANSPORT ET LOGISTIQUE", "النقل والخدمات اللوجستية"],
  processing: ["TRANSFORMATION AGROALIMENTAIRE", "التصنيع الزراعي والغذائي"],
  livestock: ["ÉLEVAGE ET PRODUCTION ANIMALE", "الثروة الحيوانية والإنتاج الحيواني"],
  resilience: ["AGRICULTURE DURABLE ET RÉSILIENCE", "الزراعة المستدامة والقدرة على الصمود"],
  crops: ["PRODUCTION AGRICOLE", "الإنتاج الزراعي"],
};
type CatalogVideo = { id: string; title: string; category: string; description: string; source?: string };
function localizedVideo(video: CatalogVideo, locale: Locale): CatalogVideo {
  if (locale === "en") return video;
  const kind = videoKind(video);
  return {
    ...video,
    title: filmTitles[video.id]?.[locale === "fr" ? 0 : 1] || video.title,
    category: videoCategories[kind][locale === "fr" ? 0 : 1],
    description: videoDescriptions[kind][locale === "fr" ? 0 : 1],
  };
}

const groupNames: Record<string, [string, string]> = {
  "Cereals & pseudocereals": ["Céréales et pseudo-céréales", "الحبوب والحبوب الكاذبة"],
  "Pulses & legumes": ["Légumineuses", "البقوليات"],
  "Roots & tubers": ["Racines et tubercules", "الجذور والدرنات"],
  "Vegetables": ["Légumes", "الخضروات"],
  "Fruits & melons": ["Fruits et melons", "الفواكه والشمام"],
  "Tree nuts": ["Fruits à coque", "المكسرات"],
  "Oilseeds": ["Graines oléagineuses", "البذور الزيتية"],
  "Sugar, stimulant & beverage crops": ["Cultures sucrières, stimulantes et de boisson", "محاصيل السكر والمنبهات والمشروبات"],
  "Spices & culinary herbs": ["Épices et herbes culinaires", "التوابل وأعشاب الطهي"],
  "Fibre & industrial crops": ["Cultures de fibres et cultures industrielles", "محاصيل الألياف والمحاصيل الصناعية"],
  "Forage & fodder crops": ["Cultures fourragères", "محاصيل العلف"],
  "Livestock, poultry & aquaculture": ["Élevage, aviculture et aquaculture", "الثروة الحيوانية والدواجن والاستزراع المائي"],
};

const cropNames: Record<string, [string, string]> = {
  "Rice":["Riz","الأرز"], "Wheat":["Blé","القمح"], "Maize (corn)":["Maïs","الذرة"], "Barley":["Orge","الشعير"], "Oats":["Avoine","الشوفان"], "Rye":["Seigle","الجاودار"], "Sorghum":["Sorgho","الذرة الرفيعة"], "Millet":["Mil","الدخن"], "Quinoa":["Quinoa","الكينوا"], "Buckwheat":["Sarrasin","الحنطة السوداء"], "Triticale":["Triticale","التريتيكال"],
  "Kidney beans":["Haricots rouges","الفاصوليا الحمراء"], "Black beans":["Haricots noirs","الفاصوليا السوداء"], "Pinto beans":["Haricots pinto","فاصوليا بينتو"], "Navy beans":["Haricots blancs","الفاصوليا البيضاء"], "Lentils":["Lentilles","العدس"], "Chickpeas (garbanzo beans)":["Pois chiches","الحمص"], "Green peas":["Petits pois","البازلاء الخضراء"], "Pigeon peas":["Pois d’Angole","بازلاء الحمام"], "Cowpeas (black-eyed peas)":["Niébé","اللوبيا"], "Mung beans":["Haricots mungo","فاصوليا المونج"], "Fava beans (broad beans)":["Fèves","الفول"], "Lupins":["Lupins","الترمس"],
  "Potatoes":["Pommes de terre","البطاطس"], "Sweet potatoes":["Patates douces","البطاطا الحلوة"], "Cassava (yuca)":["Manioc","الكسافا"], "Yams":["Ignames","اليام"], "Taro":["Taro","القلقاس"], "Turnips":["Navets","اللفت"], "Sugar beets":["Betteraves sucrières","بنجر السكر"], "Table beets":["Betteraves potagères","الشمندر"], "Carrots":["Carottes","الجزر"], "Radishes":["Radis","الفجل"], "Parsnips":["Panais","الجزر الأبيض"],
  "Tomatoes":["Tomates","الطماطم"], "Onions":["Oignons","البصل"], "Garlic":["Ail","الثوم"], "Leeks":["Poireaux","الكراث"], "Cabbage":["Chou","الملفوف"], "Lettuce":["Laitue","الخس"], "Spinach":["Épinards","السبانخ"], "Kale":["Chou frisé","الكالي"], "Broccoli":["Brocoli","البروكلي"], "Cauliflower":["Chou-fleur","القرنبيط"], "Cucumbers":["Concombres","الخيار"], "Bell peppers":["Poivrons","الفلفل الحلو"], "Chili peppers":["Piments","الفلفل الحار"], "Eggplant (aubergine)":["Aubergines","الباذنجان"], "Zucchini (courgette)":["Courgettes","الكوسا"], "Pumpkins & squash":["Courges et potirons","القرع واليقطين"], "Asparagus":["Asperges","الهليون"], "Celery":["Céleri","الكرفس"], "Okra":["Gombo","البامية"], "Artichokes":["Artichauts","الخرشوف"],
  "Bananas":["Bananes","الموز"], "Plantains":["Bananes plantain","موز الطبخ"], "Apples":["Pommes","التفاح"], "Grapes":["Raisins","العنب"], "Oranges":["Oranges","البرتقال"], "Lemons & limes":["Citrons et citrons verts","الليمون"], "Grapefruit":["Pamplemousses","الجريب فروت"], "Mangoes":["Mangues","المانجو"], "Pineapples":["Ananas","الأناناس"], "Avocados":["Avocats","الأفوكادو"], "Papayas":["Papayes","البابايا"], "Watermelons":["Pastèques","البطيخ"], "Cantaloupes & honeydew":["Melons","الشمام"], "Peaches & nectarines":["Pêches et nectarines","الخوخ والنكتارين"], "Pears":["Poires","الكمثرى"], "Plums":["Prunes","البرقوق"], "Cherries":["Cerises","الكرز"], "Strawberries":["Fraises","الفراولة"], "Blueberries":["Myrtilles","التوت الأزرق"], "Raspberries":["Framboises","توت العليق"], "Dates":["Dattes","التمر"], "Figs":["Figues","التين"], "Pomegranates":["Grenades","الرمان"],
  "Almonds":["Amandes","اللوز"], "Walnuts":["Noix","الجوز"], "Cashews":["Noix de cajou","الكاجو"], "Pistachios":["Pistaches","الفستق"], "Hazelnuts":["Noisettes","البندق"], "Pecans":["Noix de pécan","جوز البيكان"], "Chestnuts":["Châtaignes","الكستناء"], "Macadamia nuts":["Noix de macadamia","مكسرات المكاديميا"], "Coconuts":["Noix de coco","جوز الهند"],
  "Soybeans":["Soja","فول الصويا"], "Oil palm":["Palmier à huile","نخيل الزيت"], "Rapeseed (canola)":["Colza","الكانولا"], "Sunflower seeds":["Graines de tournesol","بذور دوار الشمس"], "Peanuts (groundnuts)":["Arachides","الفول السوداني"], "Olives":["Olives","الزيتون"], "Sesame seeds":["Graines de sésame","بذور السمسم"], "Safflower seeds":["Graines de carthame","بذور العصفر"], "Flaxseed (linseed)":["Graines de lin","بذور الكتان"], "Castor beans":["Graines de ricin","بذور الخروع"],
  "Sugarcane":["Canne à sucre","قصب السكر"], "Coffee":["Café","القهوة"], "Tea":["Thé","الشاي"], "Cacao (cocoa)":["Cacao","الكاكاو"], "Tobacco":["Tabac","التبغ"], "Hops":["Houblon","الجنجل"], "Yerba mate":["Maté","المتة"],
  "Black pepper":["Poivre noir","الفلفل الأسود"], "Vanilla":["Vanille","الفانيليا"], "Cinnamon":["Cannelle","القرفة"], "Ginger":["Gingembre","الزنجبيل"], "Turmeric":["Curcuma","الكركم"], "Saffron":["Safran","الزعفران"], "Cumin":["Cumin","الكمون"], "Coriander":["Coriandre","الكزبرة"], "Cardamom":["Cardamome","الهيل"], "Cloves":["Clous de girofle","القرنفل"], "Nutmeg":["Noix de muscade","جوزة الطيب"], "Mint":["Menthe","النعناع"], "Basil":["Basilic","الريحان"],
  "Cotton":["Coton","القطن"], "Jute":["Jute","الجوت"], "Industrial hemp":["Chanvre industriel","القنب الصناعي"], "Flax (for linen)":["Lin textile","الكتان"], "Sisal":["Sisal","السيزال"], "Kenaf":["Kénaf","الكناف"], "Natural rubber (Hevea)":["Caoutchouc naturel (hévéa)","المطاط الطبيعي (الهيفيا)"], "Switchgrass (biofuel)":["Panic érigé (biocarburant)","عشب السويتشغراس (وقود حيوي)"],
  "Alfalfa (lucerne)":["Luzerne","البرسيم الحجازي"], "Clover":["Trèfle","البرسيم"], "Timothy grass":["Fléole des prés","عشب تيموثي"], "Ryegrass":["Ray-grass","الراي غراس"], "Bermuda grass":["Herbe de Bermudes","عشب برمودا"], "Napier grass":["Herbe Napier","عشب نابيير"],
  "Cattle (beef and dairy)":["Bovins (viande et lait)","الأبقار (اللحوم والألبان)"], "Pigs (pork)":["Porcs","الخنازير"], "Sheep (lamb, mutton, and wool)":["Ovins (agneau, mouton et laine)","الأغنام (اللحم والصوف)"], "Goats (meat and milk)":["Caprins (viande et lait)","الماعز (اللحوم والحليب)"], "Chickens (broilers and laying hens)":["Poulets de chair et poules pondeuses","دجاج اللحم والبيّاض"], "Turkeys":["Dindes","الديك الرومي"], "Ducks & geese":["Canards et oies","البط والإوز"], "Honeybees (honey and beeswax)":["Abeilles mellifères (miel et cire)","نحل العسل (العسل وشمع النحل)"], "Farmed fish (salmon, tilapia, carp, catfish)":["Poissons d’élevage (saumon, tilapia, carpe, poisson-chat)","الأسماك المستزرعة (السلمون والبلطي والشبوط والسلور)"], "Farmed shellfish (shrimp, oysters, mussels)":["Coquillages et crustacés d’élevage (crevettes, huîtres, moules)","المحار والقشريات المستزرعة (الروبيان والمحار وبلح البحر)"],
};

const filmTitles: Record<string, [string, string]> = {
 "UanIO5AbSOI":["AgriHub Congo — projet de transformation industrielle","AgriHub Congo — مشروع التصنيع الصناعي"],
 "PAXyE6z7Faw":["Expédition de machines agricoles vers le Congo","شحن الآلات الزراعية إلى الكونغو"],
 "rMogCz5N_-8":["Agriculture à grande échelle et production alimentaire","الزراعة واسعة النطاق وإنتاج الغذاء"],
 "awI5kSu9DhE":["Récoltes africaines et cultures d’exportation","المحاصيل الأفريقية والمحاصيل المخصصة للتصدير"],
 "JFaRs8L8QnY":["Agroforesterie kihamba et agriculture résiliente","الحراجة الزراعية في كيها مب والزراعة المرنة"],
 "jG_-e7y9F34":["Traditions du maïs et préparation du nsima au Malawi","تقاليد الذرة وإعداد النسيما في ملاوي"],
 "Re_NbJHOrmk":["Productrices ouest-africaines et huile de palme traditionnelle","نساء غرب أفريقيا وإنتاج زيت النخيل التقليدي"],
 "K8JKPVPBQSg":["Documentaire sur la riziculture","فيلم وثائقي عن زراعة الأرز"],
 "ZP7pCjHCm1E":["Préparation mécanisée des terres et services de récolte","إعداد الأراضي آلياً وخدمات الحصاد"],
 "0e5w74fbogU":["Unité de transformation de la farine de manioc","منشأة تصنيع دقيق الكسافا"],
 "6rlckDZSzFw":["Développement de coopératives de pêche","تطوير التعاونيات السمكية"],
 "x91aBym8iVw":["Corridors fluviaux et transport par voies navigables","الممرات النهرية والنقل عبر المجاري المائية"],
 "bY864fi0Ano":["Des productrices de manioc renforcent les chaînes de valeur","مزارعات الكسافا يعززن سلاسل القيمة"],
 "gMg73Ypwb0g":["L’élevage du poisson-chat comme activité commerciale","تربية سمك السلور كنشاط تجاري"],
 "td71UDSwGJk":["Les haricots, moteur du changement au Malawi","الفاصوليا تقود التغيير في ملاوي"],
 "AGr7DiMEFAY":["Les pisciculteurs du Zimbabwe à l’honneur","تسليط الضوء على مزارعي الأسماك في زيمبابوي"],
 "4AKiaL4UoC8":["Jardins potagers communautaires : de la pépinière à la récolte","حدائق الخضروات المجتمعية من المشتل إلى الحصاد"],
 "8t6uDyjgXkg":["Compétences agricoles en Afrique de l’Est","المهارات الزراعية في شرق أفريقيا"],
 "Mxr8VtaIruQ":["Un marché à bétail transformé au Sénégal","تحول سوق الماشية في السنغال"],
 "hf2b9FLsQcE":["L’herbe Napier, une filière fourragère au Kenya","عشب نابيير، نشاط زراعي واعد في كينيا"],
 "3fRdq40HwRY":["Réunir les communautés autour d’une tasse de thé","جمع المجتمعات حول كوب من الشاي"],
 "CIWXTwtES5I":["Derrière chaque tasse de café","وراء كل فنجان قهوة"],
 "dD0-rimvGL4":["Les producteurs de bananes améliorent la santé des sols","مزارعو الموز يحسنون صحة التربة"],
 "YOCTE6hUONQ":["Apiculture, production de miel et accès aux marchés en Ouganda","تربية النحل وإنتاج العسل والوصول إلى الأسواق في أوغندا"],
 "guLYbHUxtAo":["L’agriculture communautaire renforce la production alimentaire","الزراعة المجتمعية تعزز إنتاج الغذاء"],
 "2X5Y1abXFZ4":["Renforcer la résilience climatique grâce à la petite irrigation","تعزيز القدرة على مواجهة تغير المناخ عبر الري صغير النطاق"],
 "17H_U-wwLEc":["Pratiques efficaces de riziculture et chaînes de valeur en Afrique subsaharienne","ممارسات فعالة لزراعة الأرز وسلاسل القيمة في أفريقيا جنوب الصحراء"],
 "GFYoSxeN3Qk":["Renforcer les entreprises agricoles et les chaînes de valeur","تعزيز المؤسسات الزراعية وسلاسل القيمة"],
 "EWDjkGnD5xo":["Programme de développement des chaînes de valeur agricoles","برنامج تطوير سلاسل القيمة الزراعية"],
 "W_jJYTa2Yuo":["Recherche variétale participative sur le manioc","أبحاث أصناف الكسافا والاختبارات الميدانية التشاركية"],
 "OzFSNZfBcFc":["L’agriculture intelligente face au climat en action","الزراعة الذكية مناخياً على أرض الواقع"],
 "ouuFG1YVO5E":["Des pratiques agricoles résilientes et nutritives","ممارسات زراعية مرنة وغنية بالقيمة الغذائية"],
 "lBwhVgux9i4":["Développer une riziculture africaine durable","تطوير زراعة أرز أفريقية مستدامة"],
 "cAnKc4eoHtU":["Des pompes solaires pour alimenter les exploitations agricoles","مضخات المياه الشمسية لدعم المزارع الأفريقية"],
 "WSwdtGt1CrM":["L’irrigation solaire transforme l’agriculture en Ouganda","الري بالطاقة الشمسية يغير الزراعة في أوغندا"],
 "07L59PkD74o":["Conseils pour choisir et utiliser des aliments de qualité pour poissons","نصائح لاختيار واستخدام أعلاف الأسماك الجيدة"],
 "S3d3-wvbVcE":["Construire des étangs en terre pour l’aquaculture","إنشاء أحواض ترابية للاستزراع المائي"],
 "8VMJVrYm-Vc":["Restaurer la vallée du Tigré","إعادة تأهيل وادي تيغراي"],
 "W0Ah9thSlaE":["La pisciculture au service de la conservation et des communautés en Zambie","تربية الأسماك لدعم الحفاظ على البيئة والمجتمعات في زامبيا"],
 "QupXZIMP7sc":["Améliorer les moyens de subsistance et la résilience rurale","تحسين سبل العيش والقدرة على الصمود في المناطق الريفية"],
 "9v1xlaAJyss":["Développer la pisciculture au Burkina Faso","توسيع الاستزراع السمكي في بوركينا فاسو"],
 "qSzHKaNLEqI":["L’entrepreneuriat féminin dans l’élevage du poisson-chat","ريادة المرأة في تربية سمك السلور"],
 "-y4FVL-1jJU":["Construire des voies d’accès : travaux routiers au Kenya","إنشاء طرق الوصول: أعمال الطرق في كينيا"],
 "obuS12HuUSc":["Les grands projets d’infrastructure en RDC","مشاريع البنية التحتية الكبرى في جمهورية الكونغو الديمقراطية"],
 "kP9VZv0sBrs":["Les grands travaux du Congo — 2006–2026","مشاريع البناء الكبرى في الكونغو — 2006–2026"],
 "Y_O1ObZprp8":["Visite du deuxième pont du Niger et de ses voies d’accès","جولة في جسر النيجر الثاني والطرق المتصلة به"],
 "gH4rztuvYsg":["Construction d’une maison en Afrique : travaux de structure","بناء منزل في أفريقيا: الأعمال الإنشائية"],
 "yVhXhtpIRfM":["Les infrastructures routières renforcent les communautés en RDC","البنية التحتية للطرق تعزز المجتمعات في جمهورية الكونغو الديمقراطية"],
 "elYZ_EcGZlU":["Un projet routier porté par les communautés au Kenya","مشروع طرق تقوده المجتمعات في كينيا"],
 "Oemj8h6DA44":["Développement d’un port en eau profonde et infrastructures maritimes","تطوير ميناء للمياه العميقة والبنية التحتية البحرية"],
};

function videoKind(video: { title: string; category: string }) {
  const value = (video.title + " " + video.category).toLowerCase();
  if (/aquaculture|fish|fisher|catfish|pond|tilapia/.test(value)) return "fish";
  if (/road|bridge|infrastructure|port|construction|house|highway|dams/.test(value)) return "build";
  if (/ship|logistic|waterway|river|freight/.test(value)) return "logistics";
  if (/processing|cassava flour|palm oil|value chain/.test(value)) return "processing";
  if (/livestock|cattle|poultry|beekeep|honey|fodder|napier/.test(value)) return "livestock";
  if (/irrigation|climate|agroforest|soil|regreen|resilien/.test(value)) return "resilience";
  return "crops";
}
const videoDescriptions: Record<string, [string, string]> = {
  fish: ["Ce film présente les pratiques de pisciculture, la gestion des élevages aquatiques et les possibilités de développement des filières halieutiques.", "يعرض هذا الفيلم ممارسات تربية الأسماك وإدارة المزارع المائية وفرص تطوير سلاسل المنتجات السمكية."],
  build: ["Ce reportage présente des travaux de construction et d’infrastructures, ainsi que leur rôle dans l’amélioration des services et des liaisons territoriales.", "يعرض هذا التقرير أعمال البناء والبنية التحتية ودورها في تحسين الخدمات والربط بين المناطق."],
  logistics: ["Cette vidéo présente les opérations de transport, de manutention et de logistique qui relient les producteurs aux marchés.", "يعرض هذا الفيديو عمليات النقل والمناولة والخدمات اللوجستية التي تربط المنتجين بالأسواق."],
  processing: ["Ce film met en lumière la transformation des productions agricoles, la création de valeur et les liens entre production et débouchés commerciaux.", "يسلط هذا الفيلم الضوء على تصنيع المنتجات الزراعية وإضافة القيمة والربط بين الإنتاج والأسواق."],
  livestock: ["Cette vidéo présente des activités d’élevage, de production animale et de développement de moyens de subsistance dans les communautés rurales.", "يعرض هذا الفيديو أنشطة تربية الماشية والإنتاج الحيواني وتنمية سبل العيش في المجتمعات الريفية."],
  resilience: ["Ce reportage présente des pratiques agricoles durables qui renforcent la gestion des sols et de l’eau ainsi que la résilience des exploitations.", "يعرض هذا التقرير ممارسات زراعية مستدامة تعزز إدارة التربة والمياه وقدرة المزارع على الصمود."],
  crops: ["Ce film présente des cultures, des pratiques de production et des initiatives qui contribuent au développement des filières agricoles.", "يعرض هذا الفيلم المحاصيل وممارسات الإنتاج والمبادرات التي تسهم في تطوير سلاسل القيمة الزراعية."],
};
const videoCategories: Record<string, [string, string]> = {
  fish: ["PÊCHE ET AQUACULTURE", "مصايد الأسماك والاستزراع المائي"],
  build: ["CONSTRUCTION ET INFRASTRUCTURES", "البناء والبنية التحتية"],
  logistics: ["TRANSPORT ET LOGISTIQUE", "النقل والخدمات اللوجستية"],
  processing: ["TRANSFORMATION AGROALIMENTAIRE", "التصنيع الزراعي والغذائي"],
  livestock: ["ÉLEVAGE ET PRODUCTION ANIMALE", "الثروة الحيوانية والإنتاج الحيواني"],
  resilience: ["AGRICULTURE DURABLE ET RÉSILIENCE", "الزراعة المستدامة والقدرة على الصمود"],
  crops: ["PRODUCTION AGRICOLE", "الإنتاج الزراعي"],
};
function localizedVideo(video: { id: string; title: string; category: string; description: string }, locale: Locale) {
  if (locale === "en") return video;
  const kind = videoKind(video);
  return {
    ...video,
    title: filmTitles[video.id]?.[locale === "fr" ? 0 : 1] || video.title,
    category: videoCategories[kind][locale === "fr" ? 0 : 1],
    description: videoDescriptions[kind][locale === "fr" ? 0 : 1],
  };
}

const fieldVideos = [
 {id:"UanIO5AbSOI",title:"AgriHub Congo — industrial processing project",category:"Agro-processing · Republic of the Congo",description:"Seed processing, industrial infrastructure, storage and logistics."},
 {id:"PAXyE6z7Faw",title:"Agricultural machinery shipment to Congo",category:"Agricultural logistics · Togo to Republic of the Congo",description:"Behind-the-scenes coverage of machinery shipment preparation and logistics."},
 {id:"rMogCz5N_-8",title:"Nigeria’s large-scale farming and food production",category:"Crops · livestock · food processing · Nigeria",description:"A broad documentary following several agricultural value chains."},
 {id:"awI5kSu9DhE",title:"African harvests and export crops",category:"Cashew · sesame · cotton · vanilla · Africa",description:"A documentary covering diverse African harvests and commercial crops."},
 {id:"JFaRs8L8QnY",title:"Kihamba agroforestry in Tanzania",category:"Bananas · coffee · mixed farming · Tanzania",description:"FAO film on a traditional multi-layer forest garden and its production system."},
 {id:"jG_-e7y9F34",title:"Nsima and maize traditions in Malawi",category:"Maize · grain processing · Malawi",description:"UNESCO film documenting maize preparation, milling and food traditions."},
 {id:"Re_NbJHOrmk",title:"West African women and traditional palm oil",category:"Oil palm · processing · Benin",description:"A documentary on smallholder palm-fruit harvesting and women-led artisanal processing."},
 {id:"K8JKPVPBQSg",title:"Rice farming documentary",category:"Rice · crop production",description:"A documentary feature on rice production and farming practices."},
 {id:"ZP7pCjHCm1E",title:"Mechanised land preparation and harvest services",category:"Farm mechanisation · field operations",description:"Field footage covering mechanised land preparation and harvesting."},
 {id:"0e5w74fbogU",title:"Cassava flour processing facility",category:"Cassava · agro-processing",description:"Processing-focused footage related to cassava flour production."},
 {id:"6rlckDZSzFw",title:"Fishing community cooperative development",category:"Fisheries · community enterprise",description:"Field coverage of fisheries and cooperative development."},
 {id:"x91aBym8iVw",title:"River corridors and inland waterway transport",category:"Waterways · logistics",description:"Video coverage of inland waterway transport and river logistics."}
 ,{id:"bY864fi0Ano",title:"Women cassava growers building resilient value chains",category:"Cassava · agroforestry · Côte d’Ivoire",description:"FAO–UNDP field story following women cassava growers using agroforestry, improving yields and creating value-added products such as attiéké.",source:"FAO"}
 ,{id:"gMg73Ypwb0g",title:"Catfish is good business in Nigeria",category:"Aquaculture · catfish · Nigeria",description:"FAO documentary on Nigerian fish farmers strengthening commercial catfish production, feed systems, processing and market access.",source:"FAO"}
 ,{id:"td71UDSwGJk",title:"Beans driving change in Malawi",category:"Pulses · beans · Malawi",description:"A field story on improved bean seed, farmer organisation and market links helping smallholder communities strengthen income, nutrition and resilience.",source:"Pan-Africa Bean Research Alliance"}
 ,{id:"AGr7DiMEFAY",title:"Zimbabwe — Fish farmers are special people",category:"Aquaculture · tilapia · Zimbabwe",description:"A profile of tilapia farmers and the development of a productive, sustainable aquaculture industry in Zimbabwe.",source:"FAO / FISH4ACP"}
 ,{id:"4AKiaL4UoC8",title:"Community vegetable gardens — from nursery to harvest",category:"Vegetables · horticulture · Africa",description:"FAO tutorial following the vegetable production cycle from community nurseries and transplanting through garden management and harvest.",source:"FAO"}
 ,{id:"8t6uDyjgXkg",title:"East African farm skills — cabbage, poultry and bananas",category:"Vegetables · poultry · bananas · Uganda",description:"A practical farm episode covering cabbage production, water harvesting, soil testing, poultry hygiene and banana management.",source:"AKZ TV / FAO"}
 ,{id:"Mxr8VtaIruQ",title:"A livestock market transformed in Senegal",category:"Livestock · pastoral value chains · Senegal",description:"A livestock farmer and trader explains how a modernized market supports safer transactions and stronger pastoral livelihoods.",source:"PRAPS-2 / FAO"}
 ,{id:"hf2b9FLsQcE",title:"Napier grass — a growing fodder business in Kenya",category:"Forage · Napier grass · dairy farming · Kenya",description:"A farm visit showing how a Kenyan producer grows, harvests and supplies high-yield Napier fodder to dairy and livestock farmers.",source:"EcoFrontline Africa"}
 ,{id:"3fRdq40HwRY",title:"Bringing people together over a cup of tea",category:"Tea · smallholder farming · Kenya and beyond",description:"A story about tea-growing communities, smallholder livelihoods and the need for sustainable production and stronger market opportunities.",source:"FAO"}
 ,{id:"CIWXTwtES5I",title:"Behind every cup of coffee",category:"Coffee · agroforestry · global",description:"A FAO film following the people and farming systems behind coffee, from growing and harvesting to the value chain connecting producers with markets.",source:"FAO"}
 ,{id:"dD0-rimvGL4",title:"Banana and plantain growers strengthen soil health",category:"Bananas · plantains · soil management",description:"A producer-focused film on practical soil science training that helps banana and plantain growers improve soil management and productivity.",source:"FAO"}
 ,{id:"YOCTE6hUONQ",title:"Beekeeping, honey making and better markets in Uganda",category:"Honeybees · apiculture · Uganda",description:"A participatory community film showing beekeeping practices, honey production and improved market opportunities for rural households.",source:"FAO"}
 ,{id:"guLYbHUxtAo",title:"Communal farming strengthens food production in northeast Nigeria",category:"Cereals · mixed cropping · Nigeria",description:"An FAO field story on communal farming in Borno, Adamawa and Yobe, highlighting improved seeds, mechanised land preparation and community food production.",source:"FAO"},
 {id:"2X5Y1abXFZ4",title:"Building climate resilience through small-scale irrigation in West and Central Africa",category:"Irrigation · climate resilience · West and Central Africa",description:"FAO, IFAD and national partners show how small-scale irrigation helps family farmers adapt to climate change.",source:"FAO"},
 {id:"17H_U-wwLEc",title:"Efficient rice farming practices and value chains in Sub-Saharan Africa",category:"Rice · production · value chains · Africa",description:"FAO knowledge exchange on practical rice production methods and stronger regional value chains.",source:"FAO / AfricaRice"},
 {id:"GFYoSxeN3Qk",title:"Nigeria: Getting better at business",category:"Agribusiness · smallholder enterprise · Nigeria",description:"IFAD's Value Chain Development Programme supports small-scale farmers to turn production into viable businesses.",source:"IFAD"},
 {id:"EWDjkGnD5xo",title:"Nigeria — Value Chain Development Programme",category:"Rice · cassava · producer partnerships · Nigeria",description:"A short documentary on public-private-producer partnerships that connect rice and cassava farmers with markets.",source:"VCDP Nigeria / IFAD"},
 {id:"W_jJYTa2Yuo",title:"Cassava breeding and farmer-led variety testing in Nigeria",category:"Cassava · crop research · Nigeria",description:"IITA and NRCRI demonstrate inclusive on-farm cassava variety testing and participatory crop selection.",source:"IITA"},
 {id:"OzFSNZfBcFc",title:"Climate-smart agriculture in action across Africa",category:"Climate-smart agriculture · Kenya · Malawi · Zambia",description:"FAO presents practical approaches that help farmers strengthen resilience and protect natural resources.",source:"FAO"},
 {id:"ouuFG1YVO5E",title:"Roots of Nourishment — climate-smart agriculture in Nigeria",category:"Vegetables · compost · biodiversity · Nigeria",description:"An FAO story about community teaching, compost use, indigenous vegetables and climate-smart household farming.",source:"FAO"},
 {id:"lBwhVgux9i4",title:"Planting a green revolution in African rice production",category:"Rice · seed systems · Gabon · Senegal",description:"A documentary on African rice development, resilient varieties and local capacity building.",source:"Rural Development Administration of Korea"},
 {id:"cAnKc4eoHtU",title:"Powering African farms with solar water pumps",category:"Solar irrigation · renewable energy · Africa",description:"The International Solar Alliance explains solar water-pumping systems and the skills needed to operate and maintain them.",source:"International Solar Alliance"},
 {id:"WSwdtGt1CrM",title:"Solar-powered irrigation transforms farming in Uganda",category:"Irrigation · smallholder farming · Uganda",description:"Farm Africa follows a Ugandan grower using solar irrigation and sustainable practices to improve resilience and income.",source:"Farm Africa"},
 {id:"07L59PkD74o",title:"Fish farming tips — choosing and using quality feeds",category:"Aquaculture · fish feed · Kenya",description:"Practical Farm Africa guidance on feeding pond fish efficiently, reducing waste and improving farm returns.",source:"Farm Africa"},
 {id:"S3d3-wvbVcE",title:"Building earthen fishponds for aquaculture",category:"Aquaculture · pond construction · Kenya",description:"Farm Africa explains site selection, soil and water assessment, and the basics of constructing earthen fishponds.",source:"Farm Africa"},
 {id:"8VMJVrYm-Vc",title:"Regreening the valley in Tigray",category:"Agroforestry · land restoration · Ethiopia",description:"A Farm Africa documentary on restoring degraded land and creating livelihoods through beekeeping, livestock and orchards.",source:"Farm Africa"},
 {id:"W0Ah9thSlaE",title:"Fish farming for conservation and community growth in Zambia",category:"Aquaculture · cooperative development · Zambia",description:"FAO follows a cooperative using fish farming to strengthen livelihoods while supporting wildlife conservation.",source:"FAO"},
 {id:"QupXZIMP7sc",title:"Improving livelihoods and resilience in northeastern Nigeria",category:"Agriculture · rural livelihoods · Nigeria",description:"An FAO documentary on agricultural support helping communities in northeastern Nigeria rebuild livelihoods and strengthen food security.",source:"FAO"},
 {id:"9v1xlaAJyss",title:"Fish farming expansion in Burkina Faso",category:"Aquaculture · fish feed · Burkina Faso",description:"A report on landlocked Burkina Faso’s efforts to expand fish farming and domestic aquaculture supply.",source:"New Africa Farming"},
 {id:"qSzHKaNLEqI",title:"The female factor — farming catfish in Nigeria",category:"Aquaculture · women-led enterprise · Nigeria",description:"FAO profiles a Nigerian woman entrepreneur and the potential of catfish farming for jobs and market opportunities.",source:"FAO"}
];

const constructionVideos = [
 {id:"-y4FVL-1jJU",title:"Building the Pathways — Road Construction in Kenya",category:"Roads · civil engineering · Kenya",description:"A road-construction documentary following Henan Highway Engineering Group work across Kenyan counties, with machinery, site progress and community interviews.",source:"Janeson Films"},
 {id:"obuS12HuUSc",title:"DR Congo’s Major Infrastructure Projects",category:"Roads · ports · bridges · public infrastructure · DRC",description:"A documentary overview of major infrastructure programmes, including transport and public works.",source:"Kimpwanza"},
 {id:"kP9VZv0sBrs",title:"Les grands travaux du Congo — 2006–2026",category:"Roads · dams · ports · airports · public buildings · Republic of the Congo",description:"A documentary overview of major construction and infrastructure works in the Republic of the Congo.",source:"Kimpwanza"},
 {id:"Y_O1ObZprp8",title:"Second Niger Bridge and Highway — Full Tour",category:"Bridge construction · highway · Nigeria",description:"A field tour of the Second Niger Bridge, its connecting roads and the Obosi interchange.",source:"Jonas Chigozie"},
 {id:"gH4rztuvYsg",title:"Building a House in Africa — Structural Work on Site",category:"Housing · concrete · reinforcement · electrical and plumbing",description:"A construction-site episode showing reinforcement steel, slab preparation, electrical conduits, plumbing and African construction workers at work.",source:"The African Build"},
 {id:"yVhXhtpIRfM",title:"How new road infrastructure is supporting communities in DR Congo",category:"Roads · bridges · drainage · DR Congo",description:"UNOPS and the World Bank document road, bridge and drainage works improving rural connectivity.",source:"UNOPS / World Bank"},
 {id:"elYZ_EcGZlU",title:"Kenya’s community-powered road project",category:"Road construction · local enterprise · Kenya",description:"A World Bank film on labour-based road maintenance, local jobs and rural connectivity in Kenya.",source:"World Bank"},
 {id:"Oemj8h6DA44",title:"Inside Nigeria’s Ibom Deep Seaport development",category:"Port development · maritime infrastructure · Nigeria",description:"A documentary-style overview of the proposed deep-seaport project, engineering plans and regional trade ambitions.",source:"Waka Droid Documentary"}
];

export function ProductionCatalogue({locale}:{locale:Locale}) {
 const fr=locale==="fr";
 const ar=locale==="ar";
 const copy=(f:string,e:string,a:string)=>fr?f:ar?a:e;
 return <main dir={ar?"rtl":"ltr"}>
  <section className="page-hero"><div className="container"><div className="kicker">AGRIPROSPÈRE / {copy("FILIÈRES","PRODUCTION","القطاعات الإنتاجية")}</div><h1>{copy("Cultures, élevage et aquaculture","Crops, livestock and aquaculture","المحاصيل والثروة الحيوانية والاستزراع المائي")}</h1><p>{copy("Un aperçu des principales filières agricoles et alimentaires.","Explore our production sectors, from field crops to livestock and aquaculture.","استكشف القطاعات الإنتاجية من المحاصيل الزراعية إلى الثروة الحيوانية والاستزراع المائي.")}</p><span>{productionCount} {copy("filières","production lines","قطاعاً إنتاجياً")} · 12 {copy("familles","groups","مجموعة")} · {fieldVideos.length + constructionVideos.length} {copy("vidéos","videos","فيديو")}</span></div></section>
  <section className="section production-video-section"><div className="container">
   <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / {copy("FILMS DE TERRAIN","FIELD FILMS","أفلام ميدانية")}</div><h2>{copy("Les filières en action","See the work in action","شاهد القطاعات أثناء العمل")}</h2><p>{copy("Une sélection de films sur les cultures, l’élevage, l’aquaculture et les chaînes de valeur africaines.","A curated selection covering crops, livestock, aquaculture and African value chains.","مجموعة مختارة من الأفلام حول المحاصيل والثروة الحيوانية والاستزراع المائي وسلاسل القيمة في أفريقيا.")}</p></div><span className="section-index">{fieldVideos.length} {copy("FILMS AGRICOLES","AGRICULTURE FILMS","أفلام زراعية")}</span></div>
   <div className="production-video-grid production-video-embed-grid">
    {fieldVideos.map((raw)=>{const video=localizedVideo(raw,locale);return <article className="production-video-card" key={video.id}>
     <div className="production-video-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>
     <div className="production-video-copy"><span className="kicker">{video.category}</span><h3>{video.title}</h3><p>{video.description}</p></div>
    </article>})}
   </div>
   <div className="production-source-note"><strong>{copy("Construction et infrastructures","Construction and infrastructure","البناء والبنية التحتية")}:</strong> {copy("La galerie officielle du Parc Agro de Bukanga-Lonzo documente les travaux de silos, de moulins, de serres et les équipes sur site.","The official Parc Agro Bukanga-Lonzo gallery documents silo, mill and greenhouse construction, including workers on site.","توثق المعارض الرسمية لمنتزه بوكانغا لونزو الزراعي أعمال بناء الصوامع والمطاحن والبيوت المحمية والفرق العاملة في الموقع.")} <a href="https://www.parcagro.com/index.php/gallery?id=376" target="_blank" rel="noreferrer">{copy("Voir la galerie source","View the source gallery","عرض المعرض الأصلي")} ↗</a></div>
  </div></section>
  <section className="section construction-video-section"><div className="container">
   <div className="section-heading"><div><div className="kicker">AGRIPROSPÈRE / {copy("CONSTRUCTION ET INFRASTRUCTURES","CONSTRUCTION & INFRASTRUCTURE","البناء والبنية التحتية")}</div><h2>{copy("Construction, ouvrages et infrastructures","Construction, engineering and infrastructure","الإنشاءات والأعمال الهندسية والبنية التحتية")}</h2><p>{copy("Reportages documentaires sur les routes, les ouvrages, les ports et les grands chantiers africains.","Documentary coverage of roads, civil works, ports and major African construction projects.","تقارير وثائقية عن الطرق والمنشآت والموانئ ومشاريع البناء الكبرى في أفريقيا.")}</p></div><span className="section-index">{constructionVideos.length} {copy("FILMS CONSTRUCTION","CONSTRUCTION FILMS","أفلام البناء")}</span></div>
   <div className="production-video-grid production-video-embed-grid">
    {constructionVideos.map((raw)=>{const video=localizedVideo(raw,locale);return <article className="production-video-card" key={video.id}>
     <div className="production-video-embed"><iframe src={`https://www.youtube-nocookie.com/embed/${video.id}`} title={video.title} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>
     <div className="production-video-copy"><span className="kicker">{video.category}</span><h3>{video.title}</h3><p>{video.description}</p><small>{copy("Source vidéo","Video source","مصدر الفيديو")}: {video.source}</small></div>
    </article>})}
   </div>
   <div className="production-source-note">{copy("Autres ressources documentées : les travaux de routes, ponts et drainage soutenus par UNOPS et la Banque mondiale en République démocratique du Congo.","Additional documented coverage: road, bridge and drainage works supported by UNOPS and the World Bank in the Democratic Republic of the Congo.","تغطية موثقة إضافية لأعمال الطرق والجسور وتصريف المياه بدعم من مكتب الأمم المتحدة لخدمات المشاريع والبنك الدولي في جمهورية الكونغو الديمقراطية.")} <a href="https://www.unops.org/news-and-stories/videos/how-new-road-infrastructure-is-supporting-communities-in-democratic-republic-of-congo" target="_blank" rel="noreferrer">{copy("Voir le reportage UNOPS","View the UNOPS film","مشاهدة تقرير مكتب الأمم المتحدة لخدمات المشاريع")} ↗</a></div>
  </div></section>
  <section className="section"><div className="container">
   {productionGroups.map((group,i)=>{const groupName=locale==="en"?group.title:groupNames[group.title]?.[fr?0:1]||group.title;return <section key={group.title} style={{marginBottom:72}}>
    <div className="section-heading"><div><div className="kicker">0{i+1} / AGRIPROSPÈRE</div><h2>{groupName}</h2></div><span className="section-index">{group.items.length} {copy("filières","items","عنصر")}</span></div>
    <div style={{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",gap:24}}>
     <Image unoptimized width={1400} height={560} className="division-media" style={{width:"100%",height:"clamp(220px, 34vw, 420px)",objectFit:"cover",borderRadius:18}} src={group.image} alt={copy(`Production agricole : ${groupName}`, `${groupName} production and farming`, `الإنتاج الزراعي: ${groupName}`)} loading="lazy" />
     <div className="production-items-grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,220px),1fr))",gap:12}}>
      {group.items.map((item,j)=>{const itemName=locale==="en"?item.name:cropNames[item.name]?.[fr?0:1]||item.name;return <article className="production-item-card" key={item.name} style={{padding:18,border:"1px solid rgba(36,70,49,.14)",borderRadius:14,background:"var(--surface, #fff)"}}>
       <Image unoptimized width={900} height={650} className="production-item-image" style={{width:"100%",height:150,objectFit:"cover",borderRadius:10,marginBottom:12}} src={item.image} alt={copy(`Culture de ${itemName}`, `${itemName} crop and production`, `محصول ${itemName}`)} loading="lazy" />
       <span className="kicker">{String(j+1).padStart(2,"0")} / {groupName}</span><h3 style={{marginTop:8,marginBottom:8}}>{itemName}</h3><p style={{margin:0,fontSize:14,lineHeight:1.6,color:"var(--muted, #64746a)"}}>{copy("Production, récolte, manutention et valorisation adaptées aux besoins des marchés locaux et régionaux.","Production, harvesting, handling and value addition adapted to local and regional markets.","إنتاج المحاصيل وحصادها ومناولتها وإضافة القيمة إليها بما يتناسب مع احتياجات الأسواق المحلية والإقليمية.")}</p>
      </article>})}
     </div>
    </div>
   </section>})}
  </div></section>
 </main>
}
