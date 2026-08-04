import { useTranslation } from 'react-i18next'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import {
  Trophy, Target, HeartHandshake, Sparkles, ArrowUpRight, Users,
  Timer, Globe, CalendarDays, Layers, Swords, Flame,
} from 'lucide-react'
import { publicService } from '@/services/herboquizService'
import { QUERY_KEYS } from '@/hooks/queryKeys'
import { Apercu } from '@/components/EditeurTexte'
import SiteNav from '@/components/SiteNav'
import SiteFooter from '@/components/SiteFooter'

const VALEURS = [
  {
    icon: Target,
    t: "Exigence",
    d: "Des questions sourcées, vérifiées et calibrées manche après manche. Rien n'est laissé au hasard.",
  },
  {
    icon: HeartHandshake,
    t: "Fair-play",
    d: "On joue pour apprendre autant que pour gagner. Le respect des adversaires prime sur le score.",
  },
  {
    icon: Sparkles,
    t: "Curiosité",
    d: "Chaque manche ouvre une porte : un fleuve, un tableau, une découverte. Le savoir comme terrain de jeu.",
  },
  {
    icon: Globe,
    t: "Communauté",
    d: "Un groupe ouvert, vivant, où l'on débriefe les réponses aussi longtemps qu'on les cherche.",
  },
]

const HISTOIRE = [
  {
    y: "2019",
    t: "Un groupe, une question du soir",
    d: "Quelques passionnés lancent une question quotidienne dans un groupe de discussion. L'habitude devient rituel.",
  },
  {
    y: "2022",
    t: "Les premières manches classées",
    d: "Le rituel se structure : scores cumulés, poules, temps de réponse. Le classement fait son apparition.",
  },
  {
    y: "2024",
    t: "La finale en direct",
    d: "Première finale sur scène, buzzer en main, devant le public de la communauté.",
  },
  {
    y: "2026",
    t: "HerboQuiz, l'édition ouverte",
    d: "Le tournoi s'ouvre à toutes les équipes, avec un règlement écrit et des récompenses.",
  },
]

const EQUIPE = [
  { n: "Le bureau des questions", r: "Rédaction & vérification", i: "BQ" },
  { n: "Les arbitres", r: "Chronométrage & litiges", i: "AR" },
  { n: "La régie", r: "Direct, scores et diffusion", i: "RG" },
]

export default function AProposPage() {
  const { t } = useTranslation()
  const { data, isLoading } = useQuery({
    queryKey: QUERY_KEYS.public,
    queryFn: publicService.tout,
    refetchInterval: 30000,
  })

  if (isLoading) {
    return (
      <div className="min-h-screen grid place-items-center">
        <p className="etiquette text-texte-faible anim-pulse">{t('commun.chargement')}</p>
      </div>
    )
  }

  // Gérer le cas où l'API ne répond pas
  if (!data) {
    return (
      <div className="min-h-screen grid place-items-center">
        <div className="text-center">
          <p className="text-xl font-bold text-danger mb-4">Erreur de connexion</p>
          <p className="text-texte-faible mb-4">Impossible de se connecter au serveur</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-neon text-fond rounded hover:opacity-90"
          >
            Réessayer
          </button>
        </div>
      </div>
    )
  }

  const r = data.reglages
  
  // Chiffres dynamiques à partir des données
  const CHIFFRES = [
    { k: r['tournoi.debut']?.split(' ')[0]?.split('/')[2] || "2026", v: "Année du tournoi" },
    { k: `+${data.nb_inscrits || 0}`, v: "Membres actifs" },
    { k: data.manches?.length || "0", v: "Manches programmées" },
    { k: "6", v: "Catégories par manche" },
  ]

  return (
    <div className="min-h-screen bg-fond">
      <SiteNav r={r} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-bord">
        <div className="pointer-events-none absolute inset-0 rule-grid opacity-40" />
        <div className="pointer-events-none absolute inset-0 glow-top" />
        <div className="relative mx-auto max-w-6xl px-5 py-24 sm:py-32">
          <h1 className="mt-6 max-w-[18ch] text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.92]">
            {r['apropos.accroche'] || (
              <>Une communauté de{" "}<span className="serif-italic font-normal text-ember">curieux</span> obstinés.</>
            )}
          </h1>
          <p className="mt-7 max-w-[56ch] text-lg text-texte-faible">
            {r['apropos.intro'] ? (
              <Apercu texte={r['apropos.intro']} />
            ) : (
              <>La TEAM DES HERBOGENISTES est née d'une question posée un soir dans un groupe. Sept ans plus tard, c'est un tournoi, un règlement, des arbitres — et toujours la même envie : savoir, vite et bien.</>
            )}
          </p>
        </div>
      </section>

      {/* Chiffres */}
      <section className="border-b border-bord">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-bord md:grid-cols-4">
          {CHIFFRES.map((c) => (
            <div key={c.k} className="bg-fond px-5 py-10">
              <div className="font-display text-4xl font-extrabold text-ember">{c.k}</div>
              <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-texte-faible">
                {c.v}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission */}
      <section className="border-b border-bord">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-texte-faible">Notre mission</span>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight">
              Rendre le savoir{" "}
              <span className="serif-italic font-normal text-ember">jouable</span>.
            </h2>
          </div>
          <div className="space-y-5 text-texte-faible">
            <p className="text-lg">
              {r['apropos.phase_poules'] || "Nous croyons qu'une bonne question vaut mieux qu'un long discours. Chaque manche est conçue pour apprendre quelque chose, même quand on se trompe — surtout quand on se trompe."}
            </p>
            <p>
              {r['apropos.phase_finales'] || "Le tournoi n'est pas une épreuve de mémoire : c'est un exercice de lucidité sous contrainte de temps. On y travaille l'attention, la déduction et la coopération."}
            </p>
            <div className="flex flex-wrap gap-6 pt-4">
              <span className="inline-flex items-center gap-2 text-sm">
                <Timer className="size-4 text-ember" /> Manches chronométrées
              </span>
              <span className="inline-flex items-center gap-2 text-sm">
                <Users className="size-4 text-ember" /> Équipes de 1 à 4
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="border-b border-bord bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-texte-faible">Nos valeurs</span>
          <div className="mt-10 grid gap-px bg-bord sm:grid-cols-2">
            {VALEURS.map((v) => (
              <div key={v.t} className="group bg-fond p-8 transition-colors hover:bg-surface">
                <v.icon className="size-5 text-ember" />
                <h3 className="mt-5 text-xl font-semibold">{v.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-texte-faible">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Histoire */}
      <section className="border-b border-bord">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-texte-faible">Notre histoire</span>
          <h2 className="mt-5 max-w-[20ch] text-4xl font-extrabold leading-tight">
            Sept ans de questions du soir.
          </h2>
          <ol className="mt-12 space-y-px bg-bord">
            {HISTOIRE.map((h) => (
              <li
                key={h.y}
                className="grid gap-3 bg-fond px-1 py-8 sm:grid-cols-[7rem_1fr] sm:gap-8"
              >
                <div className="font-mono text-sm text-ember">{h.y}</div>
                <div>
                  <h3 className="text-lg font-semibold">{h.t}</h3>
                  <p className="mt-2 max-w-[62ch] text-sm text-texte-faible">{h.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Équipe */}
      <section className="border-b border-bord bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-24">
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-texte-faible">
            Qui fait tourner le tournoi
          </span>
          <div className="mt-10 grid gap-px bg-bord sm:grid-cols-3">
            {EQUIPE.map((e) => (
              <div key={e.n} className="bg-fond p-8">
                <span className="flex size-12 items-center justify-center rounded-sm bg-ember/15 font-mono text-sm text-ember">
                  {e.i}
                </span>
                <h3 className="mt-5 text-lg font-semibold">{e.n}</h3>
                <p className="mt-1 text-sm text-texte-faible">{e.r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partenaires */}
      {r['promo.lien_novafriq'] && (
        <section className="border-b border-bord">
          <div className="mx-auto max-w-6xl px-5 py-24">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-texte-faible">Partenaires</span>
            <h2 className="mt-5 max-w-[20ch] text-4xl font-extrabold leading-tight">
              Avec le soutien de NovafriQ.
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <div className="rounded-lg border border-ember/30 bg-ember/5 p-8">
                <h3 className="text-lg font-semibold text-ember mb-3">NovafriQ — Partenaire technique</h3>
                <p className="text-texte-faible leading-relaxed">
                  NovafriQ est un cabinet de conseil spécialisé en solutions digitales innovantes pour l'Afrique. 
                  Ils ont apporté leur expertise technique et leur vision pour transformer HerboQuiz en plateforme 
                  moderne, accessible et performante. Leur engagement envers l'excellence et l'innovation en Afrique 
                  aligne parfaitement avec les valeurs du tournoi.
                </p>
                <a
                  href={r['promo.lien_novafriq']}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-ember font-semibold hover:underline"
                >
                  Découvrir novafriq.africa
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
              {r['promo.lien_gextimo'] && (
                <div className="rounded-lg border border-ember/30 bg-ember/5 p-8">
                  <h3 className="text-lg font-semibold text-ember mb-3">Gextimo — Partenaire média</h3>
                  <p className="text-texte-faible leading-relaxed">
                    Gextimo est la plateforme de contenu innovante qui amplifie les voix créatives en Afrique. 
                    Son soutien au HerboQuiz reflète sa conviction que la culture générale et l'apprentissage ludique 
                    sont des moteurs de transformation sociale. Ensemble, nous célébrons le plaisir de savoir.
                  </p>
                  <a
                    href={r['promo.lien_gextimo']}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-ember font-semibold hover:underline"
                  >
                    Découvrir Gextimo
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 rule-grid opacity-30" />
        <div className="relative mx-auto max-w-6xl px-5 py-24 text-center">
          <h2 className="mx-auto max-w-[20ch] text-4xl font-extrabold leading-tight">
            {r['apropos.cloture'] || "Prêt à rejoindre la prochaine manche ?"}
          </h2>
          <p className="mx-auto mt-5 max-w-[48ch] text-texte-faible">
            {r['inscriptions.date_limite'] 
              ? `Les inscriptions restent ouvertes jusqu'au ${r['inscriptions.date_limite']}.`
              : "Rejoignez la communauté et participez au prochain tournoi."
            }
          </p>
          <Link
            to="/"
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-ember text-white px-6 py-3 text-sm font-semibold hover:bg-ember/90 transition-all shadow-lg hover:shadow-xl"
          >
            Voir le classement
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </section>

      <SiteFooter r={r} />
    </div>
  )
}
