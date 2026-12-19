import { notFound } from 'next/navigation';
import { docs, getDoc, extractHeadings, getAdjacentPages } from '@/data/docs';
import { DocLayout } from '@/components/DocLayout';
import { DocPageContent } from './DocPageContent';

export function generateStaticParams() {
  return docs.map((d) => ({
    category: d.category,
    slug: d.slug,
  }));
}

export function generateMetadata({ params }: { params: { category: string; slug: string } }) {
  const doc = getDoc(params.category, params.slug);
  if (!doc) return {};
  return {
    title: `${doc.title} | Avert Docs`,
    description: doc.description,
  };
}

export default function DocPage({ params }: { params: { category: string; slug: string } }) {
  const doc = getDoc(params.category, params.slug);
  if (!doc) notFound();

  const headings = extractHeadings(doc.content);
  const href = `/docs/${params.category}/${params.slug}`;
  const { prev, next } = getAdjacentPages(href);

  return (
    <DocLayout>
      <DocPageContent doc={doc} headings={headings} prev={prev} next={next} />
    </DocLayout>
  );
}
