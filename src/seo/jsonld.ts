import { ko } from '../i18n/ko.ts';
import { facts } from '../data/facts.ts';

// 화면과 같은 데이터에서 JSON-LD
export function jsonLd() {
  return [{
    '@context': 'https://schema.org', '@type': 'EducationalOrganization', name: ko.brand.name, alternateName: 'EQA', url: 'https://eqaustralia-gamma.vercel.app/',
    description: ko.meta.desc, slogan: ko.brand.tagline,
    telephone: facts.phone.value, email: facts.email.value,
    address: { '@type': 'PostalAddress', addressLocality: 'Perth', addressRegion: 'WA', addressCountry: 'AU' },
    parentOrganization: { '@type': 'Organization', legalName: facts.entity.value, taxID: `ABN ${facts.abn.value}` },
    knowsLanguage: ['ko', 'en'],
  }];
}
