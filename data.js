/* =========================================================
   ATHAR — Demo data
   All listings and hosts below are FICTIONAL demonstration
   content for a university MVP (KFUPM BUS200).
   Edit this file to change experiences, prices and images.
   ========================================================= */

window.ATHAR_DATA = {
  cities: {
    alula:   { en: "AlUla",    ar: "العُلا" },
    diriyah: { en: "Diriyah",  ar: "الدرعية" },
    jeddah:  { en: "Jeddah",   ar: "جدة" },
    alahsa:  { en: "Al-Ahsa",  ar: "الأحساء" },
    abha:    { en: "Abha",     ar: "أبها" }
  },

  categories: {
    crafts:   { en: "Handicrafts",            ar: "الحرف اليدوية",           icon: "craft" },
    food:     { en: "Saudi Cooking & Coffee", ar: "الطبخ والقهوة السعودية", icon: "coffee" },
    heritage: { en: "Heritage Walks",         ar: "الجولات التراثية",        icon: "walk" }
  },

  /* days: weekdays the experience runs (0 = Sunday … 6 = Saturday)
     times: 24h start times. Demo dates are generated from today. */
  experiences: [
    {
      id: "sadu-weaving-alula",
      category: "crafts",
      city: "alula",
      price: 95,
      duration: 3,
      groupMax: 8,
      days: [4, 5, 6],
      times: ["10:00", "16:00"],
      image: "assets/images/sadu-weaving.svg",
      title: { en: "Al-Sadu Weaving Workshop", ar: "ورشة نسيج السدو" },
      location: {
        en: "A shaded artisan courtyard near AlUla Old Town",
        ar: "فناء حِرَفي مظلّل بالقرب من البلدة القديمة في العُلا"
      },
      summary: {
        en: "Learn the Bedouin art of Al-Sadu and weave your own patterned band to take home.",
        ar: "تعرّف على فن السدو البدوي وانسج شريطك المزخرف لتأخذه معك."
      },
      description: {
        en: "Al-Sadu is the traditional weaving of Bedouin women in the Arabian Peninsula, known for its bold geometric bands in red, black and natural wool. In this hands-on session your host explains the meaning behind common motifs, demonstrates spinning and the ground loom, then guides you as you weave a small band of your own.",
        ar: "السدو هو فن النسيج التقليدي لدى النساء البدويات في الجزيرة العربية، ويتميّز بأشرطته الهندسية الجريئة بالأحمر والأسود ولون الصوف الطبيعي. في هذه الجلسة العملية تشرح المضيفة معاني الزخارف الشائعة، وتعرض الغزل والنول الأرضي، ثم ترشدك لنسج شريط صغير خاص بك."
      },
      learn: {
        en: ["The history and symbolism of Al-Sadu motifs", "How wool is spun and prepared", "Basic ground-loom weaving technique"],
        ar: ["تاريخ زخارف السدو ورموزها", "طريقة غزل الصوف وتجهيزه", "أساسيات النسج على النول الأرضي"]
      },
      included: {
        en: ["All weaving materials", "Your finished woven band", "Saudi coffee and dates"],
        ar: ["جميع أدوات النسيج", "الشريط المنسوج الخاص بك", "قهوة سعودية وتمر"]
      },
      host: {
        name: { en: "Umm Saad", ar: "أم سعد" },
        role: { en: "Al-Sadu weaver", ar: "نسّاجة سدو" },
        bio: {
          en: "An illustrative host profile: a weaver who learned Al-Sadu from her mother and enjoys teaching beginners.",
          ar: "ملف مضيفة توضيحي: نسّاجة تعلّمت السدو من والدتها وتستمتع بتعليم المبتدئين."
        }
      },
      language: { en: "Arabic, with English support", ar: "العربية مع دعم بالإنجليزية" }
    },
    {
      id: "saudi-cooking-diriyah",
      category: "food",
      city: "diriyah",
      price: 120,
      duration: 3.5,
      groupMax: 10,
      days: [3, 4, 5, 6],
      times: ["12:00", "18:00"],
      image: "assets/images/saudi-cooking.svg",
      title: { en: "Traditional Saudi Cooking Experience", ar: "تجربة الطبخ السعودي التقليدي" },
      location: {
        en: "A home kitchen in a heritage-style house near At-Turaif, Diriyah",
        ar: "مطبخ منزلي في بيت بطراز تراثي بالقرب من حي الطريف في الدرعية"
      },
      summary: {
        en: "Cook kabsa and jareesh with a home chef, then share the meal you made together.",
        ar: "اطبخ الكبسة والجريش مع طاهية منزلية، ثم شارك الوجبة التي أعددتموها معاً."
      },
      description: {
        en: "Step into a Najdi-style home kitchen and prepare classic dishes from central Saudi Arabia. Your host walks you through blending the spice mix, cooking chicken kabsa and a pot of jareesh, and serving everything the traditional way. The session ends with a shared meal. The higher price reflects a full meal and fresh ingredients.",
        ar: "ادخل مطبخاً منزلياً على الطراز النجدي وحضّر أطباقاً كلاسيكية من وسط المملكة. ترشدك المضيفة إلى خلط البهارات وطبخ كبسة الدجاج وقِدر الجريش وتقديمها بالطريقة التقليدية. تنتهي الجلسة بوجبة مشتركة. يعكس السعر الأعلى وجبة كاملة ومكونات طازجة."
      },
      learn: {
        en: ["Blending a traditional kabsa spice mix", "Cooking kabsa and jareesh step by step", "Saudi hospitality and serving customs"],
        ar: ["خلط بهارات الكبسة التقليدية", "طبخ الكبسة والجريش خطوة بخطوة", "عادات الضيافة والتقديم السعودية"]
      },
      included: {
        en: ["All ingredients", "Full shared meal", "Printed recipe card"],
        ar: ["جميع المكونات", "وجبة كاملة مشتركة", "بطاقة وصفات مطبوعة"]
      },
      host: {
        name: { en: "Noura", ar: "نورة" },
        role: { en: "Home chef", ar: "طاهية منزلية" },
        bio: {
          en: "An illustrative host profile: a home chef who cooks family recipes for large gatherings.",
          ar: "ملف مضيفة توضيحي: طاهية منزلية تطبخ وصفات العائلة للتجمعات الكبيرة."
        }
      },
      language: { en: "Arabic and English", ar: "العربية والإنجليزية" }
    },
    {
      id: "albalad-walk-jeddah",
      category: "heritage",
      city: "jeddah",
      price: 60,
      duration: 2,
      groupMax: 12,
      days: [0, 2, 4, 5, 6],
      times: ["08:30", "17:00"],
      image: "assets/images/albalad-walk.svg",
      title: { en: "Historic Al-Balad Heritage Walk", ar: "جولة البلد التاريخية" },
      location: {
        en: "Starts at the edge of Historic Jeddah (Al-Balad)",
        ar: "تبدأ عند أطراف جدة التاريخية (البلد)"
      },
      summary: {
        en: "Walk the coral-stone lanes of Al-Balad and hear the stories behind its rawasheen balconies.",
        ar: "تجوّل في أزقّة البلد المبنية من الحجر المرجاني واستمع لقصص رواشينها الخشبية."
      },
      description: {
        en: "Explore the old heart of Jeddah on foot. Your guide explains how merchants and pilgrims shaped the district, how coral-stone houses kept cool in the humid climate, and what the carved wooden rawasheen reveal about family life. The route ends at a traditional souq.",
        ar: "استكشف قلب جدة القديم سيراً على الأقدام. يشرح المرشد كيف شكّل التجّار والحجّاج هذا الحي، وكيف حافظت البيوت المرجانية على برودتها في المناخ الرطب، وما تكشفه الرواشين المنقوشة عن حياة الأسر. تنتهي الجولة في سوق تقليدي."
      },
      learn: {
        en: ["The trading history of Historic Jeddah", "How coral-stone architecture works", "Stories behind the rawasheen balconies"],
        ar: ["تاريخ التجارة في جدة التاريخية", "كيف تعمل العمارة بالحجر المرجاني", "قصص الرواشين الخشبية"]
      },
      included: {
        en: ["Guided walk", "Bottled water", "Sobia tasting at the souq"],
        ar: ["جولة بصحبة مرشد", "مياه معبأة", "تذوّق السوبيا في السوق"]
      },
      host: {
        name: { en: "Abdulrahman", ar: "عبدالرحمن" },
        role: { en: "Heritage guide", ar: "مرشد تراثي" },
        bio: {
          en: "An illustrative host profile: a guide who grew up near Al-Balad and loves its architecture.",
          ar: "ملف مضيف توضيحي: مرشد نشأ بالقرب من البلد ويعشق عمارتها."
        }
      },
      language: { en: "Arabic and English", ar: "العربية والإنجليزية" }
    },
    {
      id: "saudi-coffee-alahsa",
      category: "food",
      city: "alahsa",
      price: 55,
      duration: 2,
      groupMax: 10,
      days: [0, 1, 3, 4, 5, 6],
      times: ["09:00", "16:30"],
      image: "assets/images/saudi-coffee.svg",
      title: { en: "Saudi Coffee Preparation Workshop", ar: "ورشة تحضير القهوة السعودية" },
      location: {
        en: "A family farm majlis among the palm groves of Al-Ahsa",
        ar: "مجلس مزرعة عائلية بين نخيل الأحساء"
      },
      summary: {
        en: "Roast, grind and brew Saudi coffee in a dallah, and learn the etiquette of serving it.",
        ar: "حمّص واطحن وحضّر القهوة السعودية في الدلّة، وتعلّم آداب تقديمها."
      },
      description: {
        en: "Saudi coffee is at the centre of hospitality. In this relaxed workshop you roast green beans, grind them with cardamom and saffron, brew in a traditional dallah, and practise pouring and serving. Pair your coffee with Al-Ahsa dates from the surrounding oasis.",
        ar: "القهوة السعودية في قلب الضيافة. في هذه الورشة الهادئة تحمّص الحبوب الخضراء وتطحنها مع الهيل والزعفران وتحضّرها في الدلّة التقليدية، وتتدرّب على الصبّ والتقديم. استمتع بقهوتك مع تمور الأحساء من الواحة المحيطة."
      },
      learn: {
        en: ["Roasting levels and spice blends", "Brewing with a dallah", "Serving etiquette with the finjan"],
        ar: ["درجات التحميص وخلطات البهار", "التحضير بالدلّة", "آداب التقديم بالفنجان"]
      },
      included: {
        en: ["Coffee beans and spices", "Al-Ahsa date tasting", "Small bag of your own blend"],
        ar: ["حبوب القهوة والبهارات", "تذوّق تمور الأحساء", "كيس صغير من خلطتك الخاصة"]
      },
      host: {
        name: { en: "Abu Fahad", ar: "أبو فهد" },
        role: { en: "Coffee host", ar: "مضيف قهوة" },
        bio: {
          en: "An illustrative host profile: a farm owner who welcomes guests with coffee every morning.",
          ar: "ملف مضيف توضيحي: صاحب مزرعة يستقبل ضيوفه بالقهوة كل صباح."
        }
      },
      language: { en: "Arabic, with English support", ar: "العربية مع دعم بالإنجليزية" }
    },
    {
      id: "pottery-alula",
      category: "crafts",
      city: "alula",
      price: 85,
      duration: 2.5,
      groupMax: 6,
      days: [1, 3, 5, 6],
      times: ["10:30", "15:30"],
      image: "assets/images/pottery.svg",
      title: { en: "Traditional Pottery Workshop", ar: "ورشة الفخار التقليدي" },
      location: {
        en: "An open-air studio overlooking the sandstone cliffs of AlUla",
        ar: "مرسم مفتوح يطل على جبال العُلا الرملية"
      },
      summary: {
        en: "Shape a clay vessel by hand and on the wheel, inspired by regional pottery forms.",
        ar: "شكّل إناءً من الطين باليد وعلى الدولاب، مستوحى من أشكال الفخار المحلية."
      },
      description: {
        en: "Work with local clay in a calm outdoor studio. Your host introduces traditional vessel shapes used for water and food storage, then guides you through hand-building and a first try on the potter's wheel. Pieces are dried and can be collected later or shipped in a full service (planned feature).",
        ar: "اعمل بالطين المحلي في مرسم خارجي هادئ. يعرّفك المضيف بأشكال الأواني التقليدية لحفظ الماء والطعام، ثم يرشدك للتشكيل اليدوي وتجربتك الأولى على دولاب الفخّار. تُجفَّف القطع ويمكن استلامها لاحقاً أو شحنها في الخدمة الكاملة (ميزة مخطّطة)."
      },
      learn: {
        en: ["Preparing and centring clay", "Hand-building and wheel basics", "Traditional vessel shapes and their uses"],
        ar: ["تجهيز الطين وتوسيطه", "أساسيات التشكيل اليدوي والدولاب", "أشكال الأواني التقليدية واستخداماتها"]
      },
      included: {
        en: ["Clay, tools and apron", "Your finished piece", "Refreshments"],
        ar: ["الطين والأدوات والمريلة", "قطعتك النهائية", "مشروبات خفيفة"]
      },
      host: {
        name: { en: "Faisal", ar: "فيصل" },
        role: { en: "Ceramic artisan", ar: "حِرَفي فخّار" },
        bio: {
          en: "An illustrative host profile: a potter inspired by the shapes of everyday regional vessels.",
          ar: "ملف مضيف توضيحي: خزّاف مستلهم من أشكال الأواني اليومية في المنطقة."
        }
      },
      language: { en: "Arabic and English", ar: "العربية والإنجليزية" }
    },
    {
      id: "calligraphy-diriyah",
      category: "crafts",
      city: "diriyah",
      price: 75,
      duration: 2,
      groupMax: 8,
      days: [0, 2, 4, 6],
      times: ["11:00", "17:30"],
      image: "assets/images/calligraphy.svg",
      title: { en: "Arabic Calligraphy Experience", ar: "تجربة الخط العربي" },
      location: {
        en: "A quiet studio space in Diriyah",
        ar: "مساحة مرسم هادئة في الدرعية"
      },
      summary: {
        en: "Write your name in Arabic with a reed pen and learn the basics of Naskh and Diwani.",
        ar: "اكتب اسمك بالعربية بقلم القصب وتعلّم أساسيات خطّي النسخ والديواني."
      },
      description: {
        en: "Discover the art of Arabic letters. Your host introduces the main calligraphy scripts, shows how to cut and hold a qalam (reed pen), and helps you practise letter forms before composing your name or a short word on quality paper to take home.",
        ar: "اكتشف فن الحرف العربي. يعرّفك المضيف بأبرز أنواع الخطوط، ويُريك كيف تبري القلم وتمسكه، ويساعدك على التدرّب على أشكال الحروف قبل كتابة اسمك أو كلمة قصيرة على ورق فاخر تأخذه معك."
      },
      learn: {
        en: ["Overview of Naskh, Thuluth and Diwani", "Holding and using a reed pen", "Composing your name in Arabic"],
        ar: ["لمحة عن النسخ والثلث والديواني", "مسك قلم القصب واستخدامه", "كتابة اسمك بالعربية"]
      },
      included: {
        en: ["Reed pens, ink and paper", "Your framed-ready artwork", "Arabic tea"],
        ar: ["أقلام القصب والحبر والورق", "لوحتك الجاهزة للتأطير", "شاي عربي"]
      },
      host: {
        name: { en: "Reem", ar: "ريم" },
        role: { en: "Calligraphy instructor", ar: "معلّمة خط" },
        bio: {
          en: "An illustrative host profile: a calligrapher who teaches beginners of all ages.",
          ar: "ملف مضيفة توضيحي: خطّاطة تعلّم المبتدئين من جميع الأعمار."
        }
      },
      language: { en: "Arabic and English", ar: "العربية والإنجليزية" }
    },
    {
      id: "asiri-crafts-abha",
      category: "crafts",
      city: "abha",
      price: 90,
      duration: 3,
      groupMax: 8,
      days: [3, 4, 5, 6],
      times: ["10:00", "15:00"],
      image: "assets/images/asiri-crafts.svg",
      title: { en: "Asiri Cultural Crafts Workshop", ar: "ورشة الحرف العسيرية" },
      location: {
        en: "A mountain-village home in the Abha highlands",
        ar: "بيت في قرية جبلية بمرتفعات أبها"
      },
      summary: {
        en: "Paint bold Al-Qatt Al-Asiri patterns and learn the story of this women-led art form.",
        ar: "ارسم زخارف القط العسيري الجريئة وتعرّف على قصة هذا الفن الذي تقوده النساء."
      },
      description: {
        en: "Al-Qatt Al-Asiri is the colourful geometric wall decoration traditionally painted by women in the Asir region. Your host explains the patterns, colours and their place in Asiri homes, then guides you as you paint your own panel using bold triangles, lines and dots.",
        ar: "القط العسيري هو زخرفة جدارية هندسية ملوّنة ترسمها النساء تقليدياً في منطقة عسير. تشرح المضيفة الزخارف والألوان ومكانتها في البيوت العسيرية، ثم ترشدك لرسم لوحتك الخاصة بالمثلثات والخطوط والنقاط."
      },
      learn: {
        en: ["The meaning of Al-Qatt patterns", "Mixing a traditional colour palette", "Painting a decorative panel"],
        ar: ["معاني زخارف القط العسيري", "خلط لوحة الألوان التقليدية", "رسم لوحة زخرفية"]
      },
      included: {
        en: ["Paints, brushes and panel", "Your finished artwork", "Local honey and bread tasting"],
        ar: ["الألوان والفُرش واللوحة", "عملك الفني النهائي", "تذوّق العسل والخبز المحلي"]
      },
      host: {
        name: { en: "Fatimah", ar: "فاطمة" },
        role: { en: "Al-Qatt artist", ar: "فنانة قط عسيري" },
        bio: {
          en: "An illustrative host profile: an artist who decorates homes in her village.",
          ar: "ملف مضيفة توضيحي: فنانة تزيّن البيوت في قريتها."
        }
      },
      language: { en: "Arabic", ar: "العربية" }
    },
    {
      id: "embroidery-jeddah",
      category: "crafts",
      city: "jeddah",
      price: 80,
      duration: 2.5,
      groupMax: 8,
      days: [0, 1, 2, 3, 4],
      times: ["16:00", "19:00"],
      image: "assets/images/embroidery.svg",
      title: { en: "Traditional Saudi Embroidery Workshop", ar: "ورشة التطريز السعودي التقليدي" },
      location: {
        en: "A craft studio close to Historic Jeddah",
        ar: "مرسم حِرَفي قريب من جدة التاريخية"
      },
      summary: {
        en: "Learn classic stitches used on regional dresses and embroider a small keepsake.",
        ar: "تعلّم الغرز الكلاسيكية المستخدمة في الأزياء المحلية وطرّز تذكاراً صغيراً."
      },
      description: {
        en: "Traditional dresses across Saudi Arabia are decorated with distinctive embroidery. In this workshop your host shows examples of regional styles, teaches core stitches such as cross-stitch and chain stitch, and helps you embroider a small coaster-sized design.",
        ar: "تتزيّن الأزياء التقليدية في أنحاء المملكة بتطريز مميّز. في هذه الورشة تعرض المضيفة أمثلة من الأنماط المحلية، وتعلّمك غرزاً أساسية مثل الغرزة المتقاطعة وغرزة السلسلة، وتساعدك على تطريز تصميم صغير بحجم قاعدة كوب."
      },
      learn: {
        en: ["Regional embroidery styles", "Cross-stitch and chain stitch", "Finishing a small embroidered piece"],
        ar: ["أنماط التطريز المحلية", "الغرزة المتقاطعة وغرزة السلسلة", "إنهاء قطعة مطرّزة صغيرة"]
      },
      included: {
        en: ["Hoop, fabric and threads", "Your embroidered keepsake", "Tea and sweets"],
        ar: ["الطارة والقماش والخيوط", "تذكارك المطرّز", "شاي وحلويات"]
      },
      host: {
        name: { en: "Hessa", ar: "حصة" },
        role: { en: "Embroidery artisan", ar: "حِرَفية تطريز" },
        bio: {
          en: "An illustrative host profile: an embroiderer who restores and recreates traditional patterns.",
          ar: "ملف مضيفة توضيحي: مطرّزة تُرمّم الزخارف التقليدية وتعيد إنتاجها."
        }
      },
      language: { en: "Arabic and English", ar: "العربية والإنجليزية" }
    },
    {
      id: "storytelling-walk-alahsa",
      category: "heritage",
      city: "alahsa",
      price: 50,
      duration: 2,
      groupMax: 15,
      days: [0, 3, 4, 5, 6],
      times: ["17:30", "19:30"],
      image: "assets/images/storytelling-walk.svg",
      title: { en: "Saudi Heritage Storytelling Walk", ar: "جولة الحكايات التراثية" },
      location: {
        en: "Historic quarter of Al-Hofuf, Al-Ahsa",
        ar: "الحي التاريخي في الهفوف، الأحساء"
      },
      summary: {
        en: "An evening walk through old Hofuf with folk tales, poetry and oasis history.",
        ar: "جولة مسائية في الهفوف القديمة مع الحكايات الشعبية والشعر وتاريخ الواحة."
      },
      description: {
        en: "As the evening cools, follow a local storyteller through the historic lanes of Al-Hofuf. Hear folk tales, short Nabati poems and stories of the oasis, its springs and its markets. The walk ends with dates and coffee in a traditional setting.",
        ar: "مع نسمات المساء، رافق راوياً محلياً عبر أزقّة الهفوف التاريخية. استمع إلى الحكايات الشعبية ومقاطع من الشعر النبطي وقصص الواحة وعيونها وأسواقها. تنتهي الجولة بالتمر والقهوة في جلسة تقليدية."
      },
      learn: {
        en: ["Folk tales of the Al-Ahsa oasis", "An introduction to Nabati poetry", "How the oasis shaped daily life"],
        ar: ["حكايات واحة الأحساء الشعبية", "مدخل إلى الشعر النبطي", "كيف شكّلت الواحة الحياة اليومية"]
      },
      included: {
        en: ["Guided storytelling walk", "Dates and Saudi coffee", "Bottled water"],
        ar: ["جولة حكايات بصحبة راوٍ", "تمر وقهوة سعودية", "مياه معبأة"]
      },
      host: {
        name: { en: "Abu Khalid", ar: "أبو خالد" },
        role: { en: "Storyteller and guide", ar: "راوٍ ومرشد" },
        bio: {
          en: "An illustrative host profile: a storyteller who collects tales from elders in his neighbourhood.",
          ar: "ملف مضيف توضيحي: راوٍ يجمع الحكايات من كبار السن في حيّه."
        }
      },
      language: { en: "Arabic, with English support", ar: "العربية مع دعم بالإنجليزية" }
    }
  ]
};
