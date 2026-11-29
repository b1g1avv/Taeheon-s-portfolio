export type Language = 'en' | 'ko';

export interface LocalizedText {
  en: string;
  ko: string;
}

export interface AttachmentLink {
  label: LocalizedText;
  type: 'pdf' | 'external' | 'document';
  url?: string;
  placeholderPathHint?: string;
}

export interface InterestArea {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  iconName: 'languages' | 'globe' | 'compass' | 'scale' | 'users';
}

export interface GrowthStep {
  phase: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
}

export interface ProfileData {
  nameEn: string;
  nameKo: string;
  heroTitle: string;
  subtitle: LocalizedText;
  university: LocalizedText;
  major: LocalizedText;
  minor: LocalizedText;
  heroIntro: LocalizedText;
  profilePhoto?: string;
  profilePhotoCaption: LocalizedText;
  aboutLead: LocalizedText;
  aboutParagraphs: LocalizedText[];
  philosophyTitle: LocalizedText;
  philosophyBody: LocalizedText;
  interests: InterestArea[];
  growthJourney: GrowthStep[];
  contact: {
    emailValue: string;
    isEmailPlaceholder: boolean;
    location: LocalizedText;
    linkedinUrl?: string;
    cvPdfPath?: string;
  };
}

export type ActivityCategory =
  | 'Academic'
  | 'International'
  | 'Volunteering'
  | 'Leadership'
  | 'Education'
  | 'Other';

export interface ActivityItem {
  id: string;
  title: LocalizedText;
  date: LocalizedText;
  category: ActivityCategory;
  featured: boolean;
  isPlaceholder: boolean;
  summary: LocalizedText;
  description: LocalizedText;
  reflection: LocalizedText;
  image?: string;
  imageCaption: LocalizedText;
  attachments: AttachmentLink[];
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  period: LocalizedText;
  category: LocalizedText;
  isPlaceholder: boolean;
  overview: LocalizedText;
  objectives: LocalizedText[];
  role: LocalizedText;
  process: LocalizedText;
  outcomes: LocalizedText;
  reflection: LocalizedText;
  tags: string[];
  image?: string;
  imageCaption: LocalizedText;
  attachments: AttachmentLink[];
}

export interface AcademicEntry {
  id: string;
  institution: LocalizedText;
  degreeOrTrack: LocalizedText;
  period: LocalizedText;
  details: LocalizedText;
  isPlaceholder?: boolean;
}

export interface LanguageEntry {
  id: string;
  language: LocalizedText;
  status: LocalizedText;
  notes: LocalizedText;
}

export interface SkillEntry {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
}

export interface CourseCertEntry {
  id: string;
  title: LocalizedText;
  provider: LocalizedText;
  date: LocalizedText;
  type: 'Course' | 'Certification' | 'Training';
  isPlaceholder: boolean;
}

export interface ExperienceItem {
  id: string;
  title: LocalizedText;
  date: LocalizedText;
  location: LocalizedText;
  regionCode: string;
  regionLabel: LocalizedText;
  context: LocalizedText;
  activities: LocalizedText;
  insights: LocalizedText;
  image?: string;
  imageCaption: LocalizedText;
  isPlaceholder: boolean;
  attachments: AttachmentLink[];
}

export interface JournalEntry {
  id: string;
  title: LocalizedText;
  date: LocalizedText;
  category: LocalizedText;
  tags: string[];
  readingTime: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText[];
  isPlaceholder: boolean;
}

export interface VisionMilestone {
  id: string;
  horizon: LocalizedText;
  timeframe: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  focusPoints: LocalizedText[];
  isPlaceholder: boolean;
}

export const profileData: ProfileData = {
  nameEn: 'Lee Tae-heon',
  nameKo: '이태헌',
  heroTitle: 'LEE TAE HEON',
  subtitle: {
    en: 'Arabic · International Development Cooperation · Global Affairs',
    ko: '아랍어 · 국제개발협력 · 국제정세',
  },
  university: {
    en: 'Busan University of Foreign Studies',
    ko: '부산외국어대학교',
  },
  major: {
    en: 'Arabic',
    ko: '아랍어전공',
  },
  minor: {
    en: 'International Development Cooperation',
    ko: '국제개발협력전공',
  },
  heroIntro: {
    en: 'An undergraduate student in Busan exploring the intersection of Arabic language, international development cooperation, global affairs, and law—building grounded expertise through steady inquiry, cross-cultural learning, and deliberate practice.',
    ko: '부산외국어대학교에서 아랍어와 국제개발협력을 공부하며, 언어와 국제정세, 개발협력, 그리고 법의 접점에서 전문성을 차근차근 쌓아가고 있는 대학생 이태헌입니다.',
  },
  profilePhoto: undefined,
  profilePhotoCaption: {
    en: 'Portrait Placeholder · Add photo to /public/images/profile.jpg',
    ko: '프로필 사진 자리 · /public/images/profile.jpg 경로에 이미지 추가',
  },
  aboutLead: {
    en: 'My academic path is shaped by a simple question: how do language, local context, and institutional frameworks work together to support meaningful cooperation across regions?',
    ko: '제 학업 여정은 하나의 질문에서 출발합니다. 언어와 지역의 맥락, 그리고 제도가 어떻게 맞물릴 때 국가와 지역 사회 간 실질적인 협력이 가능해지는가 하는 질문입니다.',
  },
  aboutParagraphs: [
    {
      en: 'At Busan University of Foreign Studies, I am majoring in Arabic while minoring in International Development Cooperation. Studying Arabic requires patience with structure, nuance, and historical context; studying development cooperation asks how policies, partnerships, and local realities intersect.',
      ko: '부산외국어대학교에서 아랍어를 주전공으로, 국제개발협력을 부전공으로 수학하고 있습니다. 아랍어 학습은 언어의 구조와 문화적 뉘앙스, 역사적 맥락을 깊이 이해하는 훈련이며, 국제개발협력은 정책과 현장, 파트너십이 만나는 지점을 고민하게 합니다.',
    },
    {
      en: 'Alongside my core coursework, I am cultivating an interest in international affairs and legal frameworks—recognizing that sustainable international work depends as much on institutional literacy and clear communication as on regional knowledge.',
      ko: '전공 학습과 더불어 국제정세와 법적·제도적 기반에 대한 관심을 넓혀가고 있습니다. 지속 가능한 국제 협력은 지역에 대한 이해만큼이나 제도적 문해력과 정교한 소통 역량을 필요로 한다고 믿기 때문입니다.',
    },
    {
      en: 'This portfolio is designed as a living record of my academic development, projects, field reflections, and long-term direction—documenting steady growth rather than finished claims.',
      ko: '이 포트폴리오는 완성된 결과를 과시하기보다, 학업 과정과 프로젝트, 경험과 성찰을 투명하게 기록하며 장기적인 진로를 구체화해 가는 디지털 아카이브입니다.',
    },
  ],
  philosophyTitle: {
    en: 'Personal Philosophy & Direction',
    ko: '학업 태도와 방향성',
  },
  philosophyBody: {
    en: 'I value disciplined preparation, intellectual honesty, and attentiveness to context. Rather than rushing toward broad generalizations, I aim to build foundational fluency—in Arabic, in development thinking, and in legal and institutional reasoning—that can support reliable work in international environments.',
    ko: '성급한 일반화보다 성실한 준비와 맥락에 대한 존중을 중요하게 생각합니다. 아랍어 역량, 개발협력에 대한 관점, 그리고 국제사회와 법적 틀에 대한 기초를 단단히 다져 국제 현장에서 신뢰할 수 있는 실무 역량으로 이어가고자 합니다.',
  },
  interests: [
    {
      id: 'arabic',
      title: { en: 'Arabic & Middle East Studies', ko: '아랍어 및 중동 지역학' },
      subtitle: { en: 'Primary Academic Major', ko: '주전공 분야' },
      description: {
        en: 'Building linguistic command alongside an understanding of social, cultural, and historical dynamics across the Arabic-speaking world.',
        ko: '아랍어 문법·독해·소통 능력과 함께 아랍권의 사회·문화·역사적 흐름을 균형 있게 탐구합니다.',
      },
      iconName: 'languages',
    },
    {
      id: 'development',
      title: { en: 'International Development', ko: '국제개발협력' },
      subtitle: { en: 'Academic Minor', ko: '부전공 분야' },
      description: {
        en: 'Examining how aid architecture, capacity building, and locally grounded partnerships address long-term development challenges.',
        ko: '원조 체계와 역량 강화, 현지 중심의 파트너십이 장기적인 발전 과제에 어떻게 기여하는지 학습합니다.',
      },
      iconName: 'globe',
    },
    {
      id: 'global-affairs',
      title: { en: 'Global Affairs', ko: '국제정세 및 외교' },
      subtitle: { en: 'Analytical Focus', ko: '핵심 관심 영역' },
      description: {
        en: 'Following geopolitical shifts, multilateral institutions, and regional diplomacy linking East Asia and the Middle East.',
        ko: '다자간 기구의 역할과 동아시아·중동 간 외교 및 지정학적 변화를 꾸준히 추적합니다.',
      },
      iconName: 'compass',
    },
    {
      id: 'law',
      title: { en: 'Law & Governance', ko: '법과 제도' },
      subtitle: { en: 'Emerging Intersection', ko: '연계 탐구 분야' },
      description: {
        en: 'Exploring how international law, treaties, and regulatory governance shape cross-border cooperation and accountability.',
        ko: '국제법과 조약, 규범적 거버넌스가 국제 협력의 책임성과 지속성을 어떻게 뒷받침하는지 탐구합니다.',
      },
      iconName: 'scale',
    },
    {
      id: 'cross-cultural',
      title: { en: 'Cross-Cultural Communication', ko: '상호문화 소통' },
      subtitle: { en: 'Core Practice', ko: '실천적 역량' },
      description: {
        en: 'Bridging linguistic and cultural perspectives with care, humility, and precision across diverse academic and professional contexts.',
        ko: '서로 다른 언어와 문화적 배경 사이에서 맥락을 정확히 전달하고 신뢰를 형성하는 소통을 지향합니다.',
      },
      iconName: 'users',
    },
  ],
  growthJourney: [
    {
      phase: { en: '01 · Foundation', ko: '01 · 기초 형성' },
      title: { en: 'Arabic & Regional Literacy', ko: '아랍어 및 지역 이해' },
      summary: {
        en: 'Establishing core linguistic discipline and Middle East regional awareness at BUFS.',
        ko: '부산외국어대학교 아랍어전공을 통해 언어적 기초와 지역 이해를 다지는 단계.',
      },
    },
    {
      phase: { en: '02 · Interdisciplinary', ko: '02 · 학제 간 확장' },
      title: { en: 'Development Cooperation', ko: '국제개발협력 연계' },
      summary: {
        en: 'Connecting language study with development frameworks, project thinking, and global policy.',
        ko: '부전공 국제개발협력을 통해 언어 학습을 개발 정책 및 협력 구조와 연결하는 단계.',
      },
    },
    {
      phase: { en: '03 · Analytical Depth', ko: '03 · 분석 심화' },
      title: { en: 'Global Affairs & Law', ko: '국제정세와 법적 사고' },
      summary: {
        en: 'Integrating legal reasoning and international institutional perspectives into ongoing study.',
        ko: '국제정세 분석과 법·제도적 관점을 학습 과정에 통합해 나가는 단계.',
      },
    },
    {
      phase: { en: '04 · Trajectory', ko: '04 · 장기적 지향' },
      title: { en: 'International Career Orientation', ko: '국제적 커리어 지향' },
      summary: {
        en: 'Preparing progressively for cross-border roles in cooperation, policy, or international law.',
        ko: '국제개발, 외교·정책 또는 국제법 분야에서의 전문적 역할을 준비하는 과정.',
      },
    },
  ],
  contact: {
    emailValue: 'taeheon.lee@example.com',
    isEmailPlaceholder: true,
    location: {
      en: 'Busan, Republic of Korea',
      ko: '대한민국 부산광역시',
    },
    linkedinUrl: undefined,
    cvPdfPath: undefined,
  },
};

export const activitiesData: ActivityItem[] = [
  {
    id: 'activity-sample-academic',
    title: {
      en: '[Sample Entry] Middle East & Arabic Studies Reading Seminar',
      ko: '[샘플 항목] 중동 및 아랍 지역학 독서 세미나',
    },
    date: { en: 'Template · [YYYY.MM]', ko: '양식 · [YYYY.MM]' },
    category: 'Academic',
    featured: true,
    isPlaceholder: true,
    summary: {
      en: 'Replace with your actual academic seminar, study group, or research presentation—summarizing topic, focus, and contribution.',
      ko: '실제 참여한 학술 세미나, 스터디 또는 발표 활동으로 교체하세요. 주제와 핵심 기여 내용을 요약합니다.',
    },
    description: {
      en: 'Placeholder description: Use this space to describe an academic workshop, reading circle, or department seminar you participated in.',
      ko: '플레이스홀더 설명: 실제로 참여한 학과 세미나, 독서 모임, 학술 워크숍의 주제와 주요 텍스트, 본인의 역할을 구체적으로 기록하는 공간입니다.',
    },
    reflection: {
      en: 'Placeholder reflection: What perspective shifted for you? Which questions remain open for further study?',
      ko: '플레이스홀더 성찰: 이 활동을 통해 새롭게 얻은 시각과 앞으로 더 탐구하고 싶은 질문을 기록하세요.',
    },
    imageCaption: {
      en: 'Activity Photo Slot · Replace with seminar image',
      ko: '활동 사진 자리 · 세미나 또는 학습 자료 이미지로 교체',
    },
    attachments: [
      {
        label: { en: 'Seminar Brief (PDF Placeholder)', ko: '세미나 요약 자료 (PDF 양식)' },
        type: 'pdf',
        placeholderPathHint: '/public/documents/seminar-brief.pdf',
      },
    ],
  },
  {
    id: 'activity-sample-international',
    title: {
      en: '[Sample Entry] International Development Forum / Dialogue',
      ko: '[샘플 항목] 국제개발협력 포럼 및 교류 프로그램',
    },
    date: { en: 'Template · [YYYY.MM]', ko: '양식 · [YYYY.MM]' },
    category: 'International',
    featured: true,
    isPlaceholder: true,
    summary: {
      en: 'Replace with your actual international forum, exchange program, or global youth dialogue experience.',
      ko: '실제 참여한 국제 포럼, 글로벌 교류 프로그램, 청년 대화 행사 내용으로 교체하세요.',
    },
    description: {
      en: 'Placeholder description: Document international conferences, university global ambassador programs, or cross-cultural dialogues.',
      ko: '플레이스홀더 설명: 국제 콘퍼런스, 교내 글로벌 교류 프로그램, 다국적 대화 세션 등의 주최 기관과 주요 의제, 참여 내용을 기록하세요.',
    },
    reflection: {
      en: 'Placeholder reflection: Reflect on cross-cultural communication dynamics or policy insights observed.',
      ko: '플레이스홀더 성찰: 다문화 소통 과정에서 느낀 점이나 정책적 시사점을 정리하세요.',
    },
    imageCaption: {
      en: 'Activity Photo Slot · Replace with program photo',
      ko: '활동 사진 자리 · 프로그램 현장 사진으로 교체',
    },
    attachments: [
      {
        label: { en: 'Program Overview Link (Placeholder)', ko: '프로그램 안내 링크 (양식)' },
        type: 'external',
        placeholderPathHint: 'https://example.org/program-overview',
      },
    ],
  },
  {
    id: 'activity-sample-volunteering',
    title: {
      en: '[Sample Entry] Community & Cross-Cultural Support Volunteering',
      ko: '[샘플 항목] 지역사회 및 다문화 지원 봉사활동',
    },
    date: { en: 'Template · [YYYY.MM]', ko: '양식 · [YYYY.MM]' },
    category: 'Volunteering',
    featured: true,
    isPlaceholder: true,
    summary: {
      en: 'Replace with your actual volunteering, language support, or community outreach engagement.',
      ko: '실제 수행한 봉사활동, 언어 지원 또는 지역사회 기여 활동 내용으로 교체하세요.',
    },
    description: {
      en: 'Placeholder description: Record community service, translation assistance, or local civic participation.',
      ko: '플레이스홀더 설명: 지역사회 봉사, 통·번역 지원, 공공 캠페인 참여 내역을 사실에 기반해 작성하세요.',
    },
    reflection: {
      en: 'Placeholder reflection: Note what working directly with community members taught you.',
      ko: '플레이스홀더 성찰: 현장 사람들과 협력하며 배운 소통과 실무적 조율의 가치를 기록하세요.',
    },
    imageCaption: {
      en: 'Activity Photo Slot · Optional documentation photo',
      ko: '활동 사진 자리 · 활동 기록 이미지',
    },
    attachments: [],
  },
  {
    id: 'activity-sample-leadership',
    title: {
      en: '[Sample Entry] Student Organization / Project Coordination',
      ko: '[샘플 항목] 학생 자치 · 동아리 및 팀 운영 활동',
    },
    date: { en: 'Template · [YYYY.MM]', ko: '양식 · [YYYY.MM]' },
    category: 'Leadership',
    featured: false,
    isPlaceholder: true,
    summary: {
      en: 'Replace with your actual student club, department council, or team coordination role.',
      ko: '실제 맡았던 학회, 동아리, 프로젝트 팀 내 운영 또는 조정 역할로 교체하세요.',
    },
    description: {
      en: 'Placeholder description: Outline your responsibilities in organizing schedules or coordinating student initiatives.',
      ko: '플레이스홀더 설명: 일정 조율, 회의 진행, 기획 및 팀원 간 소통 등 실제 맡았던 책임을 명확하게 작성하세요.',
    },
    reflection: {
      en: 'Placeholder reflection: Reflect on decision-making and listening across differing opinions.',
      ko: '플레이스홀더 성찰: 다양한 의견을 경청하며 합의와 책임을 이끌어낸 경험을 정리하세요.',
    },
    imageCaption: {
      en: 'Activity Photo Slot · Replace with team photo',
      ko: '활동 사진 자리 · 팀 활동 사진으로 교체',
    },
    attachments: [],
  },
  {
    id: 'activity-sample-education',
    title: {
      en: '[Sample Entry] Intensive Language & Policy Workshop',
      ko: '[샘플 항목] 집중 언어 및 정책 교육 워크숍',
    },
    date: { en: 'Template · [YYYY.MM]', ko: '양식 · [YYYY.MM]' },
    category: 'Education',
    featured: false,
    isPlaceholder: true,
    summary: {
      en: 'Replace with a specialized lecture series, summer school, or training workshop you completed.',
      ko: '실제 수료한 특강, 계절 집중 프로그램, 개발협력 또는 법학 관련 워크숍으로 교체하세요.',
    },
    description: {
      en: 'Placeholder description: Detail the curriculum focus and how the workshop complemented university coursework.',
      ko: '플레이스홀더 설명: 교육 커리큘럼과 실습 과제, 정규 전공 수업과의 연결점을 정리하세요.',
    },
    reflection: {
      en: 'Placeholder reflection: Highlight one analytical framework or habit you adopted afterward.',
      ko: '플레이스홀더 성찰: 수료 이후 실제 학습과 사고에 적용하게 된 분석 틀이나 습관을 기록하세요.',
    },
    imageCaption: {
      en: 'Activity Photo Slot · Workshop or notes image',
      ko: '활동 사진 자리 · 워크숍 또는 학습 노트 이미지',
    },
    attachments: [],
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'project-sample-development-brief',
    title: {
      en: '[Sample Project] MENA Regional Development & Institutional Brief',
      ko: '[샘플 프로젝트] 중동·북아프리카 개발협력 및 제도 분석 브리프',
    },
    period: { en: 'Template · [YYYY.MM – YYYY.MM]', ko: '양식 · [YYYY.MM – YYYY.MM]' },
    category: { en: 'Policy & Research Brief', ko: '정책 · 리서치 브리프' },
    isPlaceholder: true,
    overview: {
      en: 'Replace with your actual course research paper, policy proposal, or analytical project connecting Arabic/Middle East studies with international development cooperation.',
      ko: '실제 수행한 전공 리서치 페이퍼, 개발협력 사업 제안서 또는 아랍권·국제개발협력 연계 분석 프로젝트로 교체하세요.',
    },
    objectives: [
      {
        en: 'Placeholder objective 1: Define the core development or regional policy question investigated.',
        ko: '목표 1 (양식): 탐구하고자 한 핵심 개발 또는 지역 정책 질문을 정의합니다.',
      },
      {
        en: 'Placeholder objective 2: Incorporate primary or regional-language sources alongside international reports.',
        ko: '목표 2 (양식): 국제기구 보고서와 현지 언어 자료를 함께 검토합니다.',
      },
    ],
    role: {
      en: 'Placeholder role: Specify individual research or team role.',
      ko: '플레이스홀더 역할: 단독 연구인지 팀 프로젝트인지, 본인이 담당한 파트를 명시하세요.',
    },
    process: {
      en: 'Placeholder process: Describe data sources consulted and analytical frameworks applied.',
      ko: '플레이스홀더 진행 과정: 활용한 자료원과 적용한 분석 방법론을 기록하세요.',
    },
    outcomes: {
      en: 'Placeholder outcomes: Summarize the final deliverable accurately.',
      ko: '플레이스홀더 결과물: 최종 산출물의 형태와 핵심 요지를 객관적으로 기술하세요.',
    },
    reflection: {
      en: 'Placeholder reflection: Note analytical constraints encountered and next steps.',
      ko: '플레이스홀더 성찰: 과정에서 마주한 도전과 다음 연구에서 보완할 점을 정리하세요.',
    },
    tags: ['Template', 'Development Cooperation', 'MENA Studies', 'Policy Brief'],
    imageCaption: {
      en: 'Project Cover Slot · Add report cover to /public/images/',
      ko: '프로젝트 표지 자리 · 도표 또는 보고서 표지 이미지 추가',
    },
    attachments: [
      {
        label: { en: 'Sample Project PDF (Placeholder)', ko: '프로젝트 보고서 PDF (양식)' },
        type: 'pdf',
        placeholderPathHint: '/public/documents/sample-development-brief.pdf',
      },
    ],
  },
  {
    id: 'project-sample-arabic-glossary',
    title: {
      en: '[Sample Project] Bilingual Glossary: Arabic, Korean & English Terms in International Law & Aid',
      ko: '[샘플 프로젝트] 국제법·개발협력 아랍어-한국어-영어 핵심 용어집',
    },
    period: { en: 'Template · [Ongoing / Period]', ko: '양식 · [진행 기간 입력]' },
    category: { en: 'Language & Legal Terminology', ko: '언어 · 법률 용어 아카이브' },
    isPlaceholder: true,
    overview: {
      en: 'Replace with an actual language-learning, translation, or cross-cultural reference project built during undergraduate studies.',
      ko: '학부 과정에서 직접 구축하는 언어 학습 프로젝트, 번역 아카이브 또는 전공 용어 정리 프로젝트로 교체하세요.',
    },
    objectives: [
      {
        en: 'Placeholder objective 1: Standardize recurring Arabic terms in UN and treaty texts.',
        ko: '목표 1 (양식): 유엔 및 국제개발협력·조약 문헌의 아랍어 핵심 용어를 체계화합니다.',
      },
      {
        en: 'Placeholder objective 2: Clarify legal nuances across Korean, English, and Arabic.',
        ko: '목표 2 (양식): 한국어-영어-아랍어 간 법률 및 제도 개념 차이를 비교 정리합니다.',
      },
    ],
    role: {
      en: 'Placeholder role: Initiator & compiler.',
      ko: '플레이스홀더 역할: 기획 및 편집.',
    },
    process: {
      en: 'Placeholder process: Detail how terms are selected and verified.',
      ko: '플레이스홀더 진행 과정: 공신력 있는 문헌에서 용어를 추출하고 검수한 방식을 기술하세요.',
    },
    outcomes: {
      en: 'Placeholder outcomes: Describe the current glossary scope.',
      ko: '플레이스홀더 결과물: 구축된 용어집의 현재 규모와 활용 형태를 기술하세요.',
    },
    reflection: {
      en: 'Placeholder reflection: Explain how comparing legal vocabulary across three languages deepened precision.',
      ko: '플레이스홀더 성찰: 3개 언어의 외교·법률 어휘를 대조하며 얻은 통찰을 기록하세요.',
    },
    tags: ['Template', 'Arabic', 'International Law', 'Terminology'],
    imageCaption: {
      en: 'Project Visual Slot · Replace with sample page',
      ko: '프로젝트 이미지 자리 · 용어집 예시 이미지로 교체',
    },
    attachments: [],
  },
  {
    id: 'project-sample-sdg-case',
    title: {
      en: '[Sample Project] Comparative Case Study on Cross-Border Partnership Models',
      ko: '[샘플 프로젝트] 초국적 개발 파트너십 모델 비교 사례 연구',
    },
    period: { en: 'Template · [YYYY.MM – YYYY.MM]', ko: '양식 · [YYYY.MM – YYYY.MM]' },
    category: { en: 'Case Study', ko: '사례 연구' },
    isPlaceholder: true,
    overview: {
      en: 'Replace with your actual team case study, class capstone, or development project design exercise.',
      ko: '실제 수행한 수업 팀 프로젝트, 캡스톤 과제 또는 개발협력 사업 기획 실습으로 교체하세요.',
    },
    objectives: [
      {
        en: 'Placeholder objective 1: Compare governance structures in two multilateral initiatives.',
        ko: '목표 1 (양식): 다자 협력 이니셔티브의 거버넌스 구조를 비교 분석합니다.',
      },
    ],
    role: {
      en: 'Placeholder role: Research contributor focusing on stakeholder mapping.',
      ko: '플레이스홀더 역할: 이해관계자 매핑 및 제도적 맥락 분석 담당.',
    },
    process: {
      en: 'Placeholder process: Outline desk research and collaborative synthesis.',
      ko: '플레이스홀더 진행 과정: 문헌 조사 및 팀 내 종합 분석 과정을 기록하세요.',
    },
    outcomes: {
      en: 'Placeholder outcomes: Summarize the presentation deck produced.',
      ko: '플레이스홀더 결과물: 최종 발표 자료의 핵심 내용을 요약하세요.',
    },
    reflection: {
      en: 'Placeholder reflection: Note lessons on balancing donor goals with local priorities.',
      ko: '플레이스홀더 성찰: 공여 주체의 목표와 현지 수요 사이의 균형에 대해 배운 점을 기록하세요.',
    },
    tags: ['Template', 'Case Study', 'Governance', 'Partnerships'],
    imageCaption: {
      en: 'Project Visual Slot · Replace with framework diagram',
      ko: '프로젝트 이미지 자리 · 분석 프레임워크 이미지로 교체',
    },
    attachments: [],
  },
];

export const academicTimelineData: AcademicEntry[] = [
  {
    id: 'bufs-undergrad',
    institution: {
      en: 'Busan University of Foreign Studies (BUFS)',
      ko: '부산외국어대학교',
    },
    degreeOrTrack: {
      en: 'B.A. Candidate · Major in Arabic · Minor in International Development Cooperation',
      ko: '학사 과정 · 주전공: 아랍어 · 부전공: 국제개발협력',
    },
    period: {
      en: '[Enrollment Year – Present · Add exact years]',
      ko: '[입학 연도 – 현재 · 실제 연도 입력]',
    },
    details: {
      en: 'Pursuing intensive Arabic language training and Middle East area studies alongside interdisciplinary coursework in international development cooperation, global affairs, and institutional frameworks.',
      ko: '아랍어 집중 학습과 중동 지역 이해를 주축으로 삼고, 국제개발협력 부전공을 통해 개발 정책, 국제정세, 제도적 협력 구조에 관한 학제 간 기초를 쌓고 있습니다.',
    },
    isPlaceholder: false,
  },
  {
    id: 'future-exchange-slot',
    institution: {
      en: '[Optional Slot] Exchange / Visiting Study or Language Program',
      ko: '[선택 슬롯] 교환학생 또는 어학연수 기록',
    },
    degreeOrTrack: {
      en: 'Add host university or language institute when applicable',
      ko: '향후 교환학생 또는 해외 연수 이수 시 기관명 및 과정 입력',
    },
    period: { en: 'Template · [YYYY.MM – YYYY.MM]', ko: '양식 · [YYYY.MM – YYYY.MM]' },
    details: {
      en: 'Reserved space for future overseas academic terms or intensive Arabic immersion.',
      ko: '향후 해외 대학 교환학기, 아랍어 집중 연수 이수 내역을 추가하기 위한 자리입니다.',
    },
    isPlaceholder: true,
  },
];

export const languagesData: LanguageEntry[] = [
  {
    id: 'lang-korean',
    language: { en: 'Korean', ko: '한국어' },
    status: { en: 'Native Language', ko: '모국어' },
    notes: {
      en: 'Academic writing, analytical synthesis, and formal presentation.',
      ko: '학술적 글쓰기, 분석 보고서 작성 및 공식 발표.',
    },
  },
  {
    id: 'lang-arabic',
    language: { en: 'Arabic', ko: '아랍어' },
    status: {
      en: 'University Major · [Add verified level / score when available]',
      ko: '대학 주전공 · [공인 등급/점수 취득 시 기재]',
    },
    notes: {
      en: 'Modern Standard Arabic reading, grammar, translation practice, and regional media literacy.',
      ko: '현대 표준 아랍어 문법·독해, 번역 연습 및 아랍권 미디어 문해력 심화 중.',
    },
  },
  {
    id: 'lang-english',
    language: { en: 'English', ko: '영어' },
    status: {
      en: 'Academic & Working Study · [Add verified score when available]',
      ko: '학술 및 실무 학습 · [공인 점수 취득 시 기재]',
    },
    notes: {
      en: 'Reading international affairs literature, development reports, and drafting professional documentation.',
      ko: '국제정세 문헌 및 국제개발 보고서 독해, 영문 문서 작성 역량 강화 중.',
    },
  },
];

export const skillsData: SkillEntry[] = [
  {
    id: 'skill-research',
    name: { en: 'Regional & Policy Research', ko: '지역 및 정책 리서치' },
    description: {
      en: 'Synthesizing multilateral reports, academic literature, and regional context into structured briefs.',
      ko: '국제기구 보고서와 학술 문헌, 지역 맥락을 구조화된 분석 브리프로 정리하는 역량.',
    },
  },
  {
    id: 'skill-communication',
    name: { en: 'Cross-Cultural Communication', ko: '상호문화 커뮤니케이션' },
    description: {
      en: 'Navigating linguistic nuance and cultural assumptions thoughtfully in diverse settings.',
      ko: '다양한 문화적 배경과 언어적 뉘앙스를 존중하며 정확하게 소통하는 태도와 역량.',
    },
  },
  {
    id: 'skill-development',
    name: { en: 'Development Project Framing', ko: '개발협력 프로젝트 분석 기초' },
    description: {
      en: 'Understanding stakeholder mapping, problem analysis, and sustainable cooperation principles.',
      ko: '이해관계자 분석, 문제 구조화 및 지속 가능한 협력 원칙에 대한 학문적 이해.',
    },
  },
  {
    id: 'skill-legal',
    name: { en: 'Institutional & Legal Literacy (Developing)', ko: '제도 및 법적 문해력 (심화 중)' },
    description: {
      en: 'Building foundational familiarity with international treaties, governance norms, and accountability.',
      ko: '국제 조약, 거버넌스 규범, 정책 책임성에 관한 기초적 이해를 확장하는 중.',
    },
  },
];

export const coursesAndCertsData: CourseCertEntry[] = [
  {
    id: 'course-placeholder-1',
    title: {
      en: '[Sample Course Slot] Modern Standard Arabic & Regional Texts',
      ko: '[샘플 교과 슬롯] 현대 표준 아랍어 및 지역 텍스트 강독',
    },
    provider: {
      en: 'Busan University of Foreign Studies · Department of Arabic',
      ko: '부산외국어대학교 · 아랍어전공',
    },
    date: { en: 'Template · [Semester]', ko: '양식 · [이수 학기 입력]' },
    type: 'Course',
    isPlaceholder: true,
  },
  {
    id: 'course-placeholder-2',
    title: {
      en: '[Sample Course Slot] Introduction to International Development Cooperation',
      ko: '[샘플 교과 슬롯] 국제개발협력의 이해',
    },
    provider: {
      en: 'Busan University of Foreign Studies · Minor Coursework',
      ko: '부산외국어대학교 · 국제개발협력전공',
    },
    date: { en: 'Template · [Semester]', ko: '양식 · [이수 학기 입력]' },
    type: 'Course',
    isPlaceholder: true,
  },
  {
    id: 'cert-placeholder-1',
    title: {
      en: '[Certification Slot] Add Verified Language or Professional Certification',
      ko: '[자격·인증 슬롯] 취득한 공인 어학 또는 직무 인증 추가',
    },
    provider: {
      en: '[Issuing Institution — Replace only with verified credential]',
      ko: '[발급 기관 — 실제 취득 내역만 입력]',
    },
    date: { en: 'Template · [YYYY.MM]', ko: '양식 · [YYYY.MM]' },
    type: 'Certification',
    isPlaceholder: true,
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    id: 'exp-sample-mena-field',
    title: {
      en: '[Sample Entry] Overseas Language & Regional Field Visit',
      ko: '[샘플 항목] 해외 어학 연수 및 지역 현장 탐방',
    },
    date: { en: 'Template · [YYYY.MM – YYYY.MM]', ko: '양식 · [YYYY.MM – YYYY.MM]' },
    location: {
      en: '[City, Country — Replace with actual location]',
      ko: '[도시, 국가 — 실제 방문지 입력]',
    },
    regionCode: 'MENA',
    regionLabel: {
      en: 'Middle East & North Africa (Slot)',
      ko: '중동 · 북아프리카 권역 (슬롯)',
    },
    context: {
      en: 'Placeholder context: Describe the purpose of the overseas program or regional study tour.',
      ko: '플레이스홀더 배경: 교환학생, 집중 어학연수, 지역 연구 탐방 등 해당 해외 경험의 목적을 작성하세요.',
    },
    activities: {
      en: 'Placeholder activities: List seminars attended, local institutions visited, or immersion practices.',
      ko: '플레이스홀더 활동: 참여한 수업·세미나, 방문 기관, 현지 문화 몰입 경험을 구체적으로 기록하세요.',
    },
    insights: {
      en: 'Placeholder insights: Reflect on how direct observation nuanced textbook perspectives.',
      ko: '플레이스홀더 통찰: 현장에서 직접 본 경험이 책으로 배운 시각을 어떻게 깊게 만들었는지 정리하세요.',
    },
    imageCaption: {
      en: 'Field Photo Slot · Add photograph to /public/images/',
      ko: '현장 사진 자리 · /public/images/ 경로에 사진 추가',
    },
    isPlaceholder: true,
    attachments: [],
  },
  {
    id: 'exp-sample-institution',
    title: {
      en: '[Sample Entry] International Organization / Institutional Visit',
      ko: '[샘플 항목] 국제기구 및 유관 기관 탐방',
    },
    date: { en: 'Template · [YYYY.MM]', ko: '양식 · [YYYY.MM]' },
    location: {
      en: '[City / Institution — Replace with actual visit]',
      ko: '[도시 / 기관명 — 실제 방문 내역 입력]',
    },
    regionCode: 'INTL',
    regionLabel: {
      en: 'Global Institutions (Slot)',
      ko: '국제기구 · 정책 기관 (슬롯)',
    },
    context: {
      en: 'Placeholder context: Document visits to development agencies, UN offices, embassies, or NGOs.',
      ko: '플레이스홀더 배경: 개발협력 기관, 국제기구 사무소, 대사관 또는 국제 NGO 방문 기록을 남기세요.',
    },
    activities: {
      en: 'Placeholder activities: Summarize practitioner Q&A sessions and institutional briefings.',
      ko: '플레이스홀더 활동: 실무자 질의응답 및 기관 역할 브리핑 내용을 정리하세요.',
    },
    insights: {
      en: 'Placeholder insights: Highlight takeaways regarding institutional coordination or career preparation.',
      ko: '플레이스홀더 통찰: 기관 간 조율 및 향후 커리어 준비와 관련한 현실적인 시사점을 기록하세요.',
    },
    imageCaption: {
      en: 'Institutional Visit Photo Slot',
      ko: '기관 방문 사진 자리',
    },
    isPlaceholder: true,
    attachments: [],
  },
];

export const journalData: JournalEntry[] = [
  {
    id: 'journal-sample-arabic-precision',
    title: {
      en: '[Sample Note] Why Language Precision Matters in International Cooperation',
      ko: '[샘플 노트] 국제협력에서 언어의 정밀함이 중요한 이유',
    },
    date: { en: 'Template · [YYYY.MM.DD]', ko: '양식 · [YYYY.MM.DD]' },
    category: { en: 'Language & Communication', ko: '언어와 소통' },
    tags: ['Arabic', 'Communication', 'Template'],
    readingTime: { en: '3 min read', ko: '3분 분량' },
    excerpt: {
      en: 'Placeholder excerpt: A reflection template on how studying Arabic morphology and diplomatic phrasing reveals cultural assumptions.',
      ko: '플레이스홀더 요약: 아랍어 어근 구조와 외교적 표현을 학습하며 발견한 문화적·제도적 맥락에 대한 성찰 양식입니다.',
    },
    content: [
      {
        en: 'This is a sample journal entry placeholder. Replace this text with your own study notes or reflections on Arabic syntax and cross-cultural nuance.',
        ko: '이 항목은 학습 노트 샘플 양식입니다. 실제 아랍어 공부 중 마주한 문법·번역상의 고민이나 독서 기록으로 교체하세요.',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'journal-sample-development-law',
    title: {
      en: '[Sample Note] Reading Notes: Connecting Development Policy and Legal Accountability',
      ko: '[샘플 노트] 독서 기록: 개발협력 정책과 법적 책임성의 접점',
    },
    date: { en: 'Template · [YYYY.MM.DD]', ko: '양식 · [YYYY.MM.DD]' },
    category: { en: 'Books & Articles', ko: '독서 · 아티클' },
    tags: ['Development', 'Law', 'Reading Log', 'Template'],
    readingTime: { en: '4 min read', ko: '4분 분량' },
    excerpt: {
      en: 'Placeholder excerpt: Summarize a book or policy paper examining how legal frameworks support sustainable partnerships.',
      ko: '플레이스홀더 요약: 지속 가능한 개발 파트너십을 뒷받침하는 법적·제도적 틀을 다룬 도서나 논문을 정리하는 양식입니다.',
    },
    content: [
      {
        en: 'Use this template to archive key arguments from international affairs publications, development books, or international law readings.',
        ko: '국제정세 매체, 개발협력 관련 서적, 국제법 입문 자료에서 얻은 핵심 논지를 이곳에 아카이빙하세요.',
      },
    ],
    isPlaceholder: true,
  },
];

export const visionIntro = {
  lead: {
    en: 'I view professional growth not as a fixed title, but as the gradual alignment of useful skills, regional understanding, and ethical responsibility.',
    ko: '커리어의 성장은 단번에 도달하는 직함이 아니라, 실질적인 역량과 지역에 대한 깊은 이해, 그리고 책임감 있는 태도가 차곡차곡 맞물려 가는 여정이라고 생각합니다.',
  },
  summary: {
    en: 'My long-term intention is to contribute at the intersection of Arabic-speaking regions, international development cooperation, global affairs, and legal frameworks—serving as a reliable bridge across institutions and cultures.',
    ko: '장기적으로는 아랍어권 지역 이해, 국제개발협력, 국제정세, 그리고 법적·제도적 지식을 연결하여 서로 다른 문화와 기관 사이를 신뢰성 있게 잇는 전문가로 성장하고자 합니다.',
  },
};

export const visionMilestones: VisionMilestone[] = [
  {
    id: 'vision-short-term',
    horizon: { en: 'Stage 01 · Near-Term', ko: '1단계 · 단기 목표' },
    timeframe: {
      en: 'Undergraduate Consolidation [Update Target Years]',
      ko: '학부 과정 심화 [목표 시기 입력]',
    },
    title: {
      en: 'Deepening Language Mastery & Research Foundations',
      ko: '아랍어 역량 강화 및 리서치 기초 확립',
    },
    description: {
      en: 'Strengthen Arabic reading, speaking, and translation accuracy while completing core coursework in international development cooperation and introductory law/policy analysis.',
      ko: '아랍어 독해·회화·번역의 정확도를 높이는 동시에, 국제개발협력 부전공과 법·정책 기초 학습을 통해 분석의 토대를 다집니다.',
    },
    focusPoints: [
      { en: 'Template: Target verified Arabic & English proficiency milestones', ko: '양식: 아랍어 및 영어 공인 역량 목표 설정' },
      { en: 'Template: Complete foundational policy/development research papers', ko: '양식: 개발협력·지역학 관련 학부 리서치 페이퍼 작성' },
    ],
    isPlaceholder: true,
  },
  {
    id: 'vision-mid-term',
    horizon: { en: 'Stage 02 · Medium-Term', ko: '2단계 · 중기 목표' },
    timeframe: {
      en: 'Field Exposure & Specialization [Update Target Years]',
      ko: '현장 경험 및 전문화 [목표 시기 입력]',
    },
    title: {
      en: 'Applied Cooperation Experience & Advanced Study',
      ko: '실무·현장 경험 축적 및 심화 학업',
    },
    description: {
      en: 'Gain direct exposure to international institutions, development NGOs, or research bodies, alongside exploring specialized graduate study in international relations, development, or law.',
      ko: '국제개발 기관·연구소·관련 실무 현장에서의 경험을 쌓고, 필요에 따라 국제관계·개발협력·법학 분야의 심화 학업(대학원 등)을 검토합니다.',
    },
    focusPoints: [
      { en: 'Template: Overseas Arabic immersion or institutional internship', ko: '양식: 해외 아랍어 심화 연수 또는 유관 기관 인턴십 경험' },
      { en: 'Template: Narrow thematic focus in governance or cooperation', ko: '양식: 거버넌스·국제법·지역 파트너십 등 세부 주제 구체화' },
    ],
    isPlaceholder: true,
  },
  {
    id: 'vision-long-term',
    horizon: { en: 'Stage 03 · Long-Term Direction', ko: '3단계 · 장기 지향' },
    timeframe: { en: 'International Career Orientation', ko: '국제적 커리어 지향' },
    title: {
      en: 'Cross-Border Practice in Cooperation, Affairs & Law',
      ko: '언어·개발협력·국제정세·법이 만나는 국제 실무',
    },
    description: {
      en: 'Work across multilateral organizations, public cooperation agencies, diplomatic/policy institutions, or international legal practice—supporting thoughtful, context-sensitive collaboration.',
      ko: '국제기구, 공공 개발협력 기관, 외교·정책 연구 및 국제 법무 영역 등에서 언어와 맥락을 겸비한 실무자로서 지속 가능한 협력에 기여합니다.',
    },
    focusPoints: [
      { en: 'Template: Bridge Korea–MENA and multilateral cooperation initiatives', ko: '양식: 한국–아랍권 및 다자간 협력 사업에서의 가교 역할 수행' },
      { en: 'Template: Combine linguistic fluency with institutional rigor', ko: '양식: 지역 언어 전문성과 제도적·법적 엄밀함을 결합한 실무 역량 발휘' },
    ],
    isPlaceholder: true,
  },
];