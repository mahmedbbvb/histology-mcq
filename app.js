(function () {
  'use strict';

  var QUESTIONS = [
 {
  "id": "em-picture-of-cell-membrane",
  "name": "EM picture of cell membrane",
  "options": [
   "EM picture of cell membrane",
   "EM picture of rough ER",
   "EM picture of a nucleus",
   "EM picture of Golgi apparatus"
  ],
  "answer": 0,
  "terms": [
   [
    "cell membrane",
    "غشاء الخلية"
   ],
   [
    "trilaminar unit membrane",
    "غشاء ثلاثي الطبقات"
   ],
   [
    "phospholipid bilayer",
    "طبقة فسفوليبيدية مزدوجة"
   ]
  ],
  "explain": "الغشاء في الميكروسكوب الإلكتروني خطين غامقين بينهم خط فاتح، وده الـ trilaminar unit membrane. مفيش عضية تانية شكلها خطين رفيعين بالطول كده."
 },
 {
  "id": "tem-of-mitochondria",
  "name": "T.E.M of mitochondria",
  "options": [
   "EM picture of a heterolysosome",
   "T.E.M of mitochondria",
   "EM picture of smooth ER",
   "EM picture of an autolysosome"
  ],
  "answer": 1,
  "terms": [
   [
    "mitochondria",
    "الميتوكوندريا"
   ],
   [
    "cristae",
    "الأعراف"
   ],
   [
    "double membrane",
    "غشاء مزدوج"
   ],
   [
    "matrix",
    "المادة الأساسية"
   ]
  ],
  "explain": "شكلها زي حبة الفاصوليا، غشاء مزدوج وجواها أعراف (cristae) منثنية زي الرفوف. الأعراف دي اللي بتفرقها عن أي عضية تانية."
 },
 {
  "id": "em-picture-of-golgi-apparatus",
  "name": "EM picture of Golgi apparatus",
  "options": [
   "EM picture of rough ER",
   "EM picture of smooth ER",
   "EM picture of Golgi apparatus",
   "EM picture of a nucleus"
  ],
  "answer": 2,
  "terms": [
   [
    "Golgi apparatus",
    "جهاز جولجي"
   ],
   [
    "cisternae",
    "الأكياس المسطحة"
   ],
   [
    "vesicles",
    "حويصلات"
   ]
  ],
  "explain": "أكياس مسطحة متراكبة فوق بعض، طرف منتفخ وطرف مقعر، وحوالينها حويصلات صغيرة بتتقص منها. التراكب ده هو العلامة المميزة."
 },
 {
  "id": "em-picture-of-rough-er",
  "name": "EM picture of rough ER",
  "options": [
   "EM picture of smooth ER",
   "EM picture of Golgi apparatus",
   "EM picture of a nucleus",
   "EM picture of rough ER"
  ],
  "answer": 3,
  "terms": [
   [
    "rough endoplasmic reticulum",
    "الشبكة الإندوبلازمية الخشنة"
   ],
   [
    "ribosomes",
    "الريبوسومات"
   ],
   [
    "cisternae",
    "الأكياس"
   ],
   [
    "protein synthesis",
    "تصنيع البروتين"
   ]
  ],
  "explain": "أكياس طويلة متوازية ومغطاة من بره بحبيبات صغيرة هي الريبوسومات. الحبيبات دي هي الفرق الوحيد عن الـ smooth ER."
 },
 {
  "id": "em-picture-of-smooth-er",
  "name": "EM picture of smooth ER",
  "options": [
   "EM picture of smooth ER",
   "EM picture of rough ER",
   "EM picture of Golgi apparatus",
   "EM picture of a heterolysosome"
  ],
  "answer": 0,
  "terms": [
   [
    "smooth endoplasmic reticulum",
    "الشبكة الإندوبلازمية الملساء"
   ],
   [
    "tubules",
    "أنابيب"
   ],
   [
    "no ribosomes",
    "بدون ريبوسومات"
   ]
  ],
  "explain": "أنابيب متشابكة وملساء من غير أي حبيبات على سطحها. بتكثر في الخلايا اللي بتصنع ستيرويد أو بتخزن كالسيوم."
 },
 {
  "id": "em-picture-of-a-heterolysosome",
  "name": "EM picture of a heterolysosome",
  "options": [
   "EM picture of an autolysosome",
   "EM picture of a heterolysosome",
   "EM picture of a multivesicular body",
   "T.E.M of mitochondria"
  ],
  "answer": 1,
  "terms": [
   [
    "heterolysosome",
    "الجسم الحال غيري"
   ],
   [
    "lysosome",
    "الجسم الحال"
   ],
   [
    "phagocytosis",
    "البلعمة"
   ],
   [
    "digestion",
    "الهضم"
   ]
  ],
  "explain": "حويصلة فيها مادة غريبة دخلت الخلية بالبلعمة واتحدت مع ليزوزوم. محتوياتها مختلفة الأحجام والأشكال، مش حاجة واحدة نضيفة."
 },
 {
  "id": "em-picture-of-a-multivesicular-body",
  "name": "EM picture of a multivesicular body",
  "options": [
   "EM picture of a heterolysosome",
   "EM picture of an autolysosome",
   "EM picture of a multivesicular body",
   "EM picture of Golgi apparatus"
  ],
  "answer": 2,
  "terms": [
   [
    "multivesicular body",
    "الجسم متعدد الحويصلات"
   ],
   [
    "endosome",
    "الإندوسوم"
   ],
   [
    "small vesicles",
    "حويصلات صغيرة"
   ]
  ],
  "explain": "حويصلة كبيرة جواها حويصلات صغيرة كتير. بتتميز إنك بتشوف حويصلات جوه حويصلة."
 },
 {
  "id": "em-picture-of-an-autolysosome",
  "name": "EM picture of an autolysosome",
  "options": [
   "EM picture of a heterolysosome",
   "EM picture of a multivesicular body",
   "T.E.M of mitochondria",
   "EM picture of an autolysosome"
  ],
  "answer": 3,
  "terms": [
   [
    "autolysosome",
    "الجسم الحال الذاتي"
   ],
   [
    "autophagy",
    "الالتهام الذاتي"
   ],
   [
    "organelle",
    "عضية"
   ],
   [
    "lysosome",
    "الجسم الحال"
   ]
  ],
  "explain": "جسم حال جواه عضية من الخلية نفسها (زي ميتوكوندريا) بتتهضم، مش مادة غريبة من بره. الفرق عن heterolysosome هو مصدر الحاجة اللي بتتهضم."
 },
 {
  "id": "lm-picture-of-glycogen-stained-with-best-carmine",
  "name": "LM picture of glycogen stained with best carmine",
  "options": [
   "LM picture of glycogen stained with best carmine",
   "EM picture of alpha-glycogen",
   "EM picture of beta-glycogen (rosettes)",
   "Adipose connective tissue (Sudan III stain)"
  ],
  "answer": 0,
  "terms": [
   [
    "glycogen",
    "الجليكوجين"
   ],
   [
    "Best carmine",
    "صبغة بست كارمين"
   ],
   [
    "cytoplasm",
    "السيتوبلازم"
   ]
  ],
  "explain": "بست كارمين بتلوّن الجليكوجين أحمر قرمزي، فبيبان كتل محمرة جوه السيتوبلازم. دي صورة ميكروسكوب ضوئي مش إلكتروني."
 },
 {
  "id": "em-picture-of-alpha-glycogen",
  "name": "EM picture of alpha-glycogen",
  "options": [
   "EM picture of beta-glycogen (rosettes)",
   "EM picture of alpha-glycogen",
   "LM picture of glycogen stained with best carmine",
   "EM picture of smooth ER"
  ],
  "answer": 1,
  "terms": [
   [
    "alpha glycogen",
    "جليكوجين ألفا"
   ],
   [
    "beta glycogen",
    "جليكوجين بيتا"
   ],
   [
    "granules",
    "حبيبات"
   ]
  ],
  "explain": "جليكوجين ألفا حبيباته كبيرة وداكنة ومتجمعة في كتل، بيبان في الـ EM كبقع غامقة كبيرة. الأكبر من بيتا."
 },
 {
  "id": "em-picture-of-beta-glycogen-rosettes",
  "name": "EM picture of beta-glycogen (rosettes)",
  "options": [
   "EM picture of alpha-glycogen",
   "LM picture of glycogen stained with best carmine",
   "EM picture of beta-glycogen (rosettes)",
   "EM picture of a heterolysosome"
  ],
  "answer": 2,
  "terms": [
   [
    "beta glycogen",
    "جليكوجين بيتا"
   ],
   [
    "rosettes",
    "الوردات"
   ],
   [
    "granules",
    "حبيبات"
   ]
  ],
  "explain": "بيتا جليكوجين حبيبات صغيرة متجمعة على شكل وردة (rosette). لو الحبيبات صغيرة ومتجمعة في دواير، يبقى بيتا مش ألفا."
 },
 {
  "id": "em-picture-of-a-nucleus",
  "name": "EM picture of a nucleus",
  "options": [
   "EM picture of rough ER",
   "EM picture of a heterolysosome",
   "EM picture of smooth ER",
   "EM picture of a nucleus"
  ],
  "answer": 3,
  "terms": [
   [
    "nucleus",
    "النواة"
   ],
   [
    "nuclear envelope",
    "الغلاف النووي"
   ],
   [
    "nucleolus",
    "النوية"
   ],
   [
    "heterochromatin",
    "الكروماتين المتغاير"
   ]
  ],
  "explain": "غلاف نووي مزدوج فيه ثقوب، وجواه نوية غامقة، والكروماتين متجمع على الأطراف. أكبر حاجة في الصورة وبتاخد مساحة كبيرة."
 },
 {
  "id": "simple-squamous-epithelium",
  "name": "Simple squamous epithelium",
  "options": [
   "Simple squamous epithelium",
   "Simple cubical epithelium",
   "Simple columnar ciliated epithelium",
   "Transitional epithelium"
  ],
  "answer": 0,
  "terms": [
   [
    "simple squamous epithelium",
    "ظهارة حرشفية بسيطة"
   ],
   [
    "flat cells",
    "خلايا مسطحة"
   ],
   [
    "mesothelium",
    "الظهارة المصلية"
   ],
   [
    "endothelium",
    "الظهارة البطانية"
   ]
  ],
  "explain": "طبقة واحدة من خلايا مسطحة رفيعة، والنواة بتعمل انتفاخة في النص. موجودة في الحويصلات الهوائية وبطانة الأوعية."
 },
 {
  "id": "simple-cubical-epithelium",
  "name": "Simple cubical epithelium",
  "options": [
   "Simple squamous epithelium",
   "Simple cubical epithelium",
   "Simple columnar ciliated epithelium",
   "Pseudostratified columnar ciliated epithelium with goblet cells"
  ],
  "answer": 1,
  "terms": [
   [
    "simple cubical epithelium",
    "ظهارة مكعبة بسيطة"
   ],
   [
    "tubules",
    "أنابيب"
   ],
   [
    "ducts",
    "قنوات"
   ],
   [
    "central nucleus",
    "نواة مركزية"
   ]
  ],
  "explain": "خلايا مربعة تقريباً في طبقة واحدة ونواها دايرية في النص. بتبان في مقاطع الكلى زي دواير جواها نواة في المركز."
 },
 {
  "id": "simple-columnar-ciliated-epithelium",
  "name": "Simple columnar ciliated epithelium",
  "options": [
   "Simple cubical epithelium",
   "Pseudostratified columnar ciliated epithelium with goblet cells",
   "Simple columnar ciliated epithelium",
   "Simple squamous epithelium"
  ],
  "answer": 2,
  "terms": [
   [
    "simple columnar epithelium",
    "ظهارة عمودية بسيطة"
   ],
   [
    "cilia",
    "أهداب"
   ],
   [
    "apical surface",
    "السطح القمي"
   ],
   [
    "oval nucleus",
    "نواة بيضاوية"
   ]
  ],
  "explain": "خلايا طويلة (عمودية) في طبقة واحدة، نواها بيضاوية وقريبة من القاعدة، وفوقها أهداب. الطول مع الأهداب هو العلامة."
 },
 {
  "id": "pseudostratified-columnar-ciliated-epithelium-with-goblet-cells",
  "name": "Pseudostratified columnar ciliated epithelium with goblet cells",
  "options": [
   "Simple columnar ciliated epithelium",
   "Transitional epithelium",
   "Keratinized stratified squamous epithelium",
   "Pseudostratified columnar ciliated epithelium with goblet cells"
  ],
  "answer": 3,
  "terms": [
   [
    "pseudostratified",
    "كاذبة التعدد الطبقي"
   ],
   [
    "goblet cells",
    "خلايا كأسية"
   ],
   [
    "mucus",
    "المخاط"
   ],
   [
    "cilia",
    "أهداب"
   ]
  ],
  "explain": "كل الخلايا لامسة الغشاء القاعدي بس النوايا على مستويات مختلفة فتبان كأنها طبقات. الخلايا الكأسية الفاضية مع الأهداب = الجهاز التنفسي."
 },
 {
  "id": "keratinized-stratified-squamous-epithelium",
  "name": "Keratinized stratified squamous epithelium",
  "options": [
   "Keratinized stratified squamous epithelium",
   "Non-keratinized stratified squamous epithelium",
   "Transitional epithelium",
   "Pseudostratified columnar ciliated epithelium with goblet cells"
  ],
  "answer": 0,
  "terms": [
   [
    "keratinized",
    "متقرنة"
   ],
   [
    "keratin layer",
    "طبقة الكيراتين"
   ],
   [
    "stratum corneum",
    "الطبقة القرنية"
   ],
   [
    "skin",
    "الجلد"
   ]
  ],
  "explain": "طبقات كتير فوق بعض، وفوق خالص طبقة كيراتين برتقالية سميكة من غير أنوية. الجلد هو المكان الوحيد اللي فيه الطبقة دي."
 },
 {
  "id": "non-keratinized-stratified-squamous-epithelium",
  "name": "Non-keratinized stratified squamous epithelium",
  "options": [
   "Keratinized stratified squamous epithelium",
   "Non-keratinized stratified squamous epithelium",
   "Transitional epithelium",
   "Simple cubical epithelium"
  ],
  "answer": 1,
  "terms": [
   [
    "non-keratinized",
    "غير متقرنة"
   ],
   [
    "superficial cells",
    "الخلايا السطحية"
   ],
   [
    "esophagus",
    "المريء"
   ],
   [
    "oral cavity",
    "تجويف الفم"
   ]
  ],
  "explain": "نفس الطبقات بس من غير طبقة كيراتين، والخلايا السطحية لسه فيها أنوية. موجودة في المريء وتجويف الفم."
 },
 {
  "id": "transitional-epithelium",
  "name": "Transitional epithelium",
  "options": [
   "Non-keratinized stratified squamous epithelium",
   "Keratinized stratified squamous epithelium",
   "Transitional epithelium",
   "Simple cubical epithelium"
  ],
  "answer": 2,
  "terms": [
   [
    "transitional epithelium",
    "ظهارة انتقالية"
   ],
   [
    "umbrella cells",
    "الخلايا المظلية"
   ],
   [
    "dome-shaped",
    "مقببة"
   ],
   [
    "urinary bladder",
    "المثانة"
   ]
  ],
  "explain": "الخلايا السطحية كبيرة ومقببة (umbrella cells) وأحياناً نواها مزدوجة. دي علامة المسالك البولية، المثانة والحالب."
 },
 {
  "id": "loose-areolar-connective-tissue",
  "name": "Loose areolar connective tissue",
  "options": [
   "Adipose connective tissue",
   "Reticular connective tissue (silver stain)",
   "White fibrous connective tissue",
   "Loose areolar connective tissue"
  ],
  "answer": 3,
  "terms": [
   [
    "loose areolar",
    "نسيج ضام سائب"
   ],
   [
    "collagen fibers",
    "ألياف كولاجينية"
   ],
   [
    "ground substance",
    "المادة الأرضية"
   ],
   [
    "fibroblasts",
    "الخلايا الليفية"
   ]
  ],
  "explain": "ألياف مبعثرة في كل الاتجاهات ومسافات فاضية كتير بينها، مع خلايا مختلفة. الاسم من الفراغات (areolae) اللي بين الألياف."
 },
 {
  "id": "reticular-connective-tissue-silver-stain",
  "name": "Reticular connective tissue (silver stain)",
  "options": [
   "Reticular connective tissue (silver stain)",
   "Loose areolar connective tissue",
   "White fibrous connective tissue",
   "Yellow elastic connective tissue (Van Gieson stain)"
  ],
  "answer": 0,
  "terms": [
   [
    "reticular fibers",
    "ألياف شبكية"
   ],
   [
    "silver stain",
    "صبغة الفضة"
   ],
   [
    "type III collagen",
    "كولاجين نوع ثالث"
   ]
  ],
  "explain": "ألياف سوداء رفيعة متفرعة عاملة شبكة. لونها أسود لأنها مصبوغة بالفضة، وده اللي بيميزها."
 },
 {
  "id": "white-fibrous-connective-tissue",
  "name": "White fibrous connective tissue",
  "options": [
   "Yellow elastic connective tissue (Van Gieson stain)",
   "White fibrous connective tissue",
   "Loose areolar connective tissue",
   "Reticular connective tissue (silver stain)"
  ],
  "answer": 1,
  "terms": [
   [
    "white fibrous",
    "نسيج ضام ليفي أبيض"
   ],
   [
    "dense regular",
    "كثيف منتظم"
   ],
   [
    "tendon",
    "وتر"
   ],
   [
    "collagen bundles",
    "حزم كولاجينية"
   ]
  ],
  "explain": "حزم كولاجين سميكة متوازية وردية، والخلايا مضغوطة بينها. ده شكل الوتر (tendon) والرباط."
 },
 {
  "id": "yellow-elastic-connective-tissue-van-gieson-stain",
  "name": "Yellow elastic connective tissue (Van Gieson stain)",
  "options": [
   "White fibrous connective tissue",
   "Reticular connective tissue (silver stain)",
   "Yellow elastic connective tissue (Van Gieson stain)",
   "Loose areolar connective tissue"
  ],
  "answer": 2,
  "terms": [
   [
    "elastic fibers",
    "ألياف مطاطية"
   ],
   [
    "Van Gieson stain",
    "صبغة فان جيسون"
   ],
   [
    "ligament",
    "رباط"
   ],
   [
    "branching",
    "متفرعة"
   ]
  ],
  "explain": "ألياف مطاطية متفرعة عاملة شبكة مش متوازية، بتبان سوداء بفان جيسون والكولاجين أحمر. مكانها في الأربطة المطاطية زي ligamentum nuchae."
 },
 {
  "id": "adipose-connective-tissue",
  "name": "Adipose connective tissue",
  "options": [
   "Adipose connective tissue (Sudan III stain)",
   "Loose areolar connective tissue",
   "White fibrous connective tissue",
   "Adipose connective tissue"
  ],
  "answer": 3,
  "terms": [
   [
    "adipose tissue",
    "نسيج دهني"
   ],
   [
    "adipocyte",
    "خلية دهنية"
   ],
   [
    "signet ring",
    "شكل الخاتم"
   ],
   [
    "peripheral nucleus",
    "نواة طرفية"
   ]
  ],
  "explain": "خلايا كبيرة فاضية لأن الدهن اتشال في التحضير، والنواة مضغوطة على الطرف فتبان زي الخاتم (signet ring)."
 },
 {
  "id": "adipose-connective-tissue-sudan-iii-stain",
  "name": "Adipose connective tissue (Sudan III stain)",
  "options": [
   "Adipose connective tissue (Sudan III stain)",
   "Adipose connective tissue",
   "Loose areolar connective tissue",
   "Reticular connective tissue (silver stain)"
  ],
  "answer": 0,
  "terms": [
   [
    "Sudan III",
    "صبغة سودان الثالثة"
   ],
   [
    "lipid droplets",
    "قطرات دهنية"
   ],
   [
    "frozen section",
    "مقطع مجمد"
   ],
   [
    "orange-red",
    "برتقالي محمر"
   ]
  ],
  "explain": "سودان الثالثة بتلوّن الدهن برتقالي محمر، فبدل ما الخلايا تبان فاضية بتبان مليانة لون. الصبغة دي محتاجة مقطع مجمد مش شمع."
 },
 {
  "id": "thymus-and-hassalls-corpuscles",
  "name": "Thymus and Hassall's corpuscles",
  "options": [
   "Lymph node",
   "Thymus and Hassall's corpuscles",
   "Spleen",
   "Palatine tonsils"
  ],
  "answer": 1,
  "terms": [
   [
    "thymus",
    "الغدة التيموسية"
   ],
   [
    "Hassall's corpuscles",
    "أجسام هاسال"
   ],
   [
    "cortex",
    "القشرة"
   ],
   [
    "medulla",
    "النخاع"
   ],
   [
    "T lymphocytes",
    "الخلايا اللمفاوية التائية"
   ]
  ],
  "explain": "فصيصات كل واحد ليه قشرة غامقة ونخاع فاتح، وفي النخاع أجسام هاسال الوردية الحلزونية. الأجسام دي موجودة في التيموس بس."
 },
 {
  "id": "lymph-node",
  "name": "Lymph node",
  "options": [
   "Spleen",
   "Thymus and Hassall's corpuscles",
   "Lymph node",
   "Palatine tonsils"
  ],
  "answer": 2,
  "terms": [
   [
    "lymph node",
    "العقدة اللمفاوية"
   ],
   [
    "capsule",
    "المحفظة"
   ],
   [
    "lymphoid follicles",
    "الجريبات اللمفاوية"
   ],
   [
    "germinal center",
    "المركز الجرثومي"
   ],
   [
    "medullary cords",
    "الحبال النخاعية"
   ]
  ],
  "explain": "محفظة حوالين العقدة، وقشرة فيها جريبات ليمفاوية بمراكز جرثومية فاتحة، ونخاع فيه حبال وجيوب. الشكل كلوي (kidney-shaped)."
 },
 {
  "id": "lymph-node-silver-stain",
  "name": "Lymph node (silver stain)",
  "options": [
   "Lymph node",
   "Spleen",
   "Reticular connective tissue (silver stain)",
   "Lymph node (silver stain)"
  ],
  "answer": 3,
  "terms": [
   [
    "reticular fibers",
    "ألياف شبكية"
   ],
   [
    "silver stain",
    "صبغة الفضة"
   ],
   [
    "framework",
    "الهيكل الداعم"
   ],
   [
    "sinuses",
    "الجيوب"
   ]
  ],
  "explain": "نفس العقدة اللمفاوية بس مصبوغة بالفضة، فالألياف الشبكية بتبان سوداء وبتوضح هيكل العقدة والجيوب. مفيش خلايا ملونة هنا، الشغل كله على الألياف."
 },
 {
  "id": "spleen",
  "name": "Spleen",
  "options": [
   "Spleen",
   "Lymph node",
   "Thymus and Hassall's corpuscles",
   "Palatine tonsils"
  ],
  "answer": 0,
  "terms": [
   [
    "spleen",
    "الطحال"
   ],
   [
    "white pulp",
    "اللب الأبيض"
   ],
   [
    "red pulp",
    "اللب الأحمر"
   ],
   [
    "central artery",
    "الشريان المركزي"
   ]
  ],
  "explain": "لب أبيض حوالين الشرايين المركزية ولب أحمر مليان دم بينهم، ومن غير جريبات زي العقدة. مفيش جيوب لمفاوية زي العقدة."
 },
 {
  "id": "palatine-tonsils",
  "name": "Palatine tonsils",
  "options": [
   "Lymph node",
   "Palatine tonsils",
   "Spleen",
   "Thymus and Hassall's corpuscles"
  ],
  "answer": 1,
  "terms": [
   [
    "palatine tonsils",
    "اللوزتان الحنكيتان"
   ],
   [
    "crypts",
    "الخبايا"
   ],
   [
    "stratified squamous epithelium",
    "ظهارة حرشفية مطبقة"
   ],
   [
    "lymphoid nodules",
    "عقد لمفاوية"
   ]
  ],
  "explain": "ظهارة حرشفية مطبقة بتعمل خبايا (crypts) غاطسة جوه النسيج، وتحت كل خبية عقد لمفاوية. الخبايا دي هي الفرق عن أي نسيج لمفاوي تاني."
 },
 {
  "id": "neutrophils",
  "name": "Neutrophils",
  "options": [
   "Eosinophils",
   "Basophils",
   "Neutrophils",
   "Monocytes"
  ],
  "answer": 2,
  "terms": [
   [
    "neutrophils",
    "العدلات"
   ],
   [
    "multilobed nucleus",
    "نواة متعددة الفصوص"
   ],
   [
    "neutrophilic granules",
    "حبيبات محايدة"
   ],
   [
    "pus",
    "القيح"
   ]
  ],
  "explain": "نواة مقسمة لـ 3-5 فصوص متوصلة بخيوط، والسيتوبلازم فاتح بحبيبات رفيعة. أكتر كرية بيضاء في الدم وأول واحدة بتيجي في العدوى."
 },
 {
  "id": "eosinophils",
  "name": "Eosinophils",
  "options": [
   "Neutrophils",
   "Basophils",
   "Lymphocytes",
   "Eosinophils"
  ],
  "answer": 3,
  "terms": [
   [
    "eosinophils",
    "الحمضات"
   ],
   [
    "bilobed nucleus",
    "نواة ثنائية الفصوص"
   ],
   [
    "eosinophilic granules",
    "حبيبات حمضية"
   ],
   [
    "allergy",
    "الحساسية"
   ]
  ],
  "explain": "نواة فصين زي النضارة (spectacles) وحبيبات برتقالية محمرة واضحة. بتزيد في الحساسية والديدان."
 },
 {
  "id": "basophils",
  "name": "Basophils",
  "options": [
   "Basophils",
   "Eosinophils",
   "Neutrophils",
   "Lymphocytes"
  ],
  "answer": 0,
  "terms": [
   [
    "basophils",
    "القعدات"
   ],
   [
    "basophilic granules",
    "حبيبات قاعدية"
   ],
   [
    "histamine",
    "الهيستامين"
   ],
   [
    "heparin",
    "الهيبارين"
   ]
  ],
  "explain": "حبيبات غامقة بنفسجية كبيرة بتغطي على النواة نفسها. أقل كرية بيضاء في الدم، وبتفرز هيستامين وهيبارين."
 },
 {
  "id": "lymphocytes",
  "name": "Lymphocytes",
  "options": [
   "Monocytes",
   "Lymphocytes",
   "Neutrophils",
   "Basophils"
  ],
  "answer": 1,
  "terms": [
   [
    "lymphocytes",
    "الخلايا اللمفاوية"
   ],
   [
    "round nucleus",
    "نواة مستديرة"
   ],
   [
    "scanty cytoplasm",
    "سيتوبلازم قليل"
   ],
   [
    "immunity",
    "المناعة"
   ]
  ],
  "explain": "نواة مستديرة كبيرة غامقة بتاخد معظم الخلية، والسيتوبلازم قليل زي حلقة رفيعة حواليها. مسؤولة عن المناعة."
 },
 {
  "id": "monocytes",
  "name": "Monocytes",
  "options": [
   "Lymphocytes",
   "Neutrophils",
   "Monocytes",
   "Eosinophils"
  ],
  "answer": 2,
  "terms": [
   [
    "monocytes",
    "الوحيدات"
   ],
   [
    "kidney-shaped nucleus",
    "نواة كلوية الشكل"
   ],
   [
    "macrophage",
    "البلعم الكبير"
   ],
   [
    "phagocytosis",
    "البلعمة"
   ]
  ],
  "explain": "أكبر كرية بيضاء في الدم، نواة كلوية أو حصاوية الشكل وسيتوبلازم رمادي باهت. لما تطلع للأنسجة بتبقى ماكروفاج."
 },
 {
  "id": "rbcs-and-platelets",
  "name": "RBCs and platelets",
  "options": [
   "Lymphocytes",
   "Monocytes",
   "Neutrophils",
   "RBCs and platelets"
  ],
  "answer": 3,
  "terms": [
   [
    "RBCs",
    "كريات الدم الحمراء"
   ],
   [
    "platelets",
    "الصفائح الدموية"
   ],
   [
    "no nucleus",
    "بدون نواة"
   ],
   [
    "hemoglobin",
    "الهيموجلوبين"
   ],
   [
    "clotting",
    "التجلط"
   ]
  ],
  "explain": "كريات حمراء دايرية من غير نواة، بينهم نقط صغيرة بنفسجية هي الصفائح. لو شفت نقط صغيرة بين الكريات الحمراء يبقى الجواب الصفائح."
 },
 {
  "id": "aorta",
  "name": "Aorta",
  "options": [
   "Aorta",
   "Medium sized artery and vein",
   "Basilar artery",
   "Coronary artery"
  ],
  "answer": 0,
  "terms": [
   [
    "aorta",
    "الأورطى"
   ],
   [
    "elastic artery",
    "شريان مطاطي"
   ],
   [
    "tunica media",
    "الطبقة الوسطى"
   ],
   [
    "elastic lamellae",
    "صفائح مطاطية"
   ]
  ],
  "explain": "أكبر شريان في الجسم، حيطة سميكة جداً فيها صفائح مطاطية كتير في الطبقة الوسطى. الشكل في المقطع بيبان زي جدار سميك من غير خلايا عضلية واضحة زي الشرايين الوسطى."
 },
 {
  "id": "medium-sized-artery-and-vein",
  "name": "Medium sized artery and vein",
  "options": [
   "Aorta",
   "Medium sized artery and vein",
   "Basilar artery",
   "Coronary artery"
  ],
  "answer": 1,
  "terms": [
   [
    "medium sized artery",
    "شريان متوسط الحجم"
   ],
   [
    "vein",
    "وريد"
   ],
   [
    "tunica media",
    "الطبقة الوسطى"
   ],
   [
    "smooth muscle",
    "عضلات ملساء"
   ],
   [
    "lumen",
    "التجويف"
   ]
  ],
  "explain": "شريان جنبه وريد: الشريان جداره أسمك وتجويفه أصغر ومبطن، والوريد تجويفه واسع وجداره أرق. الاتنين مع بعض في صورة واحدة هي العلامة."
 },
 {
  "id": "basilar-artery",
  "name": "Basilar artery",
  "options": [
   "Coronary artery",
   "Aorta",
   "Basilar artery",
   "Medium sized artery and vein"
  ],
  "answer": 2,
  "terms": [
   [
    "basilar artery",
    "الشريان القاعدي"
   ],
   [
    "muscular artery",
    "شريان عضلي"
   ],
   [
    "internal elastic lamina",
    "الصفيحة المطاطية الداخلية"
   ],
   [
    "endothelium",
    "الظهارة البطانية"
   ]
  ],
  "explain": "شريان عضلي جداره فيه عضلات ملساء كتير وصفيحة مطاطية داخلية مموجة. تجويفه مستدير ومحافظ على شكله لأنه شريان عضلي."
 },
 {
  "id": "coronary-artery",
  "name": "Coronary artery",
  "options": [
   "Basilar artery",
   "Aorta",
   "Medium sized artery and vein",
   "Coronary artery"
  ],
  "answer": 3,
  "terms": [
   [
    "coronary artery",
    "الشريان التاجي"
   ],
   [
    "muscular artery",
    "شريان عضلي"
   ],
   [
    "tunica intima",
    "الطبقة الداخلية"
   ],
   [
    "adventitia",
    "الطبقة الخارجية"
   ]
  ],
  "explain": "شريان عضلي بمقطع مستدير، جدار سميك وعضلات ملساء، محاط بنسيج ضام. نفس عائلة الشرايين العضلية، ومحدد هنا باسمه في الديك."
 },
 {
  "id": "continuous-capillaries",
  "name": "Continuous capillaries",
  "options": [
   "Continuous capillaries",
   "Fenestrated capillaries",
   "Coronary artery",
   "Medium sized artery and vein"
  ],
  "answer": 0,
  "terms": [
   [
    "continuous capillaries",
    "الشعيرات المستمرة"
   ],
   [
    "endothelial cells",
    "الخلايا البطانية"
   ],
   [
    "basement membrane",
    "الغشاء القاعدي"
   ],
   [
    "no fenestrae",
    "بدون ثقوب"
   ]
  ],
  "explain": "شعيرة جدارها عبارة عن خلية بطانية واحدة متصلة من غير أي ثقوب، وحوالينها غشاء قاعدي. بتوجد في العضلات والجهاز العصبي."
 },
 {
  "id": "fenestrated-capillaries",
  "name": "Fenestrated capillaries",
  "options": [
   "Continuous capillaries",
   "Fenestrated capillaries",
   "Basilar artery",
   "Coronary artery"
  ],
  "answer": 1,
  "terms": [
   [
    "fenestrated capillaries",
    "الشعيرات المثقبة"
   ],
   [
    "fenestrae",
    "الثقوب"
   ],
   [
    "endothelium",
    "الظهارة البطانية"
   ],
   [
    "kidney",
    "الكلى"
   ]
  ],
  "explain": "نفس الشعيرة بس جدار الخلية البطانية فيه ثقوب (fenestrae) مسدودة بأغشية رفيعة. موجودة في الكلى والأمعاء والغدد."
 },
 {
  "id": "hyaline-cartilage",
  "name": "Hyaline cartilage",
  "options": [
   "Yellow elastic cartilage",
   "White fibrocartilage",
   "Hyaline cartilage",
   "Compact bone"
  ],
  "answer": 2,
  "terms": [
   [
    "hyaline cartilage",
    "الغضروف الزجاجي"
   ],
   [
    "chondrocytes",
    "الخلايا الغضروفية"
   ],
   [
    "lacunae",
    "الجيوب"
   ],
   [
    "perichondrium",
    "الغشاء الغضروفي"
   ],
   [
    "matrix",
    "المادة الأساسية"
   ]
  ],
  "explain": "مادة أساسية زجاجية متماثلة، والخلايا في جيوب (lacunae) غالباً في أزواج، ومفيش ألياف واضحة جواها. أنضف غضروف في التلاتة."
 },
 {
  "id": "yellow-elastic-cartilage",
  "name": "Yellow elastic cartilage",
  "options": [
   "Hyaline cartilage",
   "White fibrocartilage",
   "Yellow elastic connective tissue (Van Gieson stain)",
   "Yellow elastic cartilage"
  ],
  "answer": 3,
  "terms": [
   [
    "yellow elastic cartilage",
    "الغضروف المطاطي الأصفر"
   ],
   [
    "elastic fibers",
    "ألياف مطاطية"
   ],
   [
    "perichondrium",
    "الغشاء الغضروفي"
   ],
   [
    "epiglottis",
    "لسان المزمار"
   ]
  ],
  "explain": "المادة الأساسية مليانة ألياف مطاطية متشابكة، والخلايا في جيوب. موجود في صيوان الأذن ولسان المزمار، وأليافه المطاطية هي اللي تميزه."
 },
 {
  "id": "white-fibrocartilage",
  "name": "White fibrocartilage",
  "options": [
   "White fibrocartilage",
   "Hyaline cartilage",
   "Yellow elastic cartilage",
   "Compact bone"
  ],
  "answer": 0,
  "terms": [
   [
    "white fibrocartilage",
    "الغضروف الليفي"
   ],
   [
    "collagen bundles",
    "حزم كولاجينية"
   ],
   [
    "no perichondrium",
    "بدون غشاء غضروفي"
   ],
   [
    "intervertebral disc",
    "الغضروف بين الفقرات"
   ]
  ],
  "explain": "حزم كولاجين سميكة متوازية أو متشابكة بين الخلايا، ومفيش غشاء غضروفي حواليه. موجود في الأقراص بين الفقرات والارتفاق العاني."
 },
 {
  "id": "compact-bone",
  "name": "Compact bone",
  "options": [
   "Cancellous bone (spongy bone)",
   "Compact bone",
   "Hyaline cartilage",
   "White fibrocartilage"
  ],
  "answer": 1,
  "terms": [
   [
    "compact bone",
    "العظم الكثيف"
   ],
   [
    "osteon",
    "الوحدة العظمية"
   ],
   [
    "Haversian canal",
    "قناة هافرس"
   ],
   [
    "lamellae",
    "الصفائح"
   ],
   [
    "osteocytes",
    "الخلايا العظمية"
   ]
  ],
  "explain": "صفائح عظمية متراكبة في دواير حوالين قناة مركزية (Haversian canal)، والخلايا في جيوب بين الصفائح. الشكل ده اسمه osteon وهو علامة العظم الكثيف."
 },
 {
  "id": "cancellous-bone-spongy-bone",
  "name": "Cancellous bone (spongy bone)",
  "options": [
   "Compact bone",
   "White fibrocartilage",
   "Cancellous bone (spongy bone)",
   "Hyaline cartilage"
  ],
  "answer": 2,
  "terms": [
   [
    "cancellous bone",
    "العظم الإسفنجي"
   ],
   [
    "trabeculae",
    "الحواجز العظمية"
   ],
   [
    "bone marrow",
    "نخاع العظم"
   ],
   [
    "spaces",
    "الفراغات"
   ]
  ],
  "explain": "حواجز عظمية رفيعة متشابكة بينها فراغات فيها نخاع العظم، زي الشبكة. مفيش osteons منتظمة زي العظم الكثيف."
 }
];

  var KEY = 'histology-mcq-v1';
  var INTRO_KEY = 'histology-mcq-intro-v1';
  var state = { cur: 0, answers: {} };

  var el = {
    counter: document.getElementById('counter'),
    answered: document.getElementById('answeredCount'),
    progress: document.getElementById('progressFill'),
    image: document.getElementById('qImage'),
    options: document.getElementById('options'),
    feedback: document.getElementById('feedback'),
    study: document.getElementById('studyBlock'),
    terms: document.getElementById('termsList'),
    explain: document.getElementById('explainText'),
    prev: document.getElementById('prevBtn'),
    next: document.getElementById('nextBtn'),
    tabQuiz: document.getElementById('tabQuiz'),
    tabMistakes: document.getElementById('tabMistakes'),
    badge: document.getElementById('mistakeBadge'),
    quizView: document.getElementById('quizView'),
    mistakesView: document.getElementById('mistakesView'),
    mistakesList: document.getElementById('mistakesList'),
    mistakesSummary: document.getElementById('mistakesSummary'),
    clearBtn: document.getElementById('clearBtn'),
    modal: document.getElementById('clearModal'),
    cancelClear: document.getElementById('cancelClear'),
    confirmClear: document.getElementById('confirmClear'),
    toast: document.getElementById('toast'),
    navbar: document.getElementById('navbar'),
    intro: document.getElementById('introModal'),
    introOk: document.getElementById('introOk'),
    introBtn: document.getElementById('introBtn'),
    about: document.getElementById('aboutModal'),
    aboutClose: document.getElementById('aboutClose'),
    aboutShowIntro: document.getElementById('aboutShowIntro')
  };

  function clamp(n, lo, hi) { return Math.min(Math.max(n, lo), hi); }

  function load() {
    var raw;
    try { raw = localStorage.getItem(KEY); } catch (e) { return; }
    if (!raw) return;
    var parsed;
    try { parsed = JSON.parse(raw); } catch (e) { return; }
    if (!parsed || typeof parsed !== 'object') return;
    if (parsed.answers && typeof parsed.answers === 'object') {
      Object.keys(parsed.answers).forEach(function (id) {
        var a = parsed.answers[id];
        if (a && typeof a.chosen === 'number') state.answers[id] = { chosen: a.chosen };
      });
    }
    if (typeof parsed.cur === 'number' && isFinite(parsed.cur)) {
      state.cur = clamp(Math.floor(parsed.cur), 0, QUESTIONS.length - 1);
    }
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, cur: state.cur, answers: state.answers }));
    } catch (e) { /* storage blocked: app still works for this session */ }
  }

  function answeredCount() { return Object.keys(state.answers).length; }

  function wrongList() {
    var out = [];
    QUESTIONS.forEach(function (q, idx) {
      var a = state.answers[q.id];
      if (a && a.chosen !== q.answer) out.push({ q: q, idx: idx, chosen: a.chosen });
    });
    return out;
  }

  function updateBadge() {
    var n = wrongList().length;
    el.badge.textContent = String(n);
    el.badge.style.display = n ? '' : 'none';
  }

  function renderStudy(q, a) {
    if (a === undefined || a === null) {
      el.study.hidden = true;
      el.terms.innerHTML = '';
      el.explain.textContent = '';
      return;
    }
    el.terms.innerHTML = '';
    (q.terms || []).forEach(function (pair) {
      var li = document.createElement('li');
      var en = document.createElement('span');
      en.className = 'term-en';
      en.dir = 'ltr';
      en.textContent = pair[0];
      var eq = document.createElement('span');
      eq.className = 'term-eq';
      eq.textContent = '=';
      var ar = document.createElement('span');
      ar.className = 'term-ar';
      ar.textContent = pair[1];
      li.appendChild(en);
      li.appendChild(eq);
      li.appendChild(ar);
      el.terms.appendChild(li);
    });
    el.explain.textContent = q.explain || '';
    el.study.hidden = !(q.terms && q.terms.length) && !q.explain;
  }

  function renderQuiz() {
    var q = QUESTIONS[state.cur];
    var a = state.answers[q.id];

    el.image.src = q.id + '.jpg';
    el.image.alt = 'صورة مجهرية — سؤال ' + (state.cur + 1);
    el.counter.textContent = 'السؤال ' + (state.cur + 1) + ' من ' + QUESTIONS.length;
    el.answered.textContent = answeredCount() + ' مُجاب';
    el.progress.style.width = (((state.cur + 1) / QUESTIONS.length) * 100) + '%';

    el.options.innerHTML = '';
    q.options.forEach(function (text, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'opt';
      b.textContent = text;
      if (a) {
        b.disabled = true;
        if (i === q.answer) b.classList.add('correct');
        if (i === a.chosen && a.chosen !== q.answer) b.classList.add('wrong');
      } else {
        b.addEventListener('click', function () { choose(i); });
      }
      el.options.appendChild(b);
    });

    if (!a) {
      el.feedback.textContent = 'اختر الإجابة الصحيحة';
      el.feedback.className = 'feedback muted';
    } else if (a.chosen === q.answer) {
      el.feedback.textContent = 'إجابة صحيحة ✓';
      el.feedback.className = 'feedback ok';
    } else {
      el.feedback.textContent = 'إجابة خاطئة — الإجابة الصحيحة: \u200E' + q.options[q.answer] + '\u200E';
      el.feedback.className = 'feedback no';
    }

    renderStudy(q, a);

    el.prev.disabled = state.cur === 0;
    el.next.disabled = state.cur === QUESTIONS.length - 1;
    el.next.textContent = state.cur === QUESTIONS.length - 1 ? 'آخر سؤال' : 'التالي';

    var nx = QUESTIONS[state.cur + 1];
    if (nx) { var im = new Image(); im.src = nx.id + '.jpg'; }

    updateBadge();
  }

  function renderMistakes() {
    var list = wrongList();
    el.mistakesList.innerHTML = '';
    el.mistakesSummary.textContent = list.length
      ? 'أخطأت في ' + list.length + ' من ' + QUESTIONS.length + ' سؤال'
      : 'لا توجد أخطاء حتى الآن';

    if (!list.length) {
      var p = document.createElement('p');
      p.className = 'empty';
      p.textContent = 'أكمل الأسئلة، وسيظهر هنا كل سؤال أخطأت فيه مع الصورة والإجابة الصحيحة.';
      el.mistakesList.appendChild(p);
      return;
    }

    list.forEach(function (item) {
      var card = document.createElement('div');
      card.className = 'm-card';

      var img = document.createElement('img');
      img.src = item.q.id + '.jpg';
      img.alt = 'صورة السؤال ' + (item.idx + 1);
      img.loading = 'lazy';

      var body = document.createElement('div');
      body.className = 'm-body';

      var t = document.createElement('div');
      t.className = 'm-title';
      t.textContent = 'السؤال ' + (item.idx + 1);

      var c = document.createElement('div');
      c.className = 'm-chosen';
      c.textContent = 'اخترت: ' + item.q.options[item.chosen];

      var r = document.createElement('div');
      r.className = 'm-right';
      r.textContent = 'الصحيح: ' + item.q.options[item.q.answer];

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'm-jump';
      btn.textContent = 'اذهب إلى السؤال';
      btn.addEventListener('click', function () {
        showView('quiz');
        goTo(item.idx);
      });

      body.appendChild(t);
      body.appendChild(c);
      body.appendChild(r);
      if (item.q.terms && item.q.terms.length) {
        var mt = document.createElement('div');
        mt.className = 'm-terms';
        mt.textContent = item.q.terms.map(function (p) { return p[0] + ' = ' + p[1]; }).join(' · ');
        body.appendChild(mt);
      }
      if (item.q.explain) {
        var ex = document.createElement('div');
        ex.className = 'm-explain';
        ex.textContent = item.q.explain;
        body.appendChild(ex);
      }
      body.appendChild(btn);
      card.appendChild(img);
      card.appendChild(body);
      el.mistakesList.appendChild(card);
    });
  }

  function choose(i) {
    var q = QUESTIONS[state.cur];
    if (state.answers[q.id]) return;
    state.answers[q.id] = { chosen: i };
    save();
    renderQuiz();
    if (i !== q.answer) updateBadge();
  }

  function goTo(i) {
    state.cur = clamp(i, 0, QUESTIONS.length - 1);
    save();
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function showView(name) {
    var isQuiz = name === 'quiz';
    el.quizView.hidden = !isQuiz;
    el.mistakesView.hidden = isQuiz;
    el.navbar.style.display = isQuiz ? '' : 'none';
    el.tabQuiz.classList.toggle('is-active', isQuiz);
    el.tabMistakes.classList.toggle('is-active', !isQuiz);
    if (!isQuiz) { renderMistakes(); window.scrollTo(0, 0); }
    if (isQuiz) renderQuiz();
  }

  var toastTimer = null;
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.hidden = true; }, 2200);
  }

  function lockScroll(on) {
    document.body.classList.toggle('is-locked', on);
  }

  function openModal() { el.modal.hidden = false; lockScroll(true); }
  function closeModal() { el.modal.hidden = true; lockScroll(false); }

  function introSeen() {
    try { return localStorage.getItem(INTRO_KEY) === '1'; } catch (e) { return false; }
  }

  function openIntro() {
    el.intro.hidden = false;
    lockScroll(true);
    if (el.introOk && el.introOk.focus) el.introOk.focus();
  }

  function closeIntro() {
    el.intro.hidden = true;
    lockScroll(false);
    try { localStorage.setItem(INTRO_KEY, '1'); } catch (e) {}
  }

  function openAbout() { el.about.hidden = false; lockScroll(true); }
  function closeAbout() { el.about.hidden = true; lockScroll(false); }

  function clearAll() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    state = { cur: 0, answers: {} };
    closeModal();
    renderQuiz();
    renderMistakes();
    toast('تم مسح كل البيانات');
  }

  el.prev.addEventListener('click', function () { goTo(state.cur - 1); });
  el.next.addEventListener('click', function () { goTo(state.cur + 1); });
  el.tabQuiz.addEventListener('click', function () { showView('quiz'); });
  el.tabMistakes.addEventListener('click', function () { showView('mistakes'); });
  el.clearBtn.addEventListener('click', openModal);
  el.cancelClear.addEventListener('click', closeModal);
  el.confirmClear.addEventListener('click', clearAll);
  el.modal.addEventListener('click', function (e) { if (e.target === el.modal) closeModal(); });
  el.introOk.addEventListener('click', closeIntro);
  el.introBtn.addEventListener('click', openAbout);
  el.aboutClose.addEventListener('click', closeAbout);
  el.aboutShowIntro.addEventListener('click', function () { closeAbout(); openIntro(); });
  el.about.addEventListener('click', function (e) { if (e.target === el.about) closeAbout(); });
  el.intro.addEventListener('click', function (e) {
    if (e.target === el.intro) closeIntro();
  });

  document.addEventListener('keydown', function (e) {
    if (!el.intro.hidden) {
      if (e.key === 'Escape') closeIntro();
      return;
    }
    if (!el.about.hidden) {
      if (e.key === 'Escape') closeAbout();
      return;
    }
    if (e.key === 'Escape') closeModal();
    if (el.modal.hidden && el.mistakesView.hidden) {
      if (e.key === 'ArrowLeft') goTo(state.cur + 1);
      if (e.key === 'ArrowRight') goTo(state.cur - 1);
    }
  });

  load();
  renderQuiz();
  renderMistakes();
  if (!introSeen()) openIntro();
})();
