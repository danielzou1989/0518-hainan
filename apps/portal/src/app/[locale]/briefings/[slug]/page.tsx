import { TypedDetailPage } from '../../../../components/domain-pages';
import { PortalShell } from '../../../../components/portal';
import { loadDomainDetail } from '../../../../lib/domain-loaders';

export default async function MonthlyBriefingDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const { bootstrap, detail } = await loadDomainDetail(locale, 'monthly-briefing', slug);

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <TypedDetailPage detail={detail} />
    </PortalShell>
  );
}
