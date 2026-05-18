import { HomePage, PortalShell } from '../components/portal';
import { getPublicBootstrap } from '../lib/public-api';

export default async function Home() {
  const bootstrap = await getPublicBootstrap();

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <HomePage bootstrap={bootstrap} locale={bootstrap.resolvedLocale} />
    </PortalShell>
  );
}
