import { PageHead } from '@/components/Shell';
import Icon from '@/components/Icon';
import { blog } from '@/lib/site';

export const metadata = { title: 'Blog | Fanvil India' };

export default function Blog() {
  const [first, ...rest] = blog;
  return (
    <>
      <PageHead title="Blog" subtitle="Guides, product news and ideas for better business communication." />
      <section className="wrap section">
        <a href={first.url} target="_blank" rel="noreferrer" className="featpost glass-card" data-reveal="zoom">
          <div className="featpost-art"><span>{first.tag}</span></div>
          <div><span className="tag">Latest</span><h2>{first.title}</h2><p className="lead">{first.excerpt}</p><span className="more-link">Read article <Icon name="arrowUR" size={16} /></span></div>
        </a>
        <div className="grid g3 mt">
          {rest.map((p, k) => (
            <a key={p.url} href={p.url} target="_blank" rel="noreferrer" className="post glass-card" data-reveal="bounce" style={{ '--i': k % 3 }}>
              <span className="tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p className="muted clamp">{p.excerpt}</p>
              <span className="more-link">Read article <Icon name="arrowUR" size={16} /></span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
