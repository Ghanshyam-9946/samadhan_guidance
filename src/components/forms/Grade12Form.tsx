import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, TrendingUp, Target, BookOpen } from "lucide-react";

const Grade12Form = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    stream: "",
    percentage: [75],
    interestLevel: [70],
    subjects: "",
    careerGoals: "",
    preferences: ""
  });

  const streams = [
    "PCM (Physics, Chemistry, Mathematics)",
    "PCB (Physics, Chemistry, Biology)", 
    "PCMB (Physics, Chemistry, Mathematics, Biology)",
    "Commerce with Mathematics",
    "Commerce without Mathematics",
    "Arts with Mathematics",
    "Arts without Mathematics",
    "Other"
  ];

  const progress = (step / 3) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-8">
      <div className="container max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-center mb-4">12th Grade Career Assessment</h1>
          <Progress value={progress} className="w-full h-3" />
          <p className="text-center text-sm text-muted-foreground mt-2">Step {step} of 3</p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              {step === 1 && (
                <>
                  <BookOpen className="h-6 w-6 mr-2 text-primary" />
                  Academic Background
                </>
              )}
              {step === 2 && (
                <>
                  <TrendingUp className="h-6 w-6 mr-2 text-secondary" />
                  Performance & Interest
                </>
              )}
              {step === 3 && (
                <>
                  <Target className="h-6 w-6 mr-2 text-accent" />
                  Career Aspirations
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Step 1: Academic Background */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <Label>Current Stream *</Label>
                  <Select value={formData.stream} onValueChange={(value) => setFormData(prev => ({...prev, stream: value}))}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select your current stream" />
                    </SelectTrigger>
                    <SelectContent>
                      {streams.map((stream) => (
                        <SelectItem key={stream} value={stream}>
                          {stream}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Key Subjects in Your Stream</Label>
                  <Textarea
                    placeholder="List your main subjects and any additional subjects you're studying..."
                    value={formData.subjects}
                    onChange={(e) => setFormData(prev => ({...prev, subjects: e.target.value}))}
                    className="mt-2"
                  />
                </div>

                <div className="bg-muted/50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2 text-primary">Stream Information</h4>
                  <p className="text-sm text-muted-foreground">
                    We'll use your stream information to recommend relevant college courses, 
                    entrance exams, and career paths that align with your academic background.
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Performance & Interest */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <Label>Academic Performance (Overall %)</Label>
                  <div className="mt-4 space-y-2">
                    <Slider
                      value={formData.percentage}
                      onValueChange={(value) => setFormData(prev => ({...prev, percentage: value}))}
                      max={100}
                      min={40}
                      step={1}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>40%</span>
                      <span className="font-medium text-primary">{formData.percentage[0]}%</span>
                      <span>100%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label>Interest Level in Current Stream</Label>
                  <div className="mt-4 space-y-2">
                    <Slider
                      value={formData.interestLevel}
                      onValueChange={(value) => setFormData(prev => ({...prev, interestLevel: value}))}
                      max={100}
                      min={0}
                      step={10}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Not Interested</span>
                      <span className="font-medium text-secondary">{formData.interestLevel[0]}%</span>
                      <span>Very Interested</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4 text-center">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary">{formData.percentage[0]}%</div>
                    <div className="text-sm text-muted-foreground">Academic Score</div>
                  </div>
                  <div className="p-4 bg-secondary/10 rounded-lg">
                    <div className="text-2xl font-bold text-secondary">{formData.interestLevel[0]}%</div>
                    <div className="text-sm text-muted-foreground">Interest Level</div>
                  </div>
                  <div className="p-4 bg-accent/10 rounded-lg">
                    <div className="text-2xl font-bold text-accent">
                      {Math.round((formData.percentage[0] * 0.6) + (formData.interestLevel[0] * 0.4))}
                    </div>
                    <div className="text-sm text-muted-foreground">Match Score</div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Career Aspirations */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="careerGoals">Career Goals & Aspirations *</Label>
                  <Textarea
                    id="careerGoals"
                    placeholder="Describe your career goals, dream job, industries you're interested in..."
                    value={formData.careerGoals}
                    onChange={(e) => setFormData(prev => ({...prev, careerGoals: e.target.value}))}
                    className="mt-2 min-h-[120px]"
                  />
                </div>

                <div>
                  <Label htmlFor="preferences">Additional Preferences</Label>
                  <Textarea
                    id="preferences"
                    placeholder="Any specific preferences like work environment, salary expectations, location preferences, etc."
                    value={formData.preferences}
                    onChange={(e) => setFormData(prev => ({...prev, preferences: e.target.value}))}
                    className="mt-2"
                  />
                </div>

                <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-6 rounded-lg">
                  <h4 className="font-medium mb-3">What You'll Get:</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Personalized college course recommendations
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3" />
                      Entrance exam guidance and preparation tips
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3" />
                      Career path mapping with growth opportunities
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                      Skill development recommendations
                    </li>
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
                  if (step === 3) {
                    // Submit form logic here
                    console.log("12th Grade Form submitted:", formData);
                  } else {
                    setStep(step + 1);
                  }
                }}
                className="bg-gradient-to-r from-primary to-secondary text-white"
              >
                {step === 3 ? "Get My Recommendations" : "Next"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Grade12Form;