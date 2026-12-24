import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { DOMAINS, FAQ_ITEMS, GUIDELINES, SPONSOR_TIERS } from '../data/genesisData';
import { scrollToSection } from '../hooks/useSmoothScroll';
import { registerProgressBar } from '../state/scrollStore';
import { GatLogo } from './GatLogo';
import { WatercolourCanvasEffects } from './WatercolourCanvasEffects';

gsap.registerPlugin(ScrollTrigger);

interface WatercolourExperienceProps {
  onOpenPartner: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'domains', label: 'Domains' },
  { id: 'prizes', label: 'Prizes' },
  { id: 'guidelines', label: 'Guidelines' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'faq', label: 'FAQ' },
  { id: 'organizers', label: 'Organizers' },
  { id: 'jury', label: 'Jury' },
];

const PRIZE_BREAKDOWN = [
  { rank: 'First Prize', amount: '₹25,000', note: 'Overall Champion' },
  { rank: 'Second Prize', amount: '₹15,000', note: 'First Runner-Up' },
  { rank: 'Third Prize', amount: '₹10,000', note: 'Second Runner-Up' },
  { rank: 'Category Award', amount: '₹5,000', note: 'Best Social Impact' },
  { rank: 'Category Award', amount: '₹5,000', note: 'Best UI/UX or Open Innovation' },
];

const HERO_LETTERS = 'GENESIS'.split('');

export function WatercolourExperience({ onOpenPartner }: WatercolourExperienceProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  const [selectedDomain, setSelectedDomain] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [activeNav, setActiveNav] = useState('home');
  const [navScrolled, setNavScrolled] = useState(false);
  const isDark = theme === 'dark';

  useEffect(() => {
    registerProgressBar(progressRef.current);
    return () => registerProgressBar(null);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      if (curtainRef.current) curtainRef.current.style.display = 'none';
      return;
    }

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      // Ensure Hollow Purple, clash flash, and void rings are completely hidden until Blue + Red combine
      gsap.set('[data-hollow-purple], [data-void-ring]', { autoAlpha: 0, scale: 0, force3D: true });
      gsap.set('[data-clash-flash]', { autoAlpha: 0 });

      // 1. Gojo Signature Move: Smooth GPU-optimized timeline on phones, full choreography on laptop
      const openTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      openTl.fromTo(
        '[data-sorcerer-bg]',
        { autoAlpha: 0, scale: isMobile ? 1.02 : 1.06 },
        { autoAlpha: 1, scale: 1, duration: isMobile ? 0.65 : 1.0, ease: 'power2.out', force3D: true },
        0
      );

      // Show joined GAT + 25 Next Years crest & GENESIS 1.0 early while orbs swirl smoothly inward
      openTl.fromTo(
        '[data-join-left]',
        { autoAlpha: 0, x: isMobile ? -28 : -55, scale: 0.94 },
        { autoAlpha: 1, x: 0, scale: 1, duration: isMobile ? 0.6 : 0.85, ease: 'power3.out', force3D: true },
        0.15
      );
      openTl.fromTo(
        '[data-join-right]',
        { autoAlpha: 0, x: isMobile ? 28 : 55, scale: 0.94 },
        { autoAlpha: 1, x: 0, scale: 1, duration: isMobile ? 0.6 : 0.85, ease: 'power3.out', force3D: true },
        0.15
      );
      openTl.fromTo(
        '[data-join-divider]',
        { scaleY: 0, autoAlpha: 0 },
        { scaleY: 1, autoAlpha: 1, duration: 0.45, ease: 'power2.out' },
        0.45
      );
      openTl.fromTo(
        '[data-curtain-char]',
        isMobile
          ? { autoAlpha: 0, y: 10 }
          : { autoAlpha: 0, y: 16, scale: 1.12, filter: 'blur(4px)' },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          ...(isMobile ? {} : { filter: 'blur(0px)' }),
          duration: isMobile ? 0.3 : 0.4,
          stagger: isMobile ? 0.035 : 0.05,
          ease: 'power3.out',
          force3D: true,
        },
        0.3
      );
      openTl.fromTo(
        '[data-curtain-side]',
        { autoAlpha: 0, x: -10 },
        { autoAlpha: 1, x: 0, duration: 0.45, ease: 'power2.out' },
        0.65
      );

      // Small Blue & Red swirl smoothly inward
      const orbDur = isMobile ? 0.55 : 0.75;
      const clashAt = isMobile ? 1.55 : 2.14;

      openTl.fromTo(
        '[data-orb-blue]',
        { autoAlpha: 0, x: '-36vw', scale: 0.24 },
        { autoAlpha: 1, x: '-20vw', scale: 0.52, duration: orbDur, ease: 'power2.out', force3D: true },
        0.12
      );
      openTl.fromTo(
        '[data-orb-red]',
        { autoAlpha: 0, x: '36vw', scale: 0.24 },
        { autoAlpha: 1, x: '20vw', scale: 0.52, duration: orbDur, ease: 'power2.out', force3D: true },
        0.12
      );

      openTl.to(
        '[data-swirl-orbit]',
        { rotation: isMobile ? 360 : 540, duration: isMobile ? 1.4 : 1.95, ease: 'power2.inOut', force3D: true },
        0.16
      );
      openTl.to(
        '[data-orb-blue], [data-orb-red]',
        { x: 0, scale: 0.85, duration: isMobile ? 1.0 : 1.45, ease: 'power2.in', force3D: true },
        isMobile ? 0.55 : 0.7
      );

      // Instant BURST right when Blue & Red clash
      openTl.to(
        '[data-orb-blue], [data-orb-red]',
        { autoAlpha: 0, scale: 0.1, duration: 0.1 },
        clashAt - 0.02
      );
      openTl.fromTo(
        '[data-clash-flash]',
        { autoAlpha: 0 },
        { autoAlpha: isMobile ? 0.65 : 0.9, duration: 0.12, yoyo: true, repeat: 1, ease: 'power2.out', immediateRender: false },
        clashAt
      );
      openTl.fromTo(
        '[data-void-ring]',
        { autoAlpha: 0.9, scale: 0.2 },
        { autoAlpha: 0, scale: isMobile ? 4.2 : 6, duration: 0.85, stagger: 0.1, ease: 'power2.out', immediateRender: false, force3D: true },
        clashAt
      );
      openTl.fromTo(
        '[data-hollow-purple]',
        { autoAlpha: 1, scale: 0.22 },
        { scale: isMobile ? 10 : 20, autoAlpha: 0, duration: isMobile ? 0.75 : 0.95, ease: 'power3.in', immediateRender: false, force3D: true },
        clashAt
      );

      if (curtainRef.current) {
        openTl.to(
          '[data-sorcerer-bg], [data-join-wrap], [data-curtain-char], [data-curtain-side]',
          { autoAlpha: 0, duration: 0.45, ease: 'power2.inOut' },
          clashAt + 0.1
        );
        openTl.to(
          curtainRef.current,
          {
            autoAlpha: 0,
            duration: 0.5,
            ease: 'power2.inOut',
            onComplete: () => {
              if (curtainRef.current) curtainRef.current.style.display = 'none';
            },
          },
          clashAt + 0.25
        );
      }

      openTl.fromTo(
        '[data-hero-logo]',
        { autoAlpha: 0, scale: 0.92, y: 12 },
        { autoAlpha: 1, scale: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.85'
      );

      gsap.to('[data-hero-seal]', {
        rotation: 360,
        duration: 42,
        repeat: -1,
        ease: 'none',
      });

      openTl.fromTo(
        '[data-hero-bg]',
        { scale: 1.14, filter: 'brightness(0.72)' },
        { scale: 1, filter: 'brightness(1)', duration: 1.5, ease: 'power2.out' },
        '-=0.65'
      );

      openTl.fromTo(
        '[data-hero-char]',
        { autoAlpha: 0, y: 30, scale: 1.32, filter: 'blur(6px)' },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.55,
          stagger: 0.07,
          ease: 'back.out(1.3)',
        },
        '-=1.05'
      );

      openTl.fromTo(
        '[data-hero-side]',
        { autoAlpha: 0, x: -28 },
        { autoAlpha: 1, x: 0, duration: 0.75, ease: 'power3.out' },
        '-=0.55'
      );

      openTl.fromTo(
        '[data-hero-stagger]',
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.14 },
        '-=0.45'
      );

      // 2. Magical scroll-linked colour-blend aura shifting across worlds
      if (auraRef.current) {
        const auraTl = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.9,
          },
        });

        auraTl
          .to(auraRef.current, {
            background:
              'radial-gradient(circle at 76% 32%, rgba(244,169,51,0.34) 0%, rgba(217,107,39,0.2) 42%, transparent 74%)',
          })
          .to(auraRef.current, {
            background:
              'radial-gradient(circle at 28% 55%, rgba(214,54,40,0.26) 0%, rgba(244,169,51,0.22) 45%, transparent 76%)',
          })
          .to(auraRef.current, {
            background:
              'radial-gradient(circle at 70% 48%, rgba(22,32,56,0.36) 0%, rgba(217,107,39,0.26) 46%, transparent 76%)',
          })
          .to(auraRef.current, {
            background:
              'radial-gradient(circle at 32% 40%, rgba(14,38,48,0.28) 0%, rgba(214,54,40,0.22) 46%, transparent 78%)',
          });
      }

      // 3. Artwork & depth parallax (tuned for smooth 60fps on both desktop and phone)
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const baseSpeed = Number(el.dataset.parallax || '48');
        const speed = isMobile ? Math.round(baseSpeed * 0.45) : baseSpeed;
        gsap.fromTo(
          el,
          { y: -speed, scale: isMobile ? 1.04 : 1.08 },
          {
            y: speed,
            scale: 1,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: isMobile ? 0.5 : 0.75,
            },
          }
        );
      });

      // Subtle foreground depth drift on section content blocks
      gsap.utils.toArray<HTMLElement>('[data-depth-card]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: isMobile ? 14 : 26 },
          {
            y: isMobile ? -10 : -20,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      });

      // Floating anime kanji/seal artifacts drifting gently on scroll
      gsap.utils.toArray<HTMLElement>('[data-artifact-float]').forEach((el, idx) => {
        const dir = idx % 2 === 0 ? 1 : -1;
        gsap.fromTo(
          el,
          { y: dir * (isMobile ? 18 : 34), rotation: dir * -6 },
          {
            y: -dir * (isMobile ? 18 : 34),
            rotation: dir * 6,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      });

      // Track active section & navbar glass depth on scroll
      NAV_LINKS.forEach((item) => {
        const target = document.getElementById(item.id);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => setActiveNav(item.id),
          onEnterBack: () => setActiveNav(item.id),
        });
      });

      ScrollTrigger.create({
        trigger: root,
        start: '60px top',
        onEnter: () => setNavScrolled(true),
        onLeaveBack: () => setNavScrolled(false),
      });

      gsap.utils.toArray<HTMLElement>('[data-seam-glow]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0.2, scaleX: 0.88 },
          {
            opacity: 1,
            scaleX: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'bottom 15%',
              scrub: 0.7,
            },
          }
        );
      });

      // 4. Obvious section reveals & ink-float stagger
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 56, scale: 0.97 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-stagger-group]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-stagger-item]');
        if (!items.length) return;
        gsap.fromTo(
          items,
          { autoAlpha: 0, y: 36, x: -12 },
          {
            autoAlpha: 1,
            y: 0,
            x: 0,
            duration: 0.78,
            stagger: 0.11,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: group,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  const handleThemeToggle = (e: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!doc.startViewTransition || reduced) {
      setTheme(nextTheme);
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    void transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 680,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  return (
    <div
      ref={rootRef}
      className={`relative min-h-screen w-full overflow-x-clip text-[#FAF4E8] transition-colors duration-500 ${
        isDark ? 'bg-[#09070F]' : 'bg-[#0E2630]'
      }`}
    >
      {/* Opening Domain Expansion: Sorcerer Hand-Seal + Swirling Blue & Red -> Clash -> Big Hollow Purple */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#050711] px-5"
      >
        {/* Sorcerer signature hand-seal visual */}
        <img
          data-sorcerer-bg
          src="/assets/anime_scenes/sorcerer_void.jpg"
          alt="Blindfolded anime sorcerer performing Hollow Purple hand seal"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-85"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(5,7,17,0.25) 0%, rgba(5,7,17,0.72) 68%, #050711 100%)',
          }}
        />

        {/* Swirling Orbit (small Blue & Red) + Clash Flash + Big Hollow Purple + Void Rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            data-clash-flash
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#38BDF8]/30 via-[#FAF4E8] to-[#F43F5E]/30 opacity-0"
          />
          <div
            data-swirl-orbit
            className="relative flex items-center justify-center"
          >
            <div
              data-orb-blue
              className="absolute h-20 w-20 rounded-full blur-[2px] sm:h-24 sm:w-24"
              style={{
                background:
                  'radial-gradient(circle, #FAF4E8 0%, #38BDF8 36%, #2563EB 72%, transparent 100%)',
                boxShadow: '0 0 48px rgba(56,189,248,0.95)',
              }}
            />
            <div
              data-orb-red
              className="absolute h-20 w-20 rounded-full blur-[2px] sm:h-24 sm:w-24"
              style={{
                background:
                  'radial-gradient(circle, #FAF4E8 0%, #FB7185 36%, #DC2626 72%, transparent 100%)',
                boxShadow: '0 0 48px rgba(244,63,94,0.95)',
              }}
            />
          </div>
          <div
            data-hollow-purple
            className="absolute h-56 w-56 scale-0 rounded-full opacity-0 blur-sm sm:h-72 sm:w-72"
            style={{
              background:
                'radial-gradient(circle, #FFFFFF 0%, #E879F9 26%, #7C3AED 56%, transparent 74%)',
              boxShadow: '0 0 120px rgba(168,85,247,0.95), 0 0 220px rgba(192,38,211,0.75)',
            }}
          />
          <div
            data-void-ring
            className="absolute h-56 w-56 scale-0 rounded-full border-2 border-[#E879F9]/85 opacity-0 sm:h-72 sm:w-72"
          />
          <div
            data-void-ring
            className="absolute h-56 w-56 scale-0 rounded-full border border-[#38BDF8]/80 opacity-0 sm:h-72 sm:w-72"
          />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 text-center">
          {/* Two-part joining GAT + 25 Next Years Crest */}
          <div
            data-join-wrap
            className="relative flex items-center justify-center gap-4 px-4 py-3 sm:gap-7"
          >
            <img
              data-join-left
              src="/assets/college/gat_part_left.png"
              alt="Global Academy of Technology"
              className="relative z-10 h-32 w-auto object-contain drop-shadow-[0_2px_10px_rgba(14,38,48,0.65)] sm:h-36"
            />

            <div
              data-join-divider
              className="relative z-10 h-28 w-[2px] origin-center bg-gradient-to-b from-transparent via-[#F4A933] to-transparent sm:h-32"
            />

            <img
              data-join-right
              src="/assets/college/gat_part_right.png"
              alt="25 Next Years"
              className="relative z-10 h-32 w-auto object-contain drop-shadow-[0_2px_10px_rgba(14,38,48,0.65)] sm:h-36"
            />
          </div>

          <div className="flex max-w-full flex-col items-center gap-3 px-4 sm:flex-row sm:items-center sm:gap-6 sm:text-left">
            <span className="font-jp-brush inline-block whitespace-nowrap text-[clamp(1.6rem,7.4vw,3.1rem)] leading-none tracking-[0.03em] text-[#FAF4E8]">
              {HERO_LETTERS.map((ch, idx) => (
                <span
                  key={`${ch}-${idx}`}
                  data-curtain-char
                  className="inline-block align-baseline"
                >
                  {ch}
                </span>
              ))}
              <span data-curtain-char className="ml-2 inline-block align-baseline sm:ml-4">
                1.0
              </span>
            </span>
            <div
              data-curtain-side
              className="border-t border-[#FAF4E8]/35 pt-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5"
            >
              <p className="font-sans-clean text-xs font-semibold uppercase tracking-[0.18em] text-[#F4A933] sm:text-sm">
                24-Hour Hackathon
              </p>
              <p className="font-sans-clean mt-0.5 text-xs tracking-[0.12em] text-[#FAF4E8]/85 uppercase sm:text-sm">
                at GAT · Bengaluru
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll-reactive magical watercolour colour-blend aura */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 mix-blend-screen"
        style={{
          background:
            'radial-gradient(circle at 24% 28%, rgba(217,107,39,0.18) 0%, rgba(244,169,51,0.08) 40%, transparent 72%)',
        }}
      />

      {/* Subtle organic watercolour paper grain across the entire world */}
      <div
        aria-hidden="true"
        className="washi-paper-grain pointer-events-none fixed inset-0 z-30 opacity-80 mix-blend-overlay"
      />

      {/* Drifting vermilion/cream petals & subtle water ripples */}
      <WatercolourCanvasEffects />

      {/* Top hairline scroll progress bar */}
      <div className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent">
        <div
          ref={progressRef}
          className={`h-full w-full origin-left scale-x-0 bg-gradient-to-r ${
            isDark
              ? 'from-[#6366F1] via-[#A855F7] to-[#E879F9]'
              : 'from-[#D96B27] via-[#F4A933] to-[#D63628]'
          }`}
        />
      </div>

      {/* Fluid Scroll-Aware Navigation directly over the sky */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          navScrolled
            ? isDark
              ? 'border-b border-[#FAF4E8]/10 bg-[#09070F]/70 backdrop-blur-md'
              : 'border-b border-[#162038]/12 bg-[#FAF4E8]/80 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-10">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center text-left transition-transform duration-300 hover:scale-[1.03] focus:outline-none cursor-pointer"
            aria-label="Genesis 1.0 Home"
          >
            <img
              src={isDark ? '/assets/genesis_logo_dark.png' : '/assets/genesis_logo_light.png'}
              alt="GENESIS 1.0 Official Logo"
              className={`h-11 w-auto object-contain sm:h-12 ${
                isDark
                  ? 'drop-shadow-[0_2px_10px_rgba(168,85,247,0.45)]'
                  : 'drop-shadow-[0_1px_10px_rgba(250,244,232,0.95)]'
              }`}
            />
          </button>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3 py-1.5 font-sans-clean text-xs font-medium tracking-[0.1em] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'text-[#E879F9]'
                        : 'text-[#D96B27] font-bold'
                      : isDark
                        ? 'text-[#FAF4E8]/80 hover:text-[#FAF4E8] ink-text-shadow'
                        : 'text-[#162038]/85 hover:text-[#162038]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-3 right-3 h-[2px] origin-center rounded-full transition-all duration-300 ${
                      isDark
                        ? 'bg-gradient-to-r from-[#A855F7] to-[#E879F9]'
                        : 'bg-gradient-to-r from-[#D96B27] to-[#F4A933]'
                    } ${isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleThemeToggle}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#FAF4E8]/40 text-[#FAF4E8] transition-all duration-300 hover:scale-105 hover:border-[#C084FC] cursor-pointer"
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to Sunset Light Mode' : 'Switch to Midnight Dark Mode'}
            >
              {isDark ? <Sun className="h-4 w-4 text-[#F4A933]" /> : <Moon className="h-4 w-4 text-[#FAF4E8]" />}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('registration')}
              className="btn-ink-outline hidden whitespace-nowrap md:inline-flex"
            >
              Register · Soon
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#FAF4E8]/40 text-[#FAF4E8] transition-transform duration-200 active:scale-95 lg:hidden"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Fluid animated mobile drawer */}
        <div
          className={`overflow-hidden border-t border-[#FAF4E8]/15 backdrop-blur-md transition-all duration-300 ease-out lg:hidden ${
            isDark ? 'bg-[#070812]/95' : 'bg-[#0E2630]/95'
          } ${mobileMenuOpen ? 'max-h-[480px] opacity-100' : 'pointer-events-none max-h-0 border-t-0 opacity-0'}`}
        >
          <div className="flex flex-col gap-2 px-6 py-5">
            {NAV_LINKS.map((item, idx) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  style={{ transitionDelay: mobileMenuOpen ? `${idx * 28}ms` : '0ms' }}
                  className={`flex items-center justify-between py-1.5 text-left font-sans-clean text-sm tracking-[0.1em] transition-all duration-300 ${
                    isActive
                      ? isDark
                        ? 'text-[#E879F9]'
                        : 'text-[#F4A933]'
                      : 'text-[#FAF4E8]/85 hover:text-[#FAF4E8]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-transform duration-300 ${
                      isDark ? 'bg-[#E879F9]' : 'bg-[#F4A933]'
                    } ${isActive ? 'scale-100' : 'scale-0'}`}
                  />
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavClick('registration')}
              className="btn-ink-outline mt-2 w-full justify-center"
            >
              Register · Soon
            </button>
          </div>
        </div>
      </header>

      {/* Desktop fluid side chapter rail */}
      <aside
        aria-label="Section Progress"
        className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {NAV_LINKS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              aria-label={`Jump to ${item.label}`}
              className="group flex items-center gap-2.5 cursor-pointer"
            >
              <span
                className={`font-sans-clean text-[10px] uppercase tracking-[0.18em] transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 opacity-100 text-[#FAF4E8]'
                    : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-80 text-[#FAF4E8]/75'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? isDark
                      ? 'h-3 w-3 bg-[#E879F9] shadow-[0_0_12px_rgba(232,121,249,0.85)]'
                      : 'h-3 w-3 bg-[#F4A933] shadow-[0_0_12px_rgba(244,169,51,0.85)]'
                    : 'h-1.5 w-1.5 bg-[#FAF4E8]/40 group-hover:scale-125 group-hover:bg-[#FAF4E8]/80'
                }`}
              />
            </button>
          );
        })}
      </aside>

      <main>
        {/* ================================================================
            1. HOME — Artwork C: Bridge & Palace at Sunset
            Title in burnt-orange sky at upper left, palace visible on right,
            bridge and water lead down into Domains.
        ================================================================ */}
        <section
          id="home"
          className="relative flex min-h-[100svh] items-center overflow-hidden pt-20 pb-24 sm:items-start sm:pt-28 sm:pb-28"
        >
          <img
            src={
              isDark
                ? '/assets/anime_scenes/akihabara_anime_night.jpg'
                : '/assets/anime_scenes/tokyo_morning_day.jpg'
            }
            alt={
              isDark
                ? 'Midnight purple anime Tokyo crossing'
                : 'Bright morning Tokyo street scene'
            }
            data-hero-bg
            data-parallax="24"
            className="pointer-events-none absolute inset-0 h-[108%] w-full object-cover object-center transition-opacity duration-500"
            style={{
              filter: isDark
                ? 'hue-rotate(24deg) saturate(1.12) brightness(0.86)'
                : 'brightness(1.06) saturate(1.08)',
            }}
          />

          {/* Calm twilight (dark) or bright morning (light) gradient for razor-sharp typography */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: isDark
                ? 'linear-gradient(180deg, rgba(9,7,15,0.72) 0%, rgba(44,14,82,0.52) 55%, #09070F 100%)'
                : 'linear-gradient(180deg, rgba(250,244,232,0.72) 0%, rgba(14,38,48,0.48) 52%, #0E2630 100%)',
            }}
          />

          {/* Bottom water-ripple & dark-teal watercolour wash leading into Domains */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                'linear-gradient(180deg, transparent 0%, rgba(14,38,48,0.72) 58%, #0E2630 100%)',
            }}
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
            {/* Subtle rotating Japanese ink seal watermark behind intro */}
            <svg
              data-hero-seal
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="pointer-events-none absolute -left-10 -top-6 h-52 w-52 opacity-15 sm:h-72 sm:w-72"
              fill="none"
            >
              <circle cx="100" cy="100" r="88" stroke="#F4A933" strokeWidth="2" strokeDasharray="10 8" />
              <circle cx="100" cy="100" r="70" stroke="#FAF4E8" strokeWidth="1.5" />
              {[0, 120, 240].map((deg) => (
                <circle
                  key={deg}
                  cx="100"
                  cy="30"
                  r="7"
                  fill="#F4A933"
                  transform={`rotate(${deg} 100 100)`}
                />
              ))}
              <path
                d="M100 100 C100 84, 118 82, 120 98 C122 118, 92 126, 80 108 C66 86, 86 58, 114 62 C136 66, 146 92, 134 114 L152 128"
                stroke="#FAF4E8"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative pt-4 sm:pt-8">
              {/* Top row: On phone college logo UP & bigger GENESIS 1.0 DOWN; on laptop side by side */}
              <div className="flex flex-col-reverse items-center gap-7 text-center lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:text-left">
                <h1
                  aria-label="GENESIS 1.0"
                  className="font-jp-brush max-w-full whitespace-nowrap text-[clamp(2.15rem,9.4vw,3.4rem)] font-normal leading-[1.12] tracking-[0.015em] text-[#FAF4E8] ink-text-shadow sm:text-[3.5rem] lg:text-[4.15rem] xl:text-[4.5rem]"
                >
                  {HERO_LETTERS.map((ch, idx) => (
                    <span
                      key={`${ch}-${idx}`}
                      data-hero-char
                      aria-hidden="true"
                      className="inline-block align-baseline"
                    >
                      {ch}
                    </span>
                  ))}
                  <span
                    data-hero-char
                    aria-hidden="true"
                    className="ml-2 inline-block align-baseline sm:ml-4"
                  >
                    1.0
                  </span>
                </h1>

                {/* Right: Full GAT + 25 Next Years Crest (large on phone & desktop, no glow) */}
                <div
                  data-hero-logo
                  className="relative flex w-full items-center justify-center lg:w-auto lg:justify-end"
                >
                  <div className="relative z-10 flex items-center gap-4 sm:gap-5">
                    <img
                      src="/assets/college/gat_part_left.png"
                      alt="Global Academy of Technology"
                      className="h-32 w-auto object-contain drop-shadow-[0_2px_10px_rgba(14,38,48,0.65)] sm:h-36 lg:h-40"
                    />
                    <div className="h-28 w-[2px] bg-gradient-to-b from-transparent via-[#F4A933] to-transparent sm:h-32" />
                    <img
                      src="/assets/college/gat_part_right.png"
                      alt="25 Next Years"
                      className="h-32 w-auto object-contain drop-shadow-[0_2px_10px_rgba(14,38,48,0.65)] sm:h-36 lg:h-40"
                    />
                  </div>
                </div>
              </div>

              {/* Below the aligned top row: 24 HR Hackathon | ₹60,000 Prize Pool + description + CTA */}
              <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
                <div
                  data-hero-side
                  className="ink-text-shadow lg:border-l-2 lg:border-[#F4A933]/85 lg:pl-5"
                >
                  <div className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-2 lg:justify-start">
                    <p className="flex items-baseline gap-2">
                      <span className="font-numeral text-2xl font-extrabold tracking-tight text-[#F4A933] sm:text-3xl lg:text-4xl">
                        24 HR
                      </span>
                      <span className="font-sans-clean text-sm font-bold uppercase tracking-[0.2em] text-[#FAF4E8] sm:text-base lg:text-lg">
                        Hackathon
                      </span>
                    </p>

                    <span aria-hidden="true" className="hidden h-6 w-[2px] bg-[#FAF4E8]/40 sm:inline-block" />

                    <button
                      type="button"
                      onClick={() => handleNavClick('prizes')}
                      className="flex items-baseline gap-2 text-left transition-opacity hover:opacity-85 cursor-pointer"
                    >
                      <span className="font-numeral text-2xl font-extrabold tracking-tight text-[#FACC15] sm:text-3xl lg:text-4xl">
                        ₹60,000
                      </span>
                      <span className="font-sans-clean text-sm font-bold uppercase tracking-[0.2em] text-[#FAF4E8] sm:text-base lg:text-lg">
                        Prize Pool
                      </span>
                    </button>
                  </div>
                  <p className="font-sans-clean mt-1.5 text-xs font-medium tracking-[0.14em] text-[#FAF4E8]/88 uppercase sm:text-sm">
                    at Global Academy of Technology (GAT)
                  </p>
                </div>

                <p
                  data-hero-stagger
                  className="font-sans-clean mt-5 max-w-md text-sm leading-relaxed text-[#FAF4E8]/92 ink-text-shadow sm:text-base"
                >
                  Five engineering domains, a ₹60,000 prize pool, and 24 hours of building on campus.
                </p>

                <div data-hero-stagger className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                  <button
                    type="button"
                    onClick={() => handleNavClick('domains')}
                    className="btn-cream-solid"
                  >
                    Explore Domains
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            2. DOMAINS — Painterly Dark-Teal & Burnt-Orange Watercolour Scene
            Combines C's sunset tones, D's ink splashes, and E's clean linework.
        ================================================================ */}
        <section
          id="domains"
          className={`relative overflow-hidden pt-24 pb-36 transition-colors duration-500 sm:pt-32 sm:pb-44 ${
            isDark ? 'bg-[#09070F]' : 'bg-[#0E2630]'
          }`}
        >
          {/* Enhanced Anime Squad at Sunset (Light) or Midnight Violet (Dark) key visual */}
          <img
            src={
              isDark
                ? '/assets/anime_scenes/anime_squad_dark.jpg'
                : '/assets/anime_scenes/anime_squad_sunset.jpg'
            }
            alt="Anime squad key visual"
            data-parallax="20"
            className="pointer-events-none absolute inset-0 h-[108%] w-full object-cover object-top opacity-25 lg:opacity-45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: isDark
                ? 'linear-gradient(90deg, rgba(9,7,15,0.92) 0%, rgba(24,10,48,0.72) 55%, rgba(124,58,237,0.28) 100%)'
                : 'linear-gradient(90deg, rgba(14,38,48,0.92) 0%, rgba(14,38,48,0.72) 55%, rgba(22,32,56,0.45) 100%)',
            }}
          />
          {/* Subtle anime speed-lines & watercolour sunset horizon wash */}
          <div aria-hidden="true" className="anime-speed-lines pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 82% 24%, rgba(217,107,39,0.28) 0%, rgba(244,169,51,0.12) 28%, transparent 58%), radial-gradient(circle at 14% 78%, rgba(22,32,56,0.75) 0%, transparent 60%)',
            }}
          />

          {/* Clean ink linework water waves (inspired by Artwork E) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 220"
            className="animate-ink-ripple pointer-events-none absolute right-0 top-12 w-full opacity-20"
            fill="none"
          >
            <path
              d="M0 110 C 240 40, 480 180, 720 110 C 960 40, 1200 180, 1440 110"
              stroke="#FAF4E8"
              strokeWidth="1.2"
            />
            <path
              d="M0 142 C 260 72, 500 202, 740 132 C 980 62, 1220 192, 1440 128"
              stroke="#F4A933"
              strokeWidth="0.9"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            {/* Floating Japanese kanji artifact */}
            <span
              data-artifact-float
              aria-hidden="true"
              className="font-jp-brush pointer-events-none absolute right-6 top-0 select-none text-7xl text-[#FAF4E8]/[0.05] sm:text-9xl"
            >
              領域
            </span>
            <div data-reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-jp-brush text-base tracking-[0.18em] text-[#F4A933]">
                  FIVE TRACKS · 五つの領域
                </p>
                <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#FAF4E8] sm:text-5xl">
                  Domains
                </h2>
              </div>
              <p className="font-sans-clean max-w-md text-sm text-[#FAF4E8]/78">
                Select a track to inspect its focus area and problem scope.
              </p>
            </div>

            <div data-depth-card className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
              {/* Track selector list with hairline ink dividers (no card grid) */}
              <div className="lg:col-span-5">
                <div
                  data-stagger-group
                  className="divide-y divide-[#FAF4E8]/15 border-y border-[#FAF4E8]/15"
                >
                  {DOMAINS.map((domain, idx) => {
                    const active = idx === selectedDomain;
                    return (
                      <button
                        key={domain.id}
                        type="button"
                        data-stagger-item
                        onClick={() => setSelectedDomain(idx)}
                        className={`flex w-full items-baseline justify-between py-4 text-left transition-colors cursor-pointer ${
                          active ? 'text-[#F4A933]' : 'text-[#FAF4E8]/80 hover:text-[#FAF4E8]'
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-numeral text-xs tracking-widest opacity-70">
                            0{idx + 1}
                          </span>
                          <span className="font-serif-editorial text-xl font-semibold sm:text-2xl">
                            {domain.title}
                          </span>
                        </div>
                        <span className="font-sans-clean text-xs uppercase tracking-[0.16em] opacity-70">
                          {domain.jpTitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active track reading area inside liquid-glass stage */}
              <div className="liquid-glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7">
                <p className="font-sans-clean text-xs font-semibold uppercase tracking-[0.22em] text-[#F4A933]">
                  Track 0{selectedDomain + 1} · {DOMAINS[selectedDomain].jpTitle}
                </p>
                <h3 className="font-serif-editorial mt-3 text-3xl font-bold text-[#FAF4E8] sm:text-4xl">
                  {DOMAINS[selectedDomain].title}
                </h3>
                <p className="font-sans-clean mt-4 max-w-2xl text-base leading-relaxed text-[#FAF4E8]/86">
                  {DOMAINS[selectedDomain].summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-[#FAF4E8]/15 pt-5 text-xs tracking-[0.12em] text-[#FAF4E8]/75 uppercase">
                  {DOMAINS[selectedDomain].focusAreas.map((area) => (
                    <span key={area}>· {area}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Organic ink-splash transition anchored flush to bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px left-0 right-0 z-10 h-24 w-full leading-none sm:h-32"
          >
            <div
              data-seam-glow
              className="pointer-events-none absolute inset-x-0 -top-8 h-16"
              style={{
                background:
                  'radial-gradient(ellipse 75% 100% at 50% 100%, rgba(244,169,51,0.34) 0%, rgba(217,107,39,0.16) 50%, transparent 100%)',
              }}
            />
            <svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              className="block h-full w-full"
            >
              <path
                d="M0,160 L0,96 C120,62 210,128 340,86 C460,48 560,118 690,74 C820,30 920,108 1060,64 C1190,22 1310,92 1440,56 L1440,160 Z"
                fill="#FFFFFF"
              />
              <path
                d="M0,160 L0,118 C160,84 280,142 440,98 C590,56 710,130 880,88 C1040,48 1220,114 1440,78 L1440,160 Z"
                fill="#D96B27"
                fillOpacity="0.24"
              />
            </svg>
          </div>
        </section>

        {/* ================================================================
            3. PRIZES — Artwork D: Ink Samurai with Gold/Orange/Vermilion Splashes
            Samurai on the right, ₹60,000 prize content on the left.
            White paper edges blended organically via SVG ink splashes.
        ================================================================ */}
        <section
          id="prizes"
          className="relative overflow-hidden bg-white pt-16 pb-36 text-[#162038] sm:pt-24 sm:pb-44"
        >
          {/* Enhanced Anime Swordsman with Violet-Blue Blade on Pure White */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[66%] lg:w-[60%]"
          >
            <img
              src="/assets/anime_scenes/anime_swordsman_white.jpg"
              alt="Anime swordsman with crimson scarf and violet-blue energy blade"
              data-parallax="18"
              className="h-full w-full object-cover object-right opacity-25 md:opacity-95"
            />
            {/* Soft paper fade on the left edge so text on left stays crisp */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #FFFFFF 0%, rgba(255,255,255,0.88) 18%, rgba(255,255,255,0.08) 52%, transparent 100%)',
              }}
            />
          </div>

          <div data-depth-card className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <span
              data-artifact-float
              aria-hidden="true"
              className="font-jp-brush pointer-events-none absolute right-10 -top-6 select-none text-7xl text-[#162038]/[0.06] sm:text-9xl"
            >
              賞金
            </span>
            <div data-reveal className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#162038] px-4 py-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#FACC15]" />
                <p className="font-sans-clean text-xs font-bold uppercase tracking-[0.22em] text-[#FACC15] sm:text-sm">
                  PRIZE POOL · 賞金総額
                </p>
              </div>
              <h2
                className="font-serif-editorial mt-3 text-6xl font-extrabold tracking-tight text-[#FACC15] sm:text-7xl"
                style={{
                  textShadow: '0 3px 0 #162038, 0 8px 24px rgba(22,32,56,0.28)',
                  WebkitTextStroke: '1px #162038',
                }}
              >
                ₹60,000
              </h2>
              <p className="font-sans-clean mt-3 text-sm leading-relaxed text-[#162038]/80 sm:text-base">
                Awarded across overall winners and special category distinctions.
              </p>

              <div
                data-stagger-group
                className="mt-10 divide-y divide-[#162038]/15 border-y border-[#162038]/15"
              >
                {PRIZE_BREAKDOWN.map((item) => (
                  <div
                    key={item.note}
                    data-stagger-item
                    className="flex items-baseline justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="font-serif-editorial text-lg font-bold text-[#162038] sm:text-xl">
                        {item.note}
                      </p>
                      <p className="font-sans-clean text-xs uppercase tracking-[0.16em] text-[#162038]/65">
                        {item.rank}
                      </p>
                    </div>
                    <span className="font-numeral text-2xl font-bold text-[#D63628] sm:text-3xl">
                      {item.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Organic ink-splash transition anchored flush to bottom edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-px left-0 right-0 z-10 h-24 w-full leading-none sm:h-32"
          >
            <div
              data-seam-glow
              className="pointer-events-none absolute inset-x-0 -top-8 h-16"
              style={{
                background:
                  'radial-gradient(ellipse 75% 100% at 50% 100%, rgba(214,54,40,0.28) 0%, rgba(217,107,39,0.14) 50%, transparent 100%)',
              }}
            />
            <svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              className="block h-full w-full"
            >
              <path
                d="M0,160 L0,64 C140,108 260,34 410,82 C550,126 680,44 830,86 C980,128 1140,36 1300,76 C1360,92 1405,82 1440,68 L1440,160 Z"
                fill="#162038"
              />
              <path
                d="M0,160 L0,86 C180,122 320,58 490,102 C650,142 820,66 990,104 C1160,140 1300,78 1440,96 L1440,160 Z"
                fill="#D63628"
                fillOpacity="0.22"
              />
            </svg>
          </div>
        </section>

        {/* ================================================================
            4. GUIDELINES & TIMELINE (COMING SOON)
            Deep Indigo watercolour atmosphere with delicate gold/ink linework
        ================================================================ */}
        <section
          id="guidelines"
          className={`relative overflow-hidden py-20 text-[#FAF4E8] transition-colors duration-500 sm:py-28 ${
            isDark ? 'bg-[#110E24]' : 'bg-[#162038]'
          }`}
        >
          <img
            src="/assets/anime_scenes/akihabara_anime_night.jpg"
            alt="Akihabara night crossing in anime style"
            data-parallax="20"
            className="pointer-events-none absolute inset-0 h-[108%] w-full object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #162038 0%, rgba(22,32,56,0.82) 45%, #162038 100%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="grid gap-16 lg:grid-cols-12">
              {/* Guidelines */}
              <div data-reveal className="lg:col-span-7">
                <p className="font-jp-brush text-base tracking-[0.18em] text-[#F4A933]">
                  RULES · 参加規定
                </p>
                <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#FAF4E8] sm:text-5xl">
                  Guidelines
                </h2>

                <div
                  data-stagger-group
                  className="mt-10 divide-y divide-[#FAF4E8]/15 border-t border-[#FAF4E8]/15"
                >
                  {GUIDELINES.map((rule, idx) => (
                    <div key={rule.title} data-stagger-item className="py-5">
                      <div className="flex items-baseline gap-4">
                        <span className="font-numeral text-xs text-[#F4A933]">0{idx + 1}</span>
                        <h3 className="font-serif-editorial text-xl font-semibold text-[#FAF4E8]">
                          {rule.title}
                        </h3>
                      </div>
                      <p className="font-sans-clean mt-2 pl-8 text-sm leading-relaxed text-[#FAF4E8]/80">
                        {rule.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline — COMING SOON */}
              <div
                id="timeline"
                data-reveal
                className="lg:col-span-5 lg:border-l lg:border-[#FAF4E8]/15 lg:pl-10"
              >
                <p className="font-jp-brush text-base tracking-[0.18em] text-[#D96B27]">
                  SCHEDULE · 日程
                </p>
                <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#FAF4E8] sm:text-5xl">
                  Timeline
                </h2>

                <div className="liquid-glass-panel mt-8 rounded-2xl p-6 sm:p-7">
                  <p className="font-numeral text-xs font-semibold uppercase tracking-[0.24em] text-[#F4A933]">
                    COMING SOON
                  </p>
                  <p className="font-serif-editorial mt-3 text-2xl font-semibold text-[#FAF4E8]">
                    24-Hour Schedule Pending Release
                  </p>
                  <p className="font-sans-clean mt-3 text-sm leading-relaxed text-[#FAF4E8]/78">
                    Check-in windows, round checkpoints, QR attendance logs, and final demo timings
                    will be published here once confirmed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            5. SPONSORS & FAQ — Artwork E: Koi & Flowers on Dark Teal Water
            Text sits strictly inside a calm darkened wash band, never across
            busy koi or petals.
        ================================================================ */}
        <section
          id="sponsors"
          className={`relative overflow-hidden py-24 text-[#FAF4E8] transition-colors duration-500 sm:py-32 ${
            isDark ? 'bg-[#070812]' : 'bg-[#0E2630]'
          }`}
        >
          {/* Enhanced Anime Lantern & Ramen Bar scenery */}
          <img
            src="/assets/anime_scenes/ramen_bar_anime.jpg"
            alt="Japanese anime ramen bar with glowing orange lanterns and teal neon"
            data-parallax="22"
            className="pointer-events-none absolute inset-0 h-[110%] w-full object-cover object-center"
          />

          {/* Top & bottom watercolour blends */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-32"
            style={{
              background: 'linear-gradient(180deg, #162038 0%, transparent 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
            style={{
              background: 'linear-gradient(0deg, #0E2630 0%, transparent 100%)',
            }}
          />

          {/* Calm darkened wash band on the left/center for text readability */}
          <div data-depth-card className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div
              data-reveal
              className="liquid-glass-panel max-w-3xl rounded-2xl p-6 sm:p-10"
              style={{
                background: isDark
                  ? 'linear-gradient(135deg, rgba(7,8,18,0.88) 0%, rgba(28,16,54,0.82) 100%)'
                  : 'linear-gradient(135deg, rgba(14,38,48,0.90) 0%, rgba(22,32,56,0.84) 100%)',
              }}
            >
              {/* Sponsors */}
              <div>
                <p className="font-jp-brush text-base tracking-[0.18em] text-[#F4A933]">
                  PARTNERSHIP · 協賛
                </p>
                <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
                  <h2 className="font-serif-editorial text-4xl font-bold text-[#FAF4E8] sm:text-5xl">
                    Sponsors
                  </h2>
                  <button
                    type="button"
                    onClick={onOpenPartner}
                    className="btn-cream-solid"
                  >
                    Partner With Us
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-8 divide-y divide-[#FAF4E8]/15 border-y border-[#FAF4E8]/15">
                  {SPONSOR_TIERS.map((tier) => (
                    <div
                      key={tier.tier}
                      className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <div className="shrink-0">
                        <h3 className="font-serif-editorial text-lg font-semibold text-[#F4A933]">
                          {tier.tier}
                        </h3>
                        <p className="font-sans-clean text-xs tracking-[0.12em] text-[#FAF4E8]/60 uppercase">
                          {tier.slots}
                        </p>
                      </div>
                      <p className="font-sans-clean text-sm text-[#FAF4E8]/82 sm:text-right">
                        {tier.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div id="faq" data-reveal className="mt-16 border-t border-[#FAF4E8]/20 pt-12">
                <p className="font-jp-brush text-base tracking-[0.18em] text-[#D96B27]">
                  QUESTIONS · 質問
                </p>
                <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[#FAF4E8] sm:text-4xl">
                  FAQ
                </h2>

                <div className="mt-8 divide-y divide-[#FAF4E8]/15 border-y border-[#FAF4E8]/15">
                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.id}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="flex w-full items-center justify-between gap-4 py-4 text-left cursor-pointer"
                        >
                          <span className="font-serif-editorial text-base font-semibold text-[#FAF4E8] sm:text-lg">
                            {item.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#F4A933] transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <p className="font-sans-clean pb-4 text-sm leading-relaxed text-[#FAF4E8]/82">
                            {item.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            6. ORGANIZERS, JURY (COMING SOON) & REGISTRATION (COMING SOON)
        ================================================================ */}
        <section
          id="organizers"
          className={`relative overflow-hidden py-24 text-[#FAF4E8] transition-colors duration-500 sm:py-28 ${
            isDark ? 'bg-[#070812]' : 'bg-[#0E2630]'
          }`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 75% 30%, rgba(217,107,39,0.2) 0%, transparent 55%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div
              data-stagger-group
              className="grid gap-6 border-t border-[#FAF4E8]/15 pt-12 md:grid-cols-3"
            >
              {/* Organizers */}
              <div data-stagger-item className="liquid-glass-panel rounded-2xl p-6">
                <p className="font-jp-brush text-sm tracking-[0.18em] text-[#F4A933]">
                  HOST · 主催
                </p>
                <h2 className="font-serif-editorial mt-2 text-3xl font-bold">Organizers</h2>
                <div className="mt-5">
                  <GatLogo />
                </div>
                <p className="font-sans-clean mt-4 text-sm leading-relaxed text-[#FAF4E8]/80">
                  Global Academy of Technology, Bengaluru.
                </p>
                <a
                  href="mailto:genesis@gat.ac.in"
                  className="font-sans-clean mt-2 inline-block text-sm font-medium text-[#F4A933] hover:underline"
                >
                  genesis@gat.ac.in
                </a>
              </div>

              {/* Jury */}
              <div id="jury" data-stagger-item className="liquid-glass-panel rounded-2xl p-6">
                <p className="font-jp-brush text-sm tracking-[0.18em] text-[#D96B27]">
                  PANEL · 審査員
                </p>
                <h2 className="font-serif-editorial mt-2 text-3xl font-bold">Jury</h2>
                <p className="font-numeral mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F4A933]">
                  COMING SOON
                </p>
                <p className="font-sans-clean mt-3 text-sm leading-relaxed text-[#FAF4E8]/78">
                  Industry engineers and academic evaluators will be announced prior to the event.
                </p>
              </div>

              {/* Registration */}
              <div id="registration" data-stagger-item className="liquid-glass-panel rounded-2xl p-6">
                <p className="font-jp-brush text-sm tracking-[0.18em] text-[#D63628]">
                  ENTRY · 登録
                </p>
                <h2 className="font-serif-editorial mt-2 text-3xl font-bold">Registration</h2>
                <p className="font-numeral mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F4A933]">
                  COMING SOON
                </p>
                <p className="font-sans-clean mt-3 text-sm leading-relaxed text-[#FAF4E8]/78">
                  Team registration and QR check-in portals will open shortly.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer
        className={`border-t border-[#FAF4E8]/15 py-8 text-center transition-colors duration-500 ${
          isDark ? 'bg-[#070812]' : 'bg-[#0E2630]'
        }`}
      >
        <p className="font-sans-clean text-xs tracking-[0.16em] text-[#FAF4E8]/65 uppercase">
          GENESIS 1.0 · Global Academy of Technology
        </p>
      </footer>
    </div>
  );
}
