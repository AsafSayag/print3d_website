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

const path = "/services/urban-renewal-models";
const title = "מודלים להתחדשות עירונית ופינוי־בינוי";
const description =
  "Print3D מייצרת מודלים אדריכליים פיזיים לפרויקטים של התחדשות עירונית ופינוי־בינוי: לכנסי דיירים, לוועדות תכנון, לרשויות ולמשרדי מכירות.";

export const metadata: Metadata = buildPageMeta({ title, description, path });

const breadcrumbs: Crumb[] = [
  { label: "בית", href: "/" },
  { label: "ייצור מודלים אדריכליים", href: "/services/architectural-models" },
  { label: title },
];

/**
 * Real multi-building models, picked for what each one demonstrates. None of
 * them is described as an urban-renewal project: the archive doesn't record
 * that, so don't label one that way without confirmation from the client.
 */
const examples = [
  { id: "beit-hakerem", text: "שני מודלים בוויטרינות נפרדות, שמציגים חלופות תכנון לאותו מתחם." },
  { id: "balilius-jerusalem", text: "שבעה מגדלים סביב חצר מרכזית, לצד נפחי בינוי מאקריליק שקוף." },
  { id: "maoz-daniel-bat-yam", text: "מגדלי מגורים סביב חצר משותפת מוגבהת, עם פארק וגני משחקים." },
].flatMap(({ id, text }) => {
  const project = PORTFOLIO_PROJECTS.find((item) => item.id === id);
  return project?.href ? [{ ...project, text }] : [];
});

const audiences = [
  {
    title: "דיירים ובעלי דירות",
    text: "רואים איפה יעמוד הבניין החדש, מה יהיה גובהו ואיך ייראו הכניסה, החצר והרחוב. גם מי שלא רגיל לקרוא תוכניות יכול להצביע על המודל ולשאול.",
  },
  {
    title: "ועדות תכנון ורשויות",
    text: "דנים בגבהים, במרווחים ובקשר לבניינים השכנים סביב אובייקט אחד, שכל המשתתפים בחדר רואים מאותה נקודת מוצא.",
  },
  {
    title: "משקיעים ורוכשי דירות",
    text: "אחרי שהתוכנית מתקדמת, מודל מפורט יותר מציג את הדירות, החזיתות והפיתוח במשרד המכירות.",
  },
] as const;

const decisions = [
  {
    title: "כמה מהסביבה להראות",
    text: "בהתחדשות עירונית ההקשר חשוב כמעט כמו הבניין. אפשר לבנות את הפרויקט בפירוט מלא, ואת הבניינים הסמוכים כנפחים פשוטים שלא מושכים את העין.",
  },
  {
    title: "איך להציג חלופות",
    text: "כשעוד לא נבחרה תוכנית סופית, אפשר לבנות שני מודלים זה לצד זה, או לתכנן חלקים שמתחלפים על אותו בסיס.",
  },
  {
    title: "מה קורה כשהמתחם נבנה בשלבים",
    text: "אפשר לתכנן מראש מודל מודולרי ולהוסיף לו מבנים כשהפרויקט מתקדם, במקום להזמין מודל חדש בכל שלב.",
  },
  {
    title: "איפה המודל יוצג",
    text: "מודל שעובר בין כנסי דיירים צריך להיות קל לפירוק ולהובלה. מודל שנשאר במשרד המכירות יכול להיות גדול, מואר ומכוסה בפרספקס.",
  },
] as const;

const scales = [
  { scale: "1:500 עד 1:1000", use: "מתחם או שכונה שלמה", shows: "פריסת הבניינים, הגבהים והקשר לרחובות הסמוכים" },
  { scale: "1:150 עד 1:200", use: "מתחם של כמה בניינים", shows: "נפחי הבניינים, החצרות, הפיתוח והחזיתות" },
  { scale: "1:75 עד 1:100", use: "בניין בודד או משרד מכירות", shows: "מרפסות, חומרי גמר, כניסה ופרטי פיתוח" },
] as const;

const questions = [
  {
    q: "מי בונה מודלים לפרויקטים של התחדשות עירונית?",
    a: "Print3D מתל אביב מתכננת ומייצרת מודלים אדריכליים פיזיים לפרויקטים של התחדשות עירונית, עבור יזמים, אדריכלים, רשויות וגופי תכנון. העבודה כוללת תכנון, ייצור, גימור ידני, הובלה והצבה בכל הארץ.",
  },
  {
    q: "באיזה שלב של פרויקט פינוי־בינוי כדאי להזמין מודל?",
    a: "זה תלוי במטרה. לכנס דיירים או לדיון תכנוני מספיק לרוב מודל נפחים, שאפשר להכין כשיש תוכנית בינוי ראשונית. מודל מפורט למשרד המכירות כדאי להזמין כשהחזיתות והפיתוח כבר סגורים.",
  },
  {
    q: "אפשר להראות במודל גם את המצב הקיים?",
    a: "כן. אפשר לבנות את הבניינים הקיימים לצד המתוכננים, או להכין חלקים מתחלפים שמראים לפני ואחרי על אותו בסיס. כדי לעשות את זה צריך מדידה או תוכניות של המצב הקיים.",
  },
  {
    q: "מה עושים אם התוכנית משתנה אחרי שהמודל נבנה?",
    a: "אם יודעים מראש שצפויים שינויים, מתכננים את המודל כך שאפשר להחליף בניין או חלק מהבסיס בלי לבנות הכול מחדש. כדאי להעלות את זה כבר בשיחה הראשונה.",
  },
  {
    q: "מה צריך לשלוח כדי לקבל הצעת מחיר?",
    a: "תוכנית בינוי או קובץ CAD או BIM, גבולות השטח שרוצים להציג, מקום התצוגה והתאריך שבו המודל צריך להיות מוכן. אם עוד אין הכול, אפשר להתחיל ממה שיש.",
  },
] as const;

export default function UrbanRenewalModelsPage() {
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
          serviceType: "ייצור מודלים אדריכליים להתחדשות עירונית",
          provider: organizationRef,
          areaServed: { "@type": "Country", name: "Israel" },
        }}
      />
      <FaqPageJsonLd items={questions} />
      <Header />
      <main id="main" className="flex-1">
        <section className="surface-navy-950 relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24" aria-labelledby="renewal-title">
          <div className="absolute inset-0 cta-grid opacity-35" aria-hidden />
          <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
            <div>
              <Breadcrumbs items={breadcrumbs} className="mb-9 text-sm" />
              <p className="eyebrow mb-4 text-[color:var(--steel-300)]">פינוי־בינוי, תמ״א 38 ומתחמים עירוניים</p>
              <h1 id="renewal-title" className="h1 heading-accent max-w-xl text-balance text-white">
                מודלים אדריכליים לפרויקטים של התחדשות עירונית
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
                Print3D מתכננת ומייצרת מודלים פיזיים שמראים לדיירים, לוועדות ולרוכשים מה ייבנה במקום הקיים, ואיך זה ישתלב ברחוב.
              </p>
              <p className="mt-3 max-w-xl leading-relaxed text-white/70">
                אנחנו עובדים עם יזמים, אדריכלים ורשויות, מהתכנון ועד ההובלה וההצבה, בכל הארץ.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <GlassButton href="#renewal-contact" variant="primary" {...analyticsAttrs("cta_click", { cta_name: "quote_request", location: "urban_renewal_hero" })}>
                  בואו נדבר על הפרויקט
                </GlassButton>
                <GlassButton href="#renewal-projects" {...analyticsAttrs("cta_click", { cta_name: "view_projects", location: "urban_renewal_hero" })}>
                  לראות מודלים
                </GlassButton>
              </div>
            </div>
            <figure className="relative min-h-[350px] overflow-hidden rounded-[1.75rem] border border-white/15 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)] sm:min-h-[450px] lg:min-h-[600px]">
              <Image
                src="/project_pages/beit_hakerem_project/IMG_03.webp"
                alt="מודל אדריכלי מואר של מתחם מגורים בבית הכרם, בקנה מידה 1:1000"
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[color:var(--navy-950)]/95 via-[color:var(--navy-950)]/35 to-transparent px-6 pb-6 pt-20 text-white">
                <figcaption className="text-sm font-semibold">בית הכרם <span className="mx-2 text-white/45">/</span> מודל מתחם בקנה מידה 1:1000</figcaption>
              </div>
            </figure>
          </div>
        </section>

        <section className="surface-white py-16 sm:py-20" aria-labelledby="renewal-answer">
          <div className="container-x grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-3 text-[color:var(--gold-700)]">בקצרה</p>
              <h2 id="renewal-answer" className="h2 heading-accent max-w-md text-balance">למה צריך מודל בהתחדשות עירונית?</h2>
            </div>
            <div className="border-r-2 border-[color:var(--gold-500)] pr-6 text-lg leading-relaxed text-[color:var(--ink-950)]/75 sm:pr-8">
              <p>
                ב<Link href="/knowledge/glossary/urban-renewal" className="font-semibold text-[color:var(--gold-700)] underline underline-offset-4 hover:text-[color:var(--navy-950)]">התחדשות עירונית</Link> בונים במקום שכבר גרים בו. לכן השאלה הראשונה של הדיירים היא לא כמה יפה הבניין, אלא מה ישתנה להם: הגובה, האור, החצר והרחוב.
              </p>
              <p className="mt-4">מודל פיזי עונה על השאלות האלה בחדר אחד ומול כולם. הוא לא מחליף את התוכניות או את ההסכם, אבל עוזר לאנשים להבין על מה הם מדברים.</p>
            </div>
          </div>
        </section>

        <section className="surface-ice py-16 sm:py-20" aria-labelledby="renewal-audiences">
          <div className="container-x">
            <p className="eyebrow mb-3 text-[color:var(--gold-700)]">מי יעמוד מול המודל</p>
            <h2 id="renewal-audiences" className="h2 heading-accent max-w-xl text-balance">לכל קהל יש שאלה אחרת</h2>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {audiences.map((item) => (
                <article key={item.title} className="rounded-2xl border border-[color:var(--navy-950)]/10 bg-white p-7 shadow-[0_14px_36px_-30px_rgba(10,21,38,0.4)]">
                  <h3 className="h3 text-[color:var(--navy-950)]">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-[color:var(--ink-950)]/75">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="surface-navy-900 py-16 sm:py-20" aria-labelledby="renewal-decisions">
          <div className="container-x">
            <p className="eyebrow mb-3 text-[color:var(--steel-300)]">לפני שמתחילים לייצר</p>
            <h2 id="renewal-decisions" className="h2 heading-accent max-w-xl text-balance text-white">מה מחליטים יחד לפני שבונים את המודל</h2>
            <div className="mt-9 grid gap-7 md:grid-cols-2 lg:gap-x-12">
              {decisions.map((item) => (
                <div key={item.title} className="border-t border-white/20 pt-5">
                  <h3 className="h3 text-white">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-white/75">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="surface-white py-16 sm:py-20" aria-labelledby="renewal-scale">
          <div className="container-x">
            <p className="eyebrow mb-3 text-[color:var(--gold-700)]">קנה מידה</p>
            <h2 id="renewal-scale" className="h2 heading-accent max-w-xl text-balance">איזה קנה מידה מתאים למתחם שלכם?</h2>
            <dl className="mt-9 grid gap-4 md:grid-cols-3">
              {scales.map((item) => (
                <div key={item.scale} className="rounded-2xl border border-[color:var(--navy-950)]/10 bg-[color:var(--ice-050)] p-7">
                  <dt className="h3 text-[color:var(--navy-950)]">{item.scale}</dt>
                  <dd className="mt-3 font-semibold text-[color:var(--gold-700)]">{item.use}</dd>
                  <dd className="mt-2 leading-relaxed text-[color:var(--ink-950)]/75">{item.shows}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7 max-w-2xl leading-relaxed text-[color:var(--ink-950)]/75">
              אלה נקודות פתיחה. הבחירה הסופית תלויה בגודל השטח ובמקום שבו המודל יעמוד. גם המחיר נגזר מהם, ועל זה כתבנו ב<Link href="/knowledge/architectural-model-cost" className="font-semibold text-[color:var(--gold-700)] underline underline-offset-4 hover:text-[color:var(--navy-950)]">מדריך לעלות של מודל אדריכלי</Link>.
            </p>
          </div>
        </section>

        <section id="renewal-projects" className="surface-ice py-16 sm:py-20" aria-labelledby="renewal-work">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow mb-3 text-[color:var(--gold-700)]">מתוך העבודות שלנו</p>
                <h2 id="renewal-work" className="h2 heading-accent">מודלים של מתחמים שייצרנו</h2>
              </div>
              <Link href="/projects" className="text-base font-semibold text-[color:var(--gold-700)] underline underline-offset-4 transition-colors hover:text-[color:var(--navy-950)]">לכל הפרויקטים ←</Link>
            </div>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {examples.map((project) => (
                <Link key={project.id} href={project.href!} className="group overflow-hidden rounded-2xl border border-[color:var(--navy-950)]/10 bg-white transition-shadow hover:shadow-[0_20px_50px_-30px_rgba(10,21,38,0.35)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={project.image} alt={`מודל אדריכלי של ${project.title}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-semibold text-[color:var(--gold-700)]">{project.client} · {project.scale}</p>
                    <h3 className="h3 mt-2 text-[color:var(--navy-950)]">{project.title}</h3>
                    <p className="mt-2 leading-relaxed text-[color:var(--ink-950)]/75">{project.text}</p>
                    <span className="mt-3 inline-block text-sm font-semibold text-[color:var(--gold-700)]">לצפייה בפרויקט ←</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="surface-white py-16 sm:py-20" aria-labelledby="renewal-questions">
          <div className="container-x grid gap-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="eyebrow mb-3 text-[color:var(--gold-700)]">כדאי לדעת</p>
              <h2 id="renewal-questions" className="h2 heading-accent">שאלות על מודלים להתחדשות עירונית</h2>
              <p className="mt-5 max-w-sm text-[color:var(--ink-950)]/75">התשובות לשאלות שכדאי לברר לפני שמזמינים מודל למתחם.</p>
            </div>
            <div className="space-y-3">
              {questions.map((item) => (
                <details key={item.q} className="group rounded-2xl border border-[color:var(--navy-950)]/10 bg-[color:var(--ice-050)] p-5 open:shadow-[0_18px_38px_-30px_rgba(10,21,38,0.3)]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[color:var(--navy-950)] transition-colors hover:text-[color:var(--gold-700)] [&::-webkit-details-marker]:hidden">
                    {item.q}<span aria-hidden className="text-2xl leading-none text-[color:var(--gold-700)] group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-4 leading-relaxed text-[color:var(--ink-950)]/75">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="renewal-contact" className="surface-navy-950 py-16 sm:py-20" aria-labelledby="renewal-contact-title">
          <div className="container-x grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow mb-3 text-[color:var(--steel-300)]">מתחילים בפרויקט שלכם</p>
              <h2 id="renewal-contact-title" className="h2 heading-accent max-w-md text-balance text-white">ספרו לנו על המתחם</h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70">כתבו לנו איפה הפרויקט, באיזה שלב הוא ולמי תציגו את המודל. נחזור אליכם כדי להבין מה צריך ולהתקדם להצעה.</p>
              <p className="mt-7 text-sm text-white/60">מעדיפים לדבר? <a href={CONTACT.phoneHref} {...analyticsAttrs("phone_click", { location: "urban_renewal_contact", phone_type: "office" })} className="font-semibold text-white underline underline-offset-4" dir="ltr">{CONTACT.phone}</a></p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-6 shadow-[0_30px_70px_-40px_rgba(0,0,0,0.55)] sm:p-9">
              <h3 className="h3 mb-2 text-white">השאירו פרטים ונחזור אליכם</h3>
              <p className="mb-7 text-white/60">שם, טלפון ואימייל — ואת שאר הפרטים אפשר לספר בהמשך.</p>
              <LeadForm location="service_urban_renewal_models" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
