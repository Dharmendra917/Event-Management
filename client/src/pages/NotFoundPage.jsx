import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <main className="not-found">
      <p className="eyebrow">404 · Page not found</p>
      <h1>This page isn’t on the guest list.</h1>
      <p>Let’s get you back to finding your next great event.</p>
      <Link className="button button-primary" to="/">
        Back to home
      </Link>
    </main>
  );
}

export default NotFoundPage;
