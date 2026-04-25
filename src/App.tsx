import { useEffect, useMemo, useState } from "react";
import {
  Clock3,
  Cog,
  Files,
  FolderOpen,
  Globe,
  LayoutGrid,
  Menu,
  Monitor,
  MousePointerClick,
  PawPrint,
  Play,
  Search,
  Smartphone,
  Wrench,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import avatarImg from "../assets/juli-avatar.png";
import bgVideo from "../assets/juli-loop-video1.mp4";
import homeImage from "../assets/juli-home.png";
import workingImage from "../assets/juli-working.png";
import petsImage from "../assets/juli_and_99.png";
import juli1 from "../assets/juli_1.jpg";
import juli2 from "../assets/juli_2.jpg";
import juli3 from "../assets/juli_3.jpg";
import juli4 from "../assets/juli_4.jpg";
import juli5 from "../assets/juli_5.jpg";
import juli6 from "../assets/juli_6.jpg";
import macosIcon from "../assets/macos.png";
import windowsIcon from "../assets/windows.png";
import linuxIcon from "../assets/linux.png";
import juliHappy from "../assets/juli_happy.png";
import goJuliIcon from "../assets/GoJULI.png";

type Locale = "en" | "zh";

const pages = [
  {
    navLabel: { en: "Desktop-first", zh: "桌面优先" },
    metadata: {
      rating: { en: "Desktop-first AI", zh: "桌面端智能伙伴" },
      runtime: { en: "Files, code, browser", zh: "文件、代码、浏览器" },
      date: { en: "Now on macOS, Windows, Linux", zh: "现已支持 macOS、Windows、Linux" },
      icons: [Monitor, Files, Globe],
    },
    title: { en: "Step Through. Work Smarter.", zh: "进入状态，\n把事做好。" },
    description: {
      en: "Juli is a black labrador desktop AI companion with a real working environment, not just a chat box. Chat, think, create, and get things done on your own machine.",
      zh: "Juli 不只是一个会回复你的聊天框，而是一个真正住在桌面上的 AI 伙伴。你可以和它一起聊天、思考、创作，也能直接在自己的电脑上把事情一步步推进下去。",
    },
    primaryCta: { en: "Download HeyJULI", zh: "下载 HeyJULI" },
    secondaryCta: { en: "Meet Juli", zh: "认识 Juli" },
    secondaryAction: "juli-dialog",
    showActions: true,
    media: {
      type: "video",
      src: bgVideo,
      alt: { en: "Juli desktop companion in action", zh: "Juli 桌面助手演示" },
    },
  },
  {
    navLabel: { en: "Spaces", zh: "Spaces" },
    metadata: {
      rating: { en: "Spaces included", zh: "自带 Spaces" },
      runtime: { en: "Organize real projects", zh: "整理真实项目" },
      date: { en: "Built for longer work", zh: "为长期工作而生" },
      icons: [LayoutGrid, FolderOpen, Clock3],
    },
    title: { en: "Projects need more than \none conversation.", zh: "一个项目，\n不该只有一段对话。" },
    description: {
      en: "Use Spaces to keep files, conversations, generated artifacts, and project context together. Start quick in Juli chat, then move into a dedicated workspace when the work gets real.",
      zh: "Spaces 会把文件、对话、生成结果和项目上下文都收进同一个地方。你可以先从 Juli 对话开始，再在工作真正展开时，顺势进入一个专属空间继续往前做。",
    },
    primaryCta: { en: "Explore Spaces", zh: "探索 Spaces" },
    secondaryCta: { en: "See Workflow", zh: "查看工作流" },
    secondaryAction: null,
    showActions: false,
    media: {
      type: "image",
      src: homeImage,
      alt: { en: "Juli Spaces home interface", zh: "Juli Spaces 首页界面" },
    },
  },
  {
    navLabel: { en: "AI Browser", zh: "AI 浏览器" },
    metadata: {
      rating: { en: "Embedded AI browser", zh: "内置 AI 浏览器" },
      runtime: { en: "Skills and MCP tools", zh: "Skills 与 MCP 工具" },
      date: { en: "Research and action", zh: "调研与执行" },
      icons: [MousePointerClick, Wrench, Search],
    },
    title: { en: "Browse, \ninspect, \nclick, \nand keep going.", zh: "能浏览，\n能检查，\n能点击，\n也能继续推进。" },
    description: {
      en: "Juli can drive a real embedded browser, inspect content, move through flows, and combine web work with files, code, and tool use in one place.",
      zh: "Juli 能直接操作内置浏览器，查看页面内容、穿过真实流程，也能把网页操作、文件处理、代码修改和工具调用放在同一个工作面里完成。",
    },
    primaryCta: { en: "Open Browser", zh: "打开浏览器" },
    secondaryCta: { en: "View Tools", zh: "查看工具" },
    secondaryAction: null,
    showActions: false,
    media: {
      type: "image",
      src: workingImage,
      alt: { en: "Juli AI Browser working view", zh: "Juli AI 浏览器工作界面" },
    },
  },
  {
    navLabel: { en: "Digital Pets", zh: "数字宠物" },
    metadata: {
      rating: { en: "Digital Pets", zh: "数字宠物" },
      runtime: { en: "Background automation", zh: "后台自动化" },
      date: { en: "Remote access ready", zh: "支持远程访问" },
      icons: [PawPrint, Cog, Smartphone],
    },
    title: { en: "Let work keep moving when you step away.", zh: "就算你暂时离开，\n工作也能继续往前走。" },
    description: {
      en: "Run Digital Pets in the background to monitor, summarize, notify, and act on schedules or triggers. When Remote Access is enabled, you can reach your running desktop session from your phone or browser.",
      zh: "Digital Pets 可以在后台替你盯进度、做总结、发提醒，也能按时间或触发条件自动行动。打开 Remote Access 之后，你还可以从手机或浏览器接回那台还在工作的桌面。",
    },
    primaryCta: { en: "Meet Digital Pets", zh: "认识 Digital Pets" },
    secondaryCta: { en: "Remote Access", zh: "远程访问" },
    secondaryAction: null,
    showActions: false,
    media: {
      type: "image",
      src: petsImage,
      alt: { en: "Juli and Digital Pets overview", zh: "Juli 与 Digital Pets 概览" },
    },
  },
] as const;

const juliPhotos = [juli1, juli2, juli3, juli4, juli5, juli6] as const;

const downloadPlatforms = [
  {
    key: "macos",
    icon: macosIcon,
    title: { en: "macOS", zh: "macOS" },
    subtitle: { en: "Desktop installer", zh: "桌面安装包" },
  },
  {
    key: "windows",
    icon: windowsIcon,
    title: { en: "Windows", zh: "Windows" },
    subtitle: { en: "Desktop installer", zh: "桌面安装包" },
  },
  {
    key: "linux",
    icon: linuxIcon,
    title: { en: "Linux", zh: "Linux" },
    subtitle: { en: "Desktop installer", zh: "桌面安装包" },
  },
] as const;

const relatedProducts = [
  {
    key: "heyjuli",
    icon: avatarImg,
    title: { en: "HeyJULI", zh: "HeyJULI" },
    subtitle: {
      en: "Desktop AI companion for real work.",
      zh: "陪你做真实工作的桌面 AI 伙伴。",
    },
    href: null,
    action: { en: "Current Product", zh: "当前产品" },
  },
  {
    key: "gojuli",
    icon: goJuliIcon,
    title: { en: "GoJULI", zh: "GoJULI" },
    subtitle: {
      en: "Travel with Juli, keep memories close.",
      zh: "和 Juli 一起去旅行，把回忆留下来。",
    },
    href: "https://juli-gojuli.site/",
    action: { en: "Open Site", zh: "打开网站" },
  },
] as const;

const copy = {
  dialogTitle: { en: "Meet Juli", zh: "认识猪莉" },
  dialogBodyOne: {
    en: "Juli is a black labrador born on April 16, 2020. Her dad is Charlie Cheng, her mom is Amber Xu, and her favorite thing to say is a soft little “goo.”",
    zh: "Juli 是一只黑色拉布拉多，出生于 2020 年 4 月 16 日。爸爸是 Charlie Cheng，妈妈是 Amber Xu。她最常挂在嘴边的，就是那句软乎乎的 “goo”。",
  },
  dialogBodyTwo: {
    en: "With HeyJULI, we want to bring that same warm and dependable feeling into everyday work: not just a tool that answers questions, but a small companion that stays with you and helps you get things done, one step at a time.",
    zh: "HeyJULI 想做的，也是把这种温柔又靠谱的陪伴感带进日常工作里。它不只是一个回答问题的工具，更像一个一直在你身边、陪你把事情慢慢做完的小助手。",
  },
  dialogPhotoLabel: { en: "Show Juli photo", zh: "查看猪莉照片" },
  downloadTitle: { en: "Download HeyJULI", zh: "下载 HeyJULI" },
  downloadBody: {
    en: "Choose the installer that matches your desktop system.",
    zh: "选择适合你桌面系统的安装包。",
  },
  downloadAction: { en: "Download", zh: "下载" },
  contactTrigger: { en: "Contact Us", zh: "联系我们" },
  contactTitle: { en: "Stay in touch", zh: "保持联系" },
  contactPrompt: {
    en: "Questions, ideas, or early feedback?",
    zh: "有想法、问题，或想提早反馈？",
  },
  contactBody: {
    en: "We would love to hear from you.",
    zh: "我们很想知道你的想法，也很期待听到你的反馈。",
  },
  contactEmailLabel: { en: "Email us", zh: "联系邮箱" },
  productsTrigger: { en: "Products", zh: "相关产品" },
  productsTitle: { en: "Related Products", zh: "相关产品" },
  productsBody: {
    en: "Explore the products currently in the Juli family.",
    zh: "看看 Juli 系列现在都有哪些产品。",
  },
  toggleLanguageAria: {
    en: { en: "Switch to English", zh: "切换到英文" },
    zh: { en: "Switch to Chinese", zh: "切换到中文" },
  },
} as const;

const topPillBaseClass =
  "liquid-glass inline-flex h-10 shrink-0 items-center justify-center rounded-full px-4 text-[13px] font-medium leading-none text-[var(--brand-text)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.985]";

const topNavButtonClass = `${topPillBaseClass} md:px-5`;
const topSecondaryPillClass =
  "utility-glass inline-flex h-10 shrink-0 items-center justify-center rounded-full px-4 text-[13px] font-medium leading-none text-[var(--brand-text)] transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-white/16 active:translate-y-0 active:scale-[0.985]";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [locale, setLocale] = useState<Locale>("zh");
  const [isJuliDialogOpen, setIsJuliDialogOpen] = useState(false);
  const [isDownloadDialogOpen, setIsDownloadDialogOpen] = useState(false);
  const [isContactDialogOpen, setIsContactDialogOpen] = useState(false);
  const [isProductsDialogOpen, setIsProductsDialogOpen] = useState(false);
  const [juliPhotoIndex, setJuliPhotoIndex] = useState(0);

  const page = useMemo(() => pages[pageIndex], [pageIndex]);
  const [RatingIcon, RuntimeIcon, DateIcon] = page.metadata.icons;

  useEffect(() => {
    if (!isJuliDialogOpen) return;

    const intervalId = window.setInterval(() => {
      setJuliPhotoIndex((current) => (current + 1) % juliPhotos.length);
    }, 2600);

    return () => window.clearInterval(intervalId);
  }, [isJuliDialogOpen]);

  useEffect(() => {
    if (!isJuliDialogOpen) {
      setJuliPhotoIndex(0);
    }
  }, [isJuliDialogOpen]);

  return (
    <main className="relative h-screen overflow-hidden bg-background font-body text-foreground">
      <div className="pointer-events-none absolute inset-0 z-[1] bg-background/10 backdrop-blur-xl [mask-image:linear-gradient(to_top,black_0%,transparent_45%)] [-webkit-mask-image:linear-gradient(to_top,black_0%,transparent_45%)]" />

      <div className="relative z-50 flex h-screen flex-col">
        <header className="relative px-4 py-4 sm:px-6 md:px-12 md:py-6">
          <nav className="relative mx-auto flex w-full max-w-7xl items-center justify-between gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-center lg:gap-8">
            <a
              href="#"
              className="animate-blur-fade-up flex h-10 shrink-0 items-center gap-3 text-xl font-semibold tracking-[-0.04em] md:text-2xl"
              style={{ animationDelay: "0ms", color: "var(--brand-text)" }}
            >
              <img
                src={avatarImg}
                alt="HeyJULI avatar"
                className="h-10 w-10 rounded-full object-cover"
              />
              <span className="leading-none" style={{ fontFamily: "var(--font-display)" }}>
                HeyJULI
              </span>
            </a>

            <div className="hidden items-center justify-center gap-3 lg:flex lg:justify-self-center">
              {pages.map((item, index) => (
                <div
                  key={item.navLabel.en}
                  className="animate-blur-fade-up"
                  style={{ animationDelay: `${100 + index * 50}ms` }}
                >
                  <button
                    type="button"
                    onClick={() => setPageIndex(index)}
                    className={`${topNavButtonClass} ${
                      pageIndex === index
                        ? "bg-white/30 font-bold shadow-[0_14px_32px_-20px_rgba(126,80,111,0.8)] hover:bg-white/34"
                        : "bg-white/10 font-medium hover:bg-white/18"
                      }`}
                    style={{
                      color: "var(--brand-text)",
                      opacity: pageIndex === index ? 1 : 0.9,
                    }}
                  >
                    {item.navLabel[locale]}
                  </button>
                </div>
              ))}
            </div>

            <div className="hidden shrink-0 items-center justify-end gap-2 whitespace-nowrap lg:flex lg:justify-self-end">
              <div className="animate-blur-fade-up" style={{ animationDelay: "220ms" }}>
                <button
                  type="button"
                  onClick={() => setIsProductsDialogOpen(true)}
                  className={topSecondaryPillClass}
                >
                  {copy.productsTrigger[locale]}
                </button>
              </div>

              <div className="animate-blur-fade-up" style={{ animationDelay: "260ms" }}>
                <button
                  type="button"
                  onClick={() => setIsContactDialogOpen(true)}
                  className={topSecondaryPillClass}
                >
                  {copy.contactTrigger[locale]}
                </button>
              </div>

              <div className="animate-blur-fade-up" style={{ animationDelay: "300ms" }}>
                <div className="utility-glass inline-flex h-10 shrink-0 items-center gap-1 rounded-full px-1 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.985]">
                  {(
                    [
                      { key: "en", label: "EN" },
                      { key: "zh", label: "中" },
                    ] as const
                  ).map((lang, index) => (
                    <div key={lang.key} className="flex items-center">
                      <button
                        type="button"
                        aria-label={copy.toggleLanguageAria[lang.key][locale]}
                        aria-pressed={locale === lang.key}
                        onClick={() => setLocale(lang.key)}
                        className={`inline-flex h-8 min-w-[2.75rem] items-center justify-center rounded-full px-3 text-[13px] font-medium leading-none transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${
                          locale === lang.key
                            ? "bg-white/30 text-[var(--brand-text)] shadow-[0_10px_24px_-18px_rgba(126,80,111,0.28)]"
                            : "text-[var(--brand-text)]/72 hover:bg-white/12 hover:text-[var(--brand-text)]"
                        }`}
                      >
                        {lang.label}
                      </button>
                      {index === 0 ? (
                        <span
                          aria-hidden="true"
                          className="mx-1 text-[13px] font-medium leading-none text-[var(--brand-text)]/45"
                        >
                          |
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setIsMenuOpen((current) => !current)}
              className="liquid-glass animate-blur-fade-up relative inline-flex h-10 w-10 items-center justify-center justify-self-end rounded-full text-foreground lg:hidden"
              style={{ animationDelay: "350ms" }}
            >
              <Menu
                size={18}
                className={`absolute transition-all duration-500 ease-out ${
                  isMenuOpen
                    ? "scale-50 rotate-180 opacity-0"
                    : "scale-100 rotate-0 opacity-100"
                }`}
              />
              <X
                size={18}
                className={`absolute transition-all duration-500 ease-out ${
                  isMenuOpen
                    ? "scale-100 rotate-0 opacity-100"
                    : "scale-50 -rotate-180 opacity-0"
                }`}
              />
            </button>
          </nav>

          <div
            className={`absolute left-4 right-4 top-[72px] z-40 rounded-[1.5rem] border-y border-border bg-foreground/95 p-3 text-background shadow-2xl backdrop-blur-lg transition-all duration-500 ease-out sm:left-6 sm:right-6 md:left-12 md:right-12 lg:hidden ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 pointer-events-none opacity-0"
            }`}
          >
            <div className="flex flex-col gap-2">
              {pages.map((item, index) => (
                <button
                  key={item.navLabel.en}
                  type="button"
                  onClick={() => {
                    setPageIndex(index);
                    setIsMenuOpen(false);
                  }}
                  className={`liquid-glass rounded-lg px-3 py-3 text-left text-sm transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-background/10 active:translate-y-0 active:scale-[0.99] ${
                    pageIndex === index ? "bg-background/18 font-bold" : "font-medium"
                  }`}
                  style={{
                    color: "var(--background)",
                    transform: isMenuOpen ? "translateX(0)" : "translateX(-16px)",
                    opacity: isMenuOpen ? 1 : 0,
                    transitionDelay: `${index * 50}ms`,
                  }}
                >
                  {item.navLabel[locale]}
                </button>
              ))}
            </div>
          </div>
        </header>

        <section className="relative z-10 flex-1 px-4 pb-8 pt-4 sm:px-6 md:px-12 md:pb-16">
          <div className="mx-auto grid h-full w-full max-w-7xl gap-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(320px,0.96fr)] lg:gap-12">
            <div className="flex h-full flex-col items-start justify-center gap-5">
              <div
                key={`meta-${pageIndex}`}
                className="flex flex-wrap gap-3 text-xs sm:gap-6 sm:text-sm"
                style={{ color: "var(--brand-text)" }}
              >
                <div
                  className="animate-blur-fade-up flex items-center gap-2"
                  style={{ animationDelay: "300ms" }}
                >
                  <RatingIcon size={16} className="sm:h-5 sm:w-5" />
                  <span className="font-medium">{page.metadata.rating[locale]}</span>
                </div>
                <div
                  className="animate-blur-fade-up flex items-center gap-2"
                  style={{ animationDelay: "300ms" }}
                >
                  <RuntimeIcon size={16} className="sm:h-5 sm:w-5" />
                  <span>{page.metadata.runtime[locale]}</span>
                </div>
                <div
                  className="animate-blur-fade-up flex items-center gap-2"
                  style={{ animationDelay: "300ms" }}
                >
                  <DateIcon size={16} className="sm:h-5 sm:w-5" />
                  <span>{page.metadata.date[locale]}</span>
                </div>
              </div>

              <h1
                key={`title-${pageIndex}`}
                className="animate-blur-fade-up max-w-[11ch] text-3xl font-normal tracking-[-0.04em] sm:text-5xl md:text-[3.8rem] md:leading-[0.94] lg:text-[4.2rem]"
                style={{ animationDelay: "400ms" }}
              >
                <span className="whitespace-pre-line" style={{ fontFamily: "var(--font-display)" }}>
                  {page.title[locale]}
                </span>
              </h1>

              <p
                key={`description-${pageIndex}`}
                className="animate-blur-fade-up max-w-[42rem] text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl"
                style={{ animationDelay: "500ms" }}
              >
                {page.description[locale]}
              </p>

              {page.showActions ? (
                <div className="flex flex-wrap gap-3 pt-2 sm:gap-4">
                  <div
                    key={`primary-wrap-${pageIndex}`}
                    className="animate-button-in"
                    style={{ animationDelay: "600ms" }}
                  >
                    <Button
                      key={`primary-${pageIndex}`}
                      className="dark-liquid-glass rounded-full px-6 py-2.5 font-medium text-background sm:px-8 sm:py-3"
                      onClick={
                        page.navLabel.en === "Desktop-first"
                          ? () => setIsDownloadDialogOpen(true)
                          : undefined
                      }
                    >
                      <Play size={18} className="fill-background" />
                      <span>{page.primaryCta[locale]}</span>
                    </Button>
                  </div>

                  <div
                    key={`secondary-wrap-${pageIndex}`}
                    className="animate-button-in"
                    style={{ animationDelay: "700ms" }}
                  >
                    <Button
                      key={`secondary-${pageIndex}`}
                      className="liquid-glass rounded-full px-6 py-2.5 font-medium sm:px-8 sm:py-3"
                      style={{ color: "var(--brand-text)" }}
                      onClick={
                        page.secondaryAction === "juli-dialog"
                          ? () => setIsJuliDialogOpen(true)
                          : undefined
                      }
                    >
                      {page.secondaryCta[locale]}
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="relative flex h-full min-h-[32rem] w-full flex-col items-center self-stretch lg:min-h-[38rem] lg:items-end">
              <div className="flex w-full flex-1 items-center justify-center pb-6 lg:justify-end lg:pb-24">
                <div
                  key={`media-${pageIndex}`}
                  className="video-shell animate-media-in flex w-full max-w-[42rem] items-center justify-center"
                >
                  {page.media.type === "video" ? (
                    <video
                      key={page.media.src}
                      className="h-auto w-full object-contain"
                      autoPlay
                      loop
                      muted
                      playsInline
                    >
                      <source src={page.media.src} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      key={page.media.src}
                      src={page.media.src}
                      alt={page.media.alt[locale]}
                      className="h-auto w-full object-contain"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {isJuliDialogOpen ? (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1b1320]/34 px-4 py-6 backdrop-blur-md sm:px-6">
          <div
            className="absolute inset-0"
            onClick={() => setIsJuliDialogOpen(false)}
            aria-hidden="true"
          />
          <div className="liquid-glass no-pop relative z-[1] w-full max-w-5xl rounded-[2rem] p-4 sm:p-6 md:p-8">
            <div className="mb-5 flex items-center justify-end md:mb-6">
              <button
                type="button"
                aria-label="Close Juli dialog"
                onClick={() => setIsJuliDialogOpen(false)}
                className="liquid-glass no-pop inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--brand-text)]"
              >
                <X size={15} />
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-[minmax(260px,0.86fr)_minmax(0,1fr)] md:items-center md:gap-8">
              <div className="w-full max-w-[32rem] overflow-hidden rounded-[1.5rem] bg-white/18">
                <img
                  key={juliPhotos[juliPhotoIndex]}
                  src={juliPhotos[juliPhotoIndex]}
                  alt={`${copy.dialogPhotoLabel[locale]} ${juliPhotoIndex + 1}`}
                  className="animate-media-in aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="flex flex-col gap-5 md:pb-2">
                <div className="flex gap-2">
                  {juliPhotos.map((photo, index) => (
                    <button
                      key={`${photo}-${index}`}
                      type="button"
                      aria-label={`${copy.dialogPhotoLabel[locale]} ${index + 1}`}
                      onClick={() => setJuliPhotoIndex(index)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        index === juliPhotoIndex
                          ? "w-10 bg-[var(--foreground)]"
                          : "w-2.5 bg-[rgba(126,80,111,0.35)] hover:bg-[rgba(126,80,111,0.55)]"
                      }`}
                    />
                  ))}
                </div>

                <div className="space-y-3">
                  <p
                    className="text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {copy.dialogTitle[locale]}
                  </p>
                  <p className="max-w-xl text-base leading-relaxed text-foreground/82 sm:text-lg">
                    {copy.dialogBodyOne[locale]}
                  </p>
                  <p className="max-w-xl text-base leading-relaxed text-foreground/82 sm:text-lg">
                    {copy.dialogBodyTwo[locale]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {isDownloadDialogOpen ? (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-[#1b1320]/34 px-4 py-6 backdrop-blur-md sm:px-6">
          <div
            className="absolute inset-0"
            onClick={() => setIsDownloadDialogOpen(false)}
            aria-hidden="true"
          />
          <div className="liquid-glass no-pop relative z-[1] w-full max-w-4xl rounded-[2rem] p-4 sm:p-6 md:p-8">
            <div className="mb-5 flex items-center justify-end md:mb-6">
              <button
                type="button"
                aria-label="Close download dialog"
                onClick={() => setIsDownloadDialogOpen(false)}
                className="liquid-glass no-pop inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--brand-text)]"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <p
                  className="text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {copy.downloadTitle[locale]}
                </p>
                <p className="max-w-2xl text-base leading-relaxed text-foreground/82 sm:text-lg">
                  {copy.downloadBody[locale]}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {downloadPlatforms.map((platform) => (
                  <button
                    key={platform.key}
                    type="button"
                    className="liquid-glass no-pop flex items-center justify-between gap-4 rounded-[1.5rem] p-5 text-left"
                    style={{ color: "var(--foreground)" }}
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={platform.icon}
                        alt={platform.title[locale]}
                        className="h-12 w-12 object-contain sm:h-14 sm:w-14"
                      />
                      <div className="space-y-1">
                        <p className="text-xl font-bold tracking-[-0.03em] text-foreground sm:text-2xl">
                          {platform.title[locale]}
                        </p>
                        <p className="text-sm leading-relaxed text-foreground/72">
                          {platform.subtitle[locale]}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-[var(--brand-text)] sm:text-base">
                      {copy.downloadAction[locale]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {isContactDialogOpen ? (
        <div className="fixed inset-0 z-[96] flex items-center justify-center bg-[#1b1320]/34 px-4 py-6 backdrop-blur-md sm:px-6">
          <div
            className="absolute inset-0"
            onClick={() => setIsContactDialogOpen(false)}
            aria-hidden="true"
          />
          <div className="liquid-glass no-pop relative z-[1] w-full max-w-2xl rounded-[2rem] p-4 sm:p-6 md:p-8">
            <div className="mb-5 flex items-center justify-end md:mb-6">
              <button
                type="button"
                aria-label="Close contact dialog"
                onClick={() => setIsContactDialogOpen(false)}
                className="liquid-glass no-pop inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--brand-text)]"
              >
                <X size={15} />
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_220px] md:items-end">
              <div className="space-y-5">
                <div className="space-y-2">
                  <p
                    className="text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {copy.contactTitle[locale]}
                  </p>
                  <p className="text-lg font-medium text-foreground/88 sm:text-xl">
                    {copy.contactPrompt[locale]}
                  </p>
                  <p className="max-w-xl text-base leading-relaxed text-foreground/78 sm:text-lg">
                    {copy.contactBody[locale]}
                  </p>
                </div>

                <div className="liquid-glass no-pop rounded-[1.5rem] p-5">
                  <p className="mb-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--brand-text)]">
                    {copy.contactEmailLabel[locale]}
                  </p>
                  <a
                    href="mailto:spideycj020405@gmail.com"
                    className="text-lg font-semibold text-[var(--brand-text)] underline decoration-[rgba(126,80,111,0.4)] underline-offset-4 sm:text-xl"
                  >
                    spideycj020405@gmail.com
                  </a>
                </div>
              </div>

              <div className="mx-auto w-full max-w-[220px] overflow-hidden rounded-[1.5rem] bg-white/16 md:mx-0">
                <img
                  src={juliHappy}
                  alt="Juli happy"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {isProductsDialogOpen ? (
        <div className="fixed inset-0 z-[97] flex items-center justify-center bg-[#1b1320]/34 px-4 py-6 backdrop-blur-md sm:px-6">
          <div
            className="absolute inset-0"
            onClick={() => setIsProductsDialogOpen(false)}
            aria-hidden="true"
          />
          <div className="liquid-glass no-pop relative z-[1] w-full max-w-3xl rounded-[2rem] p-4 sm:p-6 md:p-8">
            <div className="mb-5 flex items-center justify-end md:mb-6">
              <button
                type="button"
                aria-label="Close products dialog"
                onClick={() => setIsProductsDialogOpen(false)}
                className="liquid-glass no-pop inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--brand-text)]"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-5">
              <div className="space-y-2">
                <p
                  className="text-4xl font-bold tracking-[-0.04em] text-foreground sm:text-5xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {copy.productsTitle[locale]}
                </p>
                <p className="max-w-2xl text-base leading-relaxed text-foreground/78 sm:text-lg">
                  {copy.productsBody[locale]}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                {relatedProducts.map((product) => {
                  const content = (
                    <div className="liquid-glass no-pop flex items-center justify-between gap-4 rounded-[1.5rem] p-5 text-left">
                      <div className="flex items-center gap-4">
                        <img
                          src={product.icon}
                          alt={product.title[locale]}
                          className="h-14 w-14 rounded-[1rem] object-cover"
                        />
                        <div className="space-y-1">
                          <p className="text-2xl font-bold tracking-[-0.03em] text-foreground">
                            {product.title[locale]}
                          </p>
                          <p className="text-sm leading-relaxed text-foreground/72">
                            {product.subtitle[locale]}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-semibold text-[var(--brand-text)] sm:text-base">
                        {product.action[locale]}
                      </span>
                    </div>
                  );

                  return product.href ? (
                    <a
                      key={product.key}
                      href={product.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={product.key}>{content}</div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}
