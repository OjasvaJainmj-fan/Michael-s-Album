import { useState } from "react";
import { Link } from "react-router-dom";

const questions = [
  {
    question: "Which album features 'Billie Jean'?",
    options: ["Bad", "Thriller", "Dangerous", "Invincible"],
    answer: "Thriller",
  },
  {
    question: "What year was Thriller released?",
    options: ["1979", "1982", "1987", "1991"],
    answer: "1982",
  },
  {
    question: "Which song introduced the Moonwalk during Motown 25?",
    options: [
      "Beat It",
      "Billie Jean",
      "Smooth Criminal",
      "Bad",
    ],
    answer: "Billie Jean",
  },
  {
    question: "Which album includes 'Black or White'?",
    options: ["Dangerous", "Bad", "HIStory", "Invincible"],
    answer: "Dangerous",
  },
  {
    question: "Which album contains 'You Rock My World'?",
    options: ["Dangerous", "HIStory", "Invincible", "Bad"],
    answer: "Invincible",
  },
  {
    question: "Who is known as the King of Pop?",
    options: [
      "Prince",
      "Elvis Presley",
      "Michael Jackson",
      "Freddie Mercury",
    ],
    answer: "Michael Jackson",
  },
  {
    question: "Which music video featured zombies?",
    options: [
      "Thriller",
      "Beat It",
      "Jam",
      "Remember the Time",
    ],
    answer: "Thriller",
  },
  {
    question: "Which album came after Bad?",
    options: [
      "Dangerous",
      "HIStory",
      "Thriller",
      "Invincible",
    ],
    answer: "Dangerous",
  },
  {
    question: "Which song features Slash on guitar?",
    options: [
      "Black or White",
      "Heal the World",
      "Earth Song",
      "Remember the Time",
    ],
    answer: "Black or White",
  },
  {
    question: "What was Michael Jackson's first solo adult No.1 hit?",
    options: [
      "Rock With You",
      "Don't Stop 'Til You Get Enough",
      "Thriller",
      "Billie Jean",
    ],
    answer: "Don't Stop 'Til You Get Enough",
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center">

        <h1 className="text-5xl font-bold text-yellow-400 mb-6">
          Quiz Complete!
        </h1>

        <p className="text-3xl mb-6">
          Score: {score} / {questions.length}
        </p>

        <button
          onClick={() => {
            setCurrent(0);
            setScore(0);
            setFinished(false);
          }}
          className="bg-yellow-400 text-black px-6 py-3 rounded-full font-bold hover:bg-yellow-300"
        >
          Play Again
        </button>

        <Link
          to="/"
          className="mt-6 text-yellow-400 hover:underline"
        >
          Back Home
        </Link>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-center">

      <div className="bg-[#111] p-10 rounded-2xl w-full max-w-xl">

        <h2 className="text-yellow-400 text-xl mb-3">
          Question {current + 1} / {questions.length}
        </h2>

        <h1 className="text-3xl font-bold mb-8">
          {questions[current].question}
        </h1>

        <div className="space-y-4">

          {questions[current].options.map((option) => (
            <button
              key={option}
              onClick={() => handleAnswer(option)}
              className="w-full bg-yellow-400 text-black py-3 rounded-full font-bold hover:bg-yellow-300 transition"
            >
              {option}
            </button>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Quiz;