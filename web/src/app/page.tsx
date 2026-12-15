import {PageFade} from '@/components/PageFade'

import styles from './page.module.css'

/**
 * Accueil temporaire : page blanche « En attente de réponse ».
 * Pour rétablir le mur des collections, annuler la PR qui l'a introduite (git revert).
 */
export default function HomePage() {
  return (
    <PageFade>
      <main className={styles.main}>
        <h1 className="visually-hidden">Jean Nail, peintre</h1>
        <p className={styles.text}>En attente de réponse</p>
      </main>
    </PageFade>
  )
}
