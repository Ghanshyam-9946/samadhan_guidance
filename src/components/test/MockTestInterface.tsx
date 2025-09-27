import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Clock, CheckCircle } from "lucide-react";

interface Question {
  id: number;
  subject: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

// Fallback sample questions
const defaultQuestions: Question[] = [
  {
    id: 1,
    subject: "Biology",
    question: "What is the powerhouse of the cell?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
    correctAnswer: 1,
  },
  {
    id: 2,
    subject: "Mathematics",
    question: "What is the value of π (pi) approximately?",
    options: ["3.14", "2.71", "1.41", "1.73"],
    correctAnswer: 0,
  },
  {
    id: 3,
    subject: "Physics",
    question: "What is the unit of force?",
    options: ["Joule", "Watt", "Newton", "Pascal"],
    correctAnswer: 2,
  },
  {
    id: 4,
    subject: "Chemistry",
    question: "What is the chemical symbol for gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
  },
  {
    id: 5,
    subject: "Biology",
    question: "Which gas do plants absorb during photosynthesis?",
    options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
    correctAnswer: 1,
  },
];

const MockTestInterface = () => {
  const [mockQuestions, setMockQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds
  const [isCompleted, setIsCompleted] = useState(false);

  // Load questions from sessionStorage or defaults
  useEffect(() => {
    try {
      const m = sessionStorage.getItem("mockQuestions");
      if (m) {
        setMockQuestions(JSON.parse(m));
      } else {
        setMockQuestions(defaultQuestions);
      }
    } catch (e) {
      console.warn("Error loading questions from sessionStorage", e);
      setMockQuestions(defaultQuestions);
    }
  }, []);

  // Timer logic
  useEffect(() => {
    if (timeLeft > 0 && !isCompleted) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0) {
      setIsCompleted(true);
    }
  }, [timeLeft, isCompleted]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }));
  };

  const handleNext = () => {
    if (currentQuestion < mockQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setIsCompleted(true);
  };

  const progress = ((currentQuestion + 1) / mockQuestions.length) * 100;
  const question = mockQuestions[currentQuestion];

  if (isCompleted) {
    return <TestResults answers={answers} questions={mockQuestions} />;
  }

  if (!question) {
    // In case questions not loaded yet
    return <div>Loading questions...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-8">
      <div className="container max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-3xl font-bold">Personalized Mock Test</h1>
            <div className="flex items-center space-x-2 text-lg font-semibold">
              <Clock className="h-5 w-5 text-warning" />
              <span className={timeLeft < 300 ? "text-destructive" : "text-foreground"}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
          <Progress value={progress} className="w-full h-3" />
          <p className="text-center text-sm text-muted-foreground mt-2">
            Question {currentQuestion + 1} of {mockQuestions.length}
          </p>
        </div>

        {/* Main Test Interface */}
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Question Panel */}
          <div className="lg:col-span-3">
            <Card className="shadow-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">
                    {question.subject} - Question {currentQuestion + 1}
                  </CardTitle>
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      question.subject === "Biology"
                        ? "bg-secondary/20 text-secondary"
                        : question.subject === "Mathematics"
                        ? "bg-primary/20 text-primary"
                        : question.subject === "Physics"
                        ? "bg-accent/20 text-accent"
                        : "bg-warning/20 text-warning"
                    }`}
                  >
                    {question.subject}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <h3 className="text-lg font-medium leading-relaxed">{question.question}</h3>

                <RadioGroup
                  value={answers[question.id]?.toString() ?? ""}
                  onValueChange={(value) => handleAnswerSelect(question.id, parseInt(value))}
                >
                  {question.options.map((option, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-3 p-4 rounded-lg border hover:bg-muted/50"
                    >
                      <RadioGroupItem
                        value={index.toString()}
                        id={`option-${question.id}-${index}`}
                      />
                      <Label htmlFor={`option-${question.id}-${index}`} className="flex-1 cursor-pointer font-normal">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {/* Navigation */}
                <div className="flex justify-between pt-6">
                  <Button
                    variant="outline"
                    onClick={handlePrevious}
                    disabled={currentQuestion === 0}
                  >
                    Previous
                  </Button>

                  <div className="space-x-4">
                    {currentQuestion === mockQuestions.length - 1 ? (
                      <Button
                        onClick={handleSubmit}
                        className="bg-gradient-to-r from-secondary to-accent text-white"
                      >
                        Submit Test
                      </Button>
                    ) : (
                      <Button
                        onClick={handleNext}
                        className="bg-gradient-to-r from-primary to-secondary text-white"
                      >
                        Next Question
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Navigator */}
          <div className="lg:col-span-1">
            <Card className="shadow-xl sticky top-8">
              <CardHeader>
                <CardTitle className="text-lg">Question Navigator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2">
                  {mockQuestions.map((_, index) => (
                    <Button
                      key={index}
                      variant={currentQuestion === index ? "default" : "outline"}
                      size="sm"
                      className={`h-10 w-10 p-0 ${
                        answers[mockQuestions[index].id] !== undefined
                          ? "bg-success/20 border-success text-success hover:bg-success/30"
                          : ""
                      }`}
                      onClick={() => setCurrentQuestion(index)}
                    >
                      {index + 1}
                    </Button>
                  ))}
                </div>

                <div className="mt-6 space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded bg-success/20 border border-success" />
                    <span>Answered</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded bg-primary text-white flex items-center justify-center text-xs">
                      {currentQuestion + 1}
                    </div>
                    <span>Current</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded border" />
                    <span>Not answered</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

interface TestResultsProps {
  answers: Record<number, number>;
  questions: Question[];
}

const TestResults = ({ answers, questions }: TestResultsProps) => {
  const correctAnswers = questions.filter((q) => answers[q.id] === q.correctAnswer).length;
  const totalQuestions = questions.length;
  const percentage = Math.round((correctAnswers / totalQuestions) * 100);

  const subjectWiseResults = questions.reduce((acc, question) => {
    const isCorrect = answers[question.id] === question.correctAnswer;
    if (!acc[question.subject]) {
      acc[question.subject] = { correct: 0, total: 0 };
    }
    acc[question.subject].total++;
    if (isCorrect) {
      acc[question.subject].correct++;
    }
    return acc;
  }, {} as Record<string, { correct: number; total: number }>);

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-8">
      <div className="container max-w-4xl mx-auto">
        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl mb-4">Test Results</CardTitle>
            <div className="text-6xl font-bold text-primary mb-2">{percentage}%</div>
            <p className="text-lg text-muted-foreground">
              You scored {correctAnswers} out of {totalQuestions} questions correctly
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Subject-wise Results */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Subject-wise Performance</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(subjectWiseResults).map(([subject, result]) => {
                  const subjectPercentage = Math.round((result.correct / result.total) * 100);
                  return (
                    <Card key={subject}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-medium">{subject}</h4>
                          <span className="text-lg font-bold">{subjectPercentage}%</span>
                        </div>
                        <Progress value={subjectPercentage} className="h-2" />
                        <p className="text-sm text-muted-foreground mt-2">
                          {result.correct}/{result.total} correct
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>

            {/* AI Recommendations Placeholder */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <CheckCircle className="h-6 w-6 text-primary mr-2" />
                AI-Powered Recommendations
              </h3>
              <div className="space-y-4">
                <div className="bg-white/50 p-4 rounded-lg">
                  <h4 className="font-medium text-primary">Recommended Stream: Science (PCB)</h4>
                  <p className="text-sm mt-2">
                    Based on your strong performance in Biology (80%) and good scores in Mathematics
                    (75%), we recommend pursuing PCB stream with focus on medical sciences.
                  </p>
                </div>
                <div className="bg-white/50 p-4 rounded-lg">
                  <h4 className="font-medium text-secondary">Career Suggestions</h4>
                  <ul className="text-sm mt-2 space-y-1">
                    <li>• Medical Doctor (MBBS)</li>
                    <li>• Biomedical Engineering</li>
                    <li>• Biotechnology</li>
                    <li>• Nursing & Healthcare</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary text-white">
                Get Detailed Career Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MockTestInterface;
