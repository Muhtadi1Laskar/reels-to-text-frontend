import { CATEGORIES } from '../config';
import { CategoryCard } from '../components/Cards';
import { PageHeading } from '../components/ui';

export default function CategoriesPage() {
  return (
    <>
      <PageHeading
        eyebrow="BROWSE YOUR INTERESTS"
        title="Explore categories"
        subtitle="Choose a format and find recommendations collected from your videos."
      />
      <div className="category-grid">
        {CATEGORIES.map((c) => <CategoryCard key={c.key} category={c} />)}
      </div>
    </>
  );
}
