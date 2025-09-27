import { ArrowRight, Brain, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const HeroSection = () => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5" />
      
      <div className="container relative">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Your AI-Powered Career Guide
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover your perfect career path with personalized AI recommendations, 
            mock tests, and expert guidance tailored to your unique strengths and interests.
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-primary to-secondary text-white shadow-lg hover:shadow-xl transition-all"
          >
            Start Your Journey
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>

        {/* User Type Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <UserTypeCard
            icon={<Users className="h-8 w-8" />}
            title="10th Grade Students"
            description="Choose your stream wisely with AI-powered subject analysis and career mapping"
            features={["Stream Selection", "Mock Tests", "Career Mapping"]}
            color="from-primary to-primary-light"
          />
          
          <UserTypeCard
            icon={<Target className="h-8 w-8" />}
            title="12th Grade Students"
            description="Find the perfect college course and career path based on your current stream"
            features={["College Guidance", "Course Selection", "Career Planning"]}
            color="from-secondary to-accent"
          />
          
          <UserTypeCard
            icon={<Brain className="h-8 w-8" />}
            title="Graduates"
            description="Explore career opportunities and skill development paths for your future"
            features={["Job Opportunities", "Skill Development", "Career Switch"]}
            color="from-accent to-warning"
          />
        </div>
      </div>
    </section>
  );
};

interface UserTypeCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
  color: string;
}

const UserTypeCard = ({ icon, title, description, features, color }: UserTypeCardProps) => {
  return (
    <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br from-white to-muted/20 hover:scale-105">
      <CardContent className="p-8">
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white mb-6 mx-auto group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        
        <h3 className="text-xl font-bold text-center mb-4">{title}</h3>
        <p className="text-muted-foreground text-center mb-6">{description}</p>
        
        <ul className="space-y-2 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-primary mr-3" />
              {feature}
            </li>
          ))}
        </ul>
        
        <Button 
          className="w-full bg-gradient-to-r from-primary to-secondary text-white"
          size="sm"
          onClick={() => {
            const path = title.includes("10th") ? "/assessment/grade10" : 
                         title.includes("12th") ? "/assessment/grade12" : 
                         "/assessment/graduate";
            window.location.href = path;
          }}
        >
          Get Started
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default HeroSection;