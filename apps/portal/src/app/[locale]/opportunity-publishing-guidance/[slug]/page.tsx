import { TypedDetailPage } from '../../../../components/domain-pages';
import { PortalShell } from '../../../../components/portal';
import { loadDomainDetail } from '../../../../lib/domain-loaders';

export default async function OpportunityPublishingGuidanceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const { bootstrap, detail } = await loadDomainDetail(
    locale,
    'opportunity-publishing-guidance',
    slug,
  );

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <TypedDetailPage detail={detail} />
    </PortalShell>
  );
}
