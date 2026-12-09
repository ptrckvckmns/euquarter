import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="kicker">404</p>
      <h1 className="mt-3 font-display text-4xl text-ink">This street does not exist</h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-ink-soft">
        Even in Brussels, some addresses are made up. Try the directory, or the calendar of what is on.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className="btn btn-primary">Back home</Link>
        <Link to="/directory" className="btn btn-ghost">Browse the directory</Link>
      </div>
    </div>
  );
}
