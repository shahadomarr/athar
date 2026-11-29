/* =========================================================
   ATHAR — KFUPM BUS200 entrepreneurship project
   Vanilla JS single-page app. No backend, no payments,
   no personal data. Bookings live in localStorage only.
   ========================================================= */
(function () {
  "use strict";

  const DATA = window.ATHAR_DATA;
  let app = document.getElementById("app");

  /* ---------------------------------------------------------
     1. Translations
     --------------------------------------------------------- */
  const I18N = {
    en: {
      skip: "Skip to content",
      tagline: "Authentic Saudi culture, experienced in just a few hours.",
      navHome: "Home",
      navExplore: "Explore Experiences",
      navExploreShort: "Explore",
      navHow: "How It Works",
      navHost: "Become a Host",
      navHostShort: "Host",
      navAbout: "About Athar",
      navBookings: "My Bookings",
      navMyBookings: "Bookings",
      navBook: "Book",
      ctaTryDemo: "Book an Experience",
      footerProject: "BUS200 University Entrepreneurship Project · KFUPM",
      langSwitch: "Switch language to Arabic",
      menuOpen: "Open menu",
      menuClose: "Close menu",

      heroEyebrow: "Saudi cultural micro-experiences",
      heroTitle: "Authentic Saudi culture, experienced in just a few hours.",
      heroSub:
        "Discover hands-on cultural experiences hosted by local artisans, home chefs, and heritage guides across Saudi Arabia.",
      heroExplore: "Explore Experiences",
      heroHow: "How It Works",
      heroDemoTitle: "New here? Book in under a minute",
      heroDemoText:
        "Pick an experience, choose a date, and confirm your booking.",
      heroStat1: "2–4 hours",
      heroStat1b: "per experience",
      heroStat2: "5 cities",
      heroStat2b: "across Saudi Arabia",
      heroStat3: "9",
      heroStat3b: "experiences to explore",
      categoriesTitle: "Three ways to experience Saudi culture",
      categoriesSub:
        "Short, hands-on sessions with people who live the tradition.",
      catCount: (n) => `${n} experience${n === 1 ? "" : "s"}`,
      catDesc: {
        crafts:
          "Al-Sadu weaving, pottery, calligraphy, embroidery and Asiri art.",
        food: "Cook Najdi dishes with home chefs and brew Saudi coffee in a dallah.",
        heritage: "Walk historic quarters with guides and storytellers.",
      },
      whyTitle: "Why Athar is different",
      why: [
        [
          "spark",
          "Authentic Local Experiences",
          "Hosted by artisans, home chefs and heritage guides, not mass-market tour operators.",
        ],
        [
          "tap",
          "Easy Digital Booking",
          "Discover, compare and book in a few taps, with clear prices and times.",
        ],
        [
          "clock",
          "Short 2–4-Hour Activities",
          "Fits between other plans. No need to give up a full day.",
        ],
        [
          "shield",
          "Trusted Local Hosts",
          "Host verification and quality standards are planned features of the platform.",
        ],
      ],
      featuredTitle: "Featured experiences",
      featuredLink: "See all experiences",
      journeyTitle: "The booking journey, in six steps",
      journey: [
        "Explore",
        "Select experience",
        "Choose date",
        "Select guests",
        "Review",
        "Confirm",
      ],
      journeyCta: "Start booking",
      hostTeaserTitle: "Share Your Craft. Preserve Your Heritage.",
      hostTeaserText:
        "Athar aims to give Saudi artisans, home chefs and guides a simple way to reach domestic and international travelers.",
      hostTeaserCta: "Become a Host",
      recentTitle: "Recently viewed",
      projectNoteTitle: "About this project",
      projectNote:
        "Athar is a startup concept developed for the KFUPM BUS200 entrepreneurship course. The experiences, hosts and prices shown are illustrative, and bookings on this site are not real reservations. No payment is ever requested.",

      exploreTitle: "Explore Experiences",
      exploreSub:
        "Nine experiences across five Saudi destinations. Filter, compare and open any experience.",
      searchLabel: "Search experiences",
      searchPh: "Search coffee, weaving, Jeddah…",
      filterCity: "City",
      filterCategory: "Category",
      filterPrice: "Price",
      filterDuration: "Duration",
      sortLabel: "Sort",
      all: "All",
      allCities: "All cities",
      allCategories: "All categories",
      priceAny: "Any price",
      priceU60: "Under SAR 60",
      price60to90: "SAR 60–90",
      priceO90: "Over SAR 90",
      durAny: "Any length",
      durUpTo2: "Up to 2 hours",
      dur2to3: "2–3 hours",
      dur3to4: "3–4 hours",
      sortRec: "Recommended",
      sortLow: "Price: low to high",
      sortHigh: "Price: high to low",
      sortShort: "Shortest first",
      savedOnly: "Saved only",
      results: (n) => `${n} experience${n === 1 ? "" : "s"}`,
      clearFilters: "Clear filters",
      filtersBtn: "Filters",
      noResults: "No experiences match these filters.",
      noResultsHint: "Try removing a filter or searching for something else.",
      perPerson: "per person",
      from: "",
      viewDetails: "View Details",
      hostedBy: "Hosted by",
      nextAvail: "Next:",
      save: "Save",
      saved: "Saved",
      savedToast: "Saved to your favorites",
      removedToast: "Removed from favorites",

      back: "Back",
      backToExplore: "Back to experiences",
      duration: "Duration",
      groupSize: "Group size",
      upTo: (n) => `Up to ${n} guests`,
      language: "Language",
      price: "Price",
      aboutExp: "About this experience",
      whatLearn: "What you'll learn",
      whatIncluded: "What's included",
      meetHost: "Meet your host",
      demoAvail: "Availability",
      demoAvailSub: "Pick a date to start your booking.",
      bookThis: "Book This Experience",
      bookNow: "Book Now",
      imgNote: "illustration",
      notFound: "Experience not found",
      notFoundText: "This experience may no longer be available.",

      bookTitle: "Book an Experience",
      bookSub: "Choose your date, time and group size.",
      steps: ["Experience", "Date & time", "Guests", "Review", "Confirmed"],
      step1Title: "Choose an experience",
      step2Title: "Choose a date and time",
      step3Title: "How many participants?",
      step4Title: "Review your booking",
      change: "Change",
      select: "Select",
      selected: "Selected",
      date: "Date",
      time: "Time",
      participants: "Participants",
      participantsHint: (n) => `Maximum group size: ${n}`,
      pricePer: "Price per person",
      total: "Estimated total",
      continue: "Continue",
      confirmDemo: "Confirm Booking",
      chooseDateFirst: "Select a date to see start times.",
      commissionNote:
        "Athar's 15% commission is paid by hosts, so it is not added to your total.",
      successTitle: "Your Athar booking is confirmed!",
      successSub: "Here is your booking summary.",
      reference: "Booking reference",
      exploreMore: "Explore More Experiences",
      viewBooking: "View Booking",
      guestsN: (n) => `${n} participant${n === 1 ? "" : "s"}`,
      decrease: "Decrease participants",
      increase: "Increase participants",

      bookingsTitle: "My Bookings",
      bookingsSub: "Your bookings, saved on this device.",
      noBookings: "You have no bookings yet.",
      noBookingsCta: "Book an Experience",
      removeBooking: "Remove",
      clearAll: "Clear all bookings",
      removedBooking: "Booking removed",
      clearedBookings: "All bookings cleared",
      bookingNotFound: "Booking not found",
      bookingNotFoundText: "It may have been removed from this device.",
      bookedOn: "Created",
      statusDemo: "Confirmed",

      howTitle: "How It Works",
      howSub:
        "From discovery to a meaningful cultural moment, in four simple steps.",
      how: [
        [
          "search",
          "Discover",
          "Browse Saudi cultural experiences by city, category, price and duration.",
          "Filters and search help travelers quickly find crafts, food and heritage walks that fit their trip.",
        ],
        [
          "calendar",
          "Choose",
          "Select an activity, date and time that fit your plans.",
          "Each listing shows what you'll learn, what's included, group size and upcoming availability.",
        ],
        [
          "check",
          "Book",
          "Complete your reservation in under a minute.",
          "Pick your participants, review the total and confirm.",
        ],
        [
          "heart",
          "Experience",
          "Meet a local host and enjoy Saudi culture first-hand.",
          "Spend 2–4 hours learning a craft, cooking a dish or walking a historic quarter.",
        ],
      ],
      howTry: "Try the journey now",
      howForHosts: "For hosts",
      howHostSteps: [
        "Create a listing",
        "Set dates and prices",
        "Welcome guests",
        "Get paid (minus 15% commission)",
      ],

      hostTitle: "Share Your Craft. Preserve Your Heritage.",
      hostSub:
        "Athar aims to help Saudi artisans, home chefs, cultural instructors and qualified heritage guides turn their knowledge into bookable experiences.",
      hostWho: "Who Athar is for",
      hostWhoList: [
        ["craft", "Saudi artisans"],
        ["coffee", "Home chefs"],
        ["book", "Cultural instructors"],
        ["walk", "Qualified heritage guides"],
      ],
      hostBenefits: "Proposed host benefits",
      hostBenefitList: [
        [
          "eye",
          "Greater visibility",
          "Appear in a focused marketplace for cultural experiences.",
        ],
        [
          "globe",
          "Domestic & international travelers",
          "Reach visitors looking for authentic, short activities.",
        ],
        [
          "edit",
          "Simple experience listings",
          "Describe your experience, set times and prices.",
        ],
        [
          "calendar",
          "Convenient booking management",
          "See upcoming guests and availability in one place.",
        ],
        [
          "percent",
          "Proposed 15% commission",
          "Charged only on completed bookings. No upfront fees planned.",
        ],
      ],
      calcTitle: "Earnings illustration",
      calcSub:
        "Move the sliders to see how the proposed 15% commission would work.",
      calcPrice: "Experience price per guest",
      calcGuests: "Guests per month",
      calcGross: "Guest payments",
      calcFee: "Athar commission (15%)",
      calcNet: "Host would receive",
      calcNote: "Hypothetical illustration only, not an earnings promise.",
      formTitle: "Host application",
      fName: "Host display name",
      fCity: "City",
      fCategory: "Experience category",
      fExpTitle: "Proposed experience title",
      fDesc: "Short description",
      fNameVal: "Umm Ali",
      fTitleVal: "Najdi Coffee & Dates Morning",
      fDescVal:
        "A relaxed morning session where guests roast and brew Saudi coffee, taste local dates and learn majlis hospitality customs.",
      fSubmit: "Create Application",
      fReset: "Reset form",
      fRequired: "Please fill in this field.",
      hostSuccess: "Your host application has been created.",
      hostSuccessSub: "Here is how your listing could look on Athar:",
      hostAgain: "Edit application",

      aboutTitle: "About Athar",
      aboutSub:
        "A focused marketplace for authentic Saudi cultural micro-experiences.",
      aboutNameMeaning:
        "“Athar” (أثر) means trace, mark or impact: the lasting impression a meaningful experience leaves behind.",
      problem: "The Problem",
      problemText:
        "Authentic local cultural experiences can be difficult for tourists to discover and book, while independent artisans may have limited digital visibility.",
      mission: "Our Mission",
      missionText:
        "Make Saudi cultural heritage more accessible through authentic, short-duration experiences led by local hosts.",
      vision: "Our Vision",
      visionText:
        "Help travelers connect with Saudi culture while supporting local cultural participation and entrepreneurship.",
      diff: "Our Differentiation",
      diffText:
        "A focused marketplace for authentic Saudi cultural micro-experiences lasting 2–4 hours.",
      diffList: [
        "Short 2–4-hour experiences instead of full-day tours",
        "Saudi cultural activities, not hotels or transport packages",
        "Local artisans, home chefs and qualified guides",
        "Easy digital discovery and booking",
        "Affordable proposed pricing",
        "Host verification and quality standards (planned)",
      ],
      planTitle: "Planning assumptions",
      planSub:
        "Hypothetical figures from the Athar Financial Brief. These are projections for a student project, not actual results.",
      plan: [
        ["SAR 90", "Proposed average experience price"],
        ["15%", "Proposed host commission"],
        ["6,000", "Year 1 projected completed bookings"],
        ["SAR 81,000", "Year 1 projected commission revenue"],
        ["664", "Monthly bookings to operating break-even"],
        ["SAR 75,000", "Proposed funding ask"],
      ],
      aboutCta: "Book an experience",

      toastLang: "Switched to English",
      hours: (h) => `${h} hour${h === 1 ? "" : "s"}`,
    },

    ar: {
      skip: "تخطَّ إلى المحتوى",
      tagline: "ثقافة سعودية أصيلة، تعيشها في ساعات قليلة.",
      navHome: "الرئيسية",
      navExplore: "استكشف التجارب",
      navExploreShort: "استكشف",
      navHow: "كيف يعمل",
      navHost: "كن مضيفاً",
      navHostShort: "مضيف",
      navAbout: "عن أثر",
      navBookings: "حجوزاتي",
      navMyBookings: "حجوزاتي",
      navBook: "احجز",
      ctaTryDemo: "احجز تجربة",
      footerProject:
        "مشروع ريادة الأعمال الجامعي BUS200 · جامعة الملك فهد للبترول والمعادن",
      langSwitch: "التبديل إلى الإنجليزية",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",

      heroEyebrow: "تجارب ثقافية سعودية قصيرة",
      heroTitle: "ثقافة سعودية أصيلة، تعيشها في ساعات قليلة.",
      heroSub:
        "اكتشف تجارب ثقافية عملية يستضيفها حِرَفيون وطهاة منزليون ومرشدو تراث في أنحاء المملكة.",
      heroExplore: "استكشف التجارب",
      heroHow: "كيف يعمل",
      heroDemoTitle: "جديد هنا؟ احجز في أقل من دقيقة",
      heroDemoText: "اختر تجربة وحدّد موعداً وأكّد حجزك.",
      heroStat1: "٢–٤ ساعات",
      heroStat1b: "لكل تجربة",
      heroStat2: "٥ مدن",
      heroStat2b: "في أنحاء المملكة",
      heroStat3: "٩",
      heroStat3b: "تجارب لتستكشفها",
      categoriesTitle: "ثلاث طرق لتعيش الثقافة السعودية",
      categoriesSub: "جلسات قصيرة وعملية مع أشخاص يعيشون التراث.",
      catCount: (n) => `${fmtNum(n)} تجارب`,
      catDesc: {
        crafts: "نسيج السدو والفخار والخط العربي والتطريز والقط العسيري.",
        food: "اطبخ أطباقاً نجدية مع طهاة منزليين وحضّر القهوة السعودية بالدلّة.",
        heritage: "تجوّل في الأحياء التاريخية مع المرشدين والرواة.",
      },
      whyTitle: "ما الذي يميّز أثر",
      why: [
        [
          "spark",
          "تجارب محلية أصيلة",
          "يستضيفها حِرَفيون وطهاة منزليون ومرشدو تراث، لا شركات سياحة جماعية.",
        ],
        [
          "tap",
          "حجز رقمي سهل",
          "اكتشف وقارن واحجز بلمسات قليلة، مع أسعار ومواعيد واضحة.",
        ],
        [
          "clock",
          "أنشطة قصيرة من ٢–٤ ساعات",
          "تناسب جدولك دون أن تخسر يوماً كاملاً.",
        ],
        [
          "shield",
          "مضيفون محليون موثوقون",
          "التحقق من المضيفين ومعايير الجودة ميزات مخطّطة للمنصة.",
        ],
      ],
      featuredTitle: "تجارب مميّزة",
      featuredLink: "عرض جميع التجارب",
      journeyTitle: "رحلة الحجز في ست خطوات",
      journey: [
        "استكشف",
        "اختر التجربة",
        "حدّد الموعد",
        "عدد المشاركين",
        "راجع",
        "أكّد الحجز",
      ],
      journeyCta: "ابدأ الحجز",
      hostTeaserTitle: "شارك حرفتك. احفظ تراثك.",
      hostTeaserText:
        "يسعى أثر لمنح الحِرَفيين والطهاة المنزليين والمرشدين السعوديين طريقة سهلة للوصول إلى المسافرين من الداخل والخارج.",
      hostTeaserCta: "كن مضيفاً",
      recentTitle: "شوهدت مؤخراً",
      projectNoteTitle: "عن هذا المشروع",
      projectNote:
        "أثر فكرة مشروع ناشئ طُوّرت ضمن مقرر ريادة الأعمال BUS200 في جامعة الملك فهد للبترول والمعادن. التجارب والمضيفون والأسعار المعروضة توضيحية، والحجوزات في هذا الموقع ليست حجوزات حقيقية، ولا يُطلب أي دفع.",

      exploreTitle: "استكشف التجارب",
      exploreSub: "تسع تجارب في خمس وجهات سعودية. صفِّ وقارن وافتح أي تجربة.",
      searchLabel: "ابحث في التجارب",
      searchPh: "ابحث: قهوة، سدو، جدة…",
      filterCity: "المدينة",
      filterCategory: "الفئة",
      filterPrice: "السعر",
      filterDuration: "المدة",
      sortLabel: "الترتيب",
      all: "الكل",
      allCities: "كل المدن",
      allCategories: "كل الفئات",
      priceAny: "أي سعر",
      priceU60: "أقل من ٦٠ ر.س",
      price60to90: "٦٠–٩٠ ر.س",
      priceO90: "أكثر من ٩٠ ر.س",
      durAny: "أي مدة",
      durUpTo2: "حتى ساعتين",
      dur2to3: "٢–٣ ساعات",
      dur3to4: "٣–٤ ساعات",
      sortRec: "المقترح",
      sortLow: "السعر: من الأقل",
      sortHigh: "السعر: من الأعلى",
      sortShort: "الأقصر أولاً",
      savedOnly: "المحفوظة فقط",
      results: (n) => `${fmtNum(n)} تجربة`,
      clearFilters: "مسح التصفية",
      filtersBtn: "التصفية",
      noResults: "لا توجد تجارب تطابق هذه الخيارات.",
      noResultsHint: "جرّب إزالة أحد الخيارات أو البحث عن شيء آخر.",
      perPerson: "للشخص",
      from: "",
      viewDetails: "عرض التفاصيل",
      hostedBy: "يستضيفها",
      nextAvail: "الأقرب:",
      save: "حفظ",
      saved: "محفوظة",
      savedToast: "أُضيفت إلى المفضلة",
      removedToast: "أُزيلت من المفضلة",

      back: "رجوع",
      backToExplore: "العودة إلى التجارب",
      duration: "المدة",
      groupSize: "حجم المجموعة",
      upTo: (n) => `حتى ${fmtNum(n)} مشاركين`,
      language: "اللغة",
      price: "السعر",
      aboutExp: "عن هذه التجربة",
      whatLearn: "ماذا ستتعلّم",
      whatIncluded: "ماذا يشمل",
      meetHost: "تعرّف على المضيف",
      demoAvail: "المواعيد المتاحة",
      demoAvailSub: "اختر تاريخاً لبدء الحجز.",
      bookThis: "احجز هذه التجربة",
      bookNow: "احجز الآن",
      imgNote: "رسم توضيحي",
      notFound: "التجربة غير موجودة",
      notFoundText: "ربما لم تعد هذه التجربة متاحة.",

      bookTitle: "احجز تجربة",
      bookSub: "اختر التاريخ والوقت وعدد المشاركين.",
      steps: ["التجربة", "الموعد", "المشاركون", "المراجعة", "تم التأكيد"],
      step1Title: "اختر تجربة",
      step2Title: "اختر التاريخ والوقت",
      step3Title: "كم عدد المشاركين؟",
      step4Title: "راجع حجزك",
      change: "تغيير",
      select: "اختيار",
      selected: "مختارة",
      date: "التاريخ",
      time: "الوقت",
      participants: "المشاركون",
      participantsHint: (n) => `الحد الأقصى للمجموعة: ${fmtNum(n)}`,
      pricePer: "السعر للشخص",
      total: "الإجمالي التقديري",
      continue: "متابعة",
      confirmDemo: "تأكيد الحجز",
      chooseDateFirst: "اختر تاريخاً لعرض أوقات البدء.",
      commissionNote: "عمولة أثر (١٥٪) يدفعها المضيف، ولا تُضاف إلى إجماليك.",
      successTitle: "تم تأكيد حجزك في أثر!",
      successSub: "إليك ملخص الحجز.",
      reference: "رقم الحجز",
      exploreMore: "استكشف المزيد من التجارب",
      viewBooking: "عرض الحجز",
      guestsN: (n) =>
        n === 1 ? "مشارك واحد" : n === 2 ? "مشاركان" : `${fmtNum(n)} مشاركين`,
      decrease: "تقليل عدد المشاركين",
      increase: "زيادة عدد المشاركين",

      bookingsTitle: "حجوزاتي",
      bookingsSub: "حجوزاتك محفوظة على هذا الجهاز.",
      noBookings: "لا توجد حجوزات بعد.",
      noBookingsCta: "احجز تجربة",
      removeBooking: "إزالة",
      clearAll: "مسح جميع الحجوزات",
      removedBooking: "أُزيل الحجز",
      clearedBookings: "مُسحت جميع الحجوزات",
      bookingNotFound: "الحجز غير موجود",
      bookingNotFoundText: "ربما أُزيل من هذا الجهاز.",
      bookedOn: "أُنشئ في",
      statusDemo: "مؤكَّد",

      howTitle: "كيف يعمل",
      howSub: "من الاكتشاف إلى لحظة ثقافية لا تُنسى، في أربع خطوات بسيطة.",
      how: [
        [
          "search",
          "اكتشف",
          "تصفّح التجارب الثقافية السعودية حسب المدينة والفئة والسعر والمدة.",
          "يساعد البحث والتصفية المسافرين على إيجاد الحرف والطعام والجولات التراثية المناسبة لرحلتهم.",
        ],
        [
          "calendar",
          "اختر",
          "اختر النشاط والتاريخ والوقت المناسب لخططك.",
          "تعرض كل تجربة ما ستتعلّمه وما تشمله وحجم المجموعة والمواعيد القادمة.",
        ],
        [
          "check",
          "احجز",
          "أكمل حجزك في أقل من دقيقة.",
          "حدّد عدد المشاركين وراجع الإجمالي وأكّد.",
        ],
        [
          "heart",
          "عِش التجربة",
          "قابل مضيفاً محلياً واستمتع بالثقافة السعودية مباشرة.",
          "اقضِ ٢–٤ ساعات في تعلّم حرفة أو طبخ طبق أو التجوّل في حي تاريخي.",
        ],
      ],
      howTry: "جرّب الرحلة الآن",
      howForHosts: "للمضيفين",
      howHostSteps: [
        "أنشئ تجربة",
        "حدّد المواعيد والأسعار",
        "استقبل الضيوف",
        "استلم أرباحك (بعد عمولة ١٥٪)",
      ],

      hostTitle: "شارك حرفتك. احفظ تراثك.",
      hostSub:
        "يسعى أثر لمساعدة الحِرَفيين والطهاة المنزليين ومعلّمي الثقافة والمرشدين التراثيين المؤهلين على تحويل معرفتهم إلى تجارب قابلة للحجز.",
      hostWho: "لمن صُمّم أثر",
      hostWhoList: [
        ["craft", "الحِرَفيون السعوديون"],
        ["coffee", "الطهاة المنزليون"],
        ["book", "معلّمو الثقافة"],
        ["walk", "المرشدون التراثيون المؤهلون"],
      ],
      hostBenefits: "المزايا المقترحة للمضيفين",
      hostBenefitList: [
        ["eye", "ظهور أوسع", "تظهر في منصة متخصصة بالتجارب الثقافية."],
        [
          "globe",
          "مسافرون من الداخل والخارج",
          "تصل إلى زوار يبحثون عن أنشطة أصيلة وقصيرة.",
        ],
        ["edit", "إدراج سهل للتجارب", "صف تجربتك وحدّد المواعيد والأسعار."],
        [
          "calendar",
          "إدارة مريحة للحجوزات",
          "اطّلع على الضيوف القادمين والمواعيد في مكان واحد.",
        ],
        [
          "percent",
          "عمولة مقترحة ١٥٪",
          "تُحتسب فقط على الحجوزات المكتملة. لا رسوم مسبقة مخطّطة.",
        ],
      ],
      calcTitle: "مثال توضيحي للأرباح",
      calcSub: "حرّك المؤشرات لترى كيف تعمل العمولة المقترحة (١٥٪).",
      calcPrice: "سعر التجربة للضيف",
      calcGuests: "عدد الضيوف شهرياً",
      calcGross: "مدفوعات الضيوف",
      calcFee: "عمولة أثر (١٥٪)",
      calcNet: "يحصل المضيف على",
      calcNote: "مثال افتراضي فقط، وليس وعداً بالأرباح.",
      formTitle: "طلب الانضمام كمضيف",
      fName: "اسم المضيف المعروض",
      fCity: "المدينة",
      fCategory: "فئة التجربة",
      fExpTitle: "عنوان التجربة المقترح",
      fDesc: "وصف مختصر",
      fNameVal: "أم علي",
      fTitleVal: "صباح القهوة النجدية والتمر",
      fDescVal:
        "جلسة صباحية هادئة يحمّص فيها الضيوف القهوة السعودية ويحضّرونها، ويتذوّقون التمور المحلية ويتعرّفون على آداب ضيافة المجلس.",
      fSubmit: "إنشاء الطلب",
      fReset: "إعادة تعيين",
      fRequired: "يُرجى تعبئة هذا الحقل.",
      hostSuccess: "تم إنشاء طلبك كمضيف.",
      hostSuccessSub: "هكذا قد تظهر تجربتك على أثر:",
      hostAgain: "تعديل الطلب",

      aboutTitle: "عن أثر",
      aboutSub: "منصة متخصصة للتجارب الثقافية السعودية القصيرة والأصيلة.",
      aboutNameMeaning:
        "«أثر» تعني البصمة والعلامة: الانطباع الباقي الذي تتركه تجربة ذات معنى.",
      problem: "المشكلة",
      problemText:
        "قد يصعب على السيّاح اكتشاف التجارب الثقافية المحلية الأصيلة وحجزها، بينما قد يفتقر الحِرَفيون المستقلون إلى الحضور الرقمي.",
      mission: "رسالتنا",
      missionText:
        "جعل التراث الثقافي السعودي أقرب للجميع عبر تجارب أصيلة وقصيرة يقودها مضيفون محليون.",
      vision: "رؤيتنا",
      visionText:
        "مساعدة المسافرين على التواصل مع الثقافة السعودية مع دعم المشاركة الثقافية المحلية وريادة الأعمال.",
      diff: "ما يميّزنا",
      diffText:
        "منصة متخصصة للتجارب الثقافية السعودية القصيرة والأصيلة التي تستغرق ٢–٤ ساعات.",
      diffList: [
        "تجارب قصيرة من ٢–٤ ساعات بدلاً من جولات اليوم الكامل",
        "أنشطة ثقافية سعودية، لا فنادق أو باقات نقل",
        "حِرَفيون وطهاة منزليون ومرشدون مؤهلون محليون",
        "اكتشاف وحجز رقمي سهل",
        "أسعار مقترحة في المتناول",
        "التحقق من المضيفين ومعايير الجودة (مخطّط)",
      ],
      planTitle: "افتراضات التخطيط",
      planSub:
        "أرقام افتراضية من الملخص المالي لأثر. هذه توقعات لمشروع طلابي وليست نتائج فعلية.",
      plan: [
        ["٩٠ ر.س", "متوسط سعر التجربة المقترح"],
        ["١٥٪", "عمولة المضيف المقترحة"],
        ["٦٬٠٠٠", "الحجوزات المكتملة المتوقعة في السنة الأولى"],
        ["٨١٬٠٠٠ ر.س", "إيرادات العمولة المتوقعة في السنة الأولى"],
        ["٦٦٤", "حجزاً شهرياً لنقطة التعادل التشغيلي"],
        ["٧٥٬٠٠٠ ر.س", "التمويل المطلوب المقترح"],
      ],
      aboutCta: "احجز تجربة",

      toastLang: "تم التبديل إلى العربية",
      hours: (h) =>
        ({
          1: "ساعة",
          2: "ساعتان",
          2.5: "ساعتان ونصف",
          3: "٣ ساعات",
          3.5: "٣ ساعات ونصف",
          4: "٤ ساعات",
        })[h] || `${h} ساعات`,
    },
  };

  /* ---------------------------------------------------------
     2. Safe localStorage + state
     --------------------------------------------------------- */
  const store = {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem("athar:" + key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem("athar:" + key, JSON.stringify(value));
      } catch (e) {
        /* storage unavailable: site still works in memory */
      }
    },
  };

  const state = {
    lang: store.get("lang", "en") === "ar" ? "ar" : "en",
    favorites: store.get("favorites", []),
    recent: store.get("recent", []),
    bookings: store.get("bookings", []),
    filters: {
      q: "",
      city: "",
      cat: "",
      price: "",
      dur: "",
      sort: "rec",
      saved: false,
    },
    booking: null,
    hostForm: null,
  };

  const t = (key) => I18N[state.lang][key];
  const L = (obj) =>
    obj && typeof obj === "object" ? obj[state.lang] || obj.en : obj;
  const byId = (id) => DATA.experiences.find((e) => e.id === id);

  /* ---------------------------------------------------------
     3. Formatting helpers
     --------------------------------------------------------- */
  const locale = () =>
    state.lang === "ar" ? "ar-SA-u-ca-gregory-nu-arab" : "en-GB";

  function esc(str) {
    return String(str == null ? "" : str).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  }
  function fmtNum(n, dec) {
    return new Intl.NumberFormat(locale(), {
      minimumFractionDigits: dec || 0,
      maximumFractionDigits: dec || 0,
    }).format(n);
  }
  function fmtSAR(n) {
    const dec = Math.round(n * 100) % 100 === 0 ? 0 : 2;
    return state.lang === "ar"
      ? `${fmtNum(n, dec)} ر.س`
      : `SAR ${fmtNum(n, dec)}`;
  }
  const fmtHours = (h) => t("hours")(h);
  function parseISO(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function toISO(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }
  function fmtDate(iso, long) {
    const opts = long
      ? { weekday: "long", day: "numeric", month: "long", year: "numeric" }
      : { weekday: "short", day: "numeric", month: "short" };
    try {
      return new Intl.DateTimeFormat(locale(), opts).format(parseISO(iso));
    } catch (e) {
      return iso;
    }
  }
  function fmtTime(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    const d = new Date(2000, 0, 1, h, m);
    try {
      return new Intl.DateTimeFormat(locale(), {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(d);
    } catch (e) {
      return hhmm;
    }
  }
  /** Upcoming dates: next matching weekdays starting tomorrow. */
  function upcomingDates(exp, count) {
    const out = [];
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    for (let i = 1; i <= 35 && out.length < (count || 8); i++) {
      const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      if (exp.days.indexOf(day.getDay()) !== -1) out.push(toISO(day));
    }
    return out;
  }
  function makeRef() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "";
    const arr = new Uint32Array(6);
    if (window.crypto && window.crypto.getRandomValues)
      window.crypto.getRandomValues(arr);
    else for (let i = 0; i < 6; i++) arr[i] = Math.floor(Math.random() * 1e9);
    for (let i = 0; i < 6; i++) out += chars[arr[i] % chars.length];
    return "ATH-" + out;
  }

  /* ---------------------------------------------------------
     4. Icons (simple line icons, inline SVG)
     --------------------------------------------------------- */
  const ICONS = {
    craft:
      '<path d="M4 20h16M6 20V9l6-5 6 5v11"/><path d="M9 20v-5h6v5"/><path d="M9 11h6"/>',
    coffee:
      '<path d="M7 3c-1 1 1 2 0 3M11 3c-1 1 1 2 0 3"/><path d="M4 9h12v4a6 6 0 0 1-12 0z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M3 21h14"/>',
    walk: '<circle cx="13" cy="4" r="2"/><path d="m9 21 2-6 3 2v4"/><path d="m7 12 3-4h4l2 4 3 1"/><path d="m11 15-1-4"/>',
    spark:
      '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    tap: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/><path d="m9 10 2 2 4-4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield:
      '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    calendar:
      '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    heart:
      '<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    users:
      '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.3-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .7 3.2 2.5 3.5 5.5"/>',
    globe:
      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8" r="1.5"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',
    percent:
      '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  };
  const icon = (name, cls) =>
    `<svg class="icon ${cls || ""}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;

  /* ---------------------------------------------------------
     5. Shared components
     --------------------------------------------------------- */
  function img(exp, cls, eager) {
    return `<div class="media ${cls || ""} cat-${exp.category}">
      <img src="${esc(exp.image)}" alt="${esc(L(exp.title))} — ${esc(t("imgNote"))}" ${eager ? "" : 'loading="lazy"'} decoding="async" width="800" height="600">
      <span class="media-fallback" aria-hidden="true">${icon(DATA.categories[exp.category].icon)}</span>
    </div>`;
  }

  function favButton(exp) {
    const on = state.favorites.indexOf(exp.id) !== -1;
    return `<button type="button" class="fav-btn ${on ? "is-on" : ""}" data-fav="${exp.id}" aria-pressed="${on}" aria-label="${esc(on ? t("saved") : t("save"))}: ${esc(L(exp.title))}">${icon("heart")}</button>`;
  }

  function card(exp) {
    const next = upcomingDates(exp, 1)[0];
    return `<article class="exp-card reveal">
      <a href="#/experience/${exp.id}" class="exp-card-media" tabindex="-1" aria-hidden="true">${img(exp)}</a>
      ${favButton(exp)}
      <span class="chip chip-onimg">${esc(L(DATA.categories[exp.category]))}</span>
      <div class="exp-card-body">
        <p class="exp-meta">${icon("pin")}<span>${esc(L(DATA.cities[exp.city]))}</span><span class="dot" aria-hidden="true">·</span>${icon("clock")}<span>${esc(fmtHours(exp.duration))}</span></p>
        <h3 class="exp-title"><a href="#/experience/${exp.id}">${esc(L(exp.title))}</a></h3>
        <p class="exp-summary">${esc(L(exp.summary))}</p>
        <p class="exp-host">${esc(t("hostedBy"))} <strong>${esc(L(exp.host.name))}</strong></p>
        ${next ? `<p class="exp-next">${icon("calendar")}<span>${esc(t("nextAvail"))} ${esc(fmtDate(next))} · ${esc(exp.times.map(fmtTime).join(", "))}</span></p>` : ""}
        <div class="exp-foot">
          <p class="exp-price"><strong>${esc(fmtSAR(exp.price))}</strong> <span>${esc(t("perPerson"))}</span></p>
          <a class="btn btn-outline btn-sm" href="#/experience/${exp.id}">${esc(t("viewDetails"))}</a>
        </div>
      </div>
    </article>`;
  }

  function sectionHead(title, sub, extra) {
    return `<div class="section-head"><div><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div>${extra || ""}</div>`;
  }

  function disclaimer(text, variant) {
    return `<p class="notice ${variant || ""}">${icon("info")}<span>${esc(text)}</span></p>`;
  }

  /* ---------------------------------------------------------
     6. Views
     --------------------------------------------------------- */
  function viewHome() {
    const ex = DATA.experiences;
    const feat = [
      byId("sadu-weaving-alula"),
      byId("saudi-coffee-alahsa"),
      byId("albalad-walk-jeddah"),
    ].filter(Boolean);
    const recent = state.recent.map(byId).filter(Boolean).slice(0, 4);
    const counts = (c) => ex.filter((e) => e.category === c).length;
    const catImg = {
      crafts: byId("sadu-weaving-alula"),
      food: byId("saudi-cooking-diriyah"),
      heritage: byId("storytelling-walk-alahsa"),
    };

    return `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">${esc(t("heroEyebrow"))}</p>
          <h1 class="hero-title">${esc(t("heroTitle"))}</h1>
          <p class="hero-sub">${esc(t("heroSub"))}</p>
          <div class="hero-actions">
            <a class="btn btn-primary btn-lg" href="#/explore">${esc(t("heroExplore"))} ${icon("arrow", "dir-icon")}</a>
            <a class="btn btn-ghost btn-lg" href="#/how">${esc(t("heroHow"))}</a>
          </div>
          <a class="quick-cta" href="#/book">
            <span class="quick-cta-icon">${icon("calendar")}</span>
            <span><strong>${esc(t("heroDemoTitle"))}</strong><small>${esc(t("heroDemoText"))}</small></span>
            ${icon("arrow", "dir-icon quick-cta-arrow")}
          </a>
          <dl class="hero-stats">
            <div><dt>${esc(t("heroStat1"))}</dt><dd>${esc(t("heroStat1b"))}</dd></div>
            <div><dt>${esc(t("heroStat2"))}</dt><dd>${esc(t("heroStat2b"))}</dd></div>
            <div><dt>${esc(t("heroStat3"))}</dt><dd>${esc(t("heroStat3b"))}</dd></div>
          </dl>
        </div>
        <div class="hero-collage" aria-hidden="true">
          <div class="arch arch-main">${img(byId("albalad-walk-jeddah"), "", true)}</div>
          <div class="arch arch-sm arch-a">${img(byId("saudi-coffee-alahsa"), "", true)}</div>
          <div class="arch arch-sm arch-b">${img(byId("sadu-weaving-alula"), "", true)}</div>
        </div>
      </div>
    </section>

    <div class="pattern-strip" aria-hidden="true"></div>

    <section class="section">
      <div class="container">
        ${sectionHead(t("categoriesTitle"), t("categoriesSub"))}
        <div class="cat-grid">
          ${Object.keys(DATA.categories)
            .map(
              (c) => `
            <a class="cat-card reveal" href="#/explore?cat=${c}">
              ${img(catImg[c])}
              <div class="cat-body">
                <span class="cat-icon">${icon(DATA.categories[c].icon)}</span>
                <h3>${esc(L(DATA.categories[c]))}</h3>
                <p>${esc(t("catDesc")[c])}</p>
                <span class="cat-count">${esc(t("catCount")(counts(c)))} ${icon("arrow", "dir-icon")}</span>
              </div>
            </a>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-ivory">
      <div class="container">
        ${sectionHead(t("whyTitle"))}
        <div class="why-grid">
          ${t("why")
            .map(
              ([ic, h, p]) =>
                `<div class="why-item reveal"><span class="why-icon">${icon(ic)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead(t("featuredTitle"), "", `<a class="text-link" href="#/explore">${esc(t("featuredLink"))} ${icon("arrow", "dir-icon")}</a>`)}
        <div class="card-grid card-scroll">${feat.map(card).join("")}</div>
      </div>
    </section>

    <section class="section section-dark">
      <div class="container">
        <h2 class="center">${esc(t("journeyTitle"))}</h2>
        <ol class="journey">
          ${t("journey")
            .map(
              (s, i) =>
                `<li class="reveal"><span class="journey-num">${i + 1}</span><span>${esc(s)}</span></li>`,
            )
            .join("")}
        </ol>
        <div class="center"><a class="btn btn-gold btn-lg" href="#/book">${esc(t("journeyCta"))} ${icon("arrow", "dir-icon")}</a></div>
      </div>
    </section>

    ${recent.length ? `<section class="section"><div class="container">${sectionHead(t("recentTitle"))}<div class="card-grid card-scroll">${recent.map(card).join("")}</div></div></section>` : ""}

    <section class="section">
      <div class="container">
        <div class="host-teaser reveal">
          <div>
            <h2>${esc(t("hostTeaserTitle"))}</h2>
            <p>${esc(t("hostTeaserText"))}</p>
            <a class="btn btn-primary" href="#/host">${esc(t("hostTeaserCta"))}</a>
          </div>
          <div class="host-teaser-media">${img(byId("pottery-alula"))}</div>
        </div>
      </div>
    </section>

    <section class="section section-tight">
      <div class="container narrow">
        <aside class="project-note" aria-labelledby="project-note-title">
          ${icon("info")}
          <div><h2 id="project-note-title">${esc(t("projectNoteTitle"))}</h2><p>${esc(t("projectNote"))}</p></div>
        </aside>
      </div>
    </section>`;
  }

  /* ---- Explore ---- */
  function filterExperiences() {
    const f = state.filters;
    const q = f.q.trim().toLowerCase();
    let list = DATA.experiences.filter((e) => {
      if (f.city && e.city !== f.city) return false;
      if (f.cat && e.category !== f.cat) return false;
      if (f.saved && state.favorites.indexOf(e.id) === -1) return false;
      if (f.price === "u60" && !(e.price < 60)) return false;
      if (f.price === "60to90" && !(e.price >= 60 && e.price <= 90))
        return false;
      if (f.price === "o90" && !(e.price > 90)) return false;
      if (f.dur === "u2" && !(e.duration <= 2)) return false;
      if (f.dur === "2to3" && !(e.duration > 2 && e.duration <= 3))
        return false;
      if (f.dur === "3to4" && !(e.duration > 3 && e.duration <= 4))
        return false;
      if (q) {
        const hay = [
          e.title.en,
          e.title.ar,
          e.summary.en,
          e.summary.ar,
          DATA.cities[e.city].en,
          DATA.cities[e.city].ar,
          DATA.categories[e.category].en,
          DATA.categories[e.category].ar,
          e.host.name.en,
          e.host.name.ar,
        ]
          .join(" ")
          .toLowerCase();
        if (q.split(/\s+/).some((w) => hay.indexOf(w) === -1)) return false;
      }
      return true;
    });
    if (f.sort === "low") list = list.slice().sort((a, b) => a.price - b.price);
    if (f.sort === "high")
      list = list.slice().sort((a, b) => b.price - a.price);
    if (f.sort === "short")
      list = list
        .slice()
        .sort((a, b) => a.duration - b.duration || a.price - b.price);
    return list;
  }

  function opt(value, label, current) {
    return `<option value="${value}" ${value === current ? "selected" : ""}>${esc(label)}</option>`;
  }

  function viewExplore(query) {
    if (query.cat && DATA.categories[query.cat]) {
      state.filters = Object.assign({}, state.filters, { cat: query.cat });
    }
    if (query.city && DATA.cities[query.city]) {
      state.filters = Object.assign({}, state.filters, { city: query.city });
    }
    const f = state.filters;
    return `
    <section class="page-head">
      <div class="container">
        <h1>${esc(t("exploreTitle"))}</h1>
        <p>${esc(t("exploreSub"))}</p>
      </div>
    </section>
    <section class="section section-tight">
      <div class="container">
        <div class="explore-tools">
          <div class="search-wrap">
            <label for="search" class="sr-only">${esc(t("searchLabel"))}</label>
            ${icon("search")}
            <input id="search" type="search" placeholder="${esc(t("searchPh"))}" value="${esc(f.q)}" autocomplete="off" enterkeyhint="search">
          </div>
          <div class="cat-tabs" role="group" aria-label="${esc(t("filterCategory"))}">
            <button type="button" class="tab ${!f.cat ? "is-active" : ""}" data-cat="" aria-pressed="${!f.cat}">${esc(t("all"))}</button>
            ${Object.keys(DATA.categories)
              .map(
                (c) =>
                  `<button type="button" class="tab ${f.cat === c ? "is-active" : ""}" data-cat="${c}" aria-pressed="${f.cat === c}">${icon(DATA.categories[c].icon)}${esc(L(DATA.categories[c]))}</button>`,
              )
              .join("")}
          </div>
          <div class="filter-row">
            <div class="field">
              <label for="f-city">${esc(t("filterCity"))}</label>
              <select id="f-city" data-filter="city">${opt("", t("allCities"), f.city)}${Object.keys(
                DATA.cities,
              )
                .map((c) => opt(c, L(DATA.cities[c]), f.city))
                .join("")}</select>
            </div>
            <div class="field">
              <label for="f-price">${esc(t("filterPrice"))}</label>
              <select id="f-price" data-filter="price">${opt("", t("priceAny"), f.price)}${opt("u60", t("priceU60"), f.price)}${opt("60to90", t("price60to90"), f.price)}${opt("o90", t("priceO90"), f.price)}</select>
            </div>
            <div class="field">
              <label for="f-dur">${esc(t("filterDuration"))}</label>
              <select id="f-dur" data-filter="dur">${opt("", t("durAny"), f.dur)}${opt("u2", t("durUpTo2"), f.dur)}${opt("2to3", t("dur2to3"), f.dur)}${opt("3to4", t("dur3to4"), f.dur)}</select>
            </div>
            <div class="field">
              <label for="f-sort">${esc(t("sortLabel"))}</label>
              <select id="f-sort" data-filter="sort">${opt("rec", t("sortRec"), f.sort)}${opt("low", t("sortLow"), f.sort)}${opt("high", t("sortHigh"), f.sort)}${opt("short", t("sortShort"), f.sort)}</select>
            </div>
          </div>
          <div class="results-bar">
            <p id="results-count" aria-live="polite"></p>
            <div class="results-actions">
              <label class="toggle"><input type="checkbox" id="f-saved" ${f.saved ? "checked" : ""}><span>${icon("heart")}${esc(t("savedOnly"))}</span></label>
              <button type="button" class="text-link" id="clear-filters">${esc(t("clearFilters"))}</button>
            </div>
          </div>
        </div>
        <div id="results" class="card-grid"></div>
      </div>
    </section>`;
  }

  function renderResults() {
    const list = filterExperiences();
    const box = document.getElementById("results");
    const count = document.getElementById("results-count");
    if (!box) return;
    count.textContent = t("results")(list.length);
    box.innerHTML = list.length
      ? list.map(card).join("")
      : `<div class="empty">${icon("search")}<h3>${esc(t("noResults"))}</h3><p>${esc(t("noResultsHint"))}</p><button type="button" class="btn btn-outline" data-action="clear-filters">${esc(t("clearFilters"))}</button></div>`;
    observeReveal();
  }

  function bindExplore() {
    const search = document.getElementById("search");
    let timer;
    search.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        state.filters.q = search.value;
        renderResults();
      }, 120);
    });
    app.querySelectorAll("select[data-filter]").forEach((sel) => {
      sel.addEventListener("change", () => {
        state.filters[sel.dataset.filter] = sel.value;
        renderResults();
      });
    });
    app.querySelectorAll(".cat-tabs .tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filters.cat = btn.dataset.cat;
        app.querySelectorAll(".cat-tabs .tab").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        renderResults();
      });
    });
    document.getElementById("f-saved").addEventListener("change", (e) => {
      state.filters.saved = e.target.checked;
      renderResults();
    });
    const clear = () => {
      state.filters = {
        q: "",
        city: "",
        cat: "",
        price: "",
        dur: "",
        sort: "rec",
        saved: false,
      };
      if (location.hash !== "#/explore") {
        location.hash = "#/explore";
      } else {
        render();
      }
    };
    document.getElementById("clear-filters").addEventListener("click", clear);
    app.addEventListener("click", (e) => {
      if (e.target.closest("[data-action='clear-filters']")) clear();
    });
    renderResults();
  }

  /* ---- Experience detail ---- */
  function viewDetail(id) {
    const exp = byId(id);
    if (!exp)
      return viewMissing(
        t("notFound"),
        t("notFoundText"),
        "#/explore",
        t("backToExplore"),
      );
    state.recent = [id]
      .concat(state.recent.filter((r) => r !== id))
      .slice(0, 6);
    store.set("recent", state.recent);
    const dates = upcomingDates(exp, 6);
    const similar = DATA.experiences
      .filter(
        (e) =>
          e.id !== id && (e.category === exp.category || e.city === exp.city),
      )
      .slice(0, 3);

    return `
    <article class="detail">
      <div class="container">
        <a class="back-link" href="#/explore">${icon("back", "dir-icon")} ${esc(t("backToExplore"))}</a>
      </div>
      <div class="container detail-grid">
        <div class="detail-main">
          <div class="detail-media">${img(exp, "", true)}${favButton(exp)}</div>
          <div class="detail-head">
            <div class="chips"><span class="chip">${esc(L(DATA.categories[exp.category]))}</span></div>
            <h1>${esc(L(exp.title))}</h1>
            <p class="detail-loc">${icon("pin")} <span><strong>${esc(L(DATA.cities[exp.city]))}</strong> · ${esc(L(exp.location))}</span></p>
          </div>
          <dl class="facts">
            <div>${icon("clock")}<dt>${esc(t("duration"))}</dt><dd>${esc(fmtHours(exp.duration))}</dd></div>
            <div>${icon("users")}<dt>${esc(t("groupSize"))}</dt><dd>${esc(t("upTo")(exp.groupMax))}</dd></div>
            <div>${icon("globe")}<dt>${esc(t("language"))}</dt><dd>${esc(L(exp.language))}</dd></div>
            <div>${icon("tag")}<dt>${esc(t("price"))}</dt><dd>${esc(fmtSAR(exp.price))} <small>${esc(t("perPerson"))}</small></dd></div>
          </dl>

          <section class="detail-section">
            <h2>${esc(t("aboutExp"))}</h2>
            <p>${esc(L(exp.description))}</p>
          </section>
          <div class="two-col">
            <section class="detail-section">
              <h2>${esc(t("whatLearn"))}</h2>
              <ul class="tick-list">${L(exp.learn)
                .map((x) => `<li>${icon("check")}<span>${esc(x)}</span></li>`)
                .join("")}</ul>
            </section>
            <section class="detail-section">
              <h2>${esc(t("whatIncluded"))}</h2>
              <ul class="tick-list">${L(exp.included)
                .map((x) => `<li>${icon("check")}<span>${esc(x)}</span></li>`)
                .join("")}</ul>
            </section>
          </div>

          <section class="detail-section host-card">
            <h2>${esc(t("meetHost"))}</h2>
            <div class="host-row">
              <span class="avatar" aria-hidden="true">${esc(L(exp.host.name).trim().charAt(0))}</span>
              <div>
                <p class="host-name">${esc(L(exp.host.name))}</p>
                <p class="host-role">${esc(L(exp.host.role))}</p>
              </div>
            </div>
            <p>${esc(L(exp.host.bio))}</p>
          </section>

        </div>

        <aside class="detail-side">
          <div class="book-card">
            <p class="book-card-price"><strong>${esc(fmtSAR(exp.price))}</strong> <span>${esc(t("perPerson"))}</span></p>
            <h2>${esc(t("demoAvail"))}</h2>
            <p class="muted small">${esc(t("demoAvailSub"))}</p>
            <div class="date-chips">
              ${dates.map((d) => `<a class="date-chip" href="#/book/${exp.id}?date=${d}">${esc(fmtDate(d))}</a>`).join("")}
            </div>
            <p class="muted small">${icon("clock")} ${esc(exp.times.map(fmtTime).join(" · "))}</p>
            <a class="btn btn-primary btn-block" href="#/book/${exp.id}">${esc(t("bookThis"))}</a>
          </div>
        </aside>
      </div>

      ${similar.length ? `<section class="section"><div class="container">${sectionHead(state.lang === "ar" ? "تجارب مشابهة" : "You may also like")}<div class="card-grid card-scroll">${similar.map(card).join("")}</div></div></section>` : ""}

      <div class="sticky-book" role="region" aria-label="${esc(t("bookNow"))}">
        <p><strong>${esc(fmtSAR(exp.price))}</strong> <span>${esc(t("perPerson"))}</span></p>
        <a class="btn btn-primary" href="#/book/${exp.id}">${esc(t("bookNow"))}</a>
      </div>
    </article>`;
  }

  /* ---- Booking flow ---- */
  function viewBook(id, query) {
    const exp = id ? byId(id) : null;
    const prev = state.booking;
    if (exp) {
      const keep = prev && prev.expId === exp.id && prev.step < 5;
      state.booking = keep
        ? prev
        : { expId: exp.id, date: null, time: null, guests: 1, step: 2 };
      if (query.date && upcomingDates(exp, 8).indexOf(query.date) !== -1) {
        state.booking.date = query.date;
        if (exp.times.indexOf(state.booking.time) === -1)
          state.booking.time = null;
        state.booking.step = 2;
      }
    } else {
      state.booking = {
        expId: null,
        date: null,
        time: null,
        guests: 1,
        step: 1,
      };
    }
    return `
    <section class="page-head page-head-sm">
      <div class="container">
        <h1>${esc(t("bookTitle"))}</h1>
        <p>${esc(t("bookSub"))}</p>
      </div>
    </section>
    <section class="section section-tight">
      <div class="container booking-wrap">
        <ol class="stepper" id="stepper" aria-label="${esc(t("bookTitle"))}"></ol>
        <div class="booking-panel" id="booking-panel"></div>
      </div>
    </section>`;
  }

  function renderStepper() {
    const el = document.getElementById("stepper");
    if (!el) return;
    const s = state.booking.step;
    el.innerHTML = t("steps")
      .map((label, i) => {
        const n = i + 1;
        const cls = n < s ? "is-done" : n === s ? "is-current" : "";
        return `<li class="${cls}" ${n === s ? 'aria-current="step"' : ""}><span class="step-dot">${n < s ? icon("check") : n}</span><span class="step-label">${esc(label)}</span></li>`;
      })
      .join("");
  }

  function bookingSummaryRows(b, exp) {
    const total = exp.price * b.guests;
    return `<dl class="summary">
      <div><dt>${esc(t("steps")[0])}</dt><dd>${esc(L(exp.title))}<small>${esc(L(DATA.cities[exp.city]))} · ${esc(fmtHours(exp.duration))}</small></dd></div>
      <div><dt>${esc(t("date"))}</dt><dd>${esc(fmtDate(b.date, true))}</dd></div>
      <div><dt>${esc(t("time"))}</dt><dd>${esc(fmtTime(b.time))}</dd></div>
      <div><dt>${esc(t("participants"))}</dt><dd>${esc(t("guestsN")(b.guests))}</dd></div>
      <div><dt>${esc(t("pricePer"))}</dt><dd>${esc(fmtSAR(exp.price))}</dd></div>
      <div class="summary-total"><dt>${esc(t("total"))}</dt><dd>${esc(fmtSAR(total))}<small>${esc(fmtSAR(exp.price))} × ${esc(fmtNum(b.guests))}</small></dd></div>
    </dl>`;
  }

  function selectedExpBar(exp, step) {
    return `<div class="sel-exp">
      <div class="sel-exp-media">${img(exp)}</div>
      <div class="sel-exp-text"><p class="sel-exp-title">${esc(L(exp.title))}</p><p class="muted small">${esc(L(DATA.cities[exp.city]))} · ${esc(fmtHours(exp.duration))} · ${esc(fmtSAR(exp.price))} ${esc(t("perPerson"))}</p></div>
      ${step < 5 ? `<button type="button" class="text-link" data-go="1">${esc(t("change"))}</button>` : ""}
    </div>`;
  }

  function renderBooking() {
    const panel = document.getElementById("booking-panel");
    if (!panel) return;
    const b = state.booking;
    const exp = b.expId ? byId(b.expId) : null;
    renderStepper();
    let html = "";

    if (b.step === 1 || !exp) {
      html = `<h2>${esc(t("step1Title"))}</h2>
      <div class="pick-grid" role="radiogroup" aria-label="${esc(t("step1Title"))}">
        ${DATA.experiences
          .map(
            (e) => `
          <button type="button" class="pick ${b.expId === e.id ? "is-selected" : ""}" role="radio" aria-checked="${b.expId === e.id}" data-pick="${e.id}">
            <span class="pick-media">${img(e)}</span>
            <span class="pick-text"><strong>${esc(L(e.title))}</strong><small>${esc(L(DATA.cities[e.city]))} · ${esc(fmtHours(e.duration))}</small><span class="pick-price">${esc(fmtSAR(e.price))}</span></span>
          </button>`,
          )
          .join("")}
      </div>`;
    } else if (b.step === 2) {
      const dates = upcomingDates(exp, 8);
      html = `${selectedExpBar(exp, 2)}
      <h2>${esc(t("step2Title"))}</h2>
      <fieldset class="choice-set"><legend>${esc(t("date"))}</legend>
        <div class="date-grid">
          ${dates
            .map((d) => {
              const dt = parseISO(d);
              const wd = new Intl.DateTimeFormat(locale(), {
                weekday: "short",
              }).format(dt);
              const mo = new Intl.DateTimeFormat(locale(), {
                month: "short",
              }).format(dt);
              return `<label class="date-opt"><input type="radio" name="date" value="${d}" ${b.date === d ? "checked" : ""}><span><small>${esc(wd)}</small><strong>${esc(fmtNum(dt.getDate()))}</strong><small>${esc(mo)}</small></span></label>`;
            })
            .join("")}
        </div>
      </fieldset>
      <fieldset class="choice-set"><legend>${esc(t("time"))}</legend>
        ${b.date ? `<div class="time-grid">${exp.times.map((tm) => `<label class="time-opt"><input type="radio" name="time" value="${tm}" ${b.time === tm ? "checked" : ""}><span>${icon("clock")}${esc(fmtTime(tm))}</span></label>`).join("")}</div>` : `<p class="muted small">${esc(t("chooseDateFirst"))}</p>`}
      </fieldset>
      <div class="booking-actions">
        <button type="button" class="btn btn-ghost" data-go="1">${icon("back", "dir-icon")} ${esc(t("back"))}</button>
        <button type="button" class="btn btn-primary" data-go="3" ${b.date && b.time ? "" : "disabled"}>${esc(t("continue"))} ${icon("arrow", "dir-icon")}</button>
      </div>`;
    } else if (b.step === 3) {
      html = `${selectedExpBar(exp, 3)}
      <h2>${esc(t("step3Title"))}</h2>
      <div class="guests">
        <button type="button" class="round-btn" data-guests="-1" aria-label="${esc(t("decrease"))}" ${b.guests <= 1 ? "disabled" : ""}>${icon("minus")}</button>
        <output class="guests-num" aria-live="polite" aria-label="${esc(t("participants"))}">${esc(fmtNum(b.guests))}</output>
        <button type="button" class="round-btn" data-guests="1" aria-label="${esc(t("increase"))}" ${b.guests >= exp.groupMax ? "disabled" : ""}>${icon("plus")}</button>
      </div>
      <p class="center muted small">${esc(t("participantsHint")(exp.groupMax))}</p>
      <div class="live-total"><span>${esc(fmtSAR(exp.price))} × ${esc(fmtNum(b.guests))}</span><strong>${esc(fmtSAR(exp.price * b.guests))}</strong></div>
      <div class="booking-actions">
        <button type="button" class="btn btn-ghost" data-go="2">${icon("back", "dir-icon")} ${esc(t("back"))}</button>
        <button type="button" class="btn btn-primary" data-go="4">${esc(t("continue"))} ${icon("arrow", "dir-icon")}</button>
      </div>`;
    } else if (b.step === 4) {
      html = `<h2>${esc(t("step4Title"))}</h2>
      ${bookingSummaryRows(b, exp)}
      ${disclaimer(t("commissionNote"), "notice-soft")}
      <div class="booking-actions">
        <button type="button" class="btn btn-ghost" data-go="3">${icon("back", "dir-icon")} ${esc(t("back"))}</button>
        <button type="button" class="btn btn-primary btn-lg" data-action="confirm">${icon("check")} ${esc(t("confirmDemo"))}</button>
      </div>`;
    } else if (b.step === 5) {
      const bk = state.bookings.find((x) => x.ref === b.ref);
      html = bk ? successBlock(bk) : "";
    }
    panel.innerHTML = html;
    observeReveal();
  }

  function successBlock(bk) {
    const exp = byId(bk.expId);
    return `<div class="success">
      <div class="success-mark" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="m15 27 7 7 15-16"/></svg></div>
      <h2>${esc(t("successTitle"))}</h2>
      <p class="muted">${esc(t("successSub"))}</p>
      <div class="ref-box"><span>${esc(t("reference"))}</span><strong>${esc(bk.ref)}</strong></div>
      <dl class="summary summary-compact">
        <div><dt>${esc(t("steps")[0])}</dt><dd>${esc(exp ? L(exp.title) : bk.expId)}</dd></div>
        <div><dt>${esc(t("date"))}</dt><dd>${esc(fmtDate(bk.date, true))} · ${esc(fmtTime(bk.time))}</dd></div>
        <div><dt>${esc(t("participants"))}</dt><dd>${esc(t("guestsN")(bk.guests))}</dd></div>
        <div class="summary-total"><dt>${esc(t("total"))}</dt><dd>${esc(fmtSAR(bk.total))}</dd></div>
      </dl>
      <div class="success-actions">
        <a class="btn btn-primary" href="#/explore">${esc(t("exploreMore"))}</a>
        <a class="btn btn-outline" href="#/booking/${esc(bk.ref)}">${esc(t("viewBooking"))}</a>
      </div>
    </div>`;
  }

  function bindBooking() {
    const panel = document.getElementById("booking-panel");
    panel.addEventListener("click", (e) => {
      const b = state.booking;
      const pick = e.target.closest("[data-pick]");
      if (pick) {
        const changed = b.expId !== pick.dataset.pick;
        b.expId = pick.dataset.pick;
        if (changed) {
          b.date = null;
          b.time = null;
          b.guests = 1;
        }
        b.step = 2;
        history.replaceState(null, "", "#/book/" + b.expId);
        renderBooking();
        scrollToPanel();
        return;
      }
      const go = e.target.closest("[data-go]");
      if (go && !go.disabled) {
        b.step = Number(go.dataset.go);
        renderBooking();
        scrollToPanel();
        return;
      }
      const g = e.target.closest("[data-guests]");
      if (g && !g.disabled) {
        const exp = byId(b.expId);
        b.guests = Math.min(
          exp.groupMax,
          Math.max(1, b.guests + Number(g.dataset.guests)),
        );
        renderBooking();
        const again = panel.querySelector(
          `[data-guests="${g.dataset.guests}"]`,
        );
        if (again && !again.disabled) again.focus();
        return;
      }
      if (e.target.closest("[data-action='confirm']")) {
        const exp = byId(b.expId);
        let ref = makeRef();
        while (state.bookings.some((x) => x.ref === ref)) ref = makeRef();
        const bk = {
          ref,
          expId: exp.id,
          date: b.date,
          time: b.time,
          guests: b.guests,
          price: exp.price,
          total: exp.price * b.guests,
          createdAt: new Date().toISOString(),
        };
        state.bookings.unshift(bk);
        store.set("bookings", state.bookings);
        b.ref = ref;
        b.step = 5;
        renderBooking();
        scrollToPanel();
      }
    });
    panel.addEventListener("change", (e) => {
      const b = state.booking;
      if (e.target.name === "date") {
        b.date = e.target.value;
        const exp = byId(b.expId);
        if (exp.times.length === 1) b.time = exp.times[0];
        renderBooking();
        const tfocus =
          panel.querySelector('input[name="time"]:checked') ||
          panel.querySelector('input[name="time"]');
        if (tfocus) tfocus.focus();
      } else if (e.target.name === "time") {
        b.time = e.target.value;
        const btn = panel.querySelector('[data-go="3"]');
        if (btn) btn.disabled = !(b.date && b.time);
      }
    });
    renderBooking();
  }

  function scrollToPanel() {
    const el = document.getElementById("stepper");
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }

  /* ---- Bookings ---- */
  function viewBookings() {
    const list = state.bookings;
    return `
    <section class="page-head page-head-sm">
      <div class="container"><h1>${esc(t("bookingsTitle"))}</h1><p>${esc(t("bookingsSub"))}</p></div>
    </section>
    <section class="section section-tight">
      <div class="container narrow">
        ${
          list.length
            ? `
          <ul class="booking-list">
            ${list
              .map((bk) => {
                const exp = byId(bk.expId);
                if (!exp) return "";
                return `<li class="booking-item">
                <div class="booking-item-media">${img(exp)}</div>
                <div class="booking-item-body">
                  <p class="ref-small">${esc(bk.ref)}</p>
                  <h3><a href="#/booking/${esc(bk.ref)}">${esc(L(exp.title))}</a></h3>
                  <p class="muted small">${esc(fmtDate(bk.date))} · ${esc(fmtTime(bk.time))} · ${esc(t("guestsN")(bk.guests))}</p>
                  <p class="booking-item-total">${esc(fmtSAR(bk.total))}</p>
                </div>
                <button type="button" class="icon-btn" data-remove="${esc(bk.ref)}" aria-label="${esc(t("removeBooking"))} ${esc(bk.ref)}">${icon("trash")}</button>
              </li>`;
              })
              .join("")}
          </ul>
          <div class="center"><button type="button" class="text-link" id="clear-bookings">${esc(t("clearAll"))}</button></div>`
            : `<div class="empty">${icon("calendar")}<h3>${esc(t("noBookings"))}</h3><a class="btn btn-primary" href="#/book">${esc(t("noBookingsCta"))}</a></div>`
        }
      </div>
    </section>`;
  }

  function bindBookings() {
    app.addEventListener("click", (e) => {
      const rm = e.target.closest("[data-remove]");
      if (rm) {
        state.bookings = state.bookings.filter(
          (b) => b.ref !== rm.dataset.remove,
        );
        store.set("bookings", state.bookings);
        toast(t("removedBooking"));
        render();
      }
      if (e.target.closest("#clear-bookings")) {
        state.bookings = [];
        store.set("bookings", state.bookings);
        toast(t("clearedBookings"));
        render();
      }
    });
  }

  function viewBookingDetail(ref) {
    const bk = state.bookings.find((b) => b.ref === ref);
    if (!bk)
      return viewMissing(
        t("bookingNotFound"),
        t("bookingNotFoundText"),
        "#/bookings",
        t("bookingsTitle"),
      );
    const exp = byId(bk.expId);
    return `
    <section class="section">
      <div class="container narrow">
        <a class="back-link" href="#/bookings">${icon("back", "dir-icon")} ${esc(t("bookingsTitle"))}</a>
        <div class="ticket">
          <div class="ticket-media">${exp ? img(exp) : ""}</div>
          <div class="ticket-body">
            <span class="badge">${esc(t("statusDemo"))}</span>
            <h1>${esc(exp ? L(exp.title) : bk.expId)}</h1>
            <p class="muted">${exp ? `${esc(L(DATA.cities[exp.city]))} · ${esc(L(exp.location))}` : ""}</p>
            <div class="ref-box"><span>${esc(t("reference"))}</span><strong>${esc(bk.ref)}</strong></div>
            <dl class="summary summary-compact">
              <div><dt>${esc(t("date"))}</dt><dd>${esc(fmtDate(bk.date, true))}</dd></div>
              <div><dt>${esc(t("time"))}</dt><dd>${esc(fmtTime(bk.time))}</dd></div>
              <div><dt>${esc(t("participants"))}</dt><dd>${esc(t("guestsN")(bk.guests))}</dd></div>
              <div><dt>${esc(t("pricePer"))}</dt><dd>${esc(fmtSAR(bk.price))}</dd></div>
              <div class="summary-total"><dt>${esc(t("total"))}</dt><dd>${esc(fmtSAR(bk.total))}</dd></div>
              <div><dt>${esc(t("bookedOn"))}</dt><dd>${esc(fmtDate(toISO(new Date(bk.createdAt))))}</dd></div>
            </dl>
            <div class="success-actions">
              <a class="btn btn-primary" href="#/explore">${esc(t("exploreMore"))}</a>
              ${exp ? `<a class="btn btn-outline" href="#/experience/${exp.id}">${esc(t("viewDetails"))}</a>` : ""}
            </div>
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ---- How it works ---- */
  function viewHow() {
    const steps = t("how");
    return `
    <section class="page-head">
      <div class="container"><h1>${esc(t("howTitle"))}</h1><p>${esc(t("howSub"))}</p></div>
    </section>
    <section class="section section-tight">
      <div class="container">
        <div class="how">
          <ol class="how-steps" role="tablist" aria-label="${esc(t("howTitle"))}">
            ${steps
              .map(
                ([ic, h, p], i) => `
              <li role="presentation">
                <button type="button" role="tab" id="how-tab-${i}" class="how-step ${i === 0 ? "is-active" : ""}" aria-selected="${i === 0}" aria-controls="how-panel" data-how="${i}" ${i === 0 ? "" : 'tabindex="-1"'}>
                  <span class="how-num">${i + 1}</span>
                  <span class="how-icon">${icon(ic)}</span>
                  <span class="how-text"><strong>${esc(h)}</strong><small>${esc(p)}</small></span>
                </button>
              </li>`,
              )
              .join("")}
          </ol>
          <div class="how-panel" id="how-panel" role="tabpanel" aria-labelledby="how-tab-0"></div>
        </div>
        <div class="center how-cta"><a class="btn btn-primary btn-lg" href="#/book">${esc(t("howTry"))} ${icon("arrow", "dir-icon")}</a></div>
      </div>
    </section>
    <section class="section section-ivory">
      <div class="container">
        ${sectionHead(t("howForHosts"))}
        <ol class="host-flow">
          ${t("howHostSteps")
            .map(
              (s, i) =>
                `<li class="reveal"><span class="journey-num">${i + 1}</span><span>${esc(s)}</span></li>`,
            )
            .join("")}
        </ol>
      </div>
    </section>`;
  }

  function howPanelHTML(i) {
    const [ic, h, p, more] = t("how")[i];
    const exp = byId("saudi-coffee-alahsa");
    const mock = [
      `<div class="mock-search">${icon("search")}<span>${state.lang === "ar" ? "قهوة" : "coffee"}</span></div><div class="mock-cards"><div class="mock-card">${img(exp)}</div><div class="mock-card">${img(byId("calligraphy-diriyah"))}</div></div>`,
      `<div class="mock-dates">${upcomingDates(exp, 4)
        .map(
          (d, k) =>
            `<span class="${k === 1 ? "on" : ""}">${esc(fmtDate(d))}</span>`,
        )
        .join(
          "",
        )}</div><div class="mock-times">${exp.times.map((tm, k) => `<span class="${k === 0 ? "on" : ""}">${esc(fmtTime(tm))}</span>`).join("")}</div>`,
      `<div class="mock-total"><span>${esc(fmtSAR(exp.price))} × ${esc(fmtNum(2))}</span><strong>${esc(fmtSAR(exp.price * 2))}</strong></div><span class="mock-btn">${esc(t("confirmDemo"))}</span>`,
      `<div class="mock-exp">${img(exp)}<p>${esc(L(exp.title))}</p></div>`,
    ][i];
    return `<div class="how-panel-inner">
      <div class="how-copy"><span class="how-icon lg">${icon(ic)}</span><h2>${i + 1}. ${esc(h)}</h2><p>${esc(more)}</p></div>
      <div class="phone" aria-hidden="true"><div class="phone-screen">${mock}</div></div>
    </div>`;
  }

  let howTimer = null;
  function bindHow() {
    const panel = document.getElementById("how-panel");
    const tabs = Array.from(app.querySelectorAll(".how-step"));
    let current = 0;
    const show = (i, focus) => {
      current = i;
      tabs.forEach((b, k) => {
        const on = k === i;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", "how-tab-" + i);
      panel.innerHTML = howPanelHTML(i);
      if (focus) tabs[i].focus();
    };
    const stop = () => {
      if (howTimer) {
        clearInterval(howTimer);
        howTimer = null;
      }
    };
    tabs.forEach((b, i) => {
      b.addEventListener("click", () => {
        stop();
        show(i);
      });
      b.addEventListener("keydown", (e) => {
        const rtl = state.lang === "ar";
        let n = null;
        if (
          e.key === "ArrowDown" ||
          e.key === (rtl ? "ArrowLeft" : "ArrowRight")
        )
          n = (current + 1) % tabs.length;
        if (e.key === "ArrowUp" || e.key === (rtl ? "ArrowRight" : "ArrowLeft"))
          n = (current - 1 + tabs.length) % tabs.length;
        if (n !== null) {
          e.preventDefault();
          stop();
          show(n, true);
        }
      });
    });
    show(0);
    if (!prefersReducedMotion()) {
      howTimer = setInterval(() => {
        if (!document.body.contains(panel)) return stop();
        show((current + 1) % tabs.length);
      }, 4500);
    }
  }

  /* ---- Become a host ---- */
  function viewHost() {
    const f = state.hostForm || defaultHostForm();
    state.hostForm = f;
    return `
    <section class="page-head page-head-host">
      <div class="container host-hero">
        <div>
          <p class="eyebrow">${esc(t("navHost"))}</p>
          <h1>${esc(t("hostTitle"))}</h1>
          <p>${esc(t("hostSub"))}</p>
          <a class="btn btn-primary" href="#host-form">${esc(t("formTitle"))}</a>
        </div>
        <ul class="who-list">
          ${t("hostWhoList")
            .map(
              ([ic, label]) => `<li>${icon(ic)}<span>${esc(label)}</span></li>`,
            )
            .join("")}
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="container">
        ${sectionHead(t("hostBenefits"))}
        <div class="benefit-grid">
          ${t("hostBenefitList")
            .map(
              ([ic, h, p]) =>
                `<div class="benefit reveal"><span class="why-icon">${icon(ic)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`,
            )
            .join("")}
        </div>
      </div>
    </section>

    <section class="section section-ivory">
      <div class="container calc">
        <div class="calc-copy">
          <h2>${esc(t("calcTitle"))}</h2>
          <p>${esc(t("calcSub"))}</p>
          <div class="range-field">
            <label for="calc-price">${esc(t("calcPrice"))} <output id="calc-price-out"></output></label>
            <input type="range" id="calc-price" min="50" max="200" step="5" value="90">
          </div>
          <div class="range-field">
            <label for="calc-guests">${esc(t("calcGuests"))} <output id="calc-guests-out"></output></label>
            <input type="range" id="calc-guests" min="5" max="200" step="5" value="40">
          </div>
        </div>
        <dl class="calc-result">
          <div><dt>${esc(t("calcGross"))}</dt><dd id="calc-gross"></dd></div>
          <div><dt>${esc(t("calcFee"))}</dt><dd id="calc-fee"></dd></div>
          <div class="calc-net"><dt>${esc(t("calcNet"))}</dt><dd id="calc-net"></dd></div>
          <p class="tiny">${esc(t("calcNote"))}</p>
        </dl>
      </div>
    </section>

    <section class="section" id="host-form">
      <div class="container narrow">
        <div class="form-card" id="host-form-card">${hostFormHTML(f)}</div>
      </div>
    </section>`;
  }

  function defaultHostForm() {
    return {
      name: t("fNameVal"),
      city: "alahsa",
      cat: "food",
      title: t("fTitleVal"),
      desc: t("fDescVal"),
      done: false,
    };
  }

  function hostFormHTML(f) {
    if (f.done) {
      return `<div class="success success-host">
        <div class="success-mark" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="m15 27 7 7 15-16"/></svg></div>
        <h2>${esc(t("hostSuccess"))}</h2>
        <p class="muted">${esc(t("hostSuccessSub"))}</p>
        <div class="preview-card">
          <span class="chip">${esc(L(DATA.categories[f.cat]))}</span>
          <h3>${esc(f.title)}</h3>
          <p class="exp-meta">${icon("pin")}<span>${esc(L(DATA.cities[f.city]))}</span></p>
          <p>${esc(f.desc)}</p>
          <p class="exp-host">${esc(t("hostedBy"))} <strong>${esc(f.name)}</strong></p>
        </div>
        <div class="success-actions">
          <button type="button" class="btn btn-outline" data-action="host-edit">${esc(t("hostAgain"))}</button>
          <a class="btn btn-primary" href="#/explore">${esc(t("exploreMore"))}</a>
        </div>
      </div>`;
    }
    return `<h2>${esc(t("formTitle"))}</h2>
      <form id="host-form-el" novalidate>
        <div class="form-grid">
          <div class="field">
            <label for="h-name">${esc(t("fName"))}</label>
            <input id="h-name" name="name" type="text" maxlength="60" required value="${esc(f.name)}" autocomplete="off">
            <p class="field-error" id="h-name-err" hidden>${esc(t("fRequired"))}</p>
          </div>
          <div class="field">
            <label for="h-city">${esc(t("fCity"))}</label>
            <select id="h-city" name="city">${Object.keys(DATA.cities)
              .map((c) => opt(c, L(DATA.cities[c]), f.city))
              .join("")}</select>
          </div>
          <div class="field">
            <label for="h-cat">${esc(t("fCategory"))}</label>
            <select id="h-cat" name="cat">${Object.keys(DATA.categories)
              .map((c) => opt(c, L(DATA.categories[c]), f.cat))
              .join("")}</select>
          </div>
          <div class="field field-full">
            <label for="h-title">${esc(t("fExpTitle"))}</label>
            <input id="h-title" name="title" type="text" maxlength="80" required value="${esc(f.title)}" autocomplete="off">
            <p class="field-error" id="h-title-err" hidden>${esc(t("fRequired"))}</p>
          </div>
          <div class="field field-full">
            <label for="h-desc">${esc(t("fDesc"))}</label>
            <textarea id="h-desc" name="desc" rows="4" maxlength="300" required>${esc(f.desc)}</textarea>
            <p class="field-error" id="h-desc-err" hidden>${esc(t("fRequired"))}</p>
          </div>
        </div>
        <div class="booking-actions">
          <button type="button" class="btn btn-ghost" data-action="host-reset">${esc(t("fReset"))}</button>
          <button type="submit" class="btn btn-primary">${esc(t("fSubmit"))}</button>
        </div>
      </form>`;
  }

  function bindHost() {
    const price = document.getElementById("calc-price");
    const guests = document.getElementById("calc-guests");
    const updateCalc = () => {
      const p = Number(price.value),
        g = Number(guests.value);
      const gross = p * g,
        fee = gross * 0.15,
        net = gross - fee;
      document.getElementById("calc-price-out").textContent = fmtSAR(p);
      document.getElementById("calc-guests-out").textContent = fmtNum(g);
      document.getElementById("calc-gross").textContent = fmtSAR(gross);
      document.getElementById("calc-fee").textContent = "− " + fmtSAR(fee);
      document.getElementById("calc-net").textContent = fmtSAR(net);
    };
    price.addEventListener("input", updateCalc);
    guests.addEventListener("input", updateCalc);
    updateCalc();

    const cardEl = document.getElementById("host-form-card");
    const rerender = () => {
      cardEl.innerHTML = hostFormHTML(state.hostForm);
      bindHostForm();
    };
    cardEl.addEventListener("click", (e) => {
      if (e.target.closest("[data-action='host-edit']")) {
        state.hostForm.done = false;
        rerender();
      }
      if (e.target.closest("[data-action='host-reset']")) {
        state.hostForm = defaultHostForm();
        rerender();
      }
    });
    function bindHostForm() {
      const form = document.getElementById("host-form-el");
      if (!form) return;
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = {
          name: form.name.value.trim(),
          city: form.city.value,
          cat: form.cat.value,
          title: form.title.value.trim(),
          desc: form.desc.value.trim(),
        };
        let firstBad = null;
        ["name", "title", "desc"].forEach((k) => {
          const bad = !data[k];
          const input = form[k];
          input.setAttribute("aria-invalid", String(bad));
          const err = document.getElementById("h-" + k + "-err");
          err.hidden = !bad;
          if (bad) input.setAttribute("aria-describedby", err.id);
          else input.removeAttribute("aria-describedby");
          if (bad && !firstBad) firstBad = input;
        });
        if (firstBad) {
          firstBad.focus();
          return;
        }
        state.hostForm = Object.assign(data, { done: true });
        rerender();
        cardEl.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
        toast(t("hostSuccess"));
      });
    }
    bindHostForm();
  }

  /* ---- About ---- */
  function viewAbout() {
    const blocks = [
      ["problem", "problemText", "info"],
      ["mission", "missionText", "heart"],
      ["vision", "visionText", "eye"],
    ];
    return `
    <section class="page-head page-head-about">
      <div class="container about-hero">
        <img src="assets/athar-logo.png" alt="Athar logo — أثر" class="about-logo" width="412" height="256">
        <div>
          <h1>${esc(t("aboutTitle"))}</h1>
          <p class="lead">${esc(t("aboutSub"))}</p>
          <p class="quote">${esc(t("tagline"))}</p>
          <p class="muted">${esc(t("aboutNameMeaning"))}</p>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="about-grid">
          ${blocks.map(([h, p, ic]) => `<div class="about-card reveal"><span class="why-icon">${icon(ic)}</span><h2>${esc(t(h))}</h2><p>${esc(t(p))}</p></div>`).join("")}
        </div>
        <div class="diff-card reveal">
          <div>
            <h2>${esc(t("diff"))}</h2>
            <p class="lead">${esc(t("diffText"))}</p>
          </div>
          <ul class="tick-list">${t("diffList")
            .map((x) => `<li>${icon("check")}<span>${esc(x)}</span></li>`)
            .join("")}</ul>
        </div>
      </div>
    </section>
    <section class="section section-ivory">
      <div class="container">
        ${sectionHead(t("planTitle"), t("planSub"))}
        <dl class="plan-grid">
          ${t("plan")
            .map(
              ([v, l]) =>
                `<div class="plan-item reveal"><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`,
            )
            .join("")}
        </dl>
      </div>
    </section>
    <section class="section">
      <div class="container">
        <div class="center"><a class="btn btn-primary btn-lg" href="#/book">${esc(t("aboutCta"))} ${icon("arrow", "dir-icon")}</a></div>
      </div>
    </section>`;
  }

  function viewMissing(title, text, href, label) {
    return `<section class="section"><div class="container narrow"><div class="empty">${icon("search")}<h1>${esc(title)}</h1><p>${esc(text)}</p><a class="btn btn-primary" href="${href}">${esc(label)}</a></div></div></section>`;
  }

  /* ---------------------------------------------------------
     7. Router
     --------------------------------------------------------- */
  function parseHash() {
    const raw = (location.hash || "#/").replace(/^#/, "");
    const [path, qs] = raw.split("?");
    const parts = path.split("/").filter(Boolean);
    const query = {};
    (qs || "")
      .split("&")
      .filter(Boolean)
      .forEach((kv) => {
        const [k, v] = kv.split("=");
        query[decodeURIComponent(k)] = decodeURIComponent(v || "");
      });
    return {
      name: parts[0] || "home",
      param: parts[1] ? decodeURIComponent(parts[1]) : null,
      query,
    };
  }

  const TITLES = {
    home: null,
    explore: "navExplore",
    experience: null,
    book: "bookTitle",
    bookings: "bookingsTitle",
    booking: "bookingsTitle",
    how: "navHow",
    host: "navHost",
    about: "navAbout",
  };

  let lastRouteKey = "";
  function render() {
    const r = parseHash();
    if (howTimer) {
      clearInterval(howTimer);
      howTimer = null;
    }
    closeMenu();

    // Re-create #app to drop old delegated listeners
    const fresh = app.cloneNode(false);
    app.parentNode.replaceChild(fresh, app);
    app = fresh;

    let html = "",
      bind = null,
      title = null;
    switch (r.name) {
      case "home":
        html = viewHome();
        break;
      case "explore":
        html = viewExplore(r.query);
        bind = bindExplore;
        title = t("navExplore");
        break;
      case "experience": {
        html = viewDetail(r.param);
        const e = byId(r.param);
        title = e ? L(e.title) : t("notFound");
        break;
      }
      case "book":
        html = viewBook(r.param, r.query);
        bind = bindBooking;
        title = t("bookTitle");
        break;
      case "bookings":
        html = viewBookings();
        bind = bindBookings;
        title = t("bookingsTitle");
        break;
      case "booking":
        html = viewBookingDetail(r.param);
        title = r.param;
        break;
      case "how":
        html = viewHow();
        bind = bindHow;
        title = t("navHow");
        break;
      case "host":
        html = viewHost();
        bind = bindHost;
        title = t("navHost");
        break;
      case "about":
        html = viewAbout();
        title = t("navAbout");
        break;
      default:
        html = viewMissing(
          "404",
          state.lang === "ar" ? "الصفحة غير موجودة." : "Page not found.",
          "#/",
          t("navHome"),
        );
    }
    fresh.innerHTML = html;
    if (bind) bind();

    document.title =
      (title ? title + " · " : "") +
      (state.lang === "ar"
        ? "أثر · تجارب ثقافية سعودية"
        : "Athar · Saudi Cultural Experiences");
    setActiveNav(r.name);
    observeReveal();

    const key = r.name + "/" + (r.param || "");
    if (key !== lastRouteKey) {
      window.scrollTo(0, 0);
      if (lastRouteKey) fresh.focus({ preventScroll: true });
    }
    lastRouteKey = key;
  }

  function setActiveNav(name) {
    const map = { experience: "explore", booking: "bookings" };
    const active = map[name] || name;
    document.querySelectorAll("[data-route]").forEach((a) => {
      const on = a.dataset.route === active;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  /* ---------------------------------------------------------
     8. Global UI: language, menu, favorites, toasts, reveal
     --------------------------------------------------------- */
  function applyLang() {
    const html = document.documentElement;
    html.lang = state.lang;
    html.dir = state.lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = t(el.dataset.i18n);
      if (typeof v === "string") el.textContent = v;
    });
    const btn = document.getElementById("lang-toggle");
    btn.querySelector(".lang-label").textContent =
      state.lang === "ar" ? "English" : "العربية";
    btn.setAttribute("aria-label", t("langSwitch"));
    const mt = document.getElementById("menu-toggle");
    mt.setAttribute(
      "aria-label",
      document.body.classList.contains("menu-open")
        ? t("menuClose")
        : t("menuOpen"),
    );
  }

  function closeMenu() {
    document.body.classList.remove("menu-open");
    const mt = document.getElementById("menu-toggle");
    mt.setAttribute("aria-expanded", "false");
    mt.setAttribute("aria-label", t("menuOpen"));
  }

  function toast(msg) {
    const region = document.getElementById("toast-region");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    region.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    setTimeout(() => {
      el.classList.remove("is-in");
      setTimeout(() => el.remove(), 300);
    }, 2600);
  }

  const prefersReducedMotion = () =>
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let io = null;
  function observeReveal() {
    const els = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window) || prefersReducedMotion()) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!io) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-visible");
              io.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -40px 0px", threshold: 0.05 },
      );
    }
    els.forEach((el) => io.observe(el));
  }

  function init() {
    document.getElementById("lang-toggle").addEventListener("click", () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      store.set("lang", state.lang);
      if (state.hostForm && !state.hostForm.done) state.hostForm = null; // reload sample text in new language
      applyLang();
      const y = window.scrollY;
      lastRouteKey = "";
      render();
      window.scrollTo(0, y);
      toast(t("toastLang"));
    });

    const mt = document.getElementById("menu-toggle");
    mt.addEventListener("click", () => {
      const open = !document.body.classList.contains("menu-open");
      document.body.classList.toggle("menu-open", open);
      mt.setAttribute("aria-expanded", String(open));
      mt.setAttribute("aria-label", open ? t("menuClose") : t("menuOpen"));
    });
    document.getElementById("main-nav").addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        closeMenu();
        mt.focus();
      }
    });

    // Favorites (delegated, works on every view)
    document.addEventListener("click", (e) => {
      const fav = e.target.closest("[data-fav]");
      if (!fav) return;
      e.preventDefault();
      const id = fav.dataset.fav;
      const i = state.favorites.indexOf(id);
      if (i === -1) state.favorites.push(id);
      else state.favorites.splice(i, 1);
      store.set("favorites", state.favorites);
      const on = i === -1;
      const exp = byId(id);
      document.querySelectorAll(`[data-fav="${id}"]`).forEach((b) => {
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
        b.setAttribute(
          "aria-label",
          `${on ? t("saved") : t("save")}: ${L(exp.title)}`,
        );
      });
      toast(on ? t("savedToast") : t("removedToast"));
      if (state.filters.saved && document.getElementById("results"))
        renderResults();
    });

    // Image fallback: if an image fails, show the styled pattern behind it
    document.addEventListener(
      "error",
      (e) => {
        const el = e.target;
        if (
          el &&
          el.tagName === "IMG" &&
          el.parentElement &&
          el.parentElement.classList.contains("media")
        ) {
          el.parentElement.classList.add("img-failed");
        }
      },
      true,
    );

    // In-page anchors such as #host-form should not trigger the router
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute("href");
      if (href.length > 1 && href.charAt(1) !== "/") {
        const target = document.getElementById(href.slice(1));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: prefersReducedMotion() ? "auto" : "smooth",
          });
        }
      }
    });

    window.addEventListener("hashchange", render);
    applyLang();
    render();
  }

  init();
})();
