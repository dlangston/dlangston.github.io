const sections = [
  { id: 'upcoming-exhibitions', label: 'Exhibitions' },
  { id: 'past-exhibitions', label: 'Past' },
  { id: 'presentations', label: 'Presentations' },
  { id: 'awards', label: 'Awards' },
  { id: 'press', label: 'Press' },
];

export default function UpcomingNav() {
  return (
    <nav className="w-full border-t border-neutral-200 pt-4">
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm font-normal uppercase tracking-normal">
        {sections.map((section) => (
          <li key={section.id}>
            <a href={`#${section.id}`} className="text-(--ui-link) hover:text-(--ui-link-hover)">
              {section.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
