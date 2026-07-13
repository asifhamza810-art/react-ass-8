import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '@/firebase';
import { toast } from 'sonner';
import { RotateCcw, LogOut } from 'lucide-react';

export default function Result() {
  const [location, setLocation] = useLocation();
  const { user } = useAuth();

  const params = new URLSearchParams(location.split('?')[1]);
  const correctAnswers = parseInt(params.get('correct') || '0');
  const totalQuestions = parseInt(params.get('total') || '10');
  const obtainedMarks = parseFloat(params.get('marks') || '0');
  const totalMarks = 100;
  const wrongAnswers = totalQuestions - correctAnswers;
  const percentage = (obtainedMarks / totalMarks) * 100;
  const isPassed = percentage >= 50;

  const handleRetakeQuiz = () => {
    setLocation('/quiz');
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
      setLocation('/signin');
    } catch (error) {
      toast.error('Logout failed');
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 flex items-center justify-center">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-2xl"
      >
        <motion.div
          variants={itemVariants}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
            {isPassed ? '✓ Quiz Complete' : 'Quiz Complete'}
          </h1>
          <p className="text-slate-600 text-lg">
            {isPassed ? 'Great performance!' : 'Review and try again'}
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="bg-white border border-slate-200 rounded-lg p-8 md:p-12 shadow-sm mb-8"
        >
          <div className="flex flex-col items-center mb-12">
            <div className="relative w-40 h-40 mb-8">
              <div className="absolute inset-0 rounded-full bg-blue-50 border-4 border-blue-200 flex flex-col items-center justify-center">
                <span className="text-5xl font-bold text-blue-600">{percentage.toFixed(0)}%</span>
                <span className="text-sm text-slate-600 mt-2">Score</span>
              </div>
            </div>

            <motion.div
              variants={itemVariants}
              className="text-center mb-8"
            >
              <p className="text-2xl font-bold text-slate-900 mb-2">
                {obtainedMarks.toFixed(1)} / {totalMarks} Marks
              </p>
              <p className={`text-lg font-semibold ${isPassed ? 'text-green-600' : 'text-orange-600'}`}>
                {isPassed ? 'PASSED' : 'FAILED'}
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <motion.div
              variants={itemVariants}
              className="bg-green-50 border border-green-200 rounded-lg p-4 text-center"
            >
              <p className="text-green-600 text-3xl font-bold mb-1">{correctAnswers}</p>
              <p className="text-green-700 text-sm font-medium">Correct</p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-red-50 border border-red-200 rounded-lg p-4 text-center"
            >
              <p className="text-red-600 text-3xl font-bold mb-1">{wrongAnswers}</p>
              <p className="text-red-700 text-sm font-medium">Wrong</p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center"
            >
              <p className="text-blue-600 text-3xl font-bold mb-1">{totalQuestions}</p>
              <p className="text-blue-700 text-sm font-medium">Total</p>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="bg-slate-100 border border-slate-300 rounded-lg p-4 text-center"
            >
              <p className="text-slate-700 text-3xl font-bold mb-1">{percentage.toFixed(0)}%</p>
              <p className="text-slate-700 text-sm font-medium">Percentage</p>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className={`p-4 rounded-lg border-l-4 ${
              isPassed
                ? 'bg-green-50 border-green-500 text-green-800'
                : 'bg-orange-50 border-orange-500 text-orange-800'
            }`}
          >
            <p className="font-semibold mb-1">
              {isPassed ? 'Excellent Work!' : 'Keep Practicing'}
            </p>
            <p className="text-sm">
              {isPassed
                ? 'You have demonstrated solid understanding of React concepts. Continue learning to master advanced topics.'
                : 'Review the concepts and retake the quiz to improve your score. Focus on areas where you need more practice.'}
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row gap-4 justify-center"
        >
          <Button
            onClick={handleRetakeQuiz}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Retake Quiz
          </Button>

          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold py-2.5 px-6 rounded-lg flex items-center justify-center gap-2"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="text-center text-slate-500 text-sm mt-8"
        >
          Logged in as: <span className="text-slate-700 font-medium">{user?.email}</span>
        </motion.p>
      </motion.div>
    </div>
  );
}
