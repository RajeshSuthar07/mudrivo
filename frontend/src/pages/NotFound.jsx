import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found">That address does not exist in Mudrivo.</PageHeader>
      <Link to="/" className="btn-primary">Go to Home</Link>
    </>
  );
}
