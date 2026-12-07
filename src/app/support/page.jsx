import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';

export const metadata = { title: 'Support & Downloads | Fanvil' };

const items = [
  ['Download Center', 'Product datasheets, manuals, firmware and documentation.', 'https://fanvil.com/service/doc/index.html', 'download'],
  ['Help Center', 'Official technical assistance and product support.', 'https://fanvil.com/service/help/index.html', 'life'],
  ['Knowledge Base', 'Configuration guidance and answers to technical questions.', 'https://kb.fanvil.com/', 'book'],
  ['Security Center', 'Official security information and advisories.', 'https://fanvil.com/service/security/index.html', 'shield'],
];

export default function Support() {
  return (
    <>
      <PageHead title="Support & downloads" subtitle="Official Fanvil documentation and technical resources." />
      <section className="wrap section grid g2">
        {items.map(([t, d, u, ic], k) => (
          <a key={t} href={u} target="_blank" rel="noreferrer" className="rescard" data-reveal style={{ '--i': k % 2 }}>
            <span className="catcard-ic"><Icon name={ic} size={24} /></span>
            <h3>{t}</h3><p className="muted">{d}</p>
            <span className="more-link">Open resource <Icon name="arrowUR" size={16} /></span>
          </a>
        ))}
      </section>
    </>
  );
}
