import Header from "@/components/layout/Header";
import HeroSection from "@/components/sections/HeroSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Target, 
  Users, 
  CheckCircle, 
  Zap, 
  Award,
  ArrowRight,
  BookOpen,
  TrendingUp,
  Shield
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose CareerGuide AI?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered platform combines advanced technology with educational expertise 
              to provide personalized career guidance like never before.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Brain className="h-8 w-8" />}
              title="AI-Powered Analysis"
              description="Advanced algorithms analyze your responses, test results, and interests to provide accurate recommendations."
              color="text-primary"
            />
            <FeatureCard
              icon={<Target className="h-8 w-8" />}
              title="Personalized Tests"
              description="Dynamic test generation based on your chosen subjects with weighted distribution for accurate assessment."
              color="text-secondary"
            />
            <FeatureCard
              icon={<TrendingUp className="h-8 w-8" />}
              title="Career Mapping"
              description="Detailed career paths with growth opportunities, salary insights, and skill requirements."
              color="text-accent"
            />
            <FeatureCard
              icon={<BookOpen className="h-8 w-8" />}
              title="Stream Guidance"
              description="Make informed decisions about your academic stream with data-driven recommendations."
              color="text-primary"
            />
            <FeatureCard
              icon={<Award className="h-8 w-8" />}
              title="Expert Insights"
              description="Recommendations backed by industry experts and updated career market trends."
              color="text-secondary"
            />
            <FeatureCard
              icon={<Shield className="h-8 w-8" />}
              title="Progress Tracking"
              description="Monitor your growth, retake assessments, and refine your career path over time."
              color="text-accent"
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple steps to discover your perfect career path with AI-powered guidance.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <StepCard
              step="1"
              title="Choose Your Stage"
              description="Select whether you're in 10th grade, 12th grade, or a graduate."
              color="from-primary to-primary-light"
            />
            <StepCard
              step="2"
              title="Complete Assessment"
              description="Answer questions about your interests, performance, and aspirations."
              color="from-secondary to-accent"
            />
            <StepCard
              step="3"
              title="Take Mock Test"
              description="Complete a personalized test tailored to your chosen subjects."
              color="from-accent to-warning"
            />
            <StepCard
              step="4"
              title="Get Recommendations"
              description="Receive detailed AI-powered career and academic recommendations."
              color="from-primary to-secondary"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Discover Your Future?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students who have found their perfect career path with our AI-powered guidance.
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="bg-white text-primary hover:bg-white/90"
          >
            Start Your Assessment
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted/50">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">CareerGuide AI</h3>
              <p className="text-muted-foreground text-sm">
                Empowering students with AI-powered career guidance and personalized recommendations.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-primary">About Us</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">How It Works</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Success Stories</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Students</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-primary">10th Grade</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">12th Grade</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Graduates</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Career Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-primary">Help Center</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">Terms of Service</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 mt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 CareerGuide AI. All rights reserved. Built with ❤️ for students worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
}

const FeatureCard = ({ icon, title, description, color }: FeatureCardProps) => {
  return (
    <Card className="group hover:shadow-lg transition-all duration-300">
      <CardContent className="p-6 text-center">
        <div className={`${color} mb-4 mx-auto w-fit`}>
          {icon}
        </div>
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
      </CardContent>
    </Card>
  );
};

interface StepCardProps {
  step: string;
  title: string;
  description: string;
  color: string;
}

const StepCard = ({ step, title, description, color }: StepCardProps) => {
  return (
    <div className="text-center">
      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${color} text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4`}>
        {step}
      </div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{description}</p>
    </div>
  );
};

export default Index;