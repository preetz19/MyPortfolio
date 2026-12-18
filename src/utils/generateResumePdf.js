import { jsPDF } from 'jspdf'
import { PORTFOLIO_DATA } from '../data/portfolioData.js'

const PAGE_WIDTH = 210
const PAGE_HEIGHT = 297
const MARGIN_X = 14
const MARGIN_TOP = 14
const MARGIN_BOTTOM = 14
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2
const LINE_HEIGHT = 4.4

const COLORS = {
  black: [15, 23, 42],
  body: [24, 24, 27],
  muted: [71, 85, 105],
  rule: [148, 163, 184],
}

function createPdfContext() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  let y = MARGIN_TOP

  const ensureSpace = (neededHeight = 10) => {
    if (y + neededHeight > PAGE_HEIGHT - MARGIN_BOTTOM) {
      doc.addPage()
      y = MARGIN_TOP
    }
  }

  const addSectionHeading = (title) => {
    ensureSpace(13)
    y += 3
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10.5)
    doc.setTextColor(...COLORS.black)
    doc.text(title.toUpperCase(), MARGIN_X, y)
    y += 1.5
    doc.setDrawColor(...COLORS.rule)
    doc.setLineWidth(0.3)
    doc.line(MARGIN_X, y, PAGE_WIDTH - MARGIN_X, y)
    y += 4.5
  }

  const addParagraph = (text, options = {}) => {
    if (!text) return
    const {
      fontSize = 9.5,
      style = 'normal',
      color = COLORS.body,
      lineGap = LINE_HEIGHT,
      afterGap = 1.5,
      indent = 0,
    } = options

    doc.setFont('helvetica', style)
    doc.setFontSize(fontSize)
    doc.setTextColor(...color)

    const lines = doc.splitTextToSize(String(text), CONTENT_WIDTH - indent)
    for (const line of lines) {
      ensureSpace(lineGap + 0.5)
      doc.text(line, MARGIN_X + indent, y)
      y += lineGap
    }
    y += afterGap
  }

  /**
   * Renders a header line with bold left title (and optional normal/muted suffix)
   * and italic right-aligned date/meta.
   */
  const addSplitRow = ({
    boldLeft,
    normalLeft = '',
    rightText = '',
    minBlockHeight = 11,
  }) => {
    ensureSpace(minBlockHeight)

    let cursorX = MARGIN_X
    doc.setFont('helvetica', 'italic')
    doc.setFontSize(9.3)
    const rightWidth = rightText ? doc.getTextWidth(String(rightText)) : 0
    const rightReserved = rightText ? rightWidth + 6 : 0
    const maxLeftWidth = Math.max(CONTENT_WIDTH - rightReserved, 48)

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(10)
    doc.setTextColor(...COLORS.black)
    const boldText = String(boldLeft || '')
    const boldWidth = doc.getTextWidth(boldText)

    if (boldWidth <= maxLeftWidth) {
      doc.text(boldText, cursorX, y)
      cursorX += boldWidth

      if (normalLeft) {
        doc.setFont('helvetica', 'normal')
        doc.setFontSize(9.5)
        doc.setTextColor(...COLORS.body)
        const remaining = maxLeftWidth - boldWidth
        const suffixLines = doc.splitTextToSize(String(normalLeft), Math.max(remaining, 24))
        if (remaining >= 24) {
          doc.text(suffixLines[0], cursorX, y)
        } else {
          y += 4.3
          ensureSpace(5)
          doc.text(suffixLines[0], MARGIN_X, y)
        }
      }
    } else {
      const wrapped = doc.splitTextToSize(
        normalLeft ? `${boldText}${normalLeft}` : boldText,
        maxLeftWidth,
      )
      doc.text(wrapped[0], MARGIN_X, y)
      for (let i = 1; i < wrapped.length; i += 1) {
        y += 4.3
        ensureSpace(5)
        doc.text(wrapped[i], MARGIN_X, y)
      }
    }

    if (rightText) {
      doc.setFont('helvetica', 'italic')
      doc.setFontSize(9.3)
      doc.setTextColor(...COLORS.muted)
      doc.text(String(rightText), PAGE_WIDTH - MARGIN_X, y, { align: 'right' })
    }

    y += 4.5
  }

  const addBullet = (text, indent = 2.5) => {
    if (!text) return
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9.5)
    doc.setTextColor(...COLORS.body)

    const bulletChar = '•'
    const textOffset = indent + 3.5
    const lines = doc.splitTextToSize(String(text), CONTENT_WIDTH - textOffset)

    lines.forEach((line, index) => {
      ensureSpace(LINE_HEIGHT)
      if (index === 0) {
        doc.text(bulletChar, MARGIN_X + indent, y)
      }
      doc.text(line, MARGIN_X + textOffset, y)
      y += LINE_HEIGHT
    })
  }

  const addInlineLabelValue = (label, value) => {
    if (!label || !value) return
    const labelText = `${label}: `
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9.5)
    const labelWidth = doc.getTextWidth(labelText)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(9.5)

    const firstLineMax = CONTENT_WIDTH - labelWidth
    const words = String(value).split(/\s+/)
    let firstLine = ''
    let idx = 0

    while (idx < words.length) {
      const candidate = firstLine ? `${firstLine} ${words[idx]}` : words[idx]
      if (doc.getTextWidth(candidate) <= firstLineMax) {
        firstLine = candidate
        idx += 1
      } else {
        break
      }
    }

    ensureSpace(LINE_HEIGHT + 1)
    doc.setFont('helvetica', 'bold')
    doc.setTextColor(...COLORS.black)
    doc.text(labelText, MARGIN_X, y)

    doc.setFont('helvetica', 'normal')
    doc.setTextColor(...COLORS.body)
    if (firstLine) {
      doc.text(firstLine, MARGIN_X + labelWidth, y)
    }
    y += LINE_HEIGHT

    if (idx < words.length) {
      const rest = words.slice(idx).join(' ')
      const wrappedRest = doc.splitTextToSize(rest, CONTENT_WIDTH - 2)
      for (const line of wrappedRest) {
        ensureSpace(LINE_HEIGHT)
        doc.text(line, MARGIN_X + 2, y)
        y += LINE_HEIGHT
      }
    }
  }

  const addGap = (mm = 1.8) => {
    y += mm
  }

  return {
    doc,
    setY: (nextY) => {
      y = nextY
    },
    addSectionHeading,
    addParagraph,
    addSplitRow,
    addBullet,
    addInlineLabelValue,
    addGap,
  }
}

/**
 * Generates an ATS-friendly resume PDF styled after the clean reference layout
 * using the single source of truth from portfolioData.js.
 *
 * Strict privacy rules:
 * - Header displays ONLY "PREETHI V"
 * - Never includes phone number, email, or contact details in header
 */
export function buildResumePdf(data = PORTFOLIO_DATA) {
  const ctx = createPdfContext()
  const { doc } = ctx

  // 1. Prominent Centered Name Header ONLY
  const displayName = (data?.siteMeta?.brand || 'PREETHI V').toUpperCase()
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(18)
  doc.setTextColor(0, 0, 0)
  doc.text(displayName, PAGE_WIDTH / 2, 18, { align: 'center' })

  ctx.setY(23)

  // 2. Professional Summary
  const summaryParagraphs = data?.about?.paragraphs ?? []
  if (summaryParagraphs.length > 0) {
    ctx.addSectionHeading('Professional Summary')
    summaryParagraphs.forEach((paragraph) => {
      ctx.addParagraph(paragraph, { fontSize: 9.5, afterGap: 1.4 })
    })
  }

  // 3. Professional Experience
  const experiences = data?.experience?.items ?? []
  if (experiences.length > 0) {
    ctx.addSectionHeading('Professional Experience')
    experiences.forEach((exp) => {
      const companyPart = [exp.company, exp.location].filter(Boolean).join(', ')
      const rightDate = exp.status
        ? `${exp.duration} (${exp.status})`
        : exp.duration

      ctx.addSplitRow({
        boldLeft: exp.designation,
        normalLeft: companyPart ? `, ${companyPart}` : '',
        rightText: rightDate,
        minBlockHeight: 13,
      })

      if (exp.description) {
        ctx.addBullet(exp.description)
      }
      ctx.addGap(2)
    })
  }

  // 4. Projects
  const projects = data?.projects?.items ?? []
  if (projects.length > 0) {
    ctx.addSectionHeading('Projects')
    projects.forEach((project) => {
      const titleSuffix = project.category ? ` (${project.category})` : ''
      const rightMeta = project.duration || project.meta || ''

      ctx.addSplitRow({
        boldLeft: project.title,
        normalLeft: titleSuffix,
        rightText: rightMeta,
        minBlockHeight: 13,
      })

      if (project.technologies?.length) {
        ctx.addParagraph(project.technologies.join(', '), {
          fontSize: 9.2,
          style: 'italic',
          color: COLORS.muted,
          afterGap: 1,
        })
      }

      if (project.recognition) {
        ctx.addBullet(`Recognition: ${project.recognition}.`)
      }

      if (project.description) {
        ctx.addBullet(project.description)
      }

      if (project.features?.length) {
        ctx.addBullet(`Key features: ${project.features.join(', ')}.`)
      }

      ctx.addGap(2)
    })
  }

  // 5. Skills
  const skillCategories = data?.skills?.categories ?? []
  if (skillCategories.length > 0) {
    ctx.addSectionHeading('Skills')
    skillCategories.forEach((category) => {
      const names = (category.items ?? []).map((item) =>
        typeof item === 'string' ? item : item.name,
      )
      if (names.length > 0) {
        ctx.addInlineLabelValue(category.title, names.join(', '))
      }
    })
    ctx.addGap(1.5)
  }

  // 6. Education
  const educationItems = data?.education?.items ?? []
  if (educationItems.length > 0) {
    ctx.addSectionHeading('Education')
    educationItems.forEach((edu) => {
      const details = [edu.institution, edu.score].filter(Boolean).join('  |  ')
      ctx.addSplitRow({
        boldLeft: edu.degree,
        normalLeft: details ? `  |  ${details}` : '',
        rightText: edu.duration || '',
        minBlockHeight: 7,
      })
    })
    ctx.addGap(1)
  }

  // 7. Certifications
  const certifications = data?.certifications?.items ?? []
  if (certifications.length > 0) {
    ctx.addSectionHeading('Certifications')
    certifications.forEach((cert) => {
      const label = cert.issuer ? `${cert.title} — ${cert.issuer}` : cert.title
      ctx.addBullet(label)
    })
    ctx.addGap(1.5)
  }

  // 8. Achievements
  const achievements = data?.achievements?.items ?? []
  if (achievements.length > 0) {
    ctx.addSectionHeading('Achievements')
    achievements.forEach((item) => {
      ctx.addSplitRow({
        boldLeft: item.title,
        rightText: item.meta || '',
        minBlockHeight: 10,
      })
      if (item.description) {
        ctx.addBullet(item.description)
      }
      ctx.addGap(1.2)
    })
  }

  // 9. Languages
  const languages = data?.languages?.items ?? []
  if (languages.length > 0) {
    ctx.addSectionHeading('Languages')
    const formatted = languages
      .map((item) => `${item.language} (${item.proficiency})`)
      .join('  •  ')
    ctx.addParagraph(formatted, { fontSize: 9.5, afterGap: 1.5 })
  }

  // 10. Any future custom sections added to EXTRA_SECTIONS
  const extraSections = data?.extraSections ?? []
  extraSections.forEach((section) => {
    if (!section?.items?.length) return
    ctx.addSectionHeading(section.title || 'Additional Information')
    section.items.forEach((item) => {
      if (item.title) {
        ctx.addSplitRow({
          boldLeft: item.title,
          rightText: item.meta || '',
          minBlockHeight: 10,
        })
      }
      if (item.tags?.length) {
        ctx.addParagraph(item.tags.join(', '), {
          fontSize: 9.2,
          style: 'italic',
          color: COLORS.muted,
          afterGap: 1,
        })
      }
      if (item.description) {
        ctx.addBullet(item.description)
      }
      if (item.bullets?.length) {
        item.bullets.forEach((bullet) => ctx.addBullet(bullet))
      }
      ctx.addGap(1.5)
    })
  })

  return doc
}

export function createResumePdfBlobUrl(data = PORTFOLIO_DATA) {
  const doc = buildResumePdf(data)
  const blob = doc.output('blob')
  return URL.createObjectURL(blob)
}

export function downloadResumePdf(data = PORTFOLIO_DATA) {
  const doc = buildResumePdf(data)
  const fileBase = (data?.siteMeta?.brand || 'Preethi V')
    .trim()
    .replace(/\s+/g, '_')
  doc.save(`${fileBase}_Resume.pdf`)
}
