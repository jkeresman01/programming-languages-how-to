import { Navigate, useLocation } from 'react-router-dom';
import Callout from '../components/Callout';
import { allPages } from '../chapters';

export default function PlannedChapter() {
  const { pathname } = useLocation();
  const page = allPages.find((item) => item.path === pathname);

  if (!page?.planned) {
    return <Navigate to="/" replace />;
  }

  return (
    <>
      <h1>{page.label}</h1>
      <p>This chapter is planned and has not been written yet.</p>
      {page.description && (
        <Callout type="note">
          <p>{page.description}</p>
        </Callout>
      )}
    </>
  );
}
