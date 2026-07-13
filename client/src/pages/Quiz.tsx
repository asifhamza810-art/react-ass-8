import { useState, useEffect } from 'react';
import { quizQuestions, marksPerQuestion } from '@/data/quizData';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useLocation } from 'wouter';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(quizQuestions.length).fill(null));
  const [, setLocation] = useLocation();

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        const correctCount = newAnswers.reduce((count: number, answer, index) => {
          return answer === quizQuestions[index].correctAnswer ? count + 1 : count;
        }, 0);
        const obtainedMarks = (correctCount as number) * marksPerQuestion;
        setLocation(`/result?correct=${correctCount}&total=${quizQuestions.length}&marks=${obtainedMarks}`);
      }
    }, 300);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const question = quizQuestions[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const isAnswered = selectedAnswer !== null;
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  const questionVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.2 } },
  };

  const optionVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.08, duration: 0.3 },
    }),
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">React Interview Quiz</h1>
            <span className="text-slate-600 font-semibold text-sm md:text-base">
              {currentQuestion + 1} / {quizQuestions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            variants={questionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="bg-white border border-slate-200 rounded-lg p-6 md:p-8 mb-8 shadow-sm"
          >
            <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-8 leading-relaxed">
              {question.question}
            </h2>

            <div className="space-y-3 mb-8">
              {question.options.map((option, index) => (
                <motion.button
                  key={index}
                  custom={index}
                  variants={optionVariants}
                  initial="hidden"
                  animate="visible"
                  onClick={() => handleSelectAnswer(index)}
                  className={`w-full p-4 rounded-lg text-left font-medium transition-all duration-200 ${
                    selectedAnswer === index
                      ? 'bg-blue-50 border-2 border-blue-500 text-slate-900'
                      : 'bg-slate-50 border-2 border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center font-semibold text-sm ${
                      selectedAnswer === index
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-300 text-slate-700'
                    }`}>
                      {String.fromCharCode(65 + index)}
                    </div>
                    <span>{option}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex gap-4 justify-between">
          <Button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            variant="outline"
            className="border-slate-300 text-slate-700 hover:bg-slate-100"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>

          <Button
            onClick={handleNext}
            disabled={!isAnswered || currentQuestion === quizQuestions.length - 1}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
