import { getMarkdownContent } from '@/lib/markdown';
import MarkdownRenderer from '@/components/ui/MarkdownRenderer';

export const metadata = {
  title: 'Skills | Project A',
  description: 'Technical skills and proficiencies.',
};

export default async function SkillsPage() {
  const content = await getMarkdownContent('SKILL_SHEET.md');

  return (
    <div className="container-padding section-padding container mx-auto max-w-4xl">
      <h1 className="text-primary-600 mb-8 text-4xl font-bold">スキル</h1>
      <div className="bg-background border-border rounded-2xl border p-8 shadow-sm">
        <MarkdownRenderer content={content} />
      </div>
    </div>
  );
}
