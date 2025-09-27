import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, GraduationCap, Briefcase, Target, Zap } from "lucide-react";

const GraduateForm = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    degree: "",
    specialization: "",
    graduationYear: "",
    cgpa: "",
    workExperience: "",
    skills: [] as string[],
    interests: "",
    careerGoals: "",
    preferences: "",
    careerType: ""
  });

  const degrees = [
    "B.Tech/B.E.", "B.Sc", "B.Com", "B.B.A", "B.A", "B.Pharma", "B.Arch", 
    "M.Tech/M.E.", "M.Sc", "M.Com", "M.B.A", "M.A", "M.Pharma", "Other"
  ];

  const skillsList = [
    "Programming", "Data Analysis", "Digital Marketing", "Content Writing",
    "Graphic Design", "Web Development", "Project Management", "Communication",
    "Leadership", "Problem Solving", "Research", "Teaching", "Sales"
  ];

  const careerTypes = [
    "Job in Corporate", "Government Job", "Entrepreneurship", "Freelancing",
    "Higher Education", "Research", "Teaching", "Not Sure"
  ];

  const handleSkillChange = (skill: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        skills: prev.skills.filter(s => s !== skill)
      }));
    }
  };

  const progress = (step / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 py-8">
      <div className="container max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-center mb-4">Graduate Career Assessment</h1>
          <Progress value={progress} className="w-full h-3" />
          <p className="text-center text-sm text-muted-foreground mt-2">Step {step} of 4</p>
        </div>

        <Card className="shadow-xl">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              {step === 1 && (
                <>
                  <GraduationCap className="h-6 w-6 mr-2 text-primary" />
                  Educational Background
                </>
              )}
              {step === 2 && (
                <>
                  <Zap className="h-6 w-6 mr-2 text-secondary" />
                  Skills & Experience
                </>
              )}
              {step === 3 && (
                <>
                  <Target className="h-6 w-6 mr-2 text-accent" />
                  Career Preferences
                </>
              )}
              {step === 4 && (
                <>
                  <Briefcase className="h-6 w-6 mr-2 text-primary" />
                  Goals & Aspirations
                </>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            
            {/* Step 1: Educational Background */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <Label>Degree *</Label>
                  <Select value={formData.degree} onValueChange={(value) => setFormData(prev => ({...prev, degree: value}))}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select your degree" />
                    </SelectTrigger>
                    <SelectContent>
                      {degrees.map((degree) => (
                        <SelectItem key={degree} value={degree}>
                          {degree}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="specialization">Specialization/Major *</Label>
                  <Input
                    id="specialization"
                    placeholder="e.g., Computer Science, Mechanical Engineering, Marketing"
                    value={formData.specialization}
                    onChange={(e) => setFormData(prev => ({...prev, specialization: e.target.value}))}
                    className="mt-2"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="graduationYear">Graduation Year *</Label>
                    <Input
                      id="graduationYear"
                      type="number"
                      placeholder="2024"
                      value={formData.graduationYear}
                      onChange={(e) => setFormData(prev => ({...prev, graduationYear: e.target.value}))}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cgpa">CGPA/Percentage</Label>
                    <Input
                      id="cgpa"
                      placeholder="8.5 or 85%"
                      value={formData.cgpa}
                      onChange={(e) => setFormData(prev => ({...prev, cgpa: e.target.value}))}
                      className="mt-2"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Skills & Experience */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <Label>Work Experience</Label>
                  <Textarea
                    placeholder="Describe your work experience, internships, projects, or mention 'No experience' if you're a fresher"
                    value={formData.workExperience}
                    onChange={(e) => setFormData(prev => ({...prev, workExperience: e.target.value}))}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label>Skills & Competencies</Label>
                  <p className="text-sm text-muted-foreground mb-4">Select all skills that apply to you:</p>
                  <div className="grid grid-cols-2 gap-4">
                    {skillsList.map((skill) => (
                      <div key={skill} className="flex items-center space-x-2">
                        <Checkbox
                          id={skill}
                          checked={formData.skills.includes(skill)}
                          onCheckedChange={(checked) => handleSkillChange(skill, checked as boolean)}
                        />
                        <Label htmlFor={skill} className="text-sm font-normal">
                          {skill}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {formData.skills.length > 0 && (
                  <div className="bg-success/10 p-4 rounded-lg">
                    <h4 className="font-medium mb-2 text-success">Selected Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-success/20 text-success text-sm rounded-full">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Career Preferences */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <Label>Career Type Preference *</Label>
                  <Select value={formData.careerType} onValueChange={(value) => setFormData(prev => ({...prev, careerType: value}))}>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="What type of career are you looking for?" />
                    </SelectTrigger>
                    <SelectContent>
                      {careerTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="interests">Areas of Interest</Label>
                  <Textarea
                    id="interests"
                    placeholder="Describe your interests, industries you're passionate about, or areas you'd like to explore..."
                    value={formData.interests}
                    onChange={(e) => setFormData(prev => ({...prev, interests: e.target.value}))}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="preferences">Work Preferences</Label>
                  <Textarea
                    id="preferences"
                    placeholder="Location preferences, work-life balance, company size, remote work preferences, salary expectations, etc."
                    value={formData.preferences}
                    onChange={(e) => setFormData(prev => ({...prev, preferences: e.target.value}))}
                    className="mt-2"
                  />
                </div>
              </div>
            )}

            {/* Step 4: Goals & Aspirations */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <Label htmlFor="careerGoals">Career Goals & Long-term Vision *</Label>
                  <Textarea
                    id="careerGoals"
                    placeholder="Describe your career goals, where you see yourself in 5-10 years, what success means to you..."
                    value={formData.careerGoals}
                    onChange={(e) => setFormData(prev => ({...prev, careerGoals: e.target.value}))}
                    className="mt-2 min-h-[120px]"
                  />
                </div>

                <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-6 rounded-lg">
                  <h4 className="font-medium mb-4">Your Personalized Career Report Will Include:</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                        Job role recommendations
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-secondary rounded-full mr-3" />
                        Skill gap analysis
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full mr-3" />
                        Industry insights
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3" />
                        Learning pathways
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-secondary rounded-full mr-3" />
                        Certification suggestions
                      </div>
                      <div className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-accent rounded-full mr-3" />
                        Career transition plans
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-warning/10 p-4 rounded-lg border border-warning/20">
                  <p className="text-sm text-warning-foreground">
                    <strong>Note:</strong> Our AI will analyze your educational background, skills, and aspirations 
                    to provide personalized career recommendations and actionable next steps.
                  </p>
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
                    console.log("Graduate Form submitted:", formData);
                  } else {
                    setStep(step + 1);
                  }
                }}
                className="bg-gradient-to-r from-primary to-secondary text-white"
              >
                {step === 4 ? "Generate Career Report" : "Next"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default GraduateForm;