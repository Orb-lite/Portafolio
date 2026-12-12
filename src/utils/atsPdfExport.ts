import { jsPDF } from 'jspdf';
import { ResumeData } from '../types/resume';
import {
  localizeDateLabel,
  sortCertificationsChronologically,
  sortEducationChronologically,
  sortExperiencesChronologically,
} from './resumeChronology';

export interface ExportAtsPdfOptions {
  fileName?: string;
  paperSize?: 'a4' | 'letter';
  language?: 'es' | 'en';
  accentColor?: string;
}

type RgbColor = readonly [number, number, number];

function hexToRgb(hex?: string): RgbColor {
  if (!hex) return [2, 132, 199];
  const normalized = hex.replace('#', '').trim();
  if (normalized.length === 3) {
    const r = parseInt(normalized[0] + normalized[0], 16);
    const g = parseInt(normalized[1] + normalized[1], 16);
    const b = parseInt(normalized[2] + normalized[2], 16);
    if (![r, g, b].some(Number.isNaN)) return [r, g, b];
  } else if (normalized.length === 6) {
    const r = parseInt(normalized.slice(0, 2), 16);
    const g = parseInt(normalized.slice(2, 4), 16);
    const b = parseInt(normalized.slice(4, 6), 16);
    if (![r, g, b].some(Number.isNaN)) return [r, g, b];
  }
  return [2, 132, 199];
}

function mixRgb(base: RgbColor, target: RgbColor, weight: number): RgbColor {
  return [
    Math.round(base[0] + (target[0] - base[0]) * weight),
    Math.round(base[1] + (target[1] - base[1]) * weight),
    Math.round(base[2] + (target[2] - base[2]) * weight),
  ];
}

/**
 * Generates an ATS-compliant PDF with 100% genuine vector text streams,
 * selectable characters, clickable links, and the Executive two-column visual design
 * matching the live portfolio resume viewer.
 */
export function exportResumeToAtsPdf(
  data: ResumeData,
  options: ExportAtsPdfOptions = {}
): void {
  const language = options.language || 'en';
  const paperSize = options.paperSize || 'letter';
  const isEn = language === 'en';

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: paperSize,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 12;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 13;

  // Color palette matching Executive template
  const primaryColor = hexToRgb(options.accentColor || '#0284c7');
  const whiteColor: RgbColor = [255, 255, 255];
  const bannerBoxFill = mixRgb(primaryColor, whiteColor, 0.11);
  const bannerBorder = mixRgb(primaryColor, whiteColor, 0.28);
  const bannerSoftText = mixRgb(primaryColor, whiteColor, 0.88);
  const bannerGoldText: RgbColor = [253, 224, 71]; // #fde047

  const darkTextColor: RgbColor = [15, 23, 42]; // #0f172a
  const headingTextColor: RgbColor = [30, 41, 59]; // #1e293b
  const bodyTextColor: RgbColor = [51, 65, 85]; // #334155
  const mutedTextColor: RgbColor = [100, 116, 139]; // #64748b
  const subtleTextColor: RgbColor = [148, 163, 184]; // #94a3b8
  const cardBgColor: RgbColor = [248, 250, 252]; // #f8fafc
  const cardBorderColor: RgbColor = [226, 232, 240]; // #e2e8f0

  // Set standard PDF document metadata
  doc.setProperties({
    title: `CV - ${data.personalInfo.fullName} - ${data.personalInfo.title}`,
    subject: `${data.personalInfo.title} Resume - ${data.personalInfo.fullName}`,
    author: data.personalInfo.fullName,
    keywords:
      'Technical Artist, Unreal Engine 5, Frostbite, Digital Twins, EA Sports College Football 25, Perforce, Jenkins, Python, TypeScript, C++, Blueprints',
    creator: 'Isaac Gomez Estrada Resume Engine',
  });

  // ==========================================
  // 1. EXECUTIVE FULL-BLEED HEADER BANNER
  // ==========================================
  const achievements = data.achievements || [];
  const topAch1 = achievements[0];
  const topAch2 = achievements[1];

  // Pre-measure callout box on top-right
  let calloutW = 0;
  let calloutH = 13.5;
  let ach1MetricLines: string[] = [];
  let ach1TitleLines: string[] = [];
  let ach2MetricLines: string[] = [];
  let ach2TitleLines: string[] = [];
  let ach1ColW = 0;
  let ach2ColW = 0;

  if (topAch1) {
    const maxTotalCalloutW = contentWidth * 0.54;
    const singleColMax = topAch2 ? (maxTotalCalloutW - 10) / 2 : maxTotalCalloutW - 6;

    doc.setFont('helvetica', 'bold');
    const metricFontSize = (topAch1.metric.length > 18 || (topAch2 && topAch2.metric.length > 18)) ? 8.3 : 9.2;
    doc.setFontSize(metricFontSize);
    const m1W = doc.getTextWidth(topAch1.metric);
    doc.setFontSize(5.5);
    const t1W = doc.getTextWidth(topAch1.title.toUpperCase());
    ach1ColW = Math.min(singleColMax, Math.max(m1W, t1W, 24) + 2);
    doc.setFontSize(metricFontSize);
    ach1MetricLines = doc.splitTextToSize(topAch1.metric, ach1ColW);
    doc.setFontSize(5.5);
    ach1TitleLines = doc.splitTextToSize(topAch1.title.toUpperCase(), ach1ColW);

    if (topAch2) {
      doc.setFontSize(metricFontSize);
      const m2W = doc.getTextWidth(topAch2.metric);
      doc.setFontSize(5.5);
      const t2W = doc.getTextWidth(topAch2.title.toUpperCase());
      ach2ColW = Math.min(singleColMax + 8, Math.max(m2W, t2W, 26) + 2);
      doc.setFontSize(metricFontSize);
      ach2MetricLines = doc.splitTextToSize(topAch2.metric, ach2ColW);
      doc.setFontSize(5.5);
      ach2TitleLines = doc.splitTextToSize(topAch2.title.toUpperCase(), ach2ColW);
      calloutW = ach1ColW + ach2ColW + 12;
    } else {
      calloutW = ach1ColW + 7;
    }

    const lines1 = ach1MetricLines.length * 3.6 + ach1TitleLines.length * 2.5;
    const lines2 = topAch2 ? ach2MetricLines.length * 3.6 + ach2TitleLines.length * 2.5 : 0;
    calloutH = Math.max(12, Math.max(lines1, lines2) + 4.5);
  }

  // Pre-measure name + title on top-left
  const nameAvailW = topAch1 ? contentWidth - calloutW - 6 : contentWidth;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18.5);
  const nameLines = doc.splitTextToSize(data.personalInfo.fullName, nameAvailW);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const titleLines = doc.splitTextToSize(data.personalInfo.title, nameAvailW);

  const topPadding = 8.5;
  const nameBlockH = nameLines.length * 6.5 + titleLines.length * 4.2;
  const topRowBottomY = topPadding + Math.max(nameBlockH, calloutH);
  const dividerBannerY = topRowBottomY + 3;

  // Prepare contact & link tokens for clean flow inside the banner
  interface BannerLinkToken {
    label: string;
    url?: string;
    highlightGold?: boolean;
    underline?: boolean;
  }

  const contactTokens: BannerLinkToken[] = [];
  if (data.personalInfo.email) {
    contactTokens.push({ label: data.personalInfo.email, url: `mailto:${data.personalInfo.email}` });
  }
  if (data.personalInfo.phone) {
    contactTokens.push({ label: data.personalInfo.phone, url: `tel:${data.personalInfo.phone}` });
  }
  if (data.personalInfo.location) {
    contactTokens.push({ label: data.personalInfo.location });
  }

  const webTokens: BannerLinkToken[] = [];
  if (data.personalInfo.linkedinUrl) {
    webTokens.push({
      label: 'linkedin.com/in/isaac-gomez-estrada',
      url: data.personalInfo.linkedinUrl,
      underline: true,
    });
  }
  if (data.personalInfo.websiteUrl) {
    webTokens.push({
      label: data.personalInfo.websiteUrl.replace(/^https?:\/\//, ''),
      url: data.personalInfo.websiteUrl,
    });
  }
  if (data.personalInfo.githubUrl) {
    webTokens.push({
      label: 'github.com/Orb-lite/Portafolio',
      url: data.personalInfo.githubUrl,
    });
  }
  if (data.personalInfo.mobygamesUrl) {
    webTokens.push({
      label: isEn ? 'MobyGames (Shipped AAA Credits)' : 'MobyGames (Créditos Títulos AAA)',
      url: data.personalInfo.mobygamesUrl,
      highlightGold: true,
      underline: true,
    });
  }
  if (data.personalInfo.portfolioUrl) {
    webTokens.push({
      label: isEn ? 'Drive Portfolio' : 'Portafolio Drive',
      url: data.personalInfo.portfolioUrl,
      highlightGold: true,
    });
  }

  // Layout flow helper for contact rows
  interface PlacedToken extends BannerLinkToken {
    x: number;
    y: number;
    w: number;
  }

  const placeTokenGroup = (tokens: BannerLinkToken[], startY: number): { placed: PlacedToken[]; endY: number } => {
    const placed: PlacedToken[] = [];
    let curX = marginX;
    let curY = startY;
    const itemGap = 5.5;
    const lineStep = 4.5;

    for (const tok of tokens) {
      doc.setFont('helvetica', tok.highlightGold ? 'bold' : 'normal');
      doc.setFontSize(7.8);
      const w = doc.getTextWidth(tok.label);
      if (curX > marginX && curX + w > marginX + contentWidth) {
        curX = marginX;
        curY += lineStep;
      }
      placed.push({ ...tok, x: curX, y: curY, w });
      curX += w + itemGap;
    }
    return { placed, endY: curY };
  };

  const contactLayout = placeTokenGroup(contactTokens, dividerBannerY + 4.5);
  const webLayout = placeTokenGroup(webTokens, contactLayout.endY + 4.6);
  const headerHeight = webLayout.endY + 5;

  // Draw full-bleed banner background
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, pageWidth, headerHeight, 'F');

  // Draw Name & Title
  let bannerTextY = topPadding + 4.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18.5);
  doc.setTextColor(...whiteColor);
  for (const line of nameLines) {
    doc.text(line, marginX, bannerTextY);
    bannerTextY += 6.2;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...bannerSoftText);
  for (const line of titleLines) {
    doc.text(line, marginX, bannerTextY);
    bannerTextY += 4.2;
  }

  // Draw Top-Right Achievements Callout Box
  if (topAch1) {
    const boxX = marginX + contentWidth - calloutW;
    const boxY = topPadding - 0.5;
    doc.setFillColor(...bannerBoxFill);
    doc.setDrawColor(...bannerBorder);
    doc.setLineWidth(0.3);
    doc.roundedRect(boxX, boxY, calloutW, calloutH, 1.8, 1.8, 'FD');

    const metricFontSizeDraw = (topAch1.metric.length > 18 || (topAch2 && topAch2.metric.length > 18)) ? 8.3 : 9.2;
    const drawCalloutCol = (
      colX: number,
      colW: number,
      metricLines: string[],
      titleLinesArr: string[]
    ) => {
      const centerX = colX + colW / 2;
      let cy = boxY + 4.7;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(metricFontSizeDraw);
      doc.setTextColor(...whiteColor);
      for (const ml of metricLines) {
        doc.text(ml, centerX, cy, { align: 'center' });
        cy += 3.6;
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(5.5);
      doc.setTextColor(...bannerSoftText);
      for (const tl of titleLinesArr) {
        doc.text(tl, centerX, cy - 0.3, { align: 'center' });
        cy += 2.5;
      }
    };

    drawCalloutCol(boxX + 3.5, ach1ColW, ach1MetricLines, ach1TitleLines);

    if (topAch2) {
      const sepX = boxX + 3.5 + ach1ColW + 2.5;
      doc.setDrawColor(...bannerBorder);
      doc.setLineWidth(0.25);
      doc.line(sepX, boxY + 2.5, sepX, boxY + calloutH - 2.5);
      drawCalloutCol(sepX + 2.5, ach2ColW, ach2MetricLines, ach2TitleLines);
    }
  }

  // Draw Horizontal Divider Line inside Banner
  doc.setDrawColor(...bannerBorder);
  doc.setLineWidth(0.25);
  doc.line(marginX, dividerBannerY, marginX + contentWidth, dividerBannerY);

  // Render Contact & Web Links with Clickable Annotations
  const drawPlacedTokens = (tokens: PlacedToken[]) => {
    for (const tok of tokens) {
      doc.setFont('helvetica', tok.highlightGold ? 'bold' : 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...(tok.highlightGold ? bannerGoldText : bannerSoftText));
      doc.text(tok.label, tok.x, tok.y);

      if (tok.underline) {
        doc.setDrawColor(...(tok.highlightGold ? bannerGoldText : bannerBorder));
        doc.setLineWidth(0.2);
        doc.line(tok.x, tok.y + 0.6, tok.x + tok.w, tok.y + 0.6);
      }
      if (tok.url) {
        doc.link(tok.x, tok.y - 2.8, tok.w, 3.8, { url: tok.url });
      }
    }
  };

  drawPlacedTokens(contactLayout.placed);
  drawPlacedTokens(webLayout.placed);

  // ==========================================
  // 2. TWO-COLUMN GEOMETRY & PAGE CONTROLLERS
  // ==========================================
  const bodyStartYPage1 = headerHeight + 7;
  const bodyStartYContinuation = 14;
  const colGutter = 7;
  const leftX = marginX;
  const leftW = (contentWidth - colGutter) * 0.645;
  const dividerX = leftX + leftW + colGutter / 2;
  const rightX = dividerX + colGutter / 2;
  const rightW = contentWidth - leftW - colGutter;

  const renderColSectionHeader = (
    title: string,
    x: number,
    yPos: number,
    colW: number
  ): number => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(...primaryColor);
    doc.text(title.toUpperCase(), x, yPos);
    doc.setDrawColor(...cardBorderColor);
    doc.setLineWidth(0.25);
    doc.line(x, yPos + 1.4, x + colW, yPos + 1.4);
    return yPos + 5;
  };

  // ==========================================
  // 3. LEFT COLUMN: SUMMARY + EXPERIENCE
  // ==========================================
  let leftPage = 1;
  let yLeft = bodyStartYPage1;

  const ensureLeftSpace = (neededH: number): boolean => {
    if (yLeft + neededH > bottomLimit) {
      leftPage += 1;
      if (doc.getNumberOfPages() < leftPage) {
        doc.addPage();
      } else {
        doc.setPage(leftPage);
      }
      yLeft = bodyStartYContinuation;
      return true;
    }
    return false;
  };

  // 3A. Professional Summary
  if (data.personalInfo.summary) {
    yLeft = renderColSectionHeader(
      isEn ? 'Professional Summary' : 'Perfil Profesional',
      leftX,
      yLeft,
      leftW
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    doc.setTextColor(...bodyTextColor);
    const summaryLines = doc.splitTextToSize(data.personalInfo.summary, leftW);
    for (const line of summaryLines) {
      ensureLeftSpace(4);
      doc.text(line, leftX, yLeft);
      yLeft += 3.7;
    }
    yLeft += 3;
  }

  // 3B. Professional Experience (Reverse Chronological)
  const sortedExperiences = sortExperiencesChronologically(data.experiences || [], language);
  if (sortedExperiences.length > 0) {
    ensureLeftSpace(16);
    yLeft = renderColSectionHeader(
      isEn ? 'Professional Experience' : 'Experiencia Profesional',
      leftX,
      yLeft,
      leftW
    );

    for (const exp of sortedExperiences) {
      const endLabel = exp.isCurrent
        ? isEn
          ? 'Present'
          : 'Presente'
        : localizeDateLabel(exp.endDate, language);
      const startLabel = localizeDateLabel(exp.startDate, language);
      const dateStr = `${startLabel} \u2014 ${endLabel}`;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.4);
      const dateW = doc.getTextWidth(dateStr);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.6);
      const roleLines = doc.splitTextToSize(exp.role, leftW - dateW - 4);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      const companyLocText = exp.location
        ? `${exp.company}  \u00b7  ${exp.location}`
        : exp.company;
      const companyLines = doc.splitTextToSize(companyLocText, leftW);

      const highlightsList = exp.highlights || [];
      const firstTwoH = highlightsList
        .slice(0, highlightsList.length <= 2 ? 2 : 1)
        .reduce((acc, hl) => {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.7);
          return acc + doc.splitTextToSize(hl, leftW - 4).length * 3.45 + 0.6;
        }, 0);

      // Keep job header + initial bullets together so short jobs stay whole and roles never orphan
      const atomicBlockH =
        roleLines.length * 3.9 +
        companyLines.length * 3.6 +
        firstTwoH +
        2.5;

      const movedToNewPage = ensureLeftSpace(atomicBlockH);
      if (movedToNewPage) {
        yLeft = renderColSectionHeader(
          isEn ? 'Professional Experience (Continued)' : 'Continuación de Trayectoria Profesional',
          leftX,
          yLeft,
          leftW
        );
      }

      // Render Role & Date
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.6);
      doc.setTextColor(...darkTextColor);
      doc.text(roleLines[0] || '', leftX, yLeft);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.4);
      doc.setTextColor(...mutedTextColor);
      doc.text(dateStr, leftX + leftW - dateW, yLeft);
      yLeft += 3.9;

      for (let r = 1; r < roleLines.length; r++) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.6);
        doc.setTextColor(...darkTextColor);
        doc.text(roleLines[r], leftX, yLeft);
        yLeft += 3.9;
      }

      // Render Company (accent) & Location (muted)
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      const compSingleW = doc.getTextWidth(exp.company);
      doc.setFont('helvetica', 'normal');
      const locSuffix = exp.location ? `  \u00b7  ${exp.location}` : '';
      const locW = locSuffix ? doc.getTextWidth(locSuffix) : 0;

      if (compSingleW + locW <= leftW) {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...primaryColor);
        doc.text(exp.company, leftX, yLeft);
        if (locSuffix) {
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...bodyTextColor);
          doc.text(locSuffix, leftX + compSingleW, yLeft);
        }
        yLeft += 3.7;
      } else {
        doc.setFont('helvetica', 'bold');
        doc.setTextColor(...primaryColor);
        const compWrapped = doc.splitTextToSize(exp.company, leftW);
        for (const cw of compWrapped) {
          doc.text(cw, leftX, yLeft);
          yLeft += 3.5;
        }
        if (exp.location) {
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(...bodyTextColor);
          const locWrapped = doc.splitTextToSize(exp.location, leftW);
          for (const lw of locWrapped) {
            doc.text(lw, leftX, yLeft);
            yLeft += 3.5;
          }
        }
      }
      yLeft += 0.6;

      // Render Highlights
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.7);
      const bulletChar = '\u2022';
      for (const hl of exp.highlights || []) {
        const wrapped = doc.splitTextToSize(hl, leftW - 4);
        const bulletH = wrapped.length * 3.45 + 0.7;
        const pageChangedInBullet = ensureLeftSpace(Math.min(bulletH, 10));
        if (pageChangedInBullet) {
          yLeft = renderColSectionHeader(
            isEn ? 'Professional Experience (Continued)' : 'Continuación de Trayectoria Profesional',
            leftX,
            yLeft,
            leftW
          );
        }
        doc.setTextColor(...subtleTextColor);
        doc.text(bulletChar, leftX + 0.6, yLeft);
        doc.setTextColor(...bodyTextColor);
        for (let i = 0; i < wrapped.length; i++) {
          if (i > 0 && ensureLeftSpace(3.6)) {
            yLeft = renderColSectionHeader(
              isEn ? 'Professional Experience (Continued)' : 'Continuación de Trayectoria Profesional',
              leftX,
              yLeft,
              leftW
            );
          }
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(7.7);
          doc.setTextColor(...bodyTextColor);
          doc.text(wrapped[i], leftX + 3.5, yLeft);
          yLeft += 3.45;
        }
        yLeft += 0.5;
      }
      yLeft += 2.2;
    }
  }

  // ==========================================
  // 4. RIGHT SIDEBAR: PAGE 1 (ACHIEVEMENTS + COMPETENCIES)
  // ==========================================
  let rightPage = 1;
  doc.setPage(1);
  let yRight = bodyStartYPage1;

  const ensureRightSpace = (neededH: number) => {
    if (yRight + neededH > bottomLimit) {
      rightPage += 1;
      if (doc.getNumberOfPages() < rightPage) {
        doc.addPage();
      } else {
        doc.setPage(rightPage);
      }
      yRight = bodyStartYContinuation;
    }
  };

  // 4A. Key Achievements & Metrics Cards
  if (achievements.length > 0) {
    ensureRightSpace(18);
    yRight = renderColSectionHeader(
      isEn ? 'Key Achievements & Metrics' : 'Logros & Métricas',
      rightX,
      yRight,
      rightW
    );

    const cardPad = 2.4;
    const innerW = rightW - cardPad * 2;
    const titleColW = innerW * 0.45;
    const metricColW = innerW * 0.51;

    for (const ach of achievements) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      const tLines = doc.splitTextToSize(ach.title, titleColW);
      doc.setFontSize(7.8);
      const mLines = doc.splitTextToSize(ach.metric, metricColW);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.9);
      const dLines = doc.splitTextToSize(ach.description, innerW);

      const headerRows = Math.max(tLines.length, mLines.length);
      const cardH = cardPad * 2 + headerRows * 3.3 + dLines.length * 3.1 + 0.5;

      ensureRightSpace(cardH + 2);

      // Card container
      doc.setFillColor(...cardBgColor);
      doc.setDrawColor(...cardBorderColor);
      doc.setLineWidth(0.25);
      doc.roundedRect(rightX, yRight, rightW, cardH, 1.4, 1.4, 'FD');

      let cy = yRight + cardPad + 2.3;

      // Left title inside card
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(...headingTextColor);
      for (let i = 0; i < tLines.length; i++) {
        doc.text(tLines[i], rightX + cardPad, cy + i * 3.3);
      }

      // Right metric inside card (accent color)
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(...primaryColor);
      const metricX = rightX + cardPad + titleColW + innerW * 0.04;
      for (let i = 0; i < mLines.length; i++) {
        doc.text(mLines[i], metricX, cy + i * 3.3);
      }

      cy += headerRows * 3.3 + 0.6;

      // Description
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.9);
      doc.setTextColor(...mutedTextColor);
      for (const dl of dLines) {
        doc.text(dl, rightX + cardPad, cy);
        cy += 3.1;
      }

      yRight += cardH + 2.2;
    }
    yRight += 2;
  }

  // 4B. Core Technical Competencies
  if (data.skillCategories && data.skillCategories.length > 0) {
    ensureRightSpace(16);
    yRight = renderColSectionHeader(
      isEn ? 'Core Competencies' : 'Competencias Clave',
      rightX,
      yRight,
      rightW
    );

    for (const cat of data.skillCategories) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      const catNameLines = doc.splitTextToSize(cat.name, rightW);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.3);
      const skillLineGroups = cat.skills.map((s) => doc.splitTextToSize(s, rightW - 3.8));
      const firstSkillH = skillLineGroups.length > 0 ? skillLineGroups[0].length * 3.2 : 0;

      // Keep category heading with at least first skill
      ensureRightSpace(catNameLines.length * 3.4 + firstSkillH + 2);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(...headingTextColor);
      for (const cnl of catNameLines) {
        doc.text(cnl, rightX, yRight);
        yRight += 3.4;
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.3);
      for (const sLines of skillLineGroups) {
        ensureRightSpace(sLines.length * 3.2 + 0.5);
        // Accent dot matching web design
        doc.setFillColor(...primaryColor);
        doc.circle(rightX + 1.1, yRight - 0.9, 0.55, 'F');

        doc.setTextColor(...bodyTextColor);
        for (const sl of sLines) {
          doc.text(sl, rightX + 3.2, yRight);
          yRight += 3.2;
        }
      }
      yRight += 2.2;
    }
  }

  // ==========================================
  // 5. RIGHT SIDEBAR: PAGE 2+ (EDUCATION, CERTIFICATIONS, LANGUAGES)
  // ==========================================
  // Place Education, Certifications & Languages neatly on Page 2 Sidebar (matching Executive 2-page layout)
  if (rightPage < 2) {
    rightPage = 2;
    if (doc.getNumberOfPages() < 2) {
      doc.addPage();
    } else {
      doc.setPage(2);
    }
    yRight = bodyStartYContinuation;
  } else {
    yRight += 3;
  }

  // 5A. Education
  const sortedEducation = sortEducationChronologically(data.education || []);
  if (sortedEducation.length > 0) {
    ensureRightSpace(22);
    yRight = renderColSectionHeader(isEn ? 'Education' : 'Educación', rightX, yRight, rightW);

    const cardPad = 2.4;
    const innerW = rightW - cardPad * 2;
    for (const edu of sortedEducation) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      const degLines = doc.splitTextToSize(edu.degree, innerW);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.0);
      const instText = `${edu.institution} \u00b7 ${edu.graduationYear}`;
      const instLines = doc.splitTextToSize(instText, innerW);

      doc.setFontSize(6.9);
      const detLines = edu.details ? doc.splitTextToSize(edu.details, innerW) : [];

      const cardH =
        cardPad * 2 +
        degLines.length * 3.3 +
        instLines.length * 3.1 +
        (detLines.length > 0 ? detLines.length * 3.05 + 1.2 : 0);

      ensureRightSpace(cardH + 2);

      doc.setFillColor(...cardBgColor);
      doc.setDrawColor(...cardBorderColor);
      doc.setLineWidth(0.25);
      doc.roundedRect(rightX, yRight, rightW, cardH, 1.4, 1.4, 'FD');

      let cy = yRight + cardPad + 2.3;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(...darkTextColor);
      for (const dl of degLines) {
        doc.text(dl, rightX + cardPad, cy);
        cy += 3.3;
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.0);
      doc.setTextColor(...bodyTextColor);
      for (const il of instLines) {
        doc.text(il, rightX + cardPad, cy);
        cy += 3.1;
      }

      if (detLines.length > 0) {
        cy += 0.8;
        doc.setFontSize(6.9);
        doc.setTextColor(...mutedTextColor);
        for (const dtl of detLines) {
          doc.text(dtl, rightX + cardPad, cy);
          cy += 3.05;
        }
      }

      yRight += cardH + 2.5;
    }
    yRight += 2;
  }

  // 5B. Certifications
  const sortedCertifications = sortCertificationsChronologically(data.certifications || []);
  if (sortedCertifications.length > 0) {
    ensureRightSpace(18);
    yRight = renderColSectionHeader(
      isEn ? 'Certifications' : 'Certificaciones',
      rightX,
      yRight,
      rightW
    );

    const cardPad = 2.0;
    const innerW = rightW - cardPad * 2;
    for (const cert of sortedCertifications) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      const cNameLines = doc.splitTextToSize(cert.name, innerW);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      const issuerLine = `${cert.issuer}${cert.year ? ` (${cert.year})` : ''}`;
      const cIssuerLines = doc.splitTextToSize(issuerLine, innerW);

      const cardH = cardPad * 2 + cNameLines.length * 3.1 + cIssuerLines.length * 2.95;
      ensureRightSpace(cardH + 1.8);

      doc.setFillColor(...cardBgColor);
      doc.setDrawColor(...cardBorderColor);
      doc.setLineWidth(0.2);
      doc.roundedRect(rightX, yRight, rightW, cardH, 1.2, 1.2, 'FD');

      let cy = yRight + cardPad + 2.1;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...headingTextColor);
      for (const nl of cNameLines) {
        doc.text(nl, rightX + cardPad, cy);
        cy += 3.1;
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(...mutedTextColor);
      for (const il of cIssuerLines) {
        doc.text(il, rightX + cardPad, cy);
        cy += 2.95;
      }

      yRight += cardH + 1.8;
    }
    yRight += 2.2;
  }

  // 5C. Languages
  if (data.languages && data.languages.length > 0) {
    ensureRightSpace(14);
    yRight = renderColSectionHeader(isEn ? 'Languages' : 'Idiomas', rightX, yRight, rightW);

    for (const lang of data.languages) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.3);
      const prefix = `${lang.name}:`;
      const prefixW = doc.getTextWidth(prefix) + 1.4;

      doc.setFont('helvetica', 'normal');
      const levelLines = doc.splitTextToSize(lang.level, Math.max(rightW - prefixW, 25));
      ensureRightSpace(Math.max(1, levelLines.length) * 3.3 + 1);

      doc.setFont('helvetica', 'bold');
      doc.setTextColor(...headingTextColor);
      doc.text(prefix, rightX, yRight);

      doc.setFont('helvetica', 'normal');
      doc.setTextColor(...bodyTextColor);
      if (rightW - prefixW >= 25 && levelLines.length > 0) {
        doc.text(levelLines[0], rightX + prefixW, yRight);
        yRight += 3.3;
        for (let i = 1; i < levelLines.length; i++) {
          ensureRightSpace(3.3);
          doc.text(levelLines[i], rightX + 2, yRight);
          yRight += 3.3;
        }
      } else {
        yRight += 3.3;
        const wrappedAll = doc.splitTextToSize(lang.level, rightW);
        for (const wl of wrappedAll) {
          ensureRightSpace(3.3);
          doc.text(wl, rightX + 2, yRight);
          yRight += 3.3;
        }
      }
      yRight += 0.6;
    }
  }

  // ==========================================
  // 6. FINAL PASS: COLUMN DIVIDER & FOOTER ON ALL PAGES
  // ==========================================
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);

    // Subtle vertical divider between main column and sidebar
    const divTopY = p === 1 ? bodyStartYPage1 : bodyStartYContinuation;
    doc.setDrawColor(...cardBorderColor);
    doc.setLineWidth(0.25);
    doc.line(dividerX, divTopY, dividerX, pageHeight - 13);

    // Footer divider line & page indicator
    doc.setDrawColor(241, 245, 249);
    doc.setLineWidth(0.25);
    doc.line(marginX, pageHeight - 10.5, marginX + contentWidth, pageHeight - 10.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...subtleTextColor);
    const leftFooter = `${data.personalInfo.fullName}  \u2014  ${data.personalInfo.title}`;
    const rightFooter = `${isEn ? 'Page' : 'Página'} ${p} ${isEn ? 'of' : 'de'} ${totalPages}`;
    doc.text(leftFooter, marginX, pageHeight - 6.5);
    doc.text(rightFooter, marginX + contentWidth, pageHeight - 6.5, { align: 'right' });
  }

  const targetFileName =
    options.fileName ||
    `CV_Isaac_Gomez_Estrada_Technical_Artist_${language.toUpperCase()}.pdf`;

  doc.save(targetFileName);
}
