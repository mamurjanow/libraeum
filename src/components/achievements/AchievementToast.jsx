import { useEffect } from "react";
import { FaTrophy } from "../ui/ReactIcons";
import { useUser }   from "../../context/UserContext";
import { useLocale } from "../../i18n/LocaleContext";
import { ACHIEVEMENTS } from "../../data/achievements";
import styles from "./AchievementToast.module.css";

export default function AchievementToast() {
  const { justUnlocked, clearJustUnlocked } = useUser();
  const { t } = useLocale();

  useEffect(() => {
    if (!justUnlocked) return;
    const timer = setTimeout(clearJustUnlocked, 4500);
    return () => clearTimeout(timer);
  }, [justUnlocked, clearJustUnlocked]);

  if (!justUnlocked) return null;

  const achievement = ACHIEVEMENTS.find((a) => a.id === justUnlocked);
  if (!achievement) return null;

  return (
    <div className={styles.toast}>
      <div className={styles.iconWrap}>
        <FaTrophy size={18} color="#f59e0b" />
      </div>
      <div className={styles.content}>
        <p className={styles.title}>{t("achievement_unlocked")} 🎉</p>
        <p className={styles.name}>{achievement.emoji} {t(achievement.nameKey)}</p>
      </div>
      <button className={styles.close} onClick={clearJustUnlocked}>×</button>
    </div>
  );
}
