import { Link } from 'react-router-dom'
import { Trophy, LogIn } from 'lucide-react'
import { session } from '@/services/api'
import IconeFacebook from '@/components/IconeFacebook'

/** Suivi UTM discret sur les liens sortants vers Gextimo / NovafriQ. */
function avecUtm(url, medium) {
  if (!url) return url
  try {
    const u = new URL(url)
    u.searchParams.set('utm_source', 'herboquiz')
    u.searchParams.set('utm_medium', medium)
    u.searchParams.set('utm_campaign', 'tournoi')
    return u.toString()
  } catch {
    return url
  }
}

/** Pied de page partage entre toutes les pages publiques. */
export default function SiteFooter({ r }) {
  return (
    <footer className="border-t border-bord bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          {/* Branding seul */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Trophy size={28} className="text-texte" />
              <span className="font-bold text-xl text-texte">{r['tournoi.nom']}</span>
            </div>
            <p className="text-sm text-texte-doux leading-relaxed max-w-2xl">
              {r['textes.pied_page'] || 'Le tournoi de culture générale qui met la rapidité d\'esprit sur le devant de la scène.'}
            </p>
          </div>

          {/* Tournoi et Ressources sur la même ligne */}
          <div className="grid grid-cols-2 gap-12 mb-12">
            {/* Colonne 1 : Tournoi */}
            <div>
              <h3 className="font-bold text-texte mb-4">Tournoi</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/#categories" className="text-texte-doux hover:text-texte transition-colors">
                    Catégories
                  </a>
                </li>
                <li>
                  <a href="/#format" className="text-texte-doux hover:text-texte transition-colors">
                    Le format
                  </a>
                </li>
                <li>
                  <a href="/#classement" className="text-texte-doux hover:text-texte transition-colors">
                    Classement
                  </a>
                </li>
              </ul>
            </div>

            {/* Colonne 2 : Ressources */}
            <div>
              <h3 className="font-bold text-texte mb-4">Ressources</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="/#reglement" className="text-texte-doux hover:text-texte transition-colors">
                    Règlement
                  </a>
                </li>
                <li>
                  <Link to="/a-propos" className="text-texte-doux hover:text-texte transition-colors">
                    À propos
                  </Link>
                </li>
                {r['inscriptions.ouvertes'] && (
                  <li>
                    <Link to="/inscription" className="text-texte-doux hover:text-texte transition-colors">
                      S'inscrire
                    </Link>
                  </li>
                )}
                <li>
                  <span className="text-texte-faible text-xs">Organisateurs</span>
                </li>
                <li>
                  <Link
                    to={session.jeton() ? '/admin' : '/connexion'}
                    className="text-texte-doux/60 hover:text-texte/60 transition-colors inline-flex items-center gap-2 opacity-60"
                  >
                    <LogIn size={14} /> Administration
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Facebook si disponible */}
          {r['promo.lien_facebook'] && (
            <div className="pt-6 border-t border-bord/30">
              <a
                href={r['promo.lien_facebook']}
                target="_blank"
                rel="noreferrer"
                className="text-texte-doux hover:text-texte transition-colors inline-flex items-center gap-2 text-sm"
              >
                <IconeFacebook size={14} /> Facebook
              </a>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-bord">
          {/* Ligne NovafriQ - Propulsé par */}
          {r['promo.actif'] && (r['promo.lien_gextimo'] || r['promo.lien_novafriq']) && (
            <div className="text-center py-3 border-b border-bord/50">
              <div className="flex flex-wrap items-center justify-center gap-1 text-xs text-texte-faible">
                <span className="text-sm">🚀</span>
                <span>Propulsé par</span>
                <a
                  href={avecUtm(r['promo.lien_novafriq'], 'footer')}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-ember hover:underline"
                >
                  NovafriQ
                </a>
                <span>•</span>
                <span>HerboQuiz est développé par NovafriQ, spécialiste des solutions digitales innovantes en Afrique.</span>
                {r['promo.lien_gextimo'] && (
                  <>
                    <span>•</span>
                    <a
                      href={avecUtm(r['promo.lien_gextimo'], 'footer')}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-ember hover:underline"
                    >
                      Découvrir Gextimo
                    </a>
                  </>
                )}
                <span>•</span>
                <a
                  href={avecUtm(r['promo.lien_novafriq'], 'footer')}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-ember hover:underline"
                >
                  novafriq.africa
                </a>
              </div>
            </div>
          )}

          {/* Ligne du copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-texte-faible pt-4">
            <p>© 2026 {r['tournoi.nom']} — {r['tournoi.organisateur']}</p>
            {r['signature.active'] && r['signature.texte'] && (
              <a
                href={avecUtm(r['signature.lien'], 'signature') || '#'}
                target="_blank"
                rel="noreferrer"
                className="hover:text-texte transition-colors"
              >
                {r['signature.texte']}
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
