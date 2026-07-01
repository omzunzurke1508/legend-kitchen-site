export function StickyCTAs() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 md:bottom-6 md:right-6">
      <a
        href="tel:07507490014"
        className="flex items-center gap-2 rounded-full border border-gold/40 bg-background/90 px-4 py-3 text-xs font-semibold uppercase tracking-widest text-gold shadow-[var(--shadow-elegant)] backdrop-blur"
        aria-label="Call Legend Kitchen"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        Call
      </a>
      <a
        href="https://wa.me/917507490014"
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 rounded-full bg-gold-gradient px-4 py-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground shadow-[var(--shadow-gold)]"
        aria-label="Order via WhatsApp"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17 3H7a4 4 0 0 0-4 4v13l4-3h10a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4z"/></svg>
        Order
      </a>
    </div>
  );
}
