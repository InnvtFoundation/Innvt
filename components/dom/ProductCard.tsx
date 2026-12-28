import type { CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import StatusPill from '@/components/dom/StatusPill';
import type { UmbrellaProduct } from '@/lib/content/products';

interface ProductCardProps {
  product: UmbrellaProduct;
  detailed?: boolean;
}

export default function ProductCard({ product, detailed = false }: ProductCardProps) {
  return (
    <article
      id={detailed ? product.slug : undefined}
      className="glass-card justify-between gap-4"
      style={{ '--card-accent': product.brandToken } as CSSProperties}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span
              className="h-3 w-3 shrink-0 rounded-[4px]"
              style={{ backgroundColor: product.brandToken }}
              aria-hidden="true"
            />
            <h3 className={detailed ? 'text-xl font-bold text-[var(--text-primary)]' : 'text-lg font-bold text-[var(--text-primary)]'}>
              {product.name}
            </h3>
          </div>
          {!detailed && (
            <span className="mono-kicker text-[10px]" style={{ color: product.brandTextToken }}>
              {product.shortCategory}
            </span>
          )}
        </div>

        {detailed && (
          <p className="mono-kicker" style={{ color: product.brandTextToken }}>
            {product.category}
          </p>
        )}

        <p className="text-sm leading-6 text-[var(--text-secondary)]">
          {detailed ? product.longDescription : product.shortDescription}
        </p>

        {detailed && (
          <p className="mono-meta">Stack: {product.stackLabel}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <StatusPill status={product.status} />
        {detailed &&
          (product.portalUrl ? (
            <a
              href={product.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-kicker inline-flex items-center gap-1 underline"
              style={{ color: product.brandTextToken }}
            >
              <span>{product.portalLabel}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ) : (
            <span className="mono-meta">{product.portalLabel}</span>
          ))}
      </div>
    </article>
  );
}
