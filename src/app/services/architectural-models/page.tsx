import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLdScript, FaqPageJsonLd } from "@/components/JsonLd";
import { Breadcrumbs, type Crumb } from "@/components/legal/Breadcrumbs";
import { LegalJsonLd } from "@/components/legal/LegalJsonLd";
import { GlassButton } from "@/components/ui/GlassButton";
import { LeadForm } from "@/components/ui/LeadForm";
import { analyticsAttrs } from "@/lib/analytics";
import { CONTACT } from "@/lib/constants";
import { buildPageMeta } from "@/lib/pageMeta";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolioContent";
import { absoluteUrl, organizationRef } from "@/lib/schema";

const path = "/services/architectural-models";
const title = "בניית מודלים אדריכליים ליזמים ולאדריכלים";
const description =
  "בניית מודלים אדריכליים ליזמים, לאדריכלים ולמשרדי מכירות: תכנון, ייצור בהדפסת תלת־ממד, גימור ידני, תאורה, הובלה והצבה. תהליך, קני מידה ופרויקטים.";

export const metadata: Metadata = buildPageMeta({ title, description, path });

const breadcrumbs: Crumb[] = [
  { label: "בית", href: "/" },
  { label: title },
];

const projectIds = ["gindi-colors", "avisror-sde-dov", "levinstein", "beit-hakerem", "dafna-tidhar"];
const projects = projectIds.flatMap((id) => {
  const project = PORTFOLIO_PROJECTS.find((item) => item.id === id);
  return project?.href ? [project] : [];
});

const includes = [
  { title: "תכנון", text: "עוברים על התוכניות והקבצים, מגדירים מה חשוב להמחיש, בוחרים קנה מידה ומכינים את הקבצים לייצור." },
  { title: "ייצור", text: "מבנים, חזיתות ופרטים קטנים מיוצרים בהדפסת תלת־ממד. בסיסים, טופוגרפיה וחלקים גדולים מיוצרים ב־CNC ובחיתוך לייזר." },
  { title: "גימור", text: "הרכבה, שיוף וצביעה בעבודת יד, התקנת חלונות ושילוב צמחייה, דמויות וכלי רכב." },
  { title: "תאורה", text: "לפי הצורך משלבים תאורת LED בדירות ובחללים הציבוריים, לצד תאורת סביבה ורחוב." },
  { title: "הובלה והצבה", text: "אריזה, הובלה והצבה של המודל בכל נקודה בארץ, עם מעמד תצוגה וכיסוי פרספקס במידת הצורך." },
] as const;

const useCases = [
  {
    title: "מודלים למשרדי מכירות",
    image: "/projects/gindi-bait-bapark.jpg",
    alt: "מודל שיווקי למשרד מכירות, גינדי החזקות, בית בפארק",
    text: "הצגה מוחשית של המבנים, הפיתוח והסביבה כדי שרוכשים יוכלו להבין את הפרויקט במבט אחד.",
  },
  {
    title: "מודלים למשקיעים",
    image: "/projects/avisror-sde-dov.jpg",
    alt: "מודל מגדל להצגה בפני משקיעים, אביסרור שדה דב",
    text: "מודל שהופך תוכנית מורכבת לפרויקט שקל להציג ולהבין בפגישה עם שותפים, משקיעים וגופים מממנים.",
  },
  {
    title: "מודלים לוועדות תכנון",
    image: "/projects/preshkovsky-tabaa.jpg",
    alt: "מודל תב״ע עירוני, פרשקובסקי",
    text: "המחשת תוכניות, מתחמים ומבני ציבור לצד ההקשר שלהם לסביבה העירונית, עם דגש על דיוק נפחי וקנה מידה.",
  },
  {
    title: "מודלים לתחרויות ולתערוכות",
    image: "/projects/neve-gan.webp",
    alt: "מודל תצוגה של מגדל מגורים מואר, נווה גן",
    text: "מודל תצוגה שמציג מבנה או רעיון אדריכלי בהגשה לתחרות, בתערוכה, בכנס או בלובי של החברה.",
  },
] as const;

const timelines = [
  { label: "מודל קטן ופשוט", value: "ימים ספורים" },
  { label: "מודל בינוני", value: "מספר שבועות" },
  { label: "מתחם גדול ומורכב", value: "מספר שבועות ויותר" },
] as const;

const steps = [
  { title: "מבינים את הפרויקט", text: "מגדירים את מטרת המודל, קהל היעד, מקום התצוגה ורמת הפירוט הרצויה." },
  { title: "מתכננים את המודל", text: "עוברים על התוכניות והקבצים, בוחרים קנה מידה ומתאימים את שיטת הייצור." },
  { title: "מייצרים ומסיימים", text: "משלבים ייצור מדויק, הרכבה וגימור ידני, עד למסירה ולהצבה של המודל." },
] as const;

const questions = [
  {
    q: "אילו חומרים צריך לשלוח כדי להתחיל?",
    a: "אפשר להתחיל עם תוכניות אדריכליות, קובצי CAD או מודל BIM, בהתאם למה שכבר קיים בפרויקט. בשיחה ראשונית נבדוק יחד מה חסר לפני הכנת הצעה.",
  },
  {
    q: "איך בוחרים קנה מידה למודל?",
    a: "קנה המידה נקבע לפי גודל הפרויקט, המקום שבו המודל יוצג ורמת הפירוט שחשובה לכם. מודל של מגדל יחיד ומודל של שכונה שלמה דורשים בחירה שונה.",
  },
  {
    q: "כמה זמן לוקחת בניית מודל אדריכלי?",
    a: "משך הייצור תלוי בהיקף הפרויקט, במורכבות המודל ובמוכנות הקבצים. מודלים קטנים ופשוטים יכולים להיות מוכנים בתוך ימים ספורים, מודלים בינוניים דורשים בדרך כלל מספר שבועות, ומתחמים גדולים ומורכבים יכולים להימשך יותר. אחרי שנראה את החומרים והדרישות נוכל לתת הערכת זמן לפרויקט הספציפי.",
  },
  {
    q: "ממה מושפע המחיר של מודל אדריכלי?",
    a: "מגודל הפרויקט, מקנה המידה, מרמת הפירוט, מסוגי החומרים והטכנולוגיות, ומתוספות כמו תאורה, מעמד תצוגה וחלקים נשלפים. לכן אין מחיר אחיד, וכל הצעה נבנית לפי הפרויקט.",
  },
  {
    q: "האם כל המודל מיוצר בהדפסת תלת מימד?",
    a: "לא. הדפסת מודלים בתלת מימד מתאימה למבנים, לחזיתות ולפרטים קטנים, אבל ברוב המודלים משלבים אותה עם CNC, חיתוך לייזר וגימור ידני, כדי שכל חלק ייוצר בשיטה שמתאימה לו.",
  },
  {
    q: "אפשר לשלב תאורה במודל?",
    a: "כן. אנחנו משלבים תאורת LED פנימית בדירות ובחללים הציבוריים, וגם תאורת סביבה ורחוב. את התאורה מתכננים מראש, יחד עם שאר פרטי המודל.",
  },
  {
    q: "האם אתם מובילים ומציבים את המודל?",
    a: "כן. השירות כולל אריזה, הובלה והצבה עד משרד המכירות בכל נקודה בארץ, לצד מעמד תצוגה וכיסוי פרספקס במידת הצורך.",
  },
  {
    q: "מה קורה אם התכנון משתנה במהלך הייצור?",
    a: "אנחנו עובדים בשלבים עם נקודות אישור מוגדרות. שינויים קלים לפני שלב הייצור בפועל מתבצעים ללא עלות נוספת. שינוי מהותי אחרי שהחלה ההרכבה מתומחר בנפרד ובתיאום מראש.",
  },
] as const;

export default function ArchitecturalModelsPage() {
  return (
    <>
      <LegalJsonLd title={title} description={description} path={path} breadcrumbs={breadcrumbs} />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${absoluteUrl(path)}#service`,
          name: title,
          description,
          url: absoluteUrl(path),
          serviceType: "תכנון וייצור מודלים אדריכליים פיזיים",
          provider: organizationRef,
          areaServed: { "@type": "Country", name: "Israel" },
        }}
      />
      <FaqPageJsonLd items={questions} />
      <Header />
      <main id="main" className="flex-1">
        <section className="surface-navy-950 relative isolate flex min-h-[620px] items-end overflow-hidden pt-32 pb-14 sm:min-h-[88svh] sm:items-center sm:pt-36 sm:pb-24" aria-labelledby="service-title">
          <Image
            src="/project_pages/gindi_colors_project/IMG_06.webp"
            alt="מודל אדריכלי מואר של פרויקט גינדי קולורס במשרד המכירות"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="100vw"
            className="-z-20 object-cover object-[30%_center]"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[color:var(--navy-950)] via-[color:var(--navy-950)]/80 to-[color:var(--navy-950)]/45 sm:bg-gradient-to-l sm:from-[color:var(--navy-950)] sm:via-[color:var(--navy-950)]/90 sm:via-45% sm:to-[color:var(--navy-950)]/5" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-[color:var(--navy-950)] to-transparent" />
          <div className="container-x relative">
            <div className="max-w-2xl">
              <Breadcrumbs items={breadcrumbs} className="mb-8 text-sm" />
              <p className="eyebrow mb-5 text-[color:var(--steel-300)]">הדפסת תלת־ממד וגימור ידני</p>
              <h1 id="service-title" className="h1 heading-accent text-balance text-white">
                בניית מודלים אדריכליים לפרויקטי נדל״ן
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
                בניית מודלים אדריכליים פיזיים ליזמים, לאדריכלים ולמשרדי מכירות. כל מודל מותאם לפרויקט, למקום שבו יציגו אותו ולאנשים שצריכים להבין אותו.
              </p>
              <p className="mt-4 max-w-xl leading-relaxed text-white/65">
                אנחנו מלווים את המודל מהתוכניות ועד ההצבה: תכנון, ייצור בהדפסת תלת־ממד, גימור ידני, תאורה ופרטי סביבה. שלחו תוכניות או תיאור קצר, ונחזור עם הצעת מחיר ולוח זמנים תוך יום עסקים.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <GlassButton href="#service-contact" variant="primary" {...analyticsAttrs("cta_click", { cta_name: "quote_request", location: "service_hero" })}>
                  בואו נדבר על המודל שלכם
                </GlassButton>
                <GlassButton href="#service-projects" {...analyticsAttrs("cta_click", { cta_name: "view_projects", location: "service_hero" })}>
                  לראות פרויקטים
                </GlassButton>
              </div>
            </div>
            <p className="absolute bottom-0 left-[var(--gutter)] hidden rounded-full border border-white/15 bg-black/30 px-4 py-2 text-sm font-semibold text-white/85 backdrop-blur lg:block">
              גינדי קולורס <span className="mx-2 text-white/40">/</span> מודל בקנה מידה <span dir="ltr">1:125</span>
            </p>
          </div>
        </section>

        <section className="surface-white py-20 sm:py-28" aria-labelledby="service-answer">
          <div className="container-x">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow mb-3 text-[color:var(--gold-700)]">בקצרה</p>
              <h2 id="service-answer" className="h2 heading-accent heading-accent--center text-balance">מה כולל ייצור מודל אדריכלי?</h2>
              <p className="mt-7 text-lg leading-relaxed text-[color:var(--ink-950)]/70">
                מודל אדריכלי, או דגם אדריכלי כפי שרבים קוראים לו, הוא ייצוג פיזי בקנה מידה של מבנה, מתחם או תוכנית. בניית מודל אדריכלי כוללת חמישה חלקים, וכולם נעשים אצלנו תחת אחריות אחת.
              </p>
            </div>
            <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
              {includes.map((item) => (
                <li key={item.title} className="border-t border-[color:var(--navy-950)]/12 pt-6">
                  <span aria-hidden className="mb-5 block h-0.5 w-8 rounded-full bg-[color:var(--gold-500)]" />
                  <h3 className="font-display text-xl font-bold text-[color:var(--navy-950)]">{item.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-[color:var(--ink-950)]/65">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="surface-ice py-20 sm:py-28" aria-labelledby="service-uses">
          <div className="container-x">
            <p className="eyebrow mb-3 text-[color:var(--gold-700)]">לכל פרויקט יש מטרה אחרת</p>
            <h2 id="service-uses" className="h2 heading-accent max-w-xl text-balance">סוגי מודלים לפי השימוש</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {useCases.map((item) => (
                <article key={item.title} className="group relative isolate flex min-h-[300px] flex-col justify-end overflow-hidden rounded-3xl p-7 shadow-[0_24px_60px_-36px_rgba(10,21,38,0.55)] sm:min-h-[340px] sm:p-9">
                  <Image src={item.image} alt={item.alt} fill sizes="(max-width: 640px) 100vw, 50vw" className="-z-20 object-cover transition-transform duration-[1100ms] ease-[var(--ease-brand)] group-hover:scale-[1.05]" />
                  <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[color:var(--navy-950)] via-[color:var(--navy-950)]/70 to-[color:var(--navy-950)]/10" />
                  <h3 className="font-display text-2xl font-bold text-white">{item.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-white/80">{item.text}</p>
                </article>
              ))}
            </div>
            <p className="mt-9 text-[color:var(--ink-950)]/75">
              עובדים על פינוי־בינוי או על מתחם עירוני? <Link href="/services/urban-renewal-models" className="font-semibold text-[color:var(--gold-700)] underline underline-offset-4 hover:text-[color:var(--navy-950)]">כך בונים מודלים להתחדשות עירונית</Link>.
            </p>
          </div>
        </section>

        <section id="service-projects" className="surface-white py-20 sm:py-28" aria-labelledby="service-work">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-3 text-[color:var(--gold-700)]">מהסטודיו אל העולם האמיתי</p>
                <h2 id="service-work" className="h2 heading-accent">מודלים שייצרנו</h2>
              </div>
              <Link href="/projects" className="text-base font-semibold text-[color:var(--gold-700)] underline underline-offset-4 transition-colors hover:text-[color:var(--navy-950)]">לכל הפרויקטים ←</Link>
            </div>
            <ul className="mt-10 grid gap-5 md:grid-cols-3">
              {projects.map((project, index) => (
                <li key={project.id} className={index === 0 ? "md:col-span-2" : ""}>
                  <Link href={project.href!} className="portfolio-card group relative block h-full min-h-[260px] overflow-hidden rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold-500)] md:min-h-[320px]">
                    <Image src={project.image} alt={`מודל אדריכלי לפרויקט ${project.title}`} fill sizes={index === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"} className="object-cover transition-transform duration-[1100ms] ease-[var(--ease-brand)] group-hover:scale-[1.06]" />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[color:var(--navy-950)]/90 via-[color:var(--navy-950)]/20 to-transparent" />
                    <span className="absolute inset-x-0 bottom-0 block p-6 sm:p-7">
                      <span className="block text-sm font-semibold text-[color:var(--steel-300)]">{project.client} · <span dir="ltr">{project.scale}</span></span>
                      <span className={`mt-1.5 block font-display font-bold text-white ${index === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{project.title}</span>
                      <span className="mt-3 inline-block text-sm font-semibold text-white/75 transition-colors group-hover:text-white">לצפייה בפרויקט ←</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="surface-navy-900 py-20 sm:py-28" aria-labelledby="service-process">
          <div className="container-x">
            <p className="eyebrow mb-3 text-[color:var(--steel-300)]">מהרעיון עד ההצבה</p>
            <h2 id="service-process" className="h2 heading-accent max-w-xl text-balance text-white">תהליך הייצור ולוחות הזמנים</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {steps.map((step) => (
                <div key={step.title} className="border-t border-white/20 pt-6">
                  <span aria-hidden className="mb-5 block h-0.5 w-8 rounded-full bg-[color:var(--gold-400)]" />
                  <h3 className="h3 text-white">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/65">{step.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-14 rounded-3xl border border-white/12 bg-white/[0.04] p-7 sm:p-10">
              <h3 className="h3 text-white">כמה זמן זה לוקח?</h3>
              <dl className="mt-7 grid gap-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-x-reverse sm:divide-white/12">
                {timelines.map((item) => (
                  <div key={item.label} className="sm:px-7 sm:first:pr-0 sm:last:pl-0">
                    <dt className="text-sm text-white/60">{item.label}</dt>
                    <dd className="mt-2 font-display text-2xl font-bold text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-7 max-w-2xl text-sm leading-relaxed text-white/60">
                משך הייצור נקבע לפי היקף העבודה ורמת הפירוט. לוח זמנים לפרויקט שלכם תקבלו יחד עם הצעת המחיר.
              </p>
            </div>
            <p className="mt-6 text-sm text-white/65">
              רוצים להכיר את התהליך לעומק? <Link href="/knowledge/architectural-model-production-process" className="font-semibold text-white underline underline-offset-4 hover:text-[color:var(--steel-300)]">קראו את המדריך המלא לייצור מודל אדריכלי</Link>.
            </p>
          </div>
        </section>

        <section className="surface-white py-20 sm:py-28" aria-labelledby="service-depth">
          <div className="container-x">
            <p className="eyebrow mb-3 text-[color:var(--gold-700)]">לפני שמבקשים הצעה</p>
            <h2 id="service-depth" className="h2 heading-accent max-w-xl text-balance">קנה מידה, חומרים ומחיר</h2>
            <div className="mt-10 grid gap-5 text-[color:var(--ink-950)]/70 lg:grid-cols-3">
              <div className="rounded-3xl bg-[color:var(--ice-050)] p-8 sm:p-9">
                <span aria-hidden className="mb-6 block h-0.5 w-8 rounded-full bg-[color:var(--gold-500)]" />
                <h3 className="h3 text-[color:var(--navy-950)]">איזה קנה מידה מתאים?</h3>
                <p className="mt-3 leading-relaxed">בפרויקטים המוצגים באתר יש מודלים בקני מידה כמו 1:75 ו־1:100 לבניינים, ו־1:200 עד 1:1000 למתחמים גדולים יותר. הבחירה תלויה בגודל השטח, במקום הפיזי לתצוגה ובפרטים שחשוב להראות. נבדוק יחד מה נשאר קריא גם מרחוק וגם מקרוב.</p>
              </div>
              <div className="rounded-3xl bg-[color:var(--ice-050)] p-8 sm:p-9">
                <span aria-hidden className="mb-6 block h-0.5 w-8 rounded-full bg-[color:var(--gold-500)]" />
                <h3 className="h3 text-[color:var(--navy-950)]">מאילו חומרים מייצרים את המודל?</h3>
                <p className="mt-3 leading-relaxed">הייצור משלב הדפסת מודלים בתלת מימד עם עבודת הרכבה וגימור ידנית. לפי אופי הפרויקט אפשר לשלב פרספקס, עץ, PVC, צבע, צמחייה ותאורה. שיטת הייצור והחומרים נקבעים אחרי בדיקת התוכניות והמקום שבו המודל יוצג. להרחבה: <Link href="/knowledge/architectural-model-materials" className="font-semibold text-[color:var(--gold-700)] underline underline-offset-4 hover:text-[color:var(--navy-950)]">מאילו חומרים מיוצרים מודלים אדריכליים</Link>.</p>
              </div>
              <div className="rounded-3xl bg-[color:var(--ice-050)] p-8 sm:p-9">
                <span aria-hidden className="mb-6 block h-0.5 w-8 rounded-full bg-[color:var(--gold-500)]" />
                <h3 className="h3 text-[color:var(--navy-950)]">מה משפיע על המחיר?</h3>
                <p className="mt-3 leading-relaxed">ההיקף הפיזי, קנה המידה, רמת הפירוט, מספר המבנים, מורכבות הסביבה, תאורה, מעמד תצוגה ומוכנות הקבצים משפיעים על ההצעה. אין מחיר אחיד לכל פרויקט. אחרי קבלת התוכניות, מועד ההצבה והדרישות נוכל להציע היקף עבודה ולוח זמנים שמתאימים למודל שלכם.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="surface-ice py-20 sm:py-28" aria-labelledby="service-questions">
          <div className="container-x grid gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="eyebrow mb-3 text-[color:var(--gold-700)]">כדאי לדעת</p>
              <h2 id="service-questions" className="h2 heading-accent">שאלות לפני שמתחילים</h2>
              <p className="mt-5 max-w-sm text-[color:var(--ink-950)]/65">לכל מודל יש דרישות משלו. הנה התשובות לשאלות הראשונות שעולות בדרך כלל.</p>
            </div>
            <div className="space-y-3">
              {questions.map((item) => (
                <details key={item.q} className="group rounded-2xl border border-[color:var(--navy-950)]/10 bg-white p-5 open:shadow-[0_18px_38px_-30px_rgba(10,21,38,0.3)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[color:var(--navy-950)] transition-colors hover:text-[color:var(--gold-700)] [&::-webkit-details-marker]:hidden">
                    {item.q}<span aria-hidden className="text-2xl leading-none text-[color:var(--gold-700)] group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-[color:var(--ink-950)]/65">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="service-contact" className="surface-navy-950 py-16 sm:py-20" aria-labelledby="service-contact-title">
          <div className="container-x grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow mb-3 text-[color:var(--steel-300)]">מתחילים בפרויקט שלכם</p>
              <h2 id="service-contact-title" className="h2 heading-accent max-w-md text-balance text-white">בואו נראה מה נכון לבנות</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">ספרו לנו בקצרה על הפרויקט ועל השימוש המתוכנן במודל. נחזור אליכם כדי להבין את הצורך ולהתקדם להצעה מתאימה.</p>
              <p className="mt-7 text-sm text-white/60">מעדיפים לדבר? <a href={CONTACT.phoneHref} {...analyticsAttrs("phone_click", { location: "service_contact", phone_type: "office" })} className="font-semibold text-white underline underline-offset-4" dir="ltr">{CONTACT.phone}</a></p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.55)] sm:p-9">
              <h3 className="h3 mb-2 text-white">השאירו פרטים ונחזור אליכם</h3>
              <p className="mb-7 text-white/60">שם, טלפון ואימייל — ואת שאר הפרטים אפשר לספר בהמשך.</p>
              <LeadForm location="service_architectural_models" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
