import {
  getPublicBootstrap,
  getPublicContentDetail,
  getPublicContentList,
} from './public-api';

export async function loadDomainList(locale: string, contentType: string, query?: string) {
  const [bootstrap, list] = await Promise.all([
    getPublicBootstrap(locale),
    getPublicContentList({ locale, contentType, query }),
  ]);

  return {
    bootstrap,
    list,
  };
}

export async function loadDomainDetail(
  locale: string,
  contentType: string,
  slug: string,
) {
  const [bootstrap, detail] = await Promise.all([
    getPublicBootstrap(locale),
    getPublicContentDetail(contentType, slug, locale),
  ]);

  return {
    bootstrap,
    detail,
  };
}
