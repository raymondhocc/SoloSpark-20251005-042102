import React, { useRef, ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Target,
  Users,
  Briefcase,
  Cpu,
  CheckCircle,
  Megaphone,
  Bot,
  FileText,
  Search,
  Workflow,
  ShieldCheck,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
// --- Reusable Animated Section Component ---
interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
}
const AnimatedSection: React.FC<AnimatedSectionProps> = ({ children, className }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };
  return (
    <motion.section
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.section>
  );
};
// --- Feature Card Component ---
interface FeatureCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  className?: string;
}
const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description, className }) => (
  <Card className={cn("bg-white/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300", className)}>
    <CardHeader className="flex flex-row items-center gap-4 pb-4">
      <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-lg">
        <Icon className="w-6 h-6 text-blue-500" />
      </div>
      <CardTitle className="text-xl font-semibold text-slate-900 dark:text-slate-100">{title}</CardTitle>
    </CardHeader>
    <CardContent>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
    </CardContent>
  </Card>
);
// --- Data for Content Sections ---
const sections = [
  {
    title: "Lay the Groundwork for Success",
    description: "Starting a solo business is feasible in today's world, thanks to AI leveraging skills and resources. Understanding market needs and personal expertise is crucial for success.",
    features: [
      {
        icon: Target,
        title: "Niche Identification",
        description: "Align your personal skills with market demands. Utilize tools like Perplexity to discover viable business opportunities and carve out a profitable niche.",
      },
      {
        icon: Users,
        title: "Ideal Customer Profile (ICP)",
        description: "A deep understanding of your ideal customer is essential. AI can assist in analyzing customer desires and pain points for more effective targeting.",
      },
      {
        icon: Briefcase,
        title: "Business Model Selection",
        description: "Your business model impacts cash flow and scalability. Choose wisely between freelance services, digital products, or other models based on your goals.",
      },
    ],
  },
  {
    title: "Craft Your Strategy and Validate Your Offer",
    description: "Choosing the right business model and validating your offer before building is crucial for success. Start with a focused approach and leverage AI for efficient marketing strategies.",
    features: [
      {
        icon: Cpu,
        title: "AI-Powered Operations",
        description: "AI plays a significant role in streamlining daily operations and enhancing marketing workflows, optimizing processes and improving efficiency.",
      },
      {
        icon: CheckCircle,
        title: "Offer Validation",
        description: "Validate your business offer before product development. Craft a compelling promise that effectively addresses your target customers' pain points.",
      },
      {
        icon: Megaphone,
        title: "Inbound Marketing",
        description: "Focus on creating valuable content to attract customers. This inbound strategy can be significantly enhanced through the strategic use of AI tools.",
      },
    ],
  },
  {
    title: "Automate and Amplify with AI",
    description: "AI can significantly enhance content creation and distribution by automating tasks and improving efficiency. Use tools like Claude or ChatGPT for smarter outreach and workflow management.",
    features: [
      {
        icon: FileText,
        title: "Content Repurposing",
        description: "Automation tools can streamline social media post creation by repurposing content from existing resources like YouTube videos, saving time while maintaining your unique style.",
      },
      {
        icon: Search,
        title: "AI-Driven Prospecting",
        description: "Generate tailored outreach lists by analyzing business context and ideal customer profiles. This ensures a more effective and personalized approach to sales.",
      },
      {
        icon: Bot,
        title: "Custom AI Assistants",
        description: "Build a custom AI assistant trained on your business data to help manage day-to-day operations, simplifying decision-making and strategic planning.",
      },
    ],
  },
  {
    title: "Optimize and Scale for Long-Term Success",
    description: "Building AI-powered workflows can significantly enhance professionalism and organization. While AI agents are autonomous, they require careful management and regular optimization for best results.",
    features: [
      {
        icon: Workflow,
        title: "Streamlined Workflows",
        description: "Utilize AI agents to streamline tasks like lead management and data organization, ensuring you focus on high-priority leads for your business strategy.",
      },
      {
        icon: ShieldCheck,
        title: "Human-in-the-Loop",
        description: "It's crucial to implement a human approval process when using autonomous AI agents, especially for client-facing tasks, to mitigate potential risks.",
      },
      {
        icon: TrendingUp,
        title: "Continuous Optimization",
        description: "Regularly optimize your business strategy, growth, and operational systems as market conditions and AI tools evolve over time to ensure sustained success.",
      },
    ],
  },
];
// --- Main HomePage Component ---
export function HomePage() {
  return (
    <div className="bg-slate-50 dark:bg-gray-900 text-slate-900 dark:text-slate-200 font-sans antialiased">
      <main className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col items-center justify-center text-center py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            <div className="inline-block bg-blue-100 dark:bg-blue-900/50 p-4 rounded-full">
              <Sparkles className="w-10 h-10 text-blue-500" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
              SoloSpark AI
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              A visually stunning guide to building a profitable solo business using the power of Artificial Intelligence.
            </p>
          </motion.div>
        </section>
        {/* Content Sections */}
        <div className="space-y-24 md:space-y-32">
          {sections.map((section, index) => (
            <AnimatedSection key={index} className="space-y-12">
              <div className="text-center space-y-4">
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                  {section.title}
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
                  {section.description}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {section.features.map((feature, fIndex) => (
                  <FeatureCard
                    key={fIndex}
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                  />
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
        {/* Footer */}
        <footer className="text-center py-24 mt-24 md:mt-32 border-t border-slate-200 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400">
            Built with ❤️ at Cloudflare
          </p>
          <p className="text-sm text-slate-400 dark:text-slate-500 mt-2">
            SoloSpark AI &copy; {new Date().getFullYear()}
          </p>
        </footer>
      </main>
    </div>
  );
}