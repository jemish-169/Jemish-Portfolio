import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="container error-page" id="main">
      <h1>Page not found</h1>
      <p>The address may be incorrect or the page may have moved.</p>
      <a className="button button-primary" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to portfolio</a>
    </main>
  );
}
