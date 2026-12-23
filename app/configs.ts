
import logoDarkAr from '/images/logo-dark-ar.svg';
import logoLightAr from '/images/logo-light-ar.svg';
import logoDark from '/images/logo-dark.svg';
import logoLight from '/images/logo-light.svg';
import page404 from '/images/404-page.png';
import profilePhoto from '/images/me3.webp';

export interface Configs {
  name: string;
  jobTitle: string;
  hero_image: string;
  hero_image_dark: string;
  logo_dark: string;
  logo_light: string;
  logo_dark_ar: string;
  logo_light_ar: string;
  page_404: string;
  profile_photo: string;
  cv_path: string;
  videoLinkEn: string;
  whatsappNumber: string;
  full_list: number[];
  home_list: number[];
  show_cv: boolean;
  show_pricing: boolean;
  show_multi_lang: boolean;
  show_hire_me: boolean;
  show_contact_form: boolean;
  show_blog: boolean;
}

const configs: Configs = {
  name: 'Mostefa Boudjema',
  jobTitle: 'Job Title4',
  logo_dark: logoDark,
  logo_light: logoLight,
  logo_dark_ar: logoDarkAr,
  logo_light_ar: logoLightAr,
  page_404: page404,
  profile_photo: profilePhoto,
  cv_path: import.meta.env.VITE_CV_PATH || '/files/MostefaBoudjema-Resume.pdf',
  videoLinkEn: import.meta.env.VITE_VIDEO_LINK_EN || 'https://www.youtube.com/embed/CMu_27ZURwA?si=sriXHIbvcos5620e',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '213793692289',
  full_list: JSON.parse(
    import.meta.env.VITE_FULL_LIST ||
      '[30,3,9,29,32,33,19,31,27,18,10,26,15,24,22,14,12,11,5,23,4,6,28,7,24,8,2,25,1,13,21,16,17,20]'
  ) as number[],
  home_list: JSON.parse(import.meta.env.VITE_HOME_LIST || '[30,3,9,29,32,33]') as number[],
  show_cv: import.meta.env.VITE_SHOW_CV === 'true',
  show_pricing: import.meta.env.VITE_SHOW_SHOW_PRICING === 'true',
  show_multi_lang: import.meta.env.SHOW_MULTI_LANG === 'true',
  show_hire_me: import.meta.env.VITE_SHOW_HIRE_ME === 'true',
  show_contact_form: import.meta.env.VITE_SHOW_CONTACT_FORM === 'true',
  show_blog: import.meta.env.VITE_SHOW_BLOG === 'true',
};

export default configs;
