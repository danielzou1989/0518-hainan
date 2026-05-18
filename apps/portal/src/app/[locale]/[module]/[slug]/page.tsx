import type { Metadata } from 'next';

import { DetailPage, PortalShell } from '../../../../components/portal';
import { getPublicBootstrap, getPublicContentDetail } from '../../../../lib/public-api';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; module: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, module, slug } = await params;
  const detail = await getPublicContentDetail(module, slug, locale);

  return {
    title: detail.item.seoTitle || detail.item.title,
    description: detail.item.seoDescription || detail.item.summary || undefined,
  };
}

export default async function ModuleDetailPage({
  params,
}: {
  params: Promise<{ locale: string; module: string; slug: string }>;
}) {
  const { locale, module, slug } = await params;
  const [bootstrap, detail] = await Promise.all([
    getPublicBootstrap(locale),
    getPublicContentDetail(module, slug, locale),
  ]);

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <DetailPage bootstrap={bootstrap} locale={bootstrap.resolvedLocale} detail={detail} />
    </PortalShell>
  );
}
