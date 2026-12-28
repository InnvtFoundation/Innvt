'use client';

export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="skip-link"
      onClick={() => document.getElementById('main-content')?.focus({ preventScroll: true })}
    >
      Skip to main content
    </a>
  );
}
