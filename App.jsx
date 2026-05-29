import React from "react";
import "./index.css";

export default function App() {
  const questions = [
    {
      question: "Kerajaan Islam pertama di Indonesia adalah...",
      options: ["Demak", "Aceh", "Samudera Pasai", "Mataram Islam"],
      answer: 2,
    },
    {
      question: "Teori yang menyatakan Islam berasal dari Gujarat disebut...",
      options: ["Teori Persia", "Teori Gujarat", "Teori Arab", "Teori Cina"],
      answer: 1,
    },
    {
      question: "Kerajaan Islam pertama di Pulau Jawa adalah...",
      options: ["Pajang", "Demak", "Banten", "Cirebon"],
      answer: 1,
    },
  ];

  const [currentQuestion, setCurrentQuestion] = React.useState(0);
  const [selected, setSelected] = React.useState(null);
  const [score, setScore] = React.useState(0);
  const [finished, setFinished] = React.useState(false);

  const nextQuestion = () => {
    if (selected === questions[currentQuestion].answer) {
      setScore(score + 33);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="container">
      <header className="hero">
        <h1>Kerajaan Islam di Indonesia</h1>
        <p>Modul Pembelajaran Interaktif Sejarah Indonesia</p>
      </header>

      <section className="card">
        <h2>Materi Singkat</h2>
        <p>
          Islam masuk ke Indonesia melalui perdagangan, pendidikan,
          perkawinan, dan dakwah para ulama.
        </p>
      </section>

      <section className="card">
        <h2>Evaluasi Interaktif</h2>

        {!finished ? (
          <>
            <h3>
              Soal {currentQuestion + 1} dari {questions.length}
            </h3>

            <p className="question">
              {questions[currentQuestion].question}
            </p>

            <div className="options">
              {questions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  className={selected === index ? "selected" : ""}
                  onClick={() => setSelected(index)}
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              className="next-btn"
              onClick={nextQuestion}
              disabled={selected === null}
            >
              Soal Berikutnya
            </button>
          </>
        ) : (
          <div className="result">
            <h2>Evaluasi Selesai 🎉</h2>
            <p>Skor kamu:</p>
            <h1>{score}</h1>
          </div>
        )}
      </section>
    </div>
  );
}
