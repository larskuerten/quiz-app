import { useState } from 'react';
import Results from './results';

function Quiz() {
  const questionBank = [
    {
      question: 'What is the capital of France?',
      options: ['Berlin', 'London', 'Paris', 'Rome'],
      answer: 'Paris',
    },
    {
      question: 'Which language is used for web apps?',
      options: ['PHP', 'Python', 'Javascript', 'All'],
      answer: 'All',
    },
    {
      question: 'What does JSX stand for?',
      options: [
        'Javascript XML',
        'Java Syntax eXtension',
        'Just a simple eXample',
        'None of the above',
      ],
      answer: 'Javascript XML',
    },
  ];

  const initialAnswers = [null, null, null];

  const [userAnswers, setUserAnswers] = useState(initialAnswers);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  const selectedAnswer = userAnswers[currentQuestion]; // null at beginning

  function handleSelectOption(option) {
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestion] = option;
    setUserAnswers(newUserAnswers);
  }

  function goToNext() {
    if (currentQuestion < questionBank.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsQuizFinished(true);
    }
  }

  function goToPrev() {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  }

  function restartQuiz() {
    setUserAnswers(initialAnswers);
    setCurrentQuestion(0);
    setIsQuizFinished(false);
  }

  if (isQuizFinished)
    return (
      <Results
        userAnswers={userAnswers}
        questionBank={questionBank}
        restartQuiz={restartQuiz}
      />
    );

  return (
    <div>
      <h2>Question {currentQuestion + 1}</h2>
      <p className='question'>{questionBank[currentQuestion].question}</p>

      {questionBank[currentQuestion].options.map((option) => (
        <button
          key={option}
          className={'option' + (selectedAnswer === option ? ' selected' : '')}
          onClick={() => handleSelectOption(option)}
        >
          {option}
        </button>
      ))}

      <p>Option selected: {}</p>

      <div className='nav-buttons'>
        <button onClick={goToPrev} disabled={currentQuestion === 0}>
          Previous
        </button>
        <button onClick={goToNext} disabled={!selectedAnswer}>
          {currentQuestion === questionBank.length - 1 ? 'Finish Quiz' : 'Next'}
        </button>
      </div>
    </div>
  );
}

export default Quiz;
