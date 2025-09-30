import Image from 'next/image';
import Link from 'next/link';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projects = [
  {
    title: 'Project Alpha',
    description: 'A modern web application dashboard.',
    image: PlaceHolderImages.find((img) => img.id === 'project1'),
    url: '#',
  },
  {
    title: 'Project Beta',
    description: 'A mobile app interface for a social media platform.',
    image: PlaceHolderImages.find((img) => img.id === 'project2'),
    url: '#',
  },
  {
    title: 'Project Gamma',
    description: 'An e-commerce website showing product listings.',
    image: PlaceHolderImages.find((img) => img.id === 'project3'),
    url: '#',
  },
  {
    title: 'Project Delta',
    description: 'Data visualization dashboard with charts and graphs.',
    image: PlaceHolderImages.find((img) => img.id === 'project4'),
    url: '#',
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <p className="mt-3 text-lg text-muted-foreground">
            A selection of my recent work.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {projects.map((project, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="overflow-hidden group">
                    <CardContent className="flex flex-col aspect-video items-center justify-center p-0">
                      {project.image && (
                        <Link href={project.url} target="_blank" rel="noopener noreferrer">
                          <Image
                            src={project.image.imageUrl}
                            alt={project.image.description}
                            width={600}
                            height={400}
                            data-ai-hint={project.image.imageHint}
                            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                          />
                        </Link>
                      )}
                    </CardContent>
                  </Card>
                  <div className="mt-4">
                    <h3 className="text-lg font-semibold">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
