import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Code,
  Smartphone,
  Server,
  Database,
  Cloud,
  PenTool,
  Bot,
  Type,
} from 'lucide-react';
import React from 'react';

const skills = [
  { name: 'React', icon: Code },
  { name: 'Next.js', icon: Code },
  { name: 'TypeScript', icon: Type },
  { name: 'Node.js', icon: Server },
  { name: 'Tailwind CSS', icon: PenTool },
  { name: 'Firebase', icon: Cloud },
  { name: 'SQL & NoSQL', icon: Database },
  { name: 'GenAI', icon: Bot },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 sm:py-32 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">My Tech Stack</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Technologies I use to build modern web applications.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {skills.map((skill) => (
            <Card
              key={skill.name}
              className="text-center p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              <CardHeader className="items-center">
                <div className="bg-primary/10 p-4 rounded-full">
                  <skill.icon className="h-8 w-8 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-lg font-medium">{skill.name}</CardTitle>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
