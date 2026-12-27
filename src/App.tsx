import { SiteFooter, SiteHeader } from './components/SiteChrome';
import Index from './pages/Index';
import NotFound from './pages/NotFound';
import ProjectPage from './pages/ProjectPage';
import { findProject, normalizePath } from './site';

export default function App({ pathname }: { pathname: string }) {
  const path = normalizePath(pathname);
  const project = findProject(path);
  return (
    <>
      <SiteHeader />
      {project ? <ProjectPage project={project} /> : path === '/' ? <Index /> : <NotFound />}
      <SiteFooter />
    </>
  );
}
