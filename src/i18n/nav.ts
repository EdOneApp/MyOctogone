import { localizePath, switchLangPath } from './utils';
import type { Lang } from './ui';

export interface NavLink { label: string; href: string }

export function getNav(lang: Lang): NavLink[] {
  const fr = lang === 'fr';
  return [
    { label: fr ? 'Le Groupe' : 'The Group', href: localizePath('/a-propos', lang) },
    { label: fr ? 'Filiales' : 'Subsidiaries', href: `${localizePath('/', lang)}#filiales` },
    { label: fr ? 'Pôle Tech' : 'Tech', href: localizePath('/filiales/technologies', lang) },
    { label: fr ? 'Réalisations' : 'Work', href: localizePath('/realisations', lang) },
    { label: 'Contact', href: localizePath('/contact', lang) },
  ];
}

export function getLangSwitch(lang: Lang, pathname: string): NavLink {
  const other: Lang = lang === 'fr' ? 'en' : 'fr';
  return { label: other.toUpperCase(), href: switchLangPath(pathname, other) };
}
