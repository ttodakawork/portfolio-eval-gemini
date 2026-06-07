import { getMarkdownContent } from '@/lib/markdown';
import MarkdownRenderer from '@/components/ui/MarkdownRenderer';

export const metadata = {
  title: 'Experience | Project A',
  description: 'Professional experience and work history.',
};

export default async function ExperiencePage() {
  const content = await getMarkdownContent('EXPERIENCE.md');

  return (
    <div className="container-padding section-padding container mx-auto max-w-4xl">
      <h1 className="text-primary-600 mb-8 text-4xl font-bold">職務経歴</h1>
      <div className="bg-background border-border rounded-2xl border p-8 shadow-sm">
        <MarkdownRenderer content={content} />
      </div>
    </div>
  );
}
