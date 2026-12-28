import type { CSSProperties } from 'react';
import StatusPill from '@/components/dom/StatusPill';
import { godhaConnectPartner } from '@/lib/content/products';

export default function PartnerSpotlight() {
  return (
    <section
      id="godha-connect"
      aria-labelledby="godha-connect-heading"
      className="glass-card gap-4 p-6 md:p-8"
      style={{ '--card-accent': godhaConnectPartner.brandToken } as CSSProperties}
    >
      <p className="mono-kicker" style={{ color: godhaConnectPartner.brandTextToken }}>
        {godhaConnectPartner.ecosystem} · {godhaConnectPartner.badge}
      </p>
      <h2
        id="godha-connect-heading"
        className="text-2xl font-bold text-[var(--text-primary)] md:text-3xl"
      >
        {godhaConnectPartner.name}
      </h2>
      <p className="max-w-4xl text-sm leading-7 text-[var(--text-secondary)] md:text-base">
        {godhaConnectPartner.description}
      </p>
      <div className="pt-1">
        <StatusPill
          status={godhaConnectPartner.status}
          label={`Connected to ${godhaConnectPartner.connectedProduct} · ${godhaConnectPartner.status}`}
        />
      </div>
    </section>
  );
}
