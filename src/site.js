/** Shared URLs and contact details for EPS / FARUMASI. */
export const SITE = {
  company: 'E-Pharma Services Rwanda',
  product: 'FARUMASI',
  tagline: 'Healthcare consultation and digital health infrastructure across Rwanda and East Africa.',
  location: 'Kigali, Rwanda',
  focus: 'Rwanda & Sub-Saharan Africa',

  emails: {
    contact: 'info@farumasi.com',
  },

  siteUrl: 'https://eps-rwanda.vercel.app',

  api: {
    base: import.meta.env.VITE_API_BASE_URL?.trim() || 'https://api.farumasi.com/api/v1',
  },

  phones: {
    display: '+250790160172',
    tel: 'tel:+250790160172',
    whatsappHref: 'https://wa.me/250790160172',
  },

  farumasi: {
    home: 'https://www.farumasi.com',
    pharmacy: 'https://pharmacy.farumasi.com',
    privacy: 'https://www.farumasi.com/legal/privacy',
    terms: 'https://www.farumasi.com/legal/terms',
  },
}
