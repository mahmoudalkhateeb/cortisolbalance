export type Lang = 'ar' | 'en';

export const MEDIA = {
  podcast: '/assets/aistudio/Video_Project_84fb8e39.m4a',
  qr: '/assets/aistudio/QR_989c3001.jpg',
  symptomsInfographic:
    '/assets/aistudio/9a277eb5-bff4-45ae-9440-d312ea79655e_f0be8d3d.jpg',
  professionalHelpInfographic:
    '/assets/aistudio/bade9b37-7534-430c-824c-d4c69a2c5b10_1b4ed059.jpg',
  universityInfographic:
    '/assets/aistudio/132e0bf2-906d-4837-b3d3-d84ef2045863_31418ab5.jpg',
} as const;

export interface SectionAnchor {
  id: string;
  num: string;
  label: string;
}

export interface CitedParagraph {
  text: string;
  citation?: string;
}

export interface SimpleWayItem {
  num: string;
  title: string;
  subtitle?: string;
  paragraphs: CitedParagraph[];
  highlights?: string[];
  hasBreathingGuide?: boolean;
}

export interface TitledItem {
  title: string;
  subtitle?: string;
  body: string;
}

export interface InfographicTranslation {
  title: string;
  subtitle?: string;
  groups: { heading?: string; items: string[] }[];
  remember?: string;
}

export interface ScienceSubsection {
  num: string;
  title: string;
  paragraphs: string[];
}

export interface PodcastChapter {
  id: string;
  time: number;
  timeLabel: string;
  title: string;
  subtitle?: string;
}

export interface ReferenceItem {
  id: string;
  citation: string;
  italicPart: string;
  afterItalic?: string;
  url: string;
  groups: ('coping' | 'symptoms' | 'science')[];
}

export interface SiteContent {
  metaTitle: string;
  brand: string;
  nav: {
    id: string;
    label: string;
  }[];
  ui: {
    skipToContent: string;
    menu: string;
    close: string;
    contentsHeading: string;
    enlargeImage: string;
    closeLightbox: string;
    imageFallback: string;
    showImageTranslation: string;
    hideImageTranslation: string;
    backToTop: string;
    readSimpleWays: string;
    listenPodcast: string;
    languageLabel: string;
  };
  sections: SectionAnchor[];
  intro: {
    kicker: string;
    title: string;
    subtitle: string;
    paragraphs: CitedParagraph[];
  };
  simpleWays: {
    kicker: string;
    title: string;
    items: SimpleWayItem[];
    closingText: string;
    closingEmphasis: string;
    breathing: {
      title: string;
      inhale: string;
      exhale: string;
      ready: string;
      completed: string;
      start: string;
      pause: string;
      resume: string;
      reset: string;
      seconds: string;
      minutesShort: string;
      durationLabel: string;
      cycleLabel: string;
      remainingLabel: string;
      paceSummary: string;
      gentleNote: string;
    };
  };
  physicalSymptoms: {
    kicker: string;
    title: string;
    intro: string;
    listLead: string;
    items: TitledItem[];
    exampleLabel: string;
    example: string;
    noteLabel: string;
    note: string;
  };
  psychologicalSymptoms: {
    kicker: string;
    title: string;
    intro: string;
    listLead: string;
    items: TitledItem[];
    exampleLabel: string;
    example: string;
    noteLabel: string;
    note: string;
    figureCaption: string;
    figureAlt: string;
    figureTranslation: InfographicTranslation;
  };
  psychologicalSupport: {
    kicker: string;
    title: string;
    intro: string;
    benefits: TitledItem[];
    sourcesLabel: string;
    sourcesIntro: string;
    sources: string[];
    exampleLabel: string;
    example: string;
    reminderLabel: string;
    reminder: string;
    figureCaption: string;
    figureAlt: string;
    figureTranslation: InfographicTranslation;
  };
  universityStress: {
    kicker: string;
    title: string;
    intro: string;
    items: TitledItem[];
    noteLabel: string;
    note: string;
    figureCaption: string;
    figureAlt: string;
    figureTranslation: InfographicTranslation;
  };
  heartImmune: {
    kicker: string;
    title: string;
    filterAll: string;
    filterHeart: string;
    filterImmune: string;
    heartTitle: string;
    heartItems: ScienceSubsection[];
    immuneTitle: string;
    immuneItems: ScienceSubsection[];
  };
  podcast: {
    kicker: string;
    title: string;
    playerTitle: string;
    playerMeta: string;
    play: string;
    pause: string;
    skipBack: string;
    skipForward: string;
    speed: string;
    mute: string;
    unmute: string;
    volume: string;
    seek: string;
    jumpToTopic: string;
    nowPlaying: string;
    audioError: string;
    chapters: PodcastChapter[];
    definition: {
      text: string;
      alsoKnown: string;
    };
    adrenal: {
      intro: string;
      medullaTitle: string;
      medullaSub: string;
      medullaBody: string;
      cortexTitle: string;
      cortexSub: string;
      cortexBody: string;
      zonesLabel: string;
      zones: string[];
    };
    hpa: {
      intro: string;
      summary: string;
      steps: {
        id: string;
        organ: string;
        organEn: string;
        roleShort: string;
        hormone: string;
        detail: string;
      }[];
    };
    synthesisCircadian: {
      synthesisTitle: string;
      synthesisBody: string;
      circadianTitle: string;
      circadianBody: string;
      morningLabel: string;
      morningNote: string;
      dayLabel: string;
      nightLabel: string;
      nightNote: string;
      closingReflection: string;
    };
    triggers: {
      intro: string;
      items: string[];
    };
    predator: {
      intro: string;
      question: string;
      scenario: string;
      actions: TitledItem[];
      normalNote: string;
    };
    chronic: {
      intro: string;
      effects: TitledItem[];
      closing: string;
    };
  };
  survey: {
    kicker: string;
    title: string;
    body: string;
    qrAlt: string;
    scanLabel: string;
    enlargeQr: string;
    linkLabel: string;
    linkText: string;
    linkUrl: string;
  };
  references: {
    kicker: string;
    title: string;
    filterAll: string;
    filterCoping: string;
    filterSymptoms: string;
    filterScience: string;
    groupLabels: Record<'coping' | 'symptoms' | 'science', string>;
    openLink: string;
    countLabel: (n: number) => string;
  };
}

export const REFERENCES: ReferenceItem[] = [
  {
    id: 'aha-bp',
    citation: 'American Heart Association. (n.d.). ',
    italicPart: 'Managing stress to control high blood pressure.',
    url: 'https://www.heart.org/en/health-topics/high-blood-pressure/changes-you-can-make-to-manage-high-blood-pressure/managing-stress-to-control-high-blood-pressure',
    groups: ['science'],
  },
  {
    id: 'aha-heart',
    citation: 'American Heart Association. (n.d.). ',
    italicPart: 'Stress and heart health.',
    url: 'https://www.heart.org/en/healthy-living/healthy-lifestyle/stress-management/stress-and-heart-health/',
    groups: ['coping', 'science'],
  },
  {
    id: 'apa-body',
    citation: 'American Psychological Association. (2023). ',
    italicPart: 'Stress effects on the body.',
    url: 'https://www.apa.org/topics/stress/body',
    groups: ['science'],
  },
  {
    id: 'cdc-activity',
    citation: 'Centers for Disease Control and Prevention. (2023). ',
    italicPart: 'Adult activity: An overview.',
    url: 'https://www.cdc.gov/physical-activity-basics/guidelines/adults.html',
    groups: ['coping'],
  },
  {
    id: 'cdc-sleep',
    citation: 'Centers for Disease Control and Prevention. (2024). ',
    italicPart: 'About sleep.',
    url: 'https://www.cdc.gov/sleep/about/',
    groups: ['coping'],
  },
  {
    id: 'cdc-managing',
    citation: 'Centers for Disease Control and Prevention. (2026, May 12). ',
    italicPart: 'Managing stress.',
    url: 'https://www.cdc.gov/mental-health/living-with/',
    groups: ['symptoms'],
  },
  {
    id: 'medline-cortisol',
    citation: 'MedlinePlus. (n.d.). ',
    italicPart: 'Cortisol test.',
    afterItalic: ' U.S. National Library of Medicine.',
    url: 'https://medlineplus.gov/lab-tests/cortisol-test/',
    groups: ['coping'],
  },
  {
    id: 'nccih-stress',
    citation: 'National Center for Complementary and Integrative Health. (n.d.-a). ',
    italicPart: 'Stress.',
    afterItalic: ' National Institutes of Health.',
    url: 'https://www.nccih.nih.gov/health/stress',
    groups: ['coping'],
  },
  {
    id: 'nccih-relax',
    citation: 'National Center for Complementary and Integrative Health. (n.d.-b). ',
    italicPart: 'Relaxation techniques: What you need to know.',
    afterItalic: ' National Institutes of Health.',
    url: 'https://www.nccih.nih.gov/health/relaxation-techniques-what-you-need-to-know',
    groups: ['coping'],
  },
  {
    id: 'nimh-caring',
    citation: 'National Institute of Mental Health. (n.d.). ',
    italicPart: 'Caring for your mental health.',
    url: 'https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health',
    groups: ['symptoms'],
  },
  {
    id: 'segerstrom-2004',
    citation:
      'Segerstrom, S. C., & Miller, G. E. (2004). Psychological stress and the human immune system: A meta-analytic study of 30 years of inquiry. ',
    italicPart: 'Psychological Bulletin',
    afterItalic: ', 130(4), 601–630.',
    url: 'https://doi.org/10.1037/0033-2909.130.4.601',
    groups: ['coping', 'science'],
  },
  {
    id: 'who-2020',
    citation: 'World Health Organization. (2020). ',
    italicPart: 'Doing what matters in times of stress: An illustrated guide.',
    afterItalic: ' World Health Organization.',
    url: 'https://www.who.int/publications/i/item/9789240003927',
    groups: ['coping'],
  },
  {
    id: 'who-2026',
    citation: 'World Health Organization. (2026, March 30). ',
    italicPart: 'Stress.',
    url: 'https://www.who.int/news-room/questions-and-answers/item/stress',
    groups: ['symptoms'],
  },
  {
    id: 'who-emro-2023',
    citation:
      'World Health Organization Regional Office for the Eastern Mediterranean. (2023). ',
    italicPart: 'When to seek help for stress',
    afterItalic: ' (WHO-EM/MNH/236/E).',
    url: 'https://applications.emro.who.int/docs/WHOEMMNH236E-eng.pdf',
    groups: ['symptoms'],
  },
];

export const CONTENT: Record<Lang, SiteContent> = {
  ar: {
    metaTitle: 'التوتر والصحة — دليل توعوي',
    brand: 'التوتر والصحة',
    nav: [
      { id: 'simple-ways', label: 'طرق التعامل' },
      { id: 'physical-symptoms', label: 'الأعراض' },
      { id: 'psychological-support', label: 'الدعم النفسي' },
      { id: 'heart-immune', label: 'القلب والمناعة' },
      { id: 'podcast', label: 'البودكاست' },
    ],
    ui: {
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      menu: 'القائمة',
      close: 'إغلاق',
      contentsHeading: 'أقسام الدليل',
      enlargeImage: 'عرض بالحجم الكامل',
      closeLightbox: 'إغلاق الصورة',
      imageFallback: 'تعذر تحميل الصورة',
      showImageTranslation: 'عرض نص الصورة مترجمًا',
      hideImageTranslation: 'إخفاء نص الصورة',
      backToTop: 'العودة إلى الأعلى',
      readSimpleWays: 'استعراض الطرق البسيطة',
      listenPodcast: 'الاستماع إلى البودكاست',
      languageLabel: 'اختيار اللغة',
    },
    sections: [
      { id: 'introduction', num: '01', label: 'مقدمة عن التوتر' },
      { id: 'simple-ways', num: '02', label: 'طرق بسيطة للتعامل مع التوتر' },
      { id: 'physical-symptoms', num: '03', label: 'الأعراض الجسدية للتوتر' },
      { id: 'psychological-symptoms', num: '04', label: 'الأعراض النفسية للتوتر' },
      { id: 'psychological-support', num: '05', label: 'أهمية طلب الدعم النفسي' },
      { id: 'university-stress', num: '06', label: 'التعامل مع التوتر في الجامعة' },
      { id: 'heart-immune', num: '07', label: 'تأثير الإجهاد على القلب والمناعة' },
      { id: 'podcast', num: '08', label: 'البودكاست: هرمون الكورتيزول' },
      { id: 'survey', num: '09', label: 'الاختبار' },
      { id: 'references', num: '10', label: 'المراجع' },
    ],
    intro: {
      kicker: '01 · مقدمة',
      title: 'كيف نتعامل مع التوتر؟',
      subtitle: 'الطرق البسيطة',
      paragraphs: [
        {
          text: 'نمر جميعًا بأيام نشعر فيها أن الضغط قد تجاوز الحد الأقصى؛ دراسة متراكمة، أو مسؤوليات يجب القيام بها، أو حتى مشكلة صغيرة لا تزال تشغلنا. الإجهاد نفسه ليس خطأً، إنه رد فعل طبيعي من الجسم، ولكن المشكلة هي عندما يبقى ملازمنا لفترة طويلة؛ إذ يبدأ في التأثير على المناعة والأعصاب وحتى صحة القلب',
          citation: '(Segerstrom & Miller, 2004; American Heart Association, n.d.)',
        },
        {
          text: 'لكم أخبار جيدة، ليس علينا إجراء تغيير جذري في حياتنا من أجل الراحة. العادات الصغيرة، إذا التزمنا بها يوميًا، فإنها تخفف من التوتر بشكل كبير.',
        },
      ],
    },
    simpleWays: {
      kicker: '02 · طرق التعامل',
      title: 'طرق بسيطة للتعامل مع التوتر',
      items: [
        {
          num: '01',
          title: 'التنفس العميق',
          subtitle: 'Deep Breathing',
          hasBreathingGuide: true,
          paragraphs: [
            {
              text: 'من الممكن أنها أسرع طريقة لتهدئة نفسك وأنت متوتر. الفكرة هي أن التنفس البطيء يهدئ نبضات القلب ويعطي إشارة للجسم أن يهدأ',
              citation: '(NCCIH, n.d.-b)',
            },
            {
              text: 'حاول الجلوس في مكان هادئ، وخذ شهيقًا من أنفك ببطء وعدّ إلى 4، ثم أخرج الهواء ببطء وعدّ إلى 6. كررها لمدة 3 إلى 5 دقائق. الأهم هو عدم إجبار نفسك، حافظ على نفسك مرتاحًا.',
            },
          ],
        },
        {
          num: '02',
          title: 'التأمل والاسترخاء',
          subtitle: 'Meditation and Relaxation',
          paragraphs: [
            {
              text: 'في بعض الأحيان لا تكون المشكلة هي ما يحدث، المشكلة هي أن دماغنا لا يتوقف عن التفكير في الأمر. يساعدك التأمل على التركيز على اللحظة التي تكون فيها بدلًا من أن تكون عالقًا مع الأفكار التي تزيد من التوتر',
              citation: '(NCCIH, n.d.-b)',
            },
            {
              text: 'ليس من الشروط الجلوس في وضع معين وإجراء تأمل رسمي. يمكنك الاستماع إلى الموسيقى الهادئة، أو القيام بتمارين استرخاء العضلات، أو حتى قضاء الوقت بهواية تحبها. أي شيء يفصلك قليلًا عن الضغط سيصنع فرقًا.',
            },
          ],
        },
        {
          num: '03',
          title: 'النشاط البدني',
          subtitle: 'Physical Activity',
          paragraphs: [
            {
              text: 'الرياضة ليست فقط لتقليل الوزن واللياقة البدنية. تعمل الحركة على تحسين المزاج وتخفيف الإحساس بالضغط، وبالطبع مفيدة للقلب والأوعية الدموية',
              citation:
                '(American Heart Association, n.d.; Centers for Disease Control and Prevention [CDC], 2023)',
            },
            {
              text: 'لا ينبغي أن تكون رياضة قوية. المشي لمدة نصف ساعة في اليوم يكفي كبداية، أو السباحة أو اليوغا أو ركوب الدراجة. اختر شيئًا يعجبك حتى تتمكن من إكماله؛ الاستمرارية أكثر أهمية من الشدة.',
            },
          ],
        },
        {
          num: '04',
          title: 'نوم صحي',
          subtitle: 'Healthy Sleeping',
          paragraphs: [
            {
              text: 'قلة النوم تجعل المرء متوترًا بسرعة وتقلل من قدرته على تحمل أي ضغط. عندما تنام جيدًا، يعود جسمك ودماغك لإعادة شحن طاقتهما',
              citation: '(CDC, 2024; MedlinePlus, n.d.)',
            },
            {
              text: 'حاول أن تثبت متى تنام وتستيقظ قدر الإمكان، ودع نومك يتراوح بين 7 و9 ساعات إذا كنت بالغًا. قم بتجنب القهوة والشاي في الليل، وابتعد عن الهاتف قبل الذهاب إلى الفراش. تؤثر هذه التفاصيل الصغيرة بشكل كبير على جودة النوم.',
            },
          ],
          highlights: [
            '7 إلى 9 ساعات للبالغين',
            'تثبيت موعد النوم والاستيقاظ',
            'تجنب القهوة والشاي في الليل',
            'الابتعاد عن الهاتف قبل الفراش',
          ],
        },
        {
          num: '05',
          title: 'إدارة الوقت',
          subtitle: 'Time Management',
          paragraphs: [
            {
              text: 'في بعض الأحيان لا يأتي الإجهاد من كثرة العمل نفسه، بل يأتي من شعورنا بأن الوقت ليس كافيًا. هذا هو السبب في أن تحديد الأولويات مهم',
              citation: '(World Health Organization [WHO], 2020)',
            },
            {
              text: 'اكتب ما عليك، ورتبه من الأكثر أهمية إلى الأقل أهمية، وقسّم العمل الكبير إلى أجزاء صغيرة. ابدأ بجزء واحد بدلًا من التفكير في كل شيء مرة واحدة. ولا تنسَ ترك الوقت للراحة بين المهام، فالتأجيل المستمر يزيد الضغط فقط.',
            },
          ],
        },
        {
          num: '06',
          title: 'الدعم الاجتماعي والنفسي',
          subtitle: 'Social & Psychological Support',
          paragraphs: [
            {
              text: 'التحدث إلى شخص قريب منك أو عائلتك أو صديقك الذي تثق به قد يكون كافيًا لتخفيف العبء عنك',
              citation: '(World Health Organization, 2020; NCCIH, n.d.-a)',
            },
            {
              text: 'كتمان كل شيء بداخلك يزيد من التوتر، لا يقلل منه. طلب المساعدة ليس نقطة ضعف أبدًا. إذا كنت تشعر أن الإجهاد قد أثر على نومك ودراستك وعلاقاتك ولن يختفي، فمن الأفضل التحدث إلى طبيب نفسي مختص يساعدك بالطريقة الصحيحة.',
            },
          ],
        },
      ],
      closingText:
        'من ناحية أخرى، التعامل مع الإجهاد ليس له حلول معقدة. نم جيدًا، القليل من الحركة، تنظيم بسيط ليومك، وصديق للتحدث معه... هذه بداية ممتازة. الشيء المهم هو اختيار العادة التي تناسبك والاستمرار في ذلك.',
      closingEmphasis: 'لا تفعل كل شيء في يوم واحد ومن ثم تتوقف.',
      breathing: {
        title: 'مؤشر إيقاع التنفس',
        inhale: 'شهيق ببطء',
        exhale: 'زفير ببطء',
        ready: 'جاهز للبدء',
        completed: 'انتهت المدة',
        start: 'ابدأ',
        pause: 'إيقاف مؤقت',
        resume: 'متابعة',
        reset: 'إعادة',
        seconds: 'ث',
        minutesShort: 'دقائق',
        durationLabel: 'المدة',
        cycleLabel: 'الدورة',
        remainingLabel: 'المتبقي',
        paceSummary: 'شهيق 4 ثوانٍ · زفير 6 ثوانٍ',
        gentleNote: 'الأهم هو عدم إجبار نفسك، حافظ على نفسك مرتاحًا.',
      },
    },
    physicalSymptoms: {
      kicker: '03 · الأعراض الجسدية',
      title: 'الأعراض الجسدية للتوتر',
      intro:
        'لا يؤثر التوتر في النفسية فحسب، بل يمتد ليشمل أجسادنا أيضًا. ويختلف تفاعل الأشخاص مع التوتر من شخص إلى آخر. وقد تظهر هذه الأعراض عندما يتعرض الشخص لضغوط مستمرة، مثل فترات الامتحانات.',
      listLead: 'ومن العلامات الجسدية التي قد تصاحب التوتر:',
      items: [
        {
          title: 'الصداع',
          subtitle: 'Headache',
          body: 'قد يبدأ الصداع أو تزداد حدته عندما يكون الشخص تحت ضغط أو منشغلًا بالتفكير المستمر.',
        },
        {
          title: 'شد العضلات',
          subtitle: 'Muscle Tension',
          body: 'قد يشعر الشخص بشدّ في جسده، ولا سيما في الرقبة والكتفين والظهر.',
        },
        {
          title: 'اضطرابات النوم',
          subtitle: 'Sleep Disturbances',
          body: 'قد يسبب التوتر صعوبة في النوم أو نومًا متقطعًا، وقد يستيقظ الشخص مرهقًا رغم حصوله على قسط من النوم.',
        },
        {
          title: 'التعب والإرهاق',
          subtitle: 'Fatigue',
          body: 'قد يشعر الشخص بالخمول وانخفاض الطاقة طوال اليوم.',
        },
        {
          title: 'مشكلات المعدة والشهية',
          subtitle: 'Gastrointestinal and Appetite Changes',
          body: 'قد يؤدي التوتر إلى ألم في البطن أو الغثيان أو اضطرابات في الأكل، كما قد تتغير الشهية، فتزداد أو تقل.',
        },
        {
          title: 'أعراض أخرى',
          subtitle: 'Other Symptoms',
          body: 'قد تشمل تسارع ضربات القلب والتعرق عند الشعور بتوتر شديد.',
        },
      ],
      exampleLabel: 'مثال',
      example:
        'خلال أسبوع الامتحانات، قد يعاني الشخص من الصداع، وشدّ في الكتفين، واضطراب النوم، وانخفاض الطاقة طوال اليوم.',
      noteLabel: 'ملاحظة مهمة',
      note: 'من المهم الانتباه إلى أن هذه الأعراض قد تكون مرتبطة بالتوتر، لكنها قد تنتج أيضًا عن مشكلات صحية أخرى؛ لذلك لا ينبغي اعتبار أي عرض جسدي ناتجًا عن التوتر من دون إجراء التقييم الطبي المناسب.',
    },
    psychologicalSymptoms: {
      kicker: '04 · الأعراض النفسية',
      title: 'الأعراض النفسية للتوتر',
      intro:
        'يؤثر التوتر أيضًا في مزاجنا وتفكيرنا وسلوكنا، وقد يضعف تركيزنا، مما ينعكس على أدائنا في العمل والدراسة.',
      listLead: 'ومن أبرز العلامات النفسية:',
      items: [
        {
          title: 'القلق',
          subtitle: 'Anxiety',
          body: 'الانشغال المستمر بالمشكلات والمستقبل والخوف من النتائج.',
        },
        {
          title: 'سرعة الانفعال',
          subtitle: 'Irritability',
          body: 'قد تؤدي أبسط المواقف إلى الانفعال والغضب والشعور بالضيق.',
        },
        {
          title: 'صعوبة التركيز واتخاذ القرارات',
          subtitle: 'Difficulty Concentrating and Decision-Making',
          body: 'قد يسبب التوتر النسيان والتشتت وصعوبة إنجاز المهام المطلوبة.',
        },
        {
          title: 'الإرهاق النفسي',
          subtitle: 'Emotional Exhaustion',
          body: 'الشعور بالاستنزاف والتعب نتيجة استمرار الضغوط وتزايدها.',
        },
        {
          title: 'تقلب المزاج وانخفاض الحافز',
          subtitle: 'Mood Swings and Decreased Motivation',
          body: 'قد يشعر الشخص بالحزن أو الإحباط أو التوتر، وقد يفقد الرغبة في القيام بالأنشطة ويفضل الجلوس بمفرده والابتعاد عن الآخرين.',
        },
      ],
      exampleLabel: 'مثال',
      example:
        'فعلى سبيل المثال، عندما تتراكم الواجبات والمحاضرات في وقت واحد، قد يصبح الشخص سريع الانفعال والغضب والقلق، وقد يقضي ساعات طويلة في الدراسة من دون تركيز أو إنجاز.',
      noteLabel: 'معلومة',
      note: 'يختلف كل شخص عن الآخر؛ فالأعراض تتفاوت بحسب الضغوط التي يمر بها الشخص، وطريقة تعامله معها، ومدى قدرته على تحملها.',
      figureCaption: 'الشكل 1 · الأعراض الجسدية والنفسية للتوتر',
      figureAlt: 'إنفوغرافيك يوضح الأعراض الجسدية والنفسية للتوتر',
      figureTranslation: {
        title: 'الأعراض الجسدية والنفسية للتوتر',
        groups: [
          {
            heading: 'الأعراض الجسدية',
            items: [
              'صداع',
              'اضطرابات النوم',
              'مشاكل في المعدة',
              'تسارع ضربات القلب',
              'ضعف في المناعة',
            ],
          },
          {
            heading: 'الأعراض النفسية',
            items: [
              'قلق وتوتر',
              'تقلب المزاج',
              'صعوبة في التركيز',
              'الانفعال بسهولة',
              'الشعور بالإرهاق النفسي',
            ],
          },
        ],
      },
    },
    psychologicalSupport: {
      kicker: '05 · الدعم النفسي',
      title: 'أهمية طلب الدعم النفسي',
      intro:
        'الاهتمام بالصحة النفسية مهم جدًا، وهو بأهمية الصحة الجسدية. وعندما نطلب الدعم وقت الحاجة، فهذا يساعدنا على:',
      benefits: [
        {
          title: 'فهم أنفسنا أكثر',
          body: 'نعرف أسباب التوتر والمشاعر التي نشعر بها.',
        },
        {
          title: 'تعلم كيفية التعامل مع الضغوط',
          body: 'نتعلم طرقًا صحيحة وعملية لتخفيف الضغط وترتيب أولوياتنا.',
        },
        {
          title: 'التركيز والإنجاز',
          body: 'نصبح أكثر قدرة على إدارة دراستنا ومسؤولياتنا.',
        },
        {
          title: 'التعامل بهدوء',
          body: 'نواجه المشكلات بعقل أوضح وبطريقة أهدأ.',
        },
        {
          title: 'تخفيف الشعور بالوحدة',
          body: 'عندما نتحدث مع أشخاص نثق بهم، نشعر بأن الحمل قد خفّ عنا.',
        },
      ],
      sourcesLabel: 'مصادر الدعم',
      sourcesIntro: 'يمكننا طلب الدعم حسب الوضع الذي نمر به من:',
      sources: [
        'الأهل والأصدقاء',
        'المرشد الجامعي',
        'الأخصائي النفسي',
        'الطبيب',
      ],
      exampleLabel: 'مثال',
      example:
        'عندما يتحدث الطالب مع المرشد الجامعي، يجد مكانًا آمنًا يفضفض فيه، ويتعلم طرقًا تساعده على إدارة ضغطه.',
      reminderLabel: 'تذكير مهم',
      reminder:
        'طلب المساعدة ليس ضعفًا أبدًا؛ بل هو وعي وخطوة صحيحة للحفاظ على صحتنا النفسية وحياتنا.',
      figureCaption: 'الشكل 2 · متى نلجأ إلى المساعدة المهنية؟',
      figureAlt: 'إنفوغرافيك يوضح متى يُنصح بطلب المساعدة المهنية عند التوتر',
      figureTranslation: {
        title: 'متى نلجأ إلى المساعدة المهنية؟',
        subtitle: 'قد يكون التوتر طبيعيًّا، لكن يُنصح بطلب المساعدة المهنية إذا:',
        groups: [
          {
            items: [
              'تأثير واضح على الدراسة أو الحياة اليومية',
              'شعور مستمر بالقلق أو الحزن',
              'الابتعاد عن الأنشطة المعتادة',
              'اضطراب مستمر في النوم',
              'صعوبة في التركيز',
              'شعور مستمر بالإرهاق',
            ],
          },
        ],
        remember: 'تذكر: طلب المساعدة خطوة إيجابية نحو استعادة التوازن والصحة النفسية.',
      },
    },
    universityStress: {
      kicker: '06 · الحياة الجامعية',
      title: 'طرق بسيطة للتعامل مع التوتر في الجامعة',
      intro:
        'يُعد التوتر جزءًا طبيعيًا من الحياة الجامعية، إلا أن طريقة إدارته تؤثر كثيرًا في صحتنا وتحصيلنا الدراسي. ووفقًا لتوصيات منظمة الصحة العالمية (WHO) ومراكز السيطرة على الأمراض والوقاية منها (CDC)، يمكن تجربة بعض الخطوات البسيطة يوميًا:',
      items: [
        {
          title: 'تنظيم الوقت',
          subtitle: 'Time Management',
          body: 'تقسيم المهام الكبيرة إلى أجزاء صغيرة، وتجنب تأجيلها حتى اللحظة الأخيرة.',
        },
        {
          title: 'الحصول على قسط كافٍ من النوم',
          subtitle: 'Adequate Sleep',
          body: 'يساعد النوم لمدة تتراوح بين 7 و9 ساعات على تعزيز التركيز والمناعة، بينما قد يزيد السهر من التوتر ويضعف الذاكرة.',
        },
        {
          title: 'ممارسة النشاط البدني',
          subtitle: 'Physical Activity',
          body: 'يساعد المشي لمدة 30 دقيقة أو ممارسة رياضة خفيفة ثلاث مرات أسبوعيًا على تحسين المزاج.',
        },
        {
          title: 'التواصل مع الآخرين',
          subtitle: 'Social Support',
          body: 'قد يخفف التحدث مع صديق، أو أحد أفراد الأسرة أو المرشد من العبء النفسي.',
        },
        {
          title: 'ممارسة تقنيات الاسترخاء',
          subtitle: 'Relaxation Techniques',
          body: 'يمكن تخصيص خمس دقائق لممارسة التنفس العميق أو الكتابة أو التأمل السريع، مما يساعد الطالب على تهدئة الجسم والعقل.',
        },
      ],
      noteLabel: 'مهم جدًا',
      note: 'تساعد هذه الأساليب على الوقاية من الضغوط البسيطة والتخفيف منها، لكنها لا تغني عن طلب المساعدة المهنية إذا استمرت الأعراض أو ازدادت حدتها.',
      figureCaption: 'الشكل 3 · طرق بسيطة للتعامل مع التوتر في الحياة الجامعية',
      figureAlt: 'إنفوغرافيك يوضح خطوات يومية بسيطة للتعامل مع التوتر في الحياة الجامعية',
      figureTranslation: {
        title: 'طرق بسيطة للتعامل مع التوتر في الحياة الجامعية؟',
        subtitle: 'خطوات يومية بسيطة تساعد الطالب على إدارة الضغوط وتخفيف التوتر:',
        groups: [
          {
            items: [
              'تنظيم الوقت وتقسيم المهام: وضع جدول وتقسيم الواجبات لأجزاء صغيرة',
              'الحصول على نوم كافٍ: النوم من 7 إلى 9 ساعات يعزز التركيز',
              'ممارسة النشاط البدني: 30 دقيقة مشي أو رياضة خفيفة بانتظام',
              'التواصل مع الآخرين: الفضفضة لصديق، العائلة أو المرشد الجامعي',
              'تقنيات الاسترخاء: 5 دقائق للتنفس العميق أو التأمل',
              'التركيز على الإنجاز البسيط: خطوة بخطوة تخفف العبء والضغط',
            ],
          },
        ],
        remember:
          'تذكّر: هذه الطرق تخفف الضغوط البسيطة، ولا تغني عن طلب المساعدة المهنية عند الحاجة.',
      },
    },
    heartImmune: {
      kicker: '07 · الجزء العلمي',
      title: 'تأثير الإجهاد على القلب والجهاز المناعي',
      filterAll: 'الكل',
      filterHeart: 'القلب',
      filterImmune: 'الجهاز المناعي',
      heartTitle: 'أولًا: القلب',
      heartItems: [
        {
          num: '01',
          title: 'ماذا يحدث لنبضات القلب في وقت التوتر؟',
          paragraphs: [
            'عندما يكون المرء متوترًا أو خائفًا أو قلقًا بشأن شيء ما، فإن الجسم لا يكون صامتًا. يعمل الجهاز العصبي الودي ويفرز هرمونات التوتر، وأهمها الأدرينالين.',
            'هذا الهرمون يجعل القلب ينبض بشكل أسرع وأقوى من المعتاد. لماذا؟ لأن الجسم في هذه اللحظة يريد ضخ المزيد من الدم والأكسجين إلى العضلات والأعضاء المهمة، كما لو كان يُعدّ حالته إما لمواجهة الموقف أو الهروب منه، وهذا ما يُسمى استجابة القتال أو الهروب.',
            'لهذا السبب يمكنك أن تشعر أن نبضك أصبح سريعًا، أو تشعر بخفقان واضح في قلبك، لأن حاجة جسمك إلى الأكسجين قد زادت. وبمجرد انتهاء الموقف، يهدأ نبض القلب تدريجيًا ويعود إلى طبيعته.',
            'هذا الشيء طبيعي إذا كان الإجهاد لفترة قصيرة، ولكن إذا استمر في التكرار كل يوم ولفترة طويلة، فسيكون هناك المزيد من الضغط على القلب.',
          ],
        },
        {
          num: '02',
          title: 'الإجهاد وضغط الدم',
          paragraphs: [
            'تأثير الإجهاد ليس فقط على ضربات القلب، بل يؤثر أيضًا على ضغط الدم. والسبب هو التغيرات التي تحدث في الأعصاب والهرمونات أثناء القلق.',
            'يزيد الأدرينالين، الذي يُفرز أثناء الإجهاد، معدل ضربات القلب، وفي الوقت نفسه يضيّق بعض الأوعية الدموية. وعندما تضيق الأوعية، يصبح مرور الدم أصعب، لذلك يرتفع الضغط. لكن هذا الارتفاع عادةً ما يكون مؤقتًا.',
            'أي عندما يختفي سبب الإجهاد، يعود الضغط إلى طبيعته. المشكلة الحقيقية مع الإجهاد المزمن، لأن هذه الاستجابة تستمر في التكرار، وبمرور الوقت يمكن أن يزداد خطر ارتفاع ضغط الدم وأمراض القلب والأوعية الدموية.',
          ],
        },
        {
          num: '03',
          title: 'عندما يصبح الإجهاد مزمنًا',
          paragraphs: [
            'الإجهاد المزمن يعني أن الإجهاد النفسي قد بقي معك لفترة طويلة، ويبقى جسمك في حالة تأهب أو يعود إليها بين الحين والآخر. في هذه الحالة، يمكن أن يتأثر القلب والأوعية بأكثر من طريقة.',
            'بادئ ذي بدء، يضع تكرار الضغط العالي حملًا إضافيًا على القلب والأوعية الدموية. ويرتبط الإجهاد المزمن أيضًا بزيادة خطر الإصابة بأمراض القلب، خاصة إذا صاحبه نقص في الحركة أو التدخين أو تناول الطعام غير الصحي أو قلة النوم.',
            'يمكن أن يسبب أيضًا اضطرابًا في إيقاع القلب، لذلك تشعر بالخفقان أو النبض المتسارع. إضافةً إلى ذلك، يمكن أن يغيّر الإجهاد المستمر الطريقة التي يستجيب بها الجسم للالتهاب، وهذا يؤثر على صحة الأوعية الدموية.',
            'عندما تتحد عوامل مثل ارتفاع ضغط الدم والالتهابات والعادات الخاطئة، يزداد خطر الإصابة بالنوبات القلبية والسكتة الدماغية. ولكن من المهم أن تعرف أن الإجهاد وحده لا يعني أنك ستصاب بالتأكيد بمرض في القلب، بل هو عامل تزداد مخاطره على المدى الطويل.',
          ],
        },
      ],
      immuneTitle: 'ثانيًا: الجهاز المناعي',
      immuneItems: [
        {
          num: '04',
          title: 'ما علاقة الإجهاد بالجهاز المناعي؟',
          paragraphs: [
            'الجهاز المناعي هو الدفاع الطبيعي للجسم، ومهمته حمايتنا من البكتيريا والفيروسات والميكروبات. وعلاقته بالإجهاد هي أن الإجهاد يؤثر على الهرمونات والجهاز العصبي، وهذه التغيرات بدورها تؤثر على عمل الخلايا المناعية.',
            'في وقت الإجهاد، يفرز الجسم هرمونات مثل الكورتيزول والأدرينالين، وهذا يؤثر على نشاط الخلايا التي تدافع عن الجسم. ومع ذلك، يختلف التأثير اعتمادًا على مدة الإجهاد.',
            'يمكن أن يؤدي الإجهاد المؤقت، مثل القلق قبل الامتحان أو الخوف من موقف مفاجئ، إلى تغيرات مؤقتة في نشاط الخلايا المناعية وتوزيعها في الجسم. أما الإجهاد المزمن الذي يبقى لفترة طويلة، فإنه يمكن أن يربك تنظيم الجهاز المناعي ويؤثر على كفاءة بعض خلاياه.',
            'بشكل عام، يظهر التأثير المحتمل على نشاط الخلايا المناعية، وعلى الطريقة التي يستجيب بها الجسم للالتهاب، وعلى إنتاج الأجسام المضادة، وكذلك على قدرة الجسم على تنظيم استجابته المناعية. هذا هو السبب في أن مدة التوتر وشدته مهمتان جدًا لتحديد تأثيره.',
          ],
        },
        {
          num: '05',
          title: 'الإجهاد المزمن ومقاومة العدوى',
          paragraphs: [
            'يحتاج الجسم إلى جهاز مناعي يعمل بشكل جيد للتعرف على الميكروبات ومهاجمتها والتخلص منها. ولكن عندما يستمر إفراز هرمونات الإجهاد لفترة طويلة، فإنها يمكن أن تربك وتضعف عمل الخلايا المناعية.',
            'يمكن أن تقل كفاءة بعض الخلايا المسؤولة عن مقاومة الميكروبات، ويتأثر نشاط الخلايا الليمفاوية مثل الخلايا التائية والخلايا البائية، وهي خلايا أساسية في الدفاع عن الجسم. ويمكن أن يتأثر أيضًا إنتاج الأجسام المضادة، وحتى استجابة الجسم لبعض اللقاحات.',
            'نتيجة لكل هذا، يمكن أن يصبح الجسم أسهل عرضةً للإصابة بالأمراض والالتهابات، ويمكن أن يستغرق الشفاء وقتًا أطول أو تلتئم الجروح ببطء في بعض الحالات. وهذا شيء يلاحظه الكثير من الناس عندما يمرضون خلال فترة الامتحانات أو ضغط العمل.',
            'هذا هو السبب في أهمية الحفاظ على الصحة النفسية، مع النوم الكافي، والأكل المتوازن، والحركة، والرياضة، لأن كل هذه الأمور تدعم الجهاز المناعي وتجعله يعمل بكفاءة.',
          ],
        },
      ],
    },
    podcast: {
      kicker: '08 · البودكاست',
      title: 'هرمون الكورتيزول وعلاقته بالتوتر',
      playerTitle: 'هرمون الكورتيزول واستجابة الجسم للتوتر',
      playerMeta: 'حلقة صوتية · 7 محاور',
      play: 'تشغيل',
      pause: 'إيقاف مؤقت',
      skipBack: 'تراجع 10 ثوانٍ',
      skipForward: 'تقديم 10 ثوانٍ',
      speed: 'السرعة',
      mute: 'كتم الصوت',
      unmute: 'إلغاء الكتم',
      volume: 'مستوى الصوت',
      seek: 'موضع التشغيل',
      jumpToTopic: 'استمع من هذه النقطة',
      nowPlaying: 'المحور الحالي',
      audioError: 'تعذر تشغيل الملف الصوتي حاليًا.',
      chapters: [
        { id: 'def', time: 0, timeLabel: '00:00', title: 'تعريف الكورتيزول' },
        { id: 'adrenal', time: 17, timeLabel: '00:17', title: 'الغدة الكظرية وأجزاؤها' },
        { id: 'hpa', time: 74, timeLabel: '01:14', title: 'محور HPA وتنظيم الإفراز' },
        { id: 'rhythm', time: 144, timeLabel: '02:24', title: 'التصنيع عند الحاجة والساعة البيولوجية' },
        { id: 'triggers', time: 186, timeLabel: '03:06', title: 'محفزات أخرى لإفراز الكورتيزول' },
        { id: 'predator', time: 215, timeLabel: '03:35', title: 'استجابة الجسم للخطر (مثال الحيوان المفترس)' },
        { id: 'chronic', time: 306, timeLabel: '05:06', title: 'التوتر المزمن واضطراب الكورتيزول' },
      ],
      definition: {
        text: 'الكورتيزول هو هرمون ستيرويدي يعمل على تنظيم كل من جهاز الأيض والجهاز المناعي.',
        alsoKnown: 'ويُعرف أيضًا باسم هرمون التوتر (Stress Hormone).',
      },
      adrenal: {
        intro:
          'يُفرز الكورتيزول من الغدة الكظرية (Adrenal Gland) الواقعة فوق الكلية، وتتكون من جزأين رئيسيين:',
        medullaTitle: 'الجزء الداخلي (لب الغدة)',
        medullaSub: 'Adrenal Medulla',
        medullaBody:
          'يعمل على إفراز الكاتيكولامينات (Catecholamines) استجابةً للضغط والتوتر.',
        cortexTitle: 'القشرة الخارجية',
        cortexSub: 'Adrenal Cortex',
        cortexBody:
          'تنقسم إلى ثلاث مناطق، تفرز كل منطقة منها هرمونات ستيرويدية مختلفة. ويُفرز الكورتيزول من المنطقة الوسطى للقشرة الكظرية.',
        zonesLabel: 'المناطق الثلاث للقشرة الكظرية',
        zones: ['المنطقة الخارجية', 'المنطقة الوسطى — إفراز الكورتيزول', 'المنطقة الداخلية'],
      },
      hpa: {
        intro:
          'لا يُفرز الجسم الكورتيزول بشكل عشوائي، بل عبر نظام دقيق يشبه سلسلة من الأوامر، تعطي فيه كل غدة إشارة للغدة التي تليها، ويُعرف باسم محور تحت المهاد – النخامية – الكظرية:',
        summary:
          'باختصار: تحت المهاد تعطي الإشارة، الغدة النخامية تنقل هذا الأمر، والغدة الكظرية تنفذ المهمة.',
        steps: [
          {
            id: 'hypo',
            organ: 'تحت المهاد',
            organEn: 'Hypothalamus',
            roleShort: 'تعطي الإشارة',
            hormone: 'CRH',
            detail:
              'منطقة في الدماغ تبدأ بإرسال الإشارة، فتفرز هرمونًا يُسمى CRH يحفز الغدة النخامية.',
          },
          {
            id: 'pit',
            organ: 'الغدة النخامية',
            organEn: 'Pituitary Gland',
            roleShort: 'تنقل الأمر',
            hormone: 'ACTH',
            detail:
              'تستجيب لإشارة CRH وتفرز هرمونًا ثانيًا يُسمى ACTH يتجه إلى الغدة الكظرية.',
          },
          {
            id: 'adr',
            organ: 'القشرة الكظرية',
            organEn: 'Adrenal Cortex',
            roleShort: 'تنفذ المهمة',
            hormone: 'Cortisol',
            detail:
              'يصلها هرمون ACTH فيحفزها على إفراز الكورتيزول استجابةً للأمر.',
          },
        ],
      },
      synthesisCircadian: {
        synthesisTitle: 'يُصنَّع من الكوليسترول عند الحاجة',
        synthesisBody:
          'الكورتيزول ليس من الهرمونات التي يخزنها الجسم جاهزة؛ بل هو هرمون يُصنَّع من الكوليسترول ويُفرز عند الحاجة.',
        circadianTitle: 'الساعة البيولوجية (Circadian Rhythm)',
        circadianBody:
          'يرتبط إفراز الكورتيزول بالساعة البيولوجية؛ فعادةً ما يكون مستواه مرتفعًا في الصباح الباكر ليساعدنا على الاستيقاظ وبدء يومنا بنشاط، ثم يبدأ بالانخفاض تدريجيًا خلال اليوم ليصل إلى أقل مستوياته تقريبًا خلال الليل.',
        morningLabel: 'الصباح الباكر',
        morningNote: 'مستوى مرتفع',
        dayLabel: 'انخفاض تدريجي خلال اليوم',
        nightLabel: 'الليل',
        nightNote: 'أقل المستويات',
        closingReflection: 'حتى الهرمونات في جسمنا لها مواعيد ونظام ثابتان.',
      },
      triggers: {
        intro:
          'بالإضافة إلى الساعة البيولوجية والتوتر النفسي — الذي يُعد من العوامل المهمة التي تزيد من إفراز الكورتيزول — هناك عوامل أخرى تساهم في ذلك أيضًا:',
        items: [
          'انخفاض مستوى السكر في الدم',
          'حدوث العدوى',
          'استهلاك الكافيين الموجود في القهوة ومشروبات الطاقة بكميات كبيرة',
          'الحرمان من النوم',
        ],
      },
      predator: {
        question: 'لماذا يرتفع هرمون الكورتيزول عند التعرض للتوتر؟',
        intro:
          'تخيل أنك في غابة وفجأة واجهت حيوانًا مفترسًا. في تلك اللحظة يحاول الدماغ تهيئة الجسم للاستجابة السريعة والفعالة لهذا الخطر عبر محور تحت المهاد – النخامية – الكظرية.',
        scenario:
          'يبدأ الكورتيزول بتنفيذ مجموعة من الوظائف التي تهيئ جسمك للاستجابة وتساعده على البقاء والهروب من الخطر:',
        actions: [
          {
            title: 'توفير الطاقة عبر الكبد',
            body: 'يحتاج الجسم إلى الطاقة للهروب، لذا يتجه الكورتيزول إلى الكبد ويحفز إنتاج الجلوكوز.',
          },
          {
            title: 'الانتباه والتركيز في الدماغ',
            body: 'يؤثر في الدماغ ويساهم في تنظيم عدة وظائف منها الانتباه والتركيز.',
          },
          {
            title: 'الحفاظ على ضغط الدم',
            body: 'يساعد على الحفاظ على ضغط الدم من خلال زيادة استجابة الأوعية الدموية للهرمونات المنظمة لضغط الدم.',
          },
          {
            title: 'تثبيط مؤقت للاستجابة المناعية',
            body: 'بدلًا من استهلاك الطاقة في وظائف يمكن تأجيلها مؤقتًا أثناء الهروب من الخطر، يعمل الكورتيزول على تثبيط الاستجابة المناعية والالتهابية.',
          },
        ],
        normalNote:
          'كل ما سبق ذكره يُعد جزءًا طبيعيًا من استجابة الجسم للتوتر، وليس ضارًا بحد ذاته.',
      },
      chronic: {
        intro:
          'ولكن عند العيش في حالة من التوتر المزمن ترافقك في كل لحظة من يومك، قد يختل تنظيم استجابة الجسم للتوتر وقد يستمر نشاط محور HPA بصورة غير طبيعية؛ فيتعامل جسمك مع أبسط لحظات يومك وكأنه يحاول الهروب من حيوان مفترس. وقد يرتبط استمرار اضطراب تنظيم الكورتيزول بتأثيرات صحية منها:',
        effects: [
          {
            title: 'اضطرابات النوم',
            body: 'لأن الجسم قد يبقى في حالة من التأهب والترقب بدلًا من الانتقال إلى حالة الراحة والاسترخاء.',
          },
          {
            title: 'صعوبات التركيز والانتباه',
            body: 'تأثر القدرة على التركيز والانتباه مع استمرار اضطراب التنظيم.',
          },
          {
            title: 'تغيرات في الشهية',
            body: 'قد تصاحبها تغيرات غير مرغوبة في الوزن.',
          },
          {
            title: 'ارتفاع سكر الدم ومقاومة الإنسولين',
            body: 'ارتفاع مستوى السكر في الدم وزيادة مقاومة الإنسولين.',
          },
        ],
        closing:
          'وهنا تكمن أهمية فهم استجابة الجسم للتوتر، والتعامل مع الضغوط النفسية بطريقة صحية، وإعطاء الجسم فرصة كافية للراحة والتعافي.',
      },
    },
    survey: {
      kicker: '09 · الاختبار',
      title: 'إختبر معلوماتك عبر الاختبار',
      body: 'امسح رمز الاستجابة السريعة (QR) أدناه بكاميرا هاتفك للانتقال مباشرةً إلى الاختبار وتعبئته.',
      qrAlt: 'رمز الاستجابة السريعة (QR) للانتقال إلى الاختبار',
      scanLabel: 'امسح الرمز لفتح الاختبار',
      enlargeQr: 'تكبير الرمز',
      linkLabel: 'اختبر معلوماتك عبر الرابط التالي:',
      linkText: 'افتح الاختبار',
      linkUrl:
        'https://docs.google.com/forms/d/e/1FAIpQLSeusGs9_QfjASVvUiBNM3qQoCrH1aeyztZciQlYKr0MKThLpA/viewform?usp=header',
    },
    references: {
      kicker: '10 · المصادر',
      title: 'المراجع',
      filterAll: 'الكل',
      filterCoping: 'طرق التعامل',
      filterSymptoms: 'الأعراض والدعم',
      filterScience: 'القلب والمناعة',
      groupLabels: {
        coping: 'طرق التعامل',
        symptoms: 'الأعراض والدعم',
        science: 'القلب والمناعة',
      },
      openLink: 'فتح المصدر',
      countLabel: (n) =>
        n >= 3 && n <= 10
          ? `${n} مراجع`
          : n === 1
            ? 'مرجع واحد'
            : n === 2
              ? 'مرجعان'
              : `${n} مرجعًا`,
    },
  },
  en: {
    metaTitle: 'Stress & Health — Educational Guide',
    brand: 'Stress & Health',
    nav: [
      { id: 'simple-ways', label: 'Coping' },
      { id: 'physical-symptoms', label: 'Symptoms' },
      { id: 'psychological-support', label: 'Support' },
      { id: 'heart-immune', label: 'Heart & Immunity' },
      { id: 'podcast', label: 'Podcast' },
    ],
    ui: {
      skipToContent: 'Skip to main content',
      menu: 'Menu',
      close: 'Close',
      contentsHeading: 'Contents',
      enlargeImage: 'View full size',
      closeLightbox: 'Close image',
      imageFallback: 'Unable to load image',
      showImageTranslation: 'Show English text from image',
      hideImageTranslation: 'Hide image text',
      backToTop: 'Back to top',
      readSimpleWays: 'Read simple ways',
      listenPodcast: 'Listen to podcast',
      languageLabel: 'Select language',
    },
    sections: [
      { id: 'introduction', num: '01', label: 'Introduction to Stress' },
      { id: 'simple-ways', num: '02', label: 'Simple Ways to Deal with Stress' },
      { id: 'physical-symptoms', num: '03', label: 'Physical Symptoms of Stress' },
      { id: 'psychological-symptoms', num: '04', label: 'Psychological Symptoms of Stress' },
      { id: 'psychological-support', num: '05', label: 'Importance of Seeking Psychological Support' },
      { id: 'university-stress', num: '06', label: 'Dealing with Stress at University' },
      { id: 'heart-immune', num: '07', label: 'Stress, the Heart & Immune System' },
      { id: 'podcast', num: '08', label: 'Podcast: Cortisol & Stress Response' },
      { id: 'survey', num: '09', label: 'Test' },
      { id: 'references', num: '10', label: 'References' },
    ],
    intro: {
      kicker: '01 · Introduction',
      title: 'How Do We Deal with Stress?',
      subtitle: 'Simple Ways',
      paragraphs: [
        {
          text: 'We all go through days when pressure feels beyond the limit: piled-up studying, responsibilities that must be done, or even a small problem that keeps occupying our minds. Stress itself is not wrong—it is a normal response from the body. The problem occurs when it stays with us for a long time; it begins affecting immunity, nerves, and even heart health',
          citation: '(Segerstrom & Miller, 2004; American Heart Association, n.d.)',
        },
        {
          text: 'The good news is that we do not need a drastic change in our lives to feel relief. Small habits, if we commit to them daily, significantly reduce stress.',
        },
      ],
    },
    simpleWays: {
      kicker: '02 · Everyday Habits',
      title: 'Simple Ways to Deal with Stress',
      items: [
        {
          num: '01',
          title: 'Deep Breathing',
          hasBreathingGuide: true,
          paragraphs: [
            {
              text: 'This may be the fastest way to calm yourself when stressed. The idea is that slow breathing calms the heartbeat and signals the body to settle down',
              citation: '(NCCIH, n.d.-b)',
            },
            {
              text: 'Try sitting in a quiet place, inhale slowly through your nose while counting to 4, then exhale slowly while counting to 6. Repeat for 3 to 5 minutes. Most importantly, do not force yourself—keep yourself comfortable.',
            },
          ],
        },
        {
          num: '02',
          title: 'Meditation and Relaxation',
          paragraphs: [
            {
              text: 'Sometimes the problem is not what is happening, but that our brain will not stop thinking about it. Meditation helps you focus on the present moment instead of staying stuck in thoughts that increase stress',
              citation: '(NCCIH, n.d.-b)',
            },
            {
              text: 'You do not need to sit in a specific posture or practice formal meditation. You can listen to calm music, do muscle relaxation exercises, or spend time on a hobby you enjoy. Anything that separates you slightly from pressure will make a difference.',
            },
          ],
        },
        {
          num: '03',
          title: 'Physical Activity',
          paragraphs: [
            {
              text: 'Exercise is not only for weight loss and fitness. Movement improves mood, relieves the feeling of pressure, and of course benefits the heart and blood vessels',
              citation:
                '(American Heart Association, n.d.; Centers for Disease Control and Prevention [CDC], 2023)',
            },
            {
              text: 'It does not have to be intense exercise. Walking for half an hour a day is enough to start, or swimming, yoga, or cycling. Choose something you enjoy so you can keep doing it; consistency is more important than intensity.',
            },
          ],
        },
        {
          num: '04',
          title: 'Healthy Sleeping',
          paragraphs: [
            {
              text: 'Lack of sleep makes a person stressed quickly and lowers the ability to handle pressure. When you sleep well, your body and brain recharge their energy',
              citation: '(CDC, 2024; MedlinePlus, n.d.)',
            },
            {
              text: 'Try to keep your sleep and wake times consistent as much as possible, and aim for 7 to 9 hours of sleep if you are an adult. Avoid coffee and tea at night, and keep your phone away before going to bed. These small details greatly affect sleep quality.',
            },
          ],
          highlights: [
            '7–9 hours for adults',
            'Fixed sleep & wake times',
            'Avoid coffee & tea at night',
            'Keep phone away before bed',
          ],
        },
        {
          num: '05',
          title: 'Time Management',
          paragraphs: [
            {
              text: 'Sometimes stress does not come from the amount of work itself, but from feeling that time is not enough. That is why setting priorities matters',
              citation: '(World Health Organization [WHO], 2020)',
            },
            {
              text: 'Write down what you need to do, order tasks from most to least important, and divide large work into small parts. Start with one part instead of thinking about everything at once. Do not forget to leave time for rest between tasks; constant procrastination only increases pressure.',
            },
          ],
        },
        {
          num: '06',
          title: 'Social & Psychological Support',
          paragraphs: [
            {
              text: 'Talking to someone close to you, your family, or a friend you trust may be enough to lighten your burden',
              citation: '(World Health Organization, 2020; NCCIH, n.d.-a)',
            },
            {
              text: 'Keeping everything bottled up inside increases stress rather than reducing it. Asking for help is never a weakness. If you feel stress has affected your sleep, studies, and relationships and will not go away, it is best to speak with a qualified mental health specialist who can help you properly.',
            },
          ],
        },
      ],
      closingText:
        'Dealing with stress does not require complicated solutions. Good sleep, a little movement, simple daily organization, and a friend to talk to are an excellent start. What matters is choosing the habit that suits you and sticking with it.',
      closingEmphasis: 'Do not try to do everything in one day and then quit.',
      breathing: {
        title: 'Breathing Pace Guide',
        inhale: 'Inhale slowly',
        exhale: 'Exhale slowly',
        ready: 'Ready',
        completed: 'Session complete',
        start: 'Start',
        pause: 'Pause',
        resume: 'Resume',
        reset: 'Reset',
        seconds: 's',
        minutesShort: 'min',
        durationLabel: 'Duration',
        cycleLabel: 'Cycle',
        remainingLabel: 'Remaining',
        paceSummary: 'Inhale 4s · Exhale 6s',
        gentleNote: 'Do not force yourself; keep yourself comfortable.',
      },
    },
    physicalSymptoms: {
      kicker: '03 · Physical Symptoms',
      title: 'Physical Symptoms of Stress',
      intro:
        'Stress does not affect the mind alone; it extends to our bodies as well. People react differently to stress from one person to another. These symptoms may appear when facing ongoing pressure, such as exam periods.',
      listLead: 'Physical signs that may accompany stress include:',
      items: [
        {
          title: 'Headache',
          body: 'A headache may start or worsen when a person is under pressure or preoccupied with constant thinking.',
        },
        {
          title: 'Muscle Tension',
          body: 'A person may feel tightness in the body, especially in the neck, shoulders, and back.',
        },
        {
          title: 'Sleep Disturbances',
          body: 'Stress may cause difficulty sleeping or interrupted sleep, and a person may wake up exhausted despite getting some sleep.',
        },
        {
          title: 'Fatigue',
          body: 'A person may feel sluggish with low energy throughout the day.',
        },
        {
          title: 'Gastrointestinal and Appetite Changes',
          body: 'Stress can lead to abdominal pain, nausea, or eating disturbances, and appetite may increase or decrease.',
        },
        {
          title: 'Other Symptoms',
          body: 'These may include a fast heartbeat and sweating when feeling severe stress.',
        },
      ],
      exampleLabel: 'Example',
      example:
        'During exam week, a person may experience headaches, shoulder tension, sleep disturbances, and low energy all day.',
      noteLabel: 'Important Note',
      note: 'It is important to note that while these symptoms may be linked to stress, they can also result from other health conditions; therefore, no physical symptom should be assumed to be caused by stress without proper medical evaluation.',
    },
    psychologicalSymptoms: {
      kicker: '04 · Psychological Symptoms',
      title: 'Psychological Symptoms of Stress',
      intro:
        'Stress also affects our mood, thinking, and behavior, and may weaken our concentration, reflecting on our performance at work and in study.',
      listLead: 'The most notable psychological signs include:',
      items: [
        {
          title: 'Anxiety',
          body: 'Constant preoccupation with problems and the future, and fear of outcomes.',
        },
        {
          title: 'Irritability',
          body: 'Even the simplest situations may trigger irritation, anger, and distress.',
        },
        {
          title: 'Difficulty Concentrating and Decision-Making',
          body: 'Stress may cause forgetfulness, distraction, and difficulty completing required tasks.',
        },
        {
          title: 'Emotional Exhaustion',
          body: 'Feeling drained and tired as a result of ongoing and increasing pressures.',
        },
        {
          title: 'Mood Swings and Decreased Motivation',
          body: 'A person may feel sadness, frustration, or tension, lose the desire to engage in activities, and prefer sitting alone away from others.',
        },
      ],
      exampleLabel: 'Example',
      example:
        'For example, when assignments and lectures pile up at the same time, a person may become irritable, angry, and anxious, and may spend long hours studying without focus or accomplishment.',
      noteLabel: 'Note',
      note: 'Every person is different; symptoms vary depending on the pressures a person faces, how they cope with them, and their capacity to tolerate them.',
      figureCaption: 'Figure 1 · Physical and Psychological Symptoms of Stress (original Arabic graphic)',
      figureAlt: 'Infographic illustrating physical and psychological symptoms of stress',
      figureTranslation: {
        title: 'Physical and Psychological Symptoms of Stress',
        groups: [
          {
            heading: 'Physical Symptoms',
            items: [
              'Headache',
              'Sleep disturbances',
              'Stomach problems',
              'Rapid heartbeat',
              'Weakened immunity',
            ],
          },
          {
            heading: 'Psychological Symptoms',
            items: [
              'Anxiety and stress',
              'Mood swings',
              'Difficulty concentrating',
              'Getting irritated easily',
              'Feeling of emotional exhaustion',
            ],
          },
        ],
      },
    },
    psychologicalSupport: {
      kicker: '05 · Psychological Support',
      title: 'Importance of Seeking Psychological Support',
      intro:
        'Caring for mental health is very important, and just as important as physical health. When we ask for support when needed, it helps us:',
      benefits: [
        {
          title: 'Understand ourselves better',
          body: 'Recognize the causes of stress and the feelings we are experiencing.',
        },
        {
          title: 'Learn how to cope with pressure',
          body: 'Learn healthy, practical ways to relieve pressure and arrange our priorities.',
        },
        {
          title: 'Focus and achieve',
          body: 'Become more capable of managing our studies and responsibilities.',
        },
        {
          title: 'Respond calmly',
          body: 'Face problems with a clearer mind and in a calmer way.',
        },
        {
          title: 'Reduce loneliness',
          body: 'When we talk with people we trust, we feel the burden has lightened.',
        },
      ],
      sourcesLabel: 'Sources of Support',
      sourcesIntro: 'Depending on the situation, we can seek support from:',
      sources: [
        'Family and friends',
        'University counselor',
        'Psychologist',
        'Doctor',
      ],
      exampleLabel: 'Example',
      example:
        'When a student talks to the university counselor, they find a safe place to express themselves and learn ways to manage their stress.',
      reminderLabel: 'Important Reminder',
      reminder:
        'Seeking help is never a weakness; rather, it is awareness and the right step toward protecting our mental health and our lives.',
      figureCaption: 'Figure 2 · When Should We Seek Professional Help? (original Arabic graphic)',
      figureAlt: 'Infographic showing signs indicating when to seek professional help for stress',
      figureTranslation: {
        title: 'When Do We Seek Professional Help?',
        subtitle: 'Stress can be normal, but seeking professional help is advised if there is:',
        groups: [
          {
            items: [
              'Clear impact on studies or daily life',
              'Persistent feeling of anxiety or sadness',
              'Withdrawal from usual activities',
              'Persistent sleep disturbance',
              'Difficulty concentrating',
              'Persistent feeling of exhaustion',
            ],
          },
        ],
        remember:
          'Remember: Seeking help is a positive step toward restoring balance and mental health.',
      },
    },
    universityStress: {
      kicker: '06 · University Life',
      title: 'Simple Ways to Deal with Stress at University',
      intro:
        'Stress is a normal part of university life, yet how it is managed greatly affects our health and academic achievement. Following recommendations from the World Health Organization (WHO) and the Centers for Disease Control and Prevention (CDC), you can try these simple daily steps:',
      items: [
        {
          title: 'Time Management',
          body: 'Break large tasks into small parts and avoid postponing them until the last minute.',
        },
        {
          title: 'Adequate Sleep',
          body: 'Sleeping 7 to 9 hours helps strengthen focus and immunity, while staying up late may increase stress and weaken memory.',
        },
        {
          title: 'Physical Activity',
          body: 'Walking for 30 minutes or doing light exercise three times a week helps improve mood.',
        },
        {
          title: 'Social Support',
          body: 'Talking with a friend, family member, or counselor can ease the psychological burden.',
        },
        {
          title: 'Relaxation Techniques',
          body: 'Set aside five minutes for deep breathing, writing, or quick meditation to help calm body and mind.',
        },
      ],
      noteLabel: 'Very Important',
      note: 'These methods help prevent and relieve mild pressures, but they do not replace seeking professional help if symptoms persist or worsen.',
      figureCaption:
        'Figure 3 · Simple Ways to Deal with Stress in University Life (original Arabic graphic)',
      figureAlt: 'Infographic illustrating simple daily steps for managing university stress',
      figureTranslation: {
        title: 'Simple Ways to Deal with Stress in University Life?',
        subtitle: 'Simple daily steps that help students manage pressure and relieve stress:',
        groups: [
          {
            items: [
              'Time management and breaking down tasks: set a schedule and divide assignments into small parts',
              'Getting adequate sleep: sleeping 7 to 9 hours boosts concentration',
              'Physical activity: 30 minutes of walking or light exercise regularly',
              'Connecting with others: talking to a friend, family, or the university counselor',
              'Relaxation techniques: 5 minutes for deep breathing or meditation',
              'Focusing on small achievements: step by step eases the burden and pressure',
            ],
          },
        ],
        remember:
          'Remember: These methods relieve mild pressure and do not replace seeking professional help when needed.',
      },
    },
    heartImmune: {
      kicker: '07 · Scientific Part',
      title: 'The Effect of Stress on the Heart and Immune System',
      filterAll: 'All',
      filterHeart: 'Heart',
      filterImmune: 'Immune System',
      heartTitle: 'Part I: The Heart',
      heartItems: [
        {
          num: '01',
          title: 'What happens to the heartbeat during stress?',
          paragraphs: [
            'When a person is stressed, afraid, or anxious about something, the body does not remain silent. The sympathetic nervous system activates and releases stress hormones, most notably adrenaline.',
            'This hormone makes the heart beat faster and stronger than usual. Why? Because at that moment the body wants to pump more blood and oxygen to muscles and vital organs, preparing either to confront the situation or flee from it—known as the fight-or-flight response.',
            'For this reason, you may feel your pulse speed up or notice clear palpitations, because your body’s need for oxygen has increased. Once the situation ends, the heartbeat gradually settles and returns to normal.',
            'This is normal when stress is short-term, but if it keeps repeating every day over a long period, it places greater strain on the heart.',
          ],
        },
        {
          num: '02',
          title: 'Stress and blood pressure',
          paragraphs: [
            'The effect of stress is not limited to heart rate; it also affects blood pressure due to changes occurring in nerves and hormones during anxiety.',
            'Adrenaline released during stress increases heart rate while constricting certain blood vessels. When blood vessels narrow, blood flows less easily, so blood pressure rises. This rise is usually temporary.',
            'When the cause of stress disappears, blood pressure returns to normal. The real problem lies with chronic stress, because this response keeps repeating, and over time the risk of high blood pressure and cardiovascular disease can increase.',
          ],
        },
        {
          num: '03',
          title: 'When stress becomes chronic',
          paragraphs: [
            'Chronic stress means psychological stress has stayed with you for a long time, leaving your body in a state of alert or returning to it repeatedly. In this case, the heart and blood vessels can be affected in more than one way.',
            'First, repeated elevated pressure places an extra load on the heart and blood vessels. Chronic stress is also linked to a higher risk of heart disease, especially when accompanied by lack of movement, smoking, unhealthy eating, or poor sleep.',
            'It can also disturb heart rhythm, causing palpitations or a racing pulse. In addition, ongoing stress can alter how the body responds to inflammation, which affects blood vessel health.',
            'When factors such as high blood pressure, inflammation, and unhealthy habits combine, the risk of heart attacks and stroke increases. However, it is important to know that stress alone does not mean you will definitely develop heart disease; rather, it is a factor whose risks increase over time.',
          ],
        },
      ],
      immuneTitle: 'Part II: The Immune System',
      immuneItems: [
        {
          num: '04',
          title: 'How is stress related to the immune system?',
          paragraphs: [
            'The immune system is the body’s natural defense, tasked with protecting us from bacteria, viruses, and microbes. Stress affects hormones and the nervous system, and those changes in turn affect how immune cells function.',
            'During stress, the body releases hormones such as cortisol and adrenaline, affecting the activity of cells that defend the body. However, the impact depends on the duration of stress.',
            'Temporary stress—such as anxiety before an exam or fear in a sudden situation—can cause temporary changes in active immune cells and how they are distributed in the body. Chronic stress lasting a long time, however, can disrupt immune regulation and impair the efficiency of some immune cells.',
            'Overall, the potential effect appears in immune cell activity, the way the body responds to inflammation, antibody production, and the body’s ability to regulate its immune response. This is why both the duration and intensity of stress matter greatly.',
          ],
        },
        {
          num: '05',
          title: 'Chronic stress and resistance to infection',
          paragraphs: [
            'The body needs a well-functioning immune system to recognize, attack, and eliminate microbes. When stress hormones continue to be secreted for a long time, they can disrupt and weaken immune cell function.',
            'The efficiency of certain cells responsible for fighting microbes may decrease, and the activity of lymphocytes such as T cells and B cells—key defense cells—can be affected. Antibody production and even the body’s response to certain vaccines may also be affected.',
            'As a result, the body can become more susceptible to illness and infections, and recovery may take longer or wounds may heal more slowly in some cases. Many people notice this when they fall ill during exams or periods of work pressure.',
            'This is why protecting mental health—alongside adequate sleep, balanced eating, movement, and exercise—matters, as all of these support the immune system and help it function efficiently.',
          ],
        },
      ],
    },
    podcast: {
      kicker: '08 · Podcast',
      title: 'Cortisol and Its Relationship to Stress',
      playerTitle: 'Cortisol & the Stress Response (Arabic audio)',
      playerMeta: 'Audio episode · 7 topics',
      play: 'Play',
      pause: 'Pause',
      skipBack: 'Back 10 seconds',
      skipForward: 'Forward 10 seconds',
      speed: 'Speed',
      mute: 'Mute',
      unmute: 'Unmute',
      volume: 'Volume',
      seek: 'Seek position',
      jumpToTopic: 'Jump to this topic',
      nowPlaying: 'Current topic',
      audioError: 'Unable to play the audio file right now.',
      chapters: [
        { id: 'def', time: 0, timeLabel: '00:00', title: 'What is Cortisol?' },
        { id: 'adrenal', time: 17, timeLabel: '00:17', title: 'The Adrenal Gland & Its Parts' },
        { id: 'hpa', time: 74, timeLabel: '01:14', title: 'The HPA Axis' },
        { id: 'rhythm', time: 144, timeLabel: '02:24', title: 'On-Demand Synthesis & Circadian Rhythm' },
        { id: 'triggers', time: 186, timeLabel: '03:06', title: 'Other Triggers Beyond Psychological Stress' },
        { id: 'predator', time: 215, timeLabel: '03:35', title: 'Response to Danger (Predator Example)' },
        { id: 'chronic', time: 306, timeLabel: '05:06', title: 'Chronic Stress & Dysregulated Cortisol' },
      ],
      definition: {
        text: 'Cortisol is a steroid hormone that regulates both metabolism and the immune system.',
        alsoKnown: 'It is also commonly referred to as the stress hormone.',
      },
      adrenal: {
        intro:
          'Cortisol is secreted by the adrenal gland, located above the kidney, which consists of two main parts:',
        medullaTitle: 'Inner Part',
        medullaSub: 'Adrenal Medulla',
        medullaBody:
          'Releases catecholamines in response to pressure and stress.',
        cortexTitle: 'Outer Cortex',
        cortexSub: 'Adrenal Cortex',
        cortexBody:
          'Divided into three zones, each secreting different steroid hormones. Cortisol is secreted from the middle zone of the adrenal cortex.',
        zonesLabel: 'Three zones of the adrenal cortex',
        zones: ['Outer zone', 'Middle zone — secretes cortisol', 'Inner zone'],
      },
      hpa: {
        intro:
          'The body does not release cortisol randomly. It follows a precise chain-of-command system in which each gland signals the next, called the Hypothalamus–Pituitary–Adrenal (HPA) Axis:',
        summary:
          'In short: the hypothalamus gives the signal, the pituitary gland relays the order, and the adrenal gland carries out the task.',
        steps: [
          {
            id: 'hypo',
            organ: 'Hypothalamus',
            organEn: 'Brain region',
            roleShort: 'Gives the signal',
            hormone: 'CRH',
            detail:
              'A brain region that initiates the signal by releasing a hormone called CRH, stimulating the pituitary gland.',
          },
          {
            id: 'pit',
            organ: 'Pituitary Gland',
            organEn: 'Relay gland',
            roleShort: 'Relays the order',
            hormone: 'ACTH',
            detail:
              'Responds to CRH by releasing a second hormone called ACTH, which travels to the adrenal gland.',
          },
          {
            id: 'adr',
            organ: 'Adrenal Cortex',
            organEn: 'Target gland',
            roleShort: 'Carries out the task',
            hormone: 'Cortisol',
            detail:
              'Receives ACTH, which stimulates it to secrete cortisol.',
          },
        ],
      },
      synthesisCircadian: {
        synthesisTitle: 'Synthesized from cholesterol on demand',
        synthesisBody:
          'Cortisol is not stored pre-made in the body; instead, it is synthesized from cholesterol and released on demand when needed.',
        circadianTitle: 'Circadian Rhythm',
        circadianBody:
          'Its release follows the body’s biological clock (circadian rhythm). Levels are typically higher in the early morning to help us wake up and start the day actively, then decline gradually throughout the day to reach their lowest levels around nighttime.',
        morningLabel: 'Early morning',
        morningNote: 'Higher level',
        dayLabel: 'Gradual decline through the day',
        nightLabel: 'Night',
        nightNote: 'Lowest level',
        closingReflection:
          'Even the hormones in our body follow a steady schedule and system.',
      },
      triggers: {
        intro:
          'Alongside the circadian rhythm and psychological stress—an important factor that raises cortisol—other factors also contribute to increasing its release:',
        items: [
          'Low blood sugar',
          'Infection',
          'High caffeine intake from coffee and energy drinks',
          'Sleep deprivation',
        ],
      },
      predator: {
        question: 'Why does cortisol rise when exposed to stress?',
        intro:
          'Imagine walking in a forest and suddenly encountering a predator. At that moment, the brain prepares the body for a fast, effective response to danger through the hypothalamus–pituitary–adrenal pathway.',
        scenario:
          'Cortisol then carries out a set of functions that prepare the body to respond and help it survive and escape danger:',
        actions: [
          {
            title: 'Energy mobilization in the liver',
            body: 'Because the body needs energy to escape, cortisol goes to the liver and stimulates glucose production.',
          },
          {
            title: 'Brain focus and attention',
            body: 'It acts on the brain and helps regulate functions including attention and concentration.',
          },
          {
            title: 'Maintaining blood pressure',
            body: 'It helps maintain blood pressure by increasing the responsiveness of blood vessels to blood-pressure-regulating hormones.',
          },
          {
            title: 'Temporary immune suppression',
            body: 'Rather than spending energy on functions that can be temporarily postponed during danger, cortisol suppresses immune and inflammatory responses.',
          },
        ],
        normalNote:
          'All of the above is a normal part of the body’s stress response and is not harmful in itself.',
      },
      chronic: {
        intro:
          'However, living in a state of chronic stress at every moment of the day can disrupt regulation of the stress response and keep the HPA axis abnormally active—as though the body were treating the simplest moments of the day like escaping a predator. Ongoing cortisol dysregulation may be linked to health effects including:',
        effects: [
          {
            title: 'Sleep disturbances',
            body: 'The body may remain in a state of alertness and anticipation instead of shifting into rest and relaxation.',
          },
          {
            title: 'Concentration and attention difficulties',
            body: 'Ongoing dysregulation is linked to difficulty concentrating and staying attentive.',
          },
          {
            title: 'Appetite changes',
            body: 'Which may be accompanied by unwanted changes in weight.',
          },
          {
            title: 'Elevated blood sugar & insulin resistance',
            body: 'Higher blood sugar levels and increased insulin resistance.',
          },
        ],
        closing:
          'This highlights the importance of understanding the body’s stress response, handling psychological pressures in a healthy way, and giving the body enough opportunity for rest and recovery.',
      },
    },
    survey: {
      kicker: '09 · Test',
      title: 'Complete the Test',
      body: 'Scan the QR code below with your phone camera to go directly to the test and complete it.',
      qrAlt: 'QR code linking to the test',
      scanLabel: 'Scan to open the test',
      enlargeQr: 'Enlarge code',
      linkLabel: 'Test your knowledge using the following link:',
      linkText: 'Open the test',
      linkUrl:
        'https://docs.google.com/forms/d/e/1FAIpQLSeusGs9_QfjASVvUiBNM3qQoCrH1aeyztZciQlYKr0MKThLpA/viewform?usp=header',
    },
    references: {
      kicker: '10 · Sources',
      title: 'References',
      filterAll: 'All',
      filterCoping: 'Coping',
      filterSymptoms: 'Symptoms & Support',
      filterScience: 'Heart & Immunity',
      groupLabels: {
        coping: 'Coping',
        symptoms: 'Symptoms & Support',
        science: 'Heart & Immunity',
      },
      openLink: 'Open source',
      countLabel: (n) => `${n} ${n === 1 ? 'reference' : 'references'}`,
    },
  },
};
