export type Language = 'fr' | 'ar';

export type PageRoute =
  | 'accueil'
  | 'a-propos'
  | 'expertises'
  | 'projets'
  | 'detail-projet'
  | 'contact';

export type ExpertiseSlug =
  | 'beton-arme'
  | 'charpente-metallique'
  | 'geotechnique'
  | 'expertise-technique'
  | 'corps-etat-techniques'
  | 'consulting';

export type ProjectKey = 'hangar' | 'creche';

export type ProjectCategory = 'all' | 'industriel' | 'equipement';

export interface NavigateOptions {
  anchor?: string;
  projet?: ProjectKey;
  type?: ExpertiseSlug | 'autre';
}

export type NavigateFn = (route: PageRoute, options?: NavigateOptions) => void;
