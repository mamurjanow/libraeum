import { FaLock, FaCheckCircle } from "../ui/ReactIcons";
import { useUser }   from "../../context/UserContext";
import { useLocale } from "../../i18n/LocaleContext";
import { ACHIEVEMENTS } from "../../data/achievements";
import styles from "./AchievementCards.module.css";

export default function AchievementCards() {
  const { unlockedAchievements } = useUser();
  const { t } = useLocale();

  return (
    <div className={styles.grid}>
      {ACHIEVEMENTS.map((a) => {
        const unlocked = unlockedAchievements.includes(a.id);
        return (
          <div key={a.id} className={`${styles.card} ${unlocked ? styles.unlocked : styles.locked}`}>
            <div className={styles.emojiWrap}>
              <span className={styles.emoji}>{a.emoji}</span>
              {unlocked
                ? <span className={styles.checkIcon}><FaCheckCircle size={14} color="#22c55e" /></span>
                : <span className={styles.lockIcon}><FaLock size={12} /></span>
              }
            </div>
            <h4 className={styles.name}>{t(a.nameKey)}</h4>
            <p className={styles.desc}>{t(a.descKey)}</p>
            <span className={`${styles.status} ${unlocked ? styles.statusUnlocked : ""}`}>
              {unlocked ? t("achievement_unlocked") : t("achievement_locked")}
            </span>
          </div>
        );
      })}
    </div>
  );
}
