import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston laplandfood.com evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'laplandfood_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'laplandfood.com',
  palvelut: {
    googleAnalytics: 'G-VDRD965K0C',
    getYourGuide: 'VRMKD7N',
  },
};
