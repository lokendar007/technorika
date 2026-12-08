import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="bg-dark text-light min-vh-100 d-flex align-items-center justify-content-center text-center p-4">
      <div>
        <h1 className="display-1 fw-bold text-gradient font-heading">404</h1>
        <h2 className="h4 text-white mb-3 font-heading">Page Not Found</h2>
        <p className="text-muted mb-4">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link href="/" className="btn btn-gradient">
          Return Home
        </Link>
      </div>
    </div>
  );
}
