
interface SectionPageProps {
  title: string;
  description: string;
}

function SectionPage({ title, description }: SectionPageProps) {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-200">
        {title}
      </h1>

      <p className="text-sm text-slate-500">
        {description}
      </p>

      <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-8">
        <h2 className="text-lg font-medium text-slate-300">
          {title} Module
        </h2>

        <p className="text-sm text-slate-500 mt-3">
          This module is under development. Functionality and data
          integration will be implemented in upcoming stages.
        </p>
      </div>
    </div>
  );
}

export default SectionPage;
