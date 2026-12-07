import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHead, ProductCard } from '@/components/Shell';
import Gallery from '@/components/Gallery';
import Icon from '@/components/Icon';
import { products, findProduct } from '@/lib/data';

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = findProduct(slug);
  return { title: p ? `${p.name} | Fanvil` : 'Product not found', description: p?.description?.slice(0, 160) };
}

export default async function Product({ params }) {
  const { slug } = await params;
  const p = findProduct(slug);
  if (!p) notFound();
  const related = products.filter((x) => x.categorySlug === p.categorySlug && x.slug !== p.slug).slice(0, 4);
  return (
    <>
      <PageHead title={p.name} crumbs={[['/shop', 'Products']]} />
      <div className="wrap section detail">
        <Gallery product={p} />
        <div>
          <Link className="tag" href={`/shop?category=${p.categorySlug}`}>{p.category}</Link>
          <h2>{p.name}</h2>
          <p className="lead">{p.description}</p>
          {p.features?.length > 0 && (
            <ul className="checks">{p.features.map((f, k) => <li key={k}><Icon name="check" size={18} />{f}</li>)}</ul>
          )}
          <div className="quotebox">
            <div><h4>Get pricing for this model</h4><p>Share your requirements and we'll help you plan.</p></div>
            <Link className="btn btn-red" href={`/contact?product=${encodeURIComponent(p.name)}`}>Enquire now <Icon name="arrowUR" size={16} /></Link>
          </div>
          <a className="more-link" href={p.source} target="_blank" rel="noreferrer">Official specifications &amp; resources <Icon name="arrowUR" size={16} /></a>
        </div>
      </div>
      {related.length > 0 && (
        <section className="wrap section">
          <div className="shead"><div><span className="kicker">Related</span><h2>More in this category</h2></div></div>
          <div className="grid g4">{related.map((x) => <ProductCard key={x.slug} product={x} />)}</div>
        </section>
      )}
    </>
  );
}
