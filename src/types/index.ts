export interface SvcItem {
  h: string;
  p: string;
  price?: string;
}

export interface SvcBentoItem {
  h: string;
  p: string;
  price?: string;
}

export interface ProcStep {
  h: string;
  p: string;
  t: string;
}

export interface ProjItem {
  tag: string;
  h: string;
  p: string;
  link: string;
  href: string | null;
  image?: string;
  url?: string;
  badge?: string;
}

export interface WhyCard {
  label: string;
  h: string;
  p: string;
}

export interface PosRow {
  key: string;
  val: string;
  highlight?: boolean;
}

export interface ProofItem {
  num: string;
  unit: string;
  label: string;
}

export interface WorkCard {
  /** internal page on artcllick.ro (template landing page) */
  page?: string;
  tag: string;
  h: string;
  p: string;
  pills: string[];
  link: string | null;
  href?: string;
  image?: string;
  url?: string;
  badge?: string;
}

export interface CmpRow {
  criteria: string;
  agency: string;
  freelancer: string;
  Artcllick: string;
}

export interface ModalOpts {
  contact: boolean;
  services: boolean;
  process: boolean;
  projects: boolean;
}

export type Lang = "en" | "ro";

export interface PkgPlan {
  key: string;
  name: string;
  tagline: string;
  fit: string;
  desc: string;
  price: string;
  from?: boolean;
  note: string;
  delivery: string;
  maintenance: string;
  plus?: string;
  items: string[];
  cta: string;
  featured?: boolean;
}

export interface PkgData {
  tag: string;
  h2: string;
  p: string;
  popular: string;
  fit_label: string;
  includes_label: string;
  delivery_label: string;
  maint_label: string;
  from_label: string;
  plans: PkgPlan[];
  details: { h: string; items: string[]; negative?: boolean }[];
  after_h: string;
  after: { k: string; v: string }[];
  plus_h: string;
  plus_lead: string;
  plus_p: string;
  plus_price: string;
  plus_unit: string;
  plus_note: string;
  plus_items: string[];
  plus_cta: string;
  upgrade_note: string;
}

export interface FaqData {
  tag: string;
  h2: string;
  p: string;
  items: { q: string; a: string }[];
}

export interface MetaData {
  title: string;
  description: string;
  og_title: string;
  og_description: string;
  og_locale: string;
  og_image_alt: string;
}

export interface I18nData {
  nav_services: string;
  nav_projects: string;
  nav_process: string;
  nav_why?: string;
  nav_cta: string;
  status: string;
  h1: string;
  hero_p: string;
  cta_start: string;
  cta_projects: string;
  stat_label: string;
  stat_delta: string;
  for_who: string[];
  proof_items: ProofItem[];
  urgency: string;
  lang_toggle: string;
  // positioning
  pos_tag: string;
  pos_h2: string;
  pos_sub: string;
  pos_rows: PosRow[];
  // services
  tag_services: string;
  svc_bento_h2: string;
  svc_bento_p: string;
  svc_bento: SvcBentoItem[];
  // why
  why_tag: string;
  why_h2: string;
  why_p: string;
  why_cards: WhyCard[];
  // compare
  cmp_tag: string;
  cmp_h2: string;
  cmp_p: string;
  cmp_headers: string[];
  cmp_rows: string[][];
  // manifesto
  mani_tag: string;
  mani_quote: string;
  mani_p1: string;
  mani_p2: string;
  mani_p3: string;
  mani_p4: string;
  mani_founder: string;
  mani_role: string;
  // projects
  tag_projects: string;
  h2_projects: string;
  work_tag: string;
  work_h2: string;
  work_counter: string;
  work_cards: WorkCard[];
  // process
  tag_process: string;
  h2_process: string;
  proc_sub: string;
  proc_steps_ext: ProcStep[];
  // cta
  tag_cta: string;
  h2_cta: string;
  cta_p: string;
  cta_btn: string;
  // footer
  footer_copy: string;
  footer_tagline: string;
  footer_contact_title: string;
  footer_links_title: string;
  footer_links: { label: string; tab: string }[];
  footer_social_title: string;
  footer_available: string;
  footer_legal: string;
  footer_location: string;
  // contact modal
  modal_tag: string;
  modal_h3: string;
  modal_sub: string;
  modal_name: string;
  modal_name_ph: string;
  modal_email_ph: string;
  modal_type: string;
  modal_opts: string[];
  modal_msg: string;
  modal_msg_ph: string;
  modal_submit: string;
  modal_note: string;
  modal_ok_h3: string;
  modal_ok_p: string;
  quote_step1: string;
  quote_step2: string;
  quote_phone: string;
  quote_phone_ph: string;
  quote_company: string;
  quote_company_ph: string;
  quote_budget: string;
  quote_budget_opts: string[];
  quote_timeline: string;
  quote_timeline_opts: string[];
  quote_content: string;
  quote_content_opts: string[];
  quote_next: string;
  quote_back: string;
  // services modal
  svc_tag: string;
  svc_h3: string;
  svc_sub: string;
  svc_items: SvcItem[];
  svc_cta: string;
  // process modal
  proc_tag: string;
  proc_h3: string;
  proc_modal_sub: string;
  proc_steps: ProcStep[];
  proc_cta: string;
  // projects carousel
  proj_tag: string;
  proj_h3: string;
  proj_items: ProjItem[];
  // new: pricing, faq, meta, interface strings
  nav_pricing: string;
  hero_sub: string;
  promises: string[];
  problem: { h2: string; p: string; items: { h: string; p: string }[] };
  nav_faq: string;
  pkg: PkgData;
  faq: FaqData;
  meta: MetaData;
  ui: Record<UiKey, string>;
}

export type UiKey =
  | "home_label" | "lang_switch" | "lang_switch_label" | "menu_open" | "menu_close"
  | "tabs_projects_sub" | "tabs_services_sub" | "tabs_why_sub" | "tabs_process_sub"
  | "svc_get_quote" | "svc_not_sure" | "svc_tell_us"
  | "cta_trust_1" | "cta_trust_2" | "cta_trust_3"
  | "proj_next_h" | "proj_next_p" | "proj_next_cta"
  | "footer_track" | "footer_live" | "footer_terms" | "footer_privacy" | "footer_pricing"
  | "float_contact" | "close"
  | "form_email" | "form_sending" | "form_error"
  | "q_ok_h" | "q_ok_p1" | "q_ok_p2" | "q_ok_1" | "q_ok_2" | "q_ok_3"
  | "q_tag" | "q_h" | "q_p" | "q_first" | "q_first_ph" | "q_last" | "q_last_ph"
  | "q_email" | "q_phone" | "q_phone_ph" | "q_phone_hint"
  | "q_business" | "q_business_ph" | "q_copy" | "q_copy_1" | "q_copy_2" | "q_copy_3"
  | "q_logo" | "q_logo_1" | "q_logo_2" | "q_logo_3"
  | "q_when" | "q_when_1" | "q_when_2" | "q_when_3" | "q_when_4"
  | "q_package" | "q_package_none"
  | "q_send" | "q_nospam"
  | "menu_label" | "menu_close_short" | "nav_label"
  | "reel_label" | "reel_live" | "reel_paused" | "reel_alt" | "reel_pause" | "reel_play" | "reel_caption";
