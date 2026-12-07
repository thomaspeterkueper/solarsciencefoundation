/**
 * KUEPER - Solar Science Foundation (SSF)
 * Path: lib/legal.ts
 * Name: Legal content loader from KG registry
 * Version: 1.1.0
 * Created: 2026-07-10
 * Modified: 2026-07-10
 * Source: REQ-KG-LEGAL-ACCESS-20260710
 */

import { legalSnapshot } from './legalSnapshot';
const SITE_URL = 'https://solarsciencefoundation.vercel.app';

export interface ImpressumData {
  name: string;
  address: string;
  email: string;
  updated: string;
}

export interface LegalContent {
  impressum: ImpressumData;
  privacy: string;
  terms: string;
  status: 'draft_productive' | 'released';
}

export interface LegalProjectInfo {
  projectName: string;
  operatorName: string;
  contactEmail: string;
  postalAddress: string;
  websiteUrl: string;
  imprintUrl: string;
  privacyUrl: string;
  statusNote: string;
  updated: string;
  source: 'kxf' | 'ssf-fallback';
}

function resolveTemplate(text: string, impressum: ImpressumData): string {
  return text
    .replace(/\{\{\s*impressum\.responsible\.name\s*\}\}/g, impressum.name)
    .replace(/\{\{\s*impressum\.responsible\.address\s*\}\}/g, impressum.address)
    .replace(/\{\{\s*impressum\.responsible\.email\s*\}\}/g, impressum.email)
    .replace(/\{\{\s*impressum\.updated\s*\}\}/g, impressum.updated);
}

export async function fetchLegalContent(): Promise<LegalContent> {
  const impressum: ImpressumData = { ...legalSnapshot.impressum.responsible, updated: legalSnapshot.impressum.updated };
  return { impressum, privacy: resolveTemplate(legalSnapshot.privacy, impressum), terms: resolveTemplate(legalSnapshot.terms, impressum), status: 'draft_productive' };
}

export function buildConfirmSignupEmailText(info: LegalProjectInfo, locale: 'de' | 'en'): string {
  if (locale === 'de') {
    return [
      `Willkommen bei ${info.projectName}.`,
      '',
      'Bitte bestätige deine Registrierung über den Link in dieser E-Mail.',
      '',
      info.statusNote,
      '',
      `${info.operatorName}`,
      info.postalAddress,
      `Kontakt: ${info.contactEmail}`,
      info.websiteUrl
    ].filter(Boolean).join('\n');
  }

  return [
    `Welcome to ${info.projectName}.`,
    '',
    'Please confirm your registration using the link in this email.',
    '',
    info.statusNote,
    '',
    `${info.operatorName}`,
    info.postalAddress,
    `Contact: ${info.contactEmail}`,
    info.websiteUrl
  ].filter(Boolean).join('\n');
}

export async function getLegalProjectInfo(): Promise<LegalProjectInfo> {
  try {
    const legal = await fetchLegalContent();
    return {
      projectName: 'Solar Science Foundation',
      operatorName: legal.impressum.name || 'Thomas Peter Küper',
      contactEmail: legal.impressum.email,
      postalAddress: legal.impressum.address,
      websiteUrl: SITE_URL,
      imprintUrl: `${SITE_URL}/imprint`,
      privacyUrl: `${SITE_URL}/legal/privacy`,
      statusNote: 'Independent science learning project. Not an accredited institution or a legally incorporated foundation.',
      updated: legal.impressum.updated,
      source: 'kxf',
    };
  } catch {
    return {
      projectName: 'Solar Science Foundation',
      operatorName: 'Thomas Peter Küper',
      contactEmail: legalSnapshot.impressum.responsible.email,
      postalAddress: legalSnapshot.impressum.responsible.address,
      websiteUrl: SITE_URL,
      imprintUrl: `${SITE_URL}/imprint`,
      privacyUrl: `${SITE_URL}/legal/privacy`,
      statusNote: 'Independent science learning project. Not an accredited institution or a legally incorporated foundation.',
      updated: legalSnapshot.impressum.updated,
      source: 'ssf-fallback',
    };
  }
}
