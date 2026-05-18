import type { Metadata } from 'next';

import { ListPage, PortalShell } from '../../../components/portal';
import {
  MODULE_TITLES,
  getPublicBootstrap,
  getPublicContentList,
} from '../../../lib/public-api';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; module: string }>;
}): Promise<Metadata> {
  const { module } = await params;
  return {
    title: MODULE_TITLES[module] ?? module,
  };
}

export default async function ModuleListPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; module: string }>;
  searchParams: Promise<{ query?: string }>;
}) {
  const { locale, module } = await params;
  const { query } = await searchParams;
  const [bootstrap, list] = await Promise.all([
    getPublicBootstrap(locale),
    getPublicContentList({
      locale,
      contentType: module,
      query,
    }),
  ]);

  return (
    <PortalShell bootstrap={bootstrap} locale={bootstrap.resolvedLocale}>
      <ListPage
        bootstrap={bootstrap}
        locale={bootstrap.resolvedLocale}
        moduleKey={module}
        items={list.items}
        query={query}
        fallbackUsed={list.fallbackUsed}
      />
    </PortalShell>
  );
}
