import { Question } from "../types/question";
import styles from "./QuestionCard.module.css";

type Props = {
  question: Question;
  selected: string | null;
  setSelected: (value: string) => void;
};

export default function QuestionCard({
  question,
  selected,
  setSelected,
}: Props) {
  const handleSelect = (option: string) => {
    if (!selected) {
      setSelected(option);
    }
  };

  const getClassName = (option: string): string => {
    if (!selected) return styles.button;

    if (option === question.answer) {
      return `${styles.button} ${styles.correct}`;
    }

    if (option === selected && option !== question.answer) {
      return `${styles.button} ${styles.incorrect}`;
    }

    return styles.button;
  };

  return (
    <div className={styles.card}>
      <h3 className={styles.question}>{question.text}</h3>
      <ul className={styles.optionList}>
        {question.options.map((option, index) => (
          <li key={index} className={styles.optionItem}>
            <button
              className={getClassName(option)}
              onClick={() => handleSelect(option)}
              disabled={!!selected}
            >
              {option}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
