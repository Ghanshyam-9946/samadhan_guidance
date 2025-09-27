import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft } from "lucide-react";

const Grade10Form = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    percentage: "",
    subjects: [] as string[],
    hobbies: "",
    subjectChoice: "",
    pressureReason: "",
    explanation: ""
  });

  const subjects = [
    "Mathematics", "Physics", "Chemistry", "Biology", 
    "Commerce", "Economics", "Computer Science", "Arts"
  ];

  const handleSubjectChange = (subject: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        subjects: [...prev.subjects, subject]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        subjects: prev.subjects.filter(s => s !== subject)
      }));
    }
  };

  const progress = (step / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-8">
      <div className="container max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-center mb-4">10th Grade Career Assessment</h1>
          <Progress value={progress} className="w-full h-3" />
          <p className="text-center text-sm text-muted-foreground mt-2">Step {step} of 4</p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl">
              {step === 1 && "Academic Performance"}
              {step === 2 && "Subject Preferences"}
              {step === 3 && "Reflection Questions"}
              {step === 4 && "Additional Information"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Step 1: Academic Performance */}
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="percentage">10th Grade Percentage *</Label>
                  <Input
                    id="percentage"
                    type="number"
                    placeholder="Enter your 10th grade percentage"
                    value={formData.percentage}
                    onChange={(e) => setFormData(prev => ({...prev, percentage: e.target.value}))}
                    className="mt-2"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Subject Preferences */}
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <Label>Select your preferred subjects for 11th-12th grade:</Label>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {subjects.map((subject) => (
                      <div key={subject} className="flex items-center space-x-2">
                        <Checkbox
                          id={subject}
                          checked={formData.subjects.includes(subject)}
                          onCheckedChange={(checked) => handleSubjectChange(subject, checked as boolean)}
                        />
                        <Label htmlFor={subject} className="text-sm font-normal">
                          {subject}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Reflection Questions */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <Label>Why are you choosing these subjects? *</Label>
                  <RadioGroup 
                    value={formData.pressureReason} 
                    onValueChange={(value) => setFormData(prev => ({...prev, pressureReason: value}))}
                    className="mt-4"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="pressure" id="pressure" />
                      <Label htmlFor="pressure">Due to pressure from parents/teachers</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="friends" id="friends" />
                      <Label htmlFor="friends">Following my friends</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="interest" id="interest" />
                      <Label htmlFor="interest">Based on my genuine interest</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="career" id="career" />
                      <Label htmlFor="career">For future career prospects</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="explanation">Explain your choice in detail: *</Label>
                  <Textarea
                    id="explanation"
                    placeholder="Tell us why you're interested in these subjects and how they align with your goals..."
                    value={formData.explanation}
                    onChange={(e) => setFormData(prev => ({...prev, explanation: e.target.value}))}
                    className="mt-2 min-h-[120px]"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Additional Information */}
            {step === 4 && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="hobbies">Hobbies & Interests</Label>
                  <Textarea
                    id="hobbies"
                    placeholder="Tell us about your hobbies, extracurricular activities, and interests..."
                    value={formData.hobbies}
                    onChange={(e) => setFormData(prev => ({...prev, hobbies: e.target.value}))}
                    className="mt-2"
                  />
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">What happens next?</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• AI will analyze your responses and create a personalized mock test</li>
                    <li>• Test will include questions from your chosen subjects</li>
                    <li>• You'll receive detailed career recommendations based on your performance</li>
                    <li>• Get guidance on the best academic stream for your goals</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                disabled={step === 1}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>

              <Button
                onClick={() => {
                  if (step === 4) {
                    // Submit form logic here
                    console.log("Form submitted:", formData);
                  } else {
                    setStep(step + 1);
                  }
                }}
                className="bg-gradient-to-r from-primary to-secondary text-white"
              >
                {step === 4 ? "Generate My Test" : "Next"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};


  const submitFormToBackend = async () => {
    try {
      // Build weights based on chosen main subject
      const subjects = formData.subjects.length ? formData.subjects : ["Social Science"];
      // default weight distribution if single subject selected
      const subjectsWithWeights = subjects.map(s=> ({ subject: s, weight: 100/subjects.length }));
      const resp = await fetch("http://localhost:8000/generate-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjectsWithWeights, numQuestions: 10 })
      });
      const data = await resp.json();
      // Save questions and correctMap to sessionStorage and navigate to mock test page
      sessionStorage.setItem('mockQuestions', JSON.stringify(data.questions));
      sessionStorage.setItem('correctMap', JSON.stringify(data.correctMap));
      window.location.href = '/test/mock';
    } catch (err) {
      console.error('Failed to generate test', err);
      alert('Failed to generate test. Make sure backend is running (node server.js) and Ollama server is up.');
    }
  };


export default Grade10Form;