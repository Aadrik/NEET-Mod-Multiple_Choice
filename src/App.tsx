import "./App.css";
import { questions } from "./data/assignment1";
import { Question } from "./types/question";
import QuestionCard from "./components/QuestionCard";
import { useState } from "react";

function shuffleQuestions(arr: Question[]): Question[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const questionObjects: Question[] = shuffleQuestions(questions);

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const currentQuestion = questionObjects[currentIndex];

  function handleNext() {
    if (currentIndex < questionObjects.length - 1) {
      setSelected(null);
      setCurrentIndex(currentIndex + 1);
    }
  }

  return (
    <div>
      <QuestionCard
        question={currentQuestion}
        selected={selected}
        setSelected={setSelected}
      />
      <button
        onClick={handleNext}
        disabled={currentIndex === questionObjects.length - 1}
      >
        Next
      </button>
    </div>
  );
}

export default App;
