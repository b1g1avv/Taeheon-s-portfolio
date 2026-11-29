import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Compass,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  Image as ImageIcon,
  Info,
  Languages,
  Layers,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  Menu,
  Scale,
  Search,
  Users,
  X,
} from 'lucide-react';
import type {
  ActivityCategory,
  ActivityItem,
  AttachmentLink,
  ExperienceItem,
  InterestArea,
  JournalEntry,
  Language,
  LocalizedText,
  ProjectItem,
} from './data';
import {
  academicTimelineData,
  activitiesData,
  coursesAndCertsData,
  experiencesData,
  journalData,
  languagesData,
  profileData,
  projectsData,
  skillsData,
  visionIntro,
  visionMilestones,
} from './data';

/* ---------------- Hooks ---------------- */

function useActiveSection(sectionIds: string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

function useScrollReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

/* ---------------- Common Components ---------------- */

const SectionHeader: React.FC<{
  indexLabel: string;
  eyebrow: LocalizedText;
  title: LocalizedText;
  description?: LocalizedText;
  lang: Language;
  rightSlot?: React.ReactNode;
}> = ({ indexLabel, eyebrow, title, description, lang, rightSlot }) => (
  <div className="mb-12 border-b border-ivory-border pb-6">
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <div className="mb-2 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-gold">
          <span>{indexLabel}</span>
          <span className="h-px w-6 bg-gold/50" aria-hidden="true" />
          <span>{eyebrow[lang]}</span>
        </div>
        <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          {title[lang]}
        </h2>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-charcoal-muted sm:text-base">
            {description[lang]}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  </div>
);

const PlaceholderBadge: React.FC<{ lang: Language; compact?: boolean }> = ({
  lang,
  compact = false,
}) => (
  <span
    className="inline-flex items-center gap-1.5 border border-gold/40 bg-gold-soft px-2 py-0.5 text-[11px] font-medium tracking-wide text-gold"
    title={
      lang === 'en'
        ? 'Sample entry — replace with your actual content in src/data.ts'
        : '샘플 양식 — src/data.ts 파일에서 실제 내용으로 교체하세요'
    }
  >
    <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
    <span>
      {compact
        ? lang === 'en'
          ? 'Sample Slot'
          : '샘플 양식'
        : lang === 'en'
          ? 'Sample · Replace with actual content'
          : '샘플 · 실제 내용으로 교체'}
    </span>
  </span>
);

const EditorialImage: React.FC<{
  src?: string;
  alt: string;
  caption?: LocalizedText;
  lang: Language;
  aspectClass?: string;
}> = ({ src, alt, caption, lang, aspectClass = 'aspect-[16/10]' }) => {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <figure className="overflow-hidden border border-ivory-border bg-ivory-soft">
        <div className={`${aspectClass} w-full overflow-hidden`}>
          <img
            src={src}
            alt={alt}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>
        {caption && (
          <figcaption className="border-t border-ivory-border bg-ivory px-3 py-2 text-xs text-charcoal-muted">
            {caption[lang]}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure className="overflow-hidden border border-ivory-border bg-ivory-soft">
      <div
        className={`${aspectClass} editorial-grid-bg relative flex w-full flex-col items-center justify-center p-6 text-center`}
      >
        <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-navy/30" />
        <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-navy/30" />
        <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-navy/30" />
        <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-navy/30" />
        <div className="mb-2 flex h-10 w-10 items-center justify-center border border-ivory-border bg-white/80 text-navy/60">
          <ImageIcon className="h-4 w-4" aria-hidden="true" />
        </div>
        <p className="max-w-xs text-xs font-medium tracking-wide text-navy/70">
          {caption
            ? caption[lang]
            : lang === 'en'
              ? 'Visual Placeholder · Add image to /public/images/'
              : '이미지 자리 · /public/images/ 경로에 사진 추가'}
        </p>
      </div>
    </figure>
  );
};

const Modal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ isOpen, onClose, title, subtitle, children }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-ivory-border bg-ivory shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-ivory-border bg-ivory/95 px-6 py-5 backdrop-blur-sm">
          <div>
            {subtitle && (
              <p className="mb-1 text-xs font-medium uppercase tracking-[0.15em] text-gold">
                {subtitle}
              </p>
            )}
            <h3 id="modal-title" className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-ivory-border bg-white text-charcoal hover:border-navy hover:text-navy"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-6 sm:p-8">{children}</div>
      </div>
    </div>
  );
};

const AttachmentList: React.FC<{ attachments: AttachmentLink[]; lang: Language }> = ({
  attachments,
  lang,
}) => {
  const [activeHint, setActiveHint] = useState<number | null>(null);
  if (attachments.length === 0) return null;

  return (
    <div className="border-t border-ivory-border pt-5">
      <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
        {lang === 'en' ? 'Documents & External Links' : '첨부 문서 및 외부 링크'}
      </h4>
      <div className="flex flex-wrap gap-2.5">
        {attachments.map((item, idx) =>
          item.url ? (
            <a
              key={`${item.label.en}-${idx}`}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-navy/25 bg-white px-3.5 py-2 text-xs font-medium text-navy transition-colors hover:border-navy hover:bg-navy hover:text-ivory"
            >
              {item.type === 'external' ? (
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{item.label[lang]}</span>
            </a>
          ) : (
            <button
              key={`${item.label.en}-${idx}`}
              type="button"
              onClick={() => setActiveHint(activeHint === idx ? null : idx)}
              className="inline-flex items-center gap-2 border border-gold/40 bg-gold-soft px-3.5 py-2 text-xs font-medium text-navy transition-colors hover:border-gold"
            >
              {item.type === 'external' ? (
                <ExternalLink className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              ) : (
                <FileText className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              )}
              <span>{item.label[lang]}</span>
            </button>
          )
        )}
      </div>

      {activeHint !== null && attachments[activeHint] && (
        <div className="mt-3 flex items-start gap-2.5 border border-ivory-border bg-ivory-soft p-3.5 text-xs leading-relaxed text-charcoal-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
          <div>
            <p className="font-medium text-navy">
              {lang === 'en' ? 'Placeholder Attachment Slot' : '첨부 문서/링크 연결 안내'}
            </p>
            <p className="mt-0.5">
              {lang === 'en'
                ? 'To activate this link, add your PDF or external URL in src/data.ts and set the `url` field.'
                : '실제 문서를 연결하려면 src/data.ts 내 해당 항목의 `url` 속성에 PDF 경로 또는 외부 URL을 입력하세요.'}
              {attachments[activeHint].placeholderPathHint && (
                <span className="mt-1 block font-mono text-[11px] text-navy">
                  {attachments[activeHint].placeholderPathHint}
                </span>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

/* ---------------- Navigation & Footer ---------------- */

const NAV_ITEMS = [
  { id: 'home', labelEn: 'Home', labelKo: '홈' },
  { id: 'about', labelEn: 'About', labelKo: '소개' },
  { id: 'activities', labelEn: 'Activities', labelKo: '활동' },
  { id: 'projects', labelEn: 'Projects', labelKo: '프로젝트' },
  { id: 'education', labelEn: 'Education', labelKo: '학력·역량' },
  { id: 'experiences', labelEn: 'Experiences', labelKo: '국제경험' },
  { id: 'journal', labelEn: 'Journal', labelKo: '학습로그' },
  { id: 'vision', labelEn: 'Vision', labelKo: '비전' },
];

const Navbar: React.FC<{
  activeSection: string;
  lang: Language;
  onToggleLang: () => void;
}> = ({ activeSection, lang, onToggleLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ivory-border bg-ivory/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-baseline gap-2.5 focus:outline-none"
        >
          <span className="font-serif text-lg font-semibold tracking-[0.1em] text-navy sm:text-xl">
            LEE TAE HEON
          </span>
          <span className="hidden text-xs text-charcoal-muted sm:inline">이태헌</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`relative py-1 text-xs font-medium uppercase tracking-[0.12em] transition-colors ${
                  isActive ? 'text-navy' : 'text-charcoal-muted hover:text-navy'
                }`}
              >
                {lang === 'en' ? item.labelEn : item.labelKo}
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-gold transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="border border-ivory-border bg-white px-2.5 py-1 text-[11px] font-medium tracking-wider text-navy transition-colors hover:border-navy"
          >
            <span className={lang === 'en' ? 'font-semibold text-navy' : 'text-charcoal-muted'}>
              EN
            </span>
            <span className="mx-1 text-ivory-border">/</span>
            <span className={lang === 'ko' ? 'font-semibold text-navy' : 'text-charcoal-muted'}>
              한국어
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center border border-ivory-border bg-white text-navy lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile navigation" className="border-t border-ivory-border bg-ivory px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`border px-3 py-2.5 text-xs font-medium uppercase tracking-[0.12em] ${
                  activeSection === item.id
                    ? 'border-navy bg-navy text-ivory'
                    : 'border-ivory-border bg-white text-charcoal hover:border-navy'
                }`}
              >
                {lang === 'en' ? item.labelEn : item.labelKo}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

const Footer: React.FC<{ lang: Language }> = ({ lang }) => {
  const [showNote, setShowNote] = useState(false);

  return (
    <footer className="border-t border-ivory-border bg-navy text-ivory">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-2xl font-semibold tracking-[0.08em] text-ivory">
              LEE TAE HEON <span className="text-base font-normal text-ivory/75">이태헌</span>
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.16em] text-gold">
              {profileData.subtitle[lang]}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
              {profileData.university[lang]} · {profileData.major[lang]} &amp;{' '}
              {profileData.minor[lang]}
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory/60">
              {lang === 'en' ? 'Portfolio Sections' : '포트폴리오 목차'}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-ivory/80 transition-colors hover:text-gold"
                  >
                    {lang === 'en' ? item.labelEn : item.labelKo}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory/60">
              {lang === 'en' ? 'Contact & Links' : '연락처 및 링크'}
            </h3>
            <div className="space-y-2.5 text-sm text-ivory/85">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{profileData.contact.location[lang]}</span>
              </div>
              {profileData.contact.isEmailPlaceholder ? (
                <button
                  type="button"
                  onClick={() => setShowNote((p) => !p)}
                  className="flex items-center gap-2 text-left text-ivory/80 hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Email Placeholder (Configure)' : '이메일 주소 (설정 필요)'}</span>
                </button>
              ) : (
                <a
                  href={`mailto:${profileData.contact.emailValue}`}
                  className="flex items-center gap-2 text-ivory/85 hover:text-gold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{profileData.contact.emailValue}</span>
                </a>
              )}
              {profileData.contact.linkedinUrl && (
                <a
                  href={profileData.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-ivory/85 hover:text-gold"
                >
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              )}
              {profileData.contact.cvPdfPath && (
                <a
                  href={profileData.contact.cvPdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-ivory/85 hover:text-gold"
                >
                  <FileText className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Curriculum Vitae (PDF)' : '이력서 (PDF)'}</span>
                </a>
              )}
            </div>
            {showNote && (
              <div className="mt-3 flex items-start gap-2 border border-ivory/20 bg-navy-deep p-3 text-xs text-ivory/80">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? 'Update contact.emailValue and set isEmailPlaceholder: false in src/data.ts.'
                    : 'src/data.ts에서 이메일과 링크를 실제 정보로 수정하세요.'}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Lee Tae-heon (이태헌).{' '}
            {lang === 'en' ? 'Long-term academic & career portfolio.' : '장기적 학업 및 커리어 아카이브.'}
          </p>
          <p>React · TypeScript · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

/* ---------------- Page Sections ---------------- */

const CATEGORY_KO: Record<'All' | ActivityCategory, string> = {
  All: '전체',
  Academic: '학술',
  International: '국제교류',
  Volunteering: '봉사',
  Leadership: '리더십',
  Education: '교육',
  Other: '기타',
};

const renderInterestIcon = (name: InterestArea['iconName']) => {
  const cls = 'h-4 w-4 text-navy';
  if (name === 'languages') return <Languages className={cls} aria-hidden="true" />;
  if (name === 'globe') return <Globe className={cls} aria-hidden="true" />;
  if (name === 'compass') return <Compass className={cls} aria-hidden="true" />;
  if (name === 'scale') return <Scale className={cls} aria-hidden="true" />;
  return <Users className={cls} aria-hidden="true" />;
};

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedActivity, setSelectedActivity] = useState<ActivityItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<'All' | ActivityCategory>('All');
  const [activityView, setActivityView] = useState<'cards' | 'timeline'>('cards');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedExp, setSelectedExp] = useState<ExperienceItem | null>(null);
  const [journalQuery, setJournalQuery] = useState('');
  const [journalTag, setJournalTag] = useState('All');
  const [activeJournal, setActiveJournal] = useState<JournalEntry | null>(null);

  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const aboutReveal = useScrollReveal();
  const actReveal = useScrollReveal();
  const projReveal = useScrollReveal();
  const eduReveal = useScrollReveal();
  const expReveal = useScrollReveal();
  const jourReveal = useScrollReveal();
  const visReveal = useScrollReveal();

  const featuredActivities = useMemo(
    () => activitiesData.filter((a) => a.featured).slice(0, 3),
    []
  );

  const filteredActivities = useMemo(
    () =>
      activeCategory === 'All'
        ? activitiesData
        : activitiesData.filter((a) => a.category === activeCategory),
    [activeCategory]
  );

  const allJournalTags = useMemo(() => {
    const s = new Set<string>();
    journalData.forEach((e) => e.tags.forEach((t) => s.add(t)));
    return ['All', ...Array.from(s)];
  }, []);

  const filteredJournal = useMemo(() => {
    const q = journalQuery.trim().toLowerCase();
    return journalData.filter((entry) => {
      if (journalTag !== 'All' && !entry.tags.includes(journalTag)) return false;
      if (!q) return true;
      return [
        entry.title[lang],
        entry.excerpt[lang],
        entry.category[lang],
        ...entry.content.map((p) => p[lang]),
        ...entry.tags,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [journalQuery, journalTag, lang]);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar
        activeSection={activeSection}
        lang={lang}
        onToggleLang={() => setLang((p) => (p === 'en' ? 'ko' : 'en'))}
      />

      <main id="main-content">
        {/* 1. HOME / HERO */}
        <section id="home" className="border-b border-ivory-border bg-ivory">
          <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="mb-5 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-olive">
                  <span>{profileData.university[lang]}</span>
                  <span className="h-1 w-1 rounded-full bg-gold" aria-hidden="true" />
                  <span>{lang === 'en' ? 'Digital Career Portfolio' : '디지털 커리어 포트폴리오'}</span>
                </div>
                <h1 className="font-serif text-5xl font-semibold tracking-tight text-navy sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
                  {profileData.heroTitle}
                </h1>
                <p className="mt-2 font-serif text-xl font-medium text-charcoal-muted sm:text-2xl">
                  {profileData.nameKo}
                </p>
                <p className="mt-5 border-l-2 border-gold pl-4 text-sm font-medium tracking-wide text-navy sm:text-base">
                  {profileData.subtitle[lang]}
                </p>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal-muted">
                  {profileData.heroIntro[lang]}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => scrollTo('about')}
                    className="inline-flex items-center gap-2.5 bg-navy px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-ivory transition-colors hover:bg-navy-deep"
                  >
                    <span>{lang === 'en' ? 'Explore My Portfolio' : '포트폴리오 살펴보기'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo('projects')}
                    className="inline-flex items-center gap-2 border border-navy/30 bg-white px-6 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-navy transition-colors hover:border-navy"
                  >
                    <span>{lang === 'en' ? 'View Projects' : '프로젝트 보기'}</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="mx-auto max-w-sm border border-ivory-border bg-white p-3 shadow-sm">
                  <EditorialImage
                    src={profileData.profilePhoto}
                    alt={`${profileData.nameEn} portrait`}
                    caption={profileData.profilePhotoCaption}
                    lang={lang}
                    aspectClass="aspect-[4/5]"
                  />
                  <div className="mt-3 flex items-center justify-between border-t border-ivory-border px-1 pt-2.5 text-xs text-charcoal-muted">
                    <span>
                      {profileData.major[lang]} · {profileData.minor[lang]}
                    </span>
                    <span className="font-serif italic text-gold">BUFS</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 border-t border-ivory-border pt-10">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
                  {lang === 'en' ? 'Growth Journey Overview' : '성장과 학업의 흐름'}
                </h2>
                <span className="text-xs text-charcoal-muted">
                  {lang === 'en' ? 'Longitudinal Trajectory' : '단계별 방향성'}
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {profileData.growthJourney.map((step) => (
                  <div key={step.phase.en} className="border border-ivory-border bg-white p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold">
                      {step.phase[lang]}
                    </p>
                    <h3 className="mt-2 font-serif text-xl font-semibold text-navy">
                      {step.title[lang]}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
                      {step.summary[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-14 border-t border-ivory-border pt-10">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
                  {lang === 'en' ? 'Featured Activity Slots' : '주요 활동 아카이브 (샘플)'}
                </h2>
                <button
                  type="button"
                  onClick={() => scrollTo('activities')}
                  className="inline-flex items-center gap-1 text-xs font-medium text-navy hover:text-gold"
                >
                  <span>{lang === 'en' ? 'All Activities' : '전체 활동 보기'}</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {featuredActivities.map((activity) => (
                  <article
                    key={activity.id}
                    className="flex flex-col justify-between border border-ivory-border bg-white p-6 hover:border-navy/40"
                  >
                    <div>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                          {lang === 'en' ? activity.category : CATEGORY_KO[activity.category]}
                        </span>
                        {activity.isPlaceholder && <PlaceholderBadge lang={lang} compact />}
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-navy">
                        {activity.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs text-charcoal-muted">{activity.date[lang]}</p>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                        {activity.summary[lang]}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedActivity(activity)}
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:text-gold"
                    >
                      <span>{lang === 'en' ? 'Read Details' : '세부 내용 보기'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section id="about" className="border-b border-ivory-border bg-ivory-soft/50 py-20">
          <div
            ref={aboutReveal.ref}
            className={`reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
              aboutReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <SectionHeader
              indexLabel="01"
              eyebrow={{ en: 'Profile & Direction', ko: '소개 및 학업 방향' }}
              title={{ en: 'About', ko: '소개' }}
              lang={lang}
            />
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-5">
                <div className="border border-ivory-border bg-white p-6">
                  <div className="mb-4 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Academic Background' : '학업 배경'}</span>
                  </div>
                  <dl className="space-y-4 text-sm">
                    <div className="border-b border-ivory-border pb-3">
                      <dt className="text-xs uppercase text-charcoal-muted">
                        {lang === 'en' ? 'Name' : '성명'}
                      </dt>
                      <dd className="mt-1 font-medium text-navy">
                        {profileData.nameEn} ({profileData.nameKo})
                      </dd>
                    </div>
                    <div className="border-b border-ivory-border pb-3">
                      <dt className="text-xs uppercase text-charcoal-muted">
                        {lang === 'en' ? 'University' : '소속 대학'}
                      </dt>
                      <dd className="mt-1 font-medium text-navy">{profileData.university[lang]}</dd>
                    </div>
                    <div className="border-b border-ivory-border pb-3">
                      <dt className="text-xs uppercase text-charcoal-muted">
                        {lang === 'en' ? 'Major' : '주전공'}
                      </dt>
                      <dd className="mt-1 font-medium text-navy">{profileData.major[lang]}</dd>
                    </div>
                    <div>
                      <dt className="text-xs uppercase text-charcoal-muted">
                        {lang === 'en' ? 'Minor' : '부전공'}
                      </dt>
                      <dd className="mt-1 font-medium text-navy">{profileData.minor[lang]}</dd>
                    </div>
                  </dl>
                </div>
                <div className="border border-ivory-border bg-navy p-6 text-ivory">
                  <h3 className="font-serif text-xl font-semibold text-ivory">
                    {profileData.philosophyTitle[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/85">
                    {profileData.philosophyBody[lang]}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="border border-ivory-border bg-white p-7 sm:p-9">
                  <p className="font-serif text-2xl font-medium leading-relaxed text-navy">
                    {profileData.aboutLead[lang]}
                  </p>
                  <div className="mt-6 space-y-4 text-sm leading-7 text-charcoal-muted sm:text-[15px]">
                    {profileData.aboutParagraphs.map((p, idx) => (
                      <p key={idx}>{p[lang]}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-14">
              <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-2xl font-semibold text-navy sm:text-3xl">
                  {lang === 'en' ? 'What I am interested in' : '주요 관심 분야'}
                </h3>
                <p className="text-xs uppercase tracking-[0.14em] text-charcoal-muted">
                  {lang === 'en'
                    ? 'Core Thematic Intersections'
                    : '언어 · 개발협력 · 국제정세 · 법 · 상호문화 소통'}
                </p>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {profileData.interests.map((interest) => (
                  <div key={interest.id} className="border border-ivory-border bg-white p-6">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center border border-ivory-border bg-ivory">
                        {renderInterestIcon(interest.iconName)}
                      </div>
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-gold">
                        {interest.subtitle[lang]}
                      </span>
                    </div>
                    <h4 className="font-serif text-xl font-semibold text-navy">
                      {interest.title[lang]}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                      {interest.description[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. ACTIVITIES */}
        <section id="activities" className="border-b border-ivory-border bg-ivory py-20">
          <div
            ref={actReveal.ref}
            className={`reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
              actReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <SectionHeader
              indexLabel="02"
              eyebrow={{ en: 'Experience Archive', ko: '활동 아카이브' }}
              title={{ en: 'Activities', ko: '대외 및 학내 활동' }}
              description={{
                en: 'A structured archive for seminars, international engagements, volunteering, leadership, and training.',
                ko: '학술 세미나, 국제 교류, 봉사, 리더십 및 교육 활동을 기록하는 공간입니다.',
              }}
              lang={lang}
              rightSlot={
                <div className="inline-flex border border-ivory-border bg-white p-1">
                  <button
                    type="button"
                    onClick={() => setActivityView('cards')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium ${
                      activityView === 'cards' ? 'bg-navy text-ivory' : 'text-charcoal-muted'
                    }`}
                  >
                    <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Cards' : '카드 보기'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivityView('timeline')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium ${
                      activityView === 'timeline' ? 'bg-navy text-ivory' : 'text-charcoal-muted'
                    }`}
                  >
                    <List className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Timeline' : '타임라인'}</span>
                  </button>
                </div>
              }
            />

            <div className="mb-8 flex flex-wrap gap-2">
              {(['All', 'Academic', 'International', 'Volunteering', 'Leadership', 'Education', 'Other'] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`border px-3.5 py-2 text-xs font-medium transition-colors ${
                      activeCategory === cat
                        ? 'border-navy bg-navy text-ivory'
                        : 'border-ivory-border bg-white text-charcoal-muted hover:border-navy'
                    }`}
                  >
                    {lang === 'en' ? cat : CATEGORY_KO[cat]}
                  </button>
                )
              )}
            </div>

            {filteredActivities.length === 0 ? (
              <div className="border border-ivory-border bg-white p-10 text-center text-sm text-charcoal-muted">
                {lang === 'en'
                  ? 'No entries in this category yet. Add activities in src/data.ts.'
                  : '해당 카테고리에 등록된 활동이 아직 없습니다.'}
              </div>
            ) : activityView === 'cards' ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredActivities.map((act) => (
                  <article
                    key={act.id}
                    className="flex flex-col justify-between border border-ivory-border bg-white hover:border-navy/40"
                  >
                    <div>
                      <EditorialImage
                        src={act.image}
                        alt={act.title[lang]}
                        caption={act.imageCaption}
                        lang={lang}
                        aspectClass="aspect-[16/9]"
                      />
                      <div className="p-6">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                            {lang === 'en' ? act.category : CATEGORY_KO[act.category]}
                          </span>
                          {act.isPlaceholder && <PlaceholderBadge lang={lang} compact />}
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-navy">
                          {act.title[lang]}
                        </h3>
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-charcoal-muted">
                          <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          <span>{act.date[lang]}</span>
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                          {act.summary[lang]}
                        </p>
                      </div>
                    </div>
                    <div className="border-t border-ivory-border px-6 py-4">
                      <button
                        type="button"
                        onClick={() => setSelectedActivity(act)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:text-gold"
                      >
                        <span>{lang === 'en' ? 'View Details' : '상세 보기'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="relative border-l border-ivory-border pl-6 sm:ml-4 sm:pl-8">
                <div className="space-y-8">
                  {filteredActivities.map((act) => (
                    <article key={act.id} className="relative border border-ivory-border bg-white p-6">
                      <span
                        className="absolute -left-[31px] top-7 h-3 w-3 border-2 border-gold bg-ivory sm:-left-[39px]"
                        aria-hidden="true"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3 text-xs">
                          <span className="font-semibold uppercase tracking-[0.14em] text-olive">
                            {lang === 'en' ? act.category : CATEGORY_KO[act.category]}
                          </span>
                          <span className="text-charcoal-muted">· {act.date[lang]}</span>
                        </div>
                        {act.isPlaceholder && <PlaceholderBadge lang={lang} />}
                      </div>
                      <h3 className="mt-2 font-serif text-2xl font-semibold text-navy">
                        {act.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm text-charcoal-muted">{act.summary[lang]}</p>
                      <button
                        type="button"
                        onClick={() => setSelectedActivity(act)}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:text-gold"
                      >
                        <span>{lang === 'en' ? 'Open Entry' : '상세 보기'}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 4. PROJECTS */}
        <section id="projects" className="border-b border-ivory-border bg-ivory-soft/50 py-20">
          <div
            ref={projReveal.ref}
            className={`reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
              projReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <SectionHeader
              indexLabel="03"
              eyebrow={{ en: 'Case Studies & Output', ko: '연구 및 프로젝트' }}
              title={{ en: 'Projects', ko: '프로젝트 포트폴리오' }}
              description={{
                en: 'A curated portfolio for policy briefs, regional research, language tools, and collaborative case studies.',
                ko: '정책 브리프, 지역 연구, 언어 아카이브 및 사례 분석 결과물을 정리하는 공간입니다.',
              }}
              lang={lang}
            />
            <div className="grid gap-8 lg:grid-cols-3">
              {projectsData.map((proj) => (
                <article
                  key={proj.id}
                  className="flex flex-col justify-between border border-ivory-border bg-white hover:border-navy/45"
                >
                  <div>
                    <EditorialImage
                      src={proj.image}
                      alt={proj.title[lang]}
                      caption={proj.imageCaption}
                      lang={lang}
                      aspectClass="aspect-[16/10]"
                    />
                    <div className="p-6">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-olive">
                          <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{proj.category[lang]}</span>
                        </span>
                        {proj.isPlaceholder && <PlaceholderBadge lang={lang} compact />}
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-navy">
                        {proj.title[lang]}
                      </h3>
                      <p className="mt-1.5 text-xs text-charcoal-muted">{proj.period[lang]}</p>
                      <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                        {proj.overview[lang]}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {proj.tags.map((t) => (
                          <span
                            key={t}
                            className="border border-ivory-border bg-ivory px-2 py-0.5 text-[11px] text-charcoal-muted"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-ivory-border px-6 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className="inline-flex w-full items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:text-gold"
                    >
                      <span>{lang === 'en' ? 'Open Case Study' : '프로젝트 상세 보기'}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. EDUCATION & SKILLS */}
        <section id="education" className="border-b border-ivory-border bg-ivory py-20">
          <div
            ref={eduReveal.ref}
            className={`reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
              eduReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <SectionHeader
              indexLabel="04"
              eyebrow={{ en: 'Academic Preparation', ko: '학력 및 핵심 역량' }}
              title={{ en: 'Education & Skills', ko: '학업, 언어 및 역량' }}
              lang={lang}
            />
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="space-y-8 lg:col-span-7">
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                    <GraduationCap className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Academic Timeline' : '학업 타임라인'}</span>
                  </h3>
                  <div className="space-y-4">
                    {academicTimelineData.map((entry) => (
                      <div key={entry.id} className="border border-ivory-border bg-white p-6">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="font-serif text-xl font-semibold text-navy">
                              {entry.institution[lang]}
                            </h4>
                            <p className="mt-1 text-sm font-medium text-olive">
                              {entry.degreeOrTrack[lang]}
                            </p>
                          </div>
                          {entry.isPlaceholder && <PlaceholderBadge lang={lang} compact />}
                        </div>
                        <p className="mt-2 text-xs font-medium text-gold">{entry.period[lang]}</p>
                        <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                          {entry.details[lang]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="border border-ivory-border bg-ivory-soft p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                      <Languages className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Arabic Studies' : '아랍어전공 집중'}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-charcoal-muted">
                      {lang === 'en'
                        ? 'Developing command of Modern Standard Arabic grammar, reading, and regional cultural literacy.'
                        : '현대 표준 아랍어 문법·독해 및 아랍 사회·문화적 맥락 이해를 체계적으로 다지고 있습니다.'}
                    </p>
                  </div>
                  <div className="border border-ivory-border bg-ivory-soft p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                      <Globe className="h-4 w-4 text-gold" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Development Cooperation' : '국제개발협력 부전공'}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-charcoal-muted">
                      {lang === 'en'
                        ? 'Studying ODA structures, multilateral institutions, and sustainable cross-border cooperation.'
                        : '공적개발원조(ODA) 구조, 다자간 협력 기구 및 지속 가능한 파트너십 원리를 학습하고 있습니다.'}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                    <BookOpen className="h-4 w-4 text-gold" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Courses & Certifications' : '교과목 및 자격·수료 내역'}</span>
                  </h3>
                  <div className="divide-y divide-ivory-border border border-ivory-border bg-white">
                    {coursesAndCertsData.map((item) => (
                      <div key={item.id} className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-center">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-olive">
                              {item.type}
                            </span>
                            {item.isPlaceholder && <PlaceholderBadge lang={lang} compact />}
                          </div>
                          <p className="mt-1 text-sm font-medium text-navy">{item.title[lang]}</p>
                          <p className="text-xs text-charcoal-muted">{item.provider[lang]}</p>
                        </div>
                        <span className="shrink-0 text-xs text-charcoal-muted">{item.date[lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8 lg:col-span-5">
                <div>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                    {lang === 'en' ? 'Languages' : '언어 역량'}
                  </h3>
                  <div className="space-y-3">
                    {languagesData.map((l) => (
                      <div key={l.id} className="border border-ivory-border bg-white p-5">
                        <div className="flex items-baseline justify-between gap-2">
                          <h4 className="font-serif text-xl font-semibold text-navy">{l.language[lang]}</h4>
                          <span className="text-xs font-medium text-gold">{l.status[lang]}</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">{l.notes[lang]}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-navy">
                    {lang === 'en' ? 'Core & Developing Skills' : '핵심 및 발전 중인 역량'}
                  </h3>
                  <div className="space-y-3">
                    {skillsData.map((s) => (
                      <div key={s.id} className="border border-ivory-border bg-white p-5">
                        <h4 className="text-sm font-semibold text-navy">{s.name[lang]}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">{s.description[lang]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. INTERNATIONAL EXPERIENCES */}
        <section id="experiences" className="border-b border-ivory-border bg-ivory-soft/50 py-20">
          <div
            ref={expReveal.ref}
            className={`reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
              expReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <SectionHeader
              indexLabel="05"
              eyebrow={{ en: 'Field Visits & Global Exposure', ko: '해외 경험 및 기관 탐방' }}
              title={{ en: 'International Experiences', ko: '국제 경험 아카이브' }}
              lang={lang}
            />

            <div className="mb-10 border border-ivory-border bg-navy p-6 text-ivory sm:p-7">
              <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                <div className="max-w-xl">
                  <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Geographic & Institutional Horizon' : '지역적 · 제도적 관심 권역'}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-ivory/80">
                    {lang === 'en'
                      ? 'Tagged by country or region—connecting East Asia, the Middle East & North Africa (MENA), and global institutions.'
                      : '동아시아, 중동·북아프리카(MENA), 국제기구 거점에서의 방문 및 프로그램 기록을 추가할 수 있습니다.'}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  {[
                    { code: 'KR', label: lang === 'en' ? 'Base · Busan' : '기반 · 부산' },
                    { code: 'MENA', label: lang === 'en' ? 'Regional Focus' : '중동·북아프리카' },
                    { code: 'INTL', label: lang === 'en' ? 'Institutions' : '국제기구·협력' },
                  ].map((r) => (
                    <div key={r.code} className="border border-ivory/20 bg-navy-deep px-4 py-2.5 text-center">
                      <p className="font-serif text-lg font-semibold text-gold">{r.code}</p>
                      <p className="text-[11px] text-ivory/75">{r.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {experiencesData.map((exp) => (
                <article key={exp.id} className="flex flex-col justify-between border border-ivory-border bg-white">
                  <div>
                    <EditorialImage
                      src={exp.image}
                      alt={exp.title[lang]}
                      caption={exp.imageCaption}
                      lang={lang}
                      aspectClass="aspect-[16/9]"
                    />
                    <div className="p-6 sm:p-7">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="border border-navy/20 bg-ivory px-2.5 py-0.5 text-[11px] font-semibold text-navy">
                          {exp.regionCode} · {exp.regionLabel[lang]}
                        </span>
                        {exp.isPlaceholder && <PlaceholderBadge lang={lang} compact />}
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-navy">{exp.title[lang]}</h3>
                      <div className="mt-2.5 flex flex-wrap gap-4 text-xs text-charcoal-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          {exp.date[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          {exp.location[lang]}
                        </span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">{exp.context[lang]}</p>
                    </div>
                  </div>
                  <div className="border-t border-ivory-border px-6 py-4 sm:px-7">
                    <button
                      type="button"
                      onClick={() => setSelectedExp(exp)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:text-gold"
                    >
                      <span>{lang === 'en' ? 'Read Insights' : '활동 내용 및 인사이트 보기'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. JOURNAL */}
        <section id="journal" className="border-b border-ivory-border bg-ivory py-20">
          <div
            ref={jourReveal.ref}
            className={`reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
              jourReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <SectionHeader
              indexLabel="06"
              eyebrow={{ en: 'Notes & Reflections', ko: '독서 및 학습 기록' }}
              title={{ en: 'Journal & Learning Log', ko: '학습 로그' }}
              lang={lang}
            />

            <div className="mb-8 flex flex-col gap-4 border border-ivory-border bg-white p-5 md:flex-row md:items-center md:justify-between">
              <div className="relative w-full md:max-w-sm">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={journalQuery}
                  onChange={(e) => setJournalQuery(e.target.value)}
                  placeholder={lang === 'en' ? 'Search notes, books, or topics...' : '노트, 책, 키워드로 검색...'}
                  className="w-full border border-ivory-border bg-ivory py-2 pl-9 pr-8 text-sm text-charcoal focus:border-navy focus:outline-none"
                />
                {journalQuery && (
                  <button
                    type="button"
                    onClick={() => setJournalQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-charcoal-muted"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {allJournalTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setJournalTag(tag)}
                    className={`border px-3 py-1.5 text-xs font-medium ${
                      journalTag === tag
                        ? 'border-navy bg-navy text-ivory'
                        : 'border-ivory-border bg-ivory text-charcoal-muted hover:border-navy'
                    }`}
                  >
                    {tag === 'All' && lang === 'ko' ? '전체' : tag}
                  </button>
                ))}
              </div>
            </div>

            {filteredJournal.length === 0 ? (
              <div className="border border-ivory-border bg-white p-10 text-center text-sm text-charcoal-muted">
                {lang === 'en' ? 'No journal entries match your filter.' : '일치하는 학습 기록이 없습니다.'}
              </div>
            ) : (
              <div className="divide-y divide-ivory-border border border-ivory-border bg-white">
                {filteredJournal.map((entry) => (
                  <article
                    key={entry.id}
                    className="flex flex-col justify-between gap-4 p-6 hover:bg-ivory-soft/40 md:flex-row md:items-center"
                  >
                    <div className="max-w-3xl">
                      <div className="mb-2 flex flex-wrap items-center gap-3 text-xs">
                        <span className="font-semibold uppercase tracking-[0.14em] text-olive">
                          {entry.category[lang]}
                        </span>
                        <span className="text-charcoal-muted">· {entry.date[lang]}</span>
                        <span className="text-charcoal-muted">· {entry.readingTime[lang]}</span>
                        {entry.isPlaceholder && <PlaceholderBadge lang={lang} compact />}
                      </div>
                      <h3 className="font-serif text-2xl font-semibold text-navy">{entry.title[lang]}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">{entry.excerpt[lang]}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {entry.tags.map((tag) => (
                          <span key={tag} className="border border-ivory-border bg-ivory px-2 py-0.5 text-[11px] text-charcoal-muted">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveJournal(entry)}
                      className="inline-flex shrink-0 items-center gap-2 border border-navy/30 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:bg-navy hover:text-ivory"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'en' ? 'Read Note' : '노트 읽기'}</span>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 8. FUTURE VISION */}
        <section id="vision" className="bg-ivory-soft/50 py-20">
          <div
            ref={visReveal.ref}
            className={`reveal-section mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
              visReveal.isVisible ? 'is-visible' : ''
            }`}
          >
            <SectionHeader
              indexLabel="07"
              eyebrow={{ en: 'Long-Term Trajectory', ko: '장기적 방향성' }}
              title={{ en: 'Future Vision', ko: '미래 비전과 여정' }}
              lang={lang}
            />
            <div className="mb-12 border border-ivory-border bg-white p-8 sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'en' ? 'Professional Direction' : '커리어 지향점'}</span>
                  </div>
                  <p className="font-serif text-2xl font-medium leading-relaxed text-navy sm:text-3xl">
                    {visionIntro.lead[lang]}
                  </p>
                </div>
                <div className="border-t border-ivory-border pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                  <p className="text-sm leading-7 text-charcoal-muted">{visionIntro.summary[lang]}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {visionMilestones.map((m) => (
                <article key={m.id} className="flex flex-col justify-between border border-ivory-border bg-white p-6">
                  <div>
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold">
                        {m.horizon[lang]}
                      </span>
                      {m.isPlaceholder && <PlaceholderBadge lang={lang} compact />}
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-navy">{m.title[lang]}</h3>
                    <p className="mt-1 text-xs font-medium text-olive">{m.timeframe[lang]}</p>
                    <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">{m.description[lang]}</p>
                  </div>
                  <ul className="mt-6 space-y-2 border-t border-ivory-border pt-4 text-xs text-charcoal-muted">
                    {m.focusPoints.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 bg-navy" />
                        <span>{pt[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />

      {/* Modals */}
      <Modal
        isOpen={Boolean(selectedActivity)}
        onClose={() => setSelectedActivity(null)}
        title={selectedActivity ? selectedActivity.title[lang] : ''}
        subtitle={
          selectedActivity
            ? `${lang === 'en' ? selectedActivity.category : CATEGORY_KO[selectedActivity.category]} · ${selectedActivity.date[lang]}`
            : ''
        }
      >
        {selectedActivity && (
          <div className="space-y-6">
            {selectedActivity.isPlaceholder && (
              <div className="flex items-center justify-between border border-gold/40 bg-gold-soft px-4 py-3">
                <PlaceholderBadge lang={lang} />
                <span className="text-xs text-charcoal-muted">src/data.ts</span>
              </div>
            )}
            <EditorialImage
              src={selectedActivity.image}
              alt={selectedActivity.title[lang]}
              caption={selectedActivity.imageCaption}
              lang={lang}
              aspectClass="aspect-[16/9]"
            />
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                {lang === 'en' ? 'Detailed Description' : '상세 활동 내용'}
              </h4>
              <p className="text-sm leading-7 text-charcoal-muted">{selectedActivity.description[lang]}</p>
            </div>
            <div className="border-l-2 border-olive bg-olive-soft/60 p-5">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-olive">
                {lang === 'en' ? 'Personal Reflection' : '개인적 성찰'}
              </h4>
              <p className="text-sm leading-7 text-charcoal">{selectedActivity.reflection[lang]}</p>
            </div>
            <AttachmentList attachments={selectedActivity.attachments} lang={lang} />
          </div>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject ? selectedProject.title[lang] : ''}
        subtitle={selectedProject ? `${selectedProject.category[lang]} · ${selectedProject.period[lang]}` : ''}
      >
        {selectedProject && (
          <div className="space-y-7">
            {selectedProject.isPlaceholder && (
              <div className="flex items-center justify-between border border-gold/40 bg-gold-soft px-4 py-3">
                <PlaceholderBadge lang={lang} />
                <span className="text-xs text-charcoal-muted">src/data.ts</span>
              </div>
            )}
            <EditorialImage
              src={selectedProject.image}
              alt={selectedProject.title[lang]}
              caption={selectedProject.imageCaption}
              lang={lang}
              aspectClass="aspect-[16/9]"
            />
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                {lang === 'en' ? 'Project Overview' : '프로젝트 개요'}
              </h4>
              <p className="text-sm leading-7 text-charcoal-muted">{selectedProject.overview[lang]}</p>
            </div>
            <div className="grid gap-6 border-y border-ivory-border py-6 sm:grid-cols-2">
              <div>
                <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                  {lang === 'en' ? 'Objectives' : '핵심 목표'}
                </h4>
                <ul className="space-y-2 text-sm text-charcoal-muted">
                  {selectedProject.objectives.map((o, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 bg-gold" />
                      <span>{o[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                  {lang === 'en' ? 'My Role' : '담당 역할'}
                </h4>
                <p className="text-sm leading-relaxed text-charcoal-muted">{selectedProject.role[lang]}</p>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                  {lang === 'en' ? 'Process' : '진행 과정'}
                </h4>
                <p className="text-sm leading-7 text-charcoal-muted">{selectedProject.process[lang]}</p>
              </div>
              <div>
                <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                  {lang === 'en' ? 'Outcomes' : '결과 및 산출물'}
                </h4>
                <p className="text-sm leading-7 text-charcoal-muted">{selectedProject.outcomes[lang]}</p>
              </div>
            </div>
            <div className="border-l-2 border-navy bg-ivory-soft p-5">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                {lang === 'en' ? 'Reflection' : '성찰 및 배운 점'}
              </h4>
              <p className="text-sm leading-7 text-charcoal">{selectedProject.reflection[lang]}</p>
            </div>
            <AttachmentList attachments={selectedProject.attachments} lang={lang} />
          </div>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(selectedExp)}
        onClose={() => setSelectedExp(null)}
        title={selectedExp ? selectedExp.title[lang] : ''}
        subtitle={selectedExp ? `${selectedExp.location[lang]} · ${selectedExp.date[lang]}` : ''}
      >
        {selectedExp && (
          <div className="space-y-6">
            {selectedExp.isPlaceholder && (
              <div className="flex items-center justify-between border border-gold/40 bg-gold-soft px-4 py-3">
                <PlaceholderBadge lang={lang} />
                <span className="text-xs text-charcoal-muted">src/data.ts</span>
              </div>
            )}
            <EditorialImage
              src={selectedExp.image}
              alt={selectedExp.title[lang]}
              caption={selectedExp.imageCaption}
              lang={lang}
              aspectClass="aspect-[16/9]"
            />
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                {lang === 'en' ? 'Context' : '배경 및 목적'}
              </h4>
              <p className="text-sm leading-7 text-charcoal-muted">{selectedExp.context[lang]}</p>
            </div>
            <div>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-navy">
                {lang === 'en' ? 'Activities' : '주요 활동'}
              </h4>
              <p className="text-sm leading-7 text-charcoal-muted">{selectedExp.activities[lang]}</p>
            </div>
            <div className="border-l-2 border-olive bg-olive-soft/60 p-5">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-olive">
                {lang === 'en' ? 'Key Insights' : '핵심 인사이트'}
              </h4>
              <p className="text-sm leading-7 text-charcoal">{selectedExp.insights[lang]}</p>
            </div>
            <AttachmentList attachments={selectedExp.attachments} lang={lang} />
          </div>
        )}
      </Modal>

      <Modal
        isOpen={Boolean(activeJournal)}
        onClose={() => setActiveJournal(null)}
        title={activeJournal ? activeJournal.title[lang] : ''}
        subtitle={
          activeJournal
            ? `${activeJournal.category[lang]} · ${activeJournal.date[lang]} · ${activeJournal.readingTime[lang]}`
            : ''
        }
      >
        {activeJournal && (
          <div className="space-y-6">
            {activeJournal.isPlaceholder && (
              <div className="flex items-center justify-between border border-gold/40 bg-gold-soft px-4 py-3">
                <PlaceholderBadge lang={lang} />
                <span className="text-xs text-charcoal-muted">src/data.ts</span>
              </div>
            )}
            <div className="space-y-4 text-[15px] leading-8 text-charcoal">
              {activeJournal.content.map((p, idx) => (
                <p key={idx}>{p[lang]}</p>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default App;