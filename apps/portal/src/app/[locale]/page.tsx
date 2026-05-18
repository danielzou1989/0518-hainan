import type { Metadata } from 'next';

import { HomePage, PortalShell } from '../../components/portal';
import { getPublicBootstrap } from '../../lib/public-api';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const bootstrap = await getPublicBootstrap(locale);
  const seo = bootstrap.site.seo;

  return {
    title:
      (typeof seo.defaultTitle === 'string' ? seo.defaultTitle : undefined) ??
      '三亚出海服务平台',
    description:
      (typeof seo.defaultDescription === 'string'
        ? seo.defaultDescription
        : undefined) ?? '三亚出海服务平台',
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const bootstrap = await getPublicBootstrap(locale);

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <HomePage bootstrap={bootstrap} locale={bootstrap.resolvedLocale} />
    </PortalShell>
  );
}
