import Link from 'next/link';
import { ArrowRight, Code2, Briefcase, Mail } from 'lucide-react';

export default function Home() {
  return (
    <div className="section-padding container-padding flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center">
      <div className="mx-auto max-w-3xl space-y-8 text-center">
        <h1 className="from-primary-500 to-secondary-500 animate-in fade-in slide-in-from-bottom-4 bg-gradient-to-r bg-clip-text text-5xl font-extrabold tracking-tight text-transparent duration-1000 md:text-7xl">
          Senior Frontend Engineer
        </h1>
        <p className="text-muted animate-in fade-in slide-in-from-bottom-5 text-xl delay-150 duration-1000 md:text-2xl">
          Building sensational, high-performance, and AI-integrated web experiences.
        </p>

        <div className="animate-in fade-in slide-in-from-bottom-6 flex flex-wrap justify-center gap-4 pt-8 delay-300 duration-1000">
          <Link
            href="/experience"
            className="bg-primary-600 hover:bg-primary-500 shadow-primary-500/25 flex items-center gap-2 rounded-full px-6 py-3 font-medium text-white shadow-lg transition-colors"
          >
            <Briefcase size={20} />
            View Experience
          </Link>
          <Link
            href="/skills"
            className="bg-background border-border hover:bg-primary-50 text-foreground flex items-center gap-2 rounded-full border px-6 py-3 font-medium transition-colors"
          >
            <Code2 size={20} />
            Explore Skills
          </Link>
          <Link
            href="/contact"
            className="bg-background border-border hover:bg-primary-50 text-foreground flex items-center gap-2 rounded-full border px-6 py-3 font-medium transition-colors"
          >
            <Mail size={20} />
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  );
}
