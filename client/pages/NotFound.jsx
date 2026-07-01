import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section grid min-h-[70vh] place-items-center text-center">
      <div>
        <p className="text-8xl font-extrabold text-teal-200">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-slate-400">The page you are looking for does not exist.</p>
        <Link className="btn-primary mt-6" to="/">Back Home</Link>
      </div>
    </section>
  );
}
