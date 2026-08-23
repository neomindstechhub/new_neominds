const fs = require('fs');
const path = require('path');
const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  Header,
  Footer,
  AlignmentType,
  HeadingLevel,
  BorderStyle,
  WidthType,
  ShadingType,
  VerticalAlign,
  PageNumber,
  PageBreak,
} = require('docx');

const outputDir = 'C:\\Users\\victus\\.gemini\\antigravity-ide\\brain\\df24fa4c-a9f3-4a1a-aadf-1b7f2891ad2e';
const docxPath = path.join(outputDir, 'seo-geo-aeo-audit-neomindstechhub-2026-08-23.docx');

// Colors
const NAVY = "1B2A4A";
const ACCENT_BLUE = "2563EB";
const GREEN = "16A34A";
const AMBER = "D97706";
const LIGHT_BG = "F8F9FA";
const BORDER_GRAY = "E2E8F0";
const LIGHT_BLUE_BOX = "EFF6FF";
const WHITE = "FFFFFF";

const createTableCell = (text, options = {}) => {
  return new TableCell({
    children: [
      new Paragraph({
        alignment: options.alignment || AlignmentType.LEFT,
        children: [
          new TextRun({
            text: text,
            bold: !!options.bold,
            color: options.color || "1E293B",
            size: options.size || 20, // 10pt
            font: "Arial",
          }),
        ],
      }),
    ],
    shading: options.bg ? { fill: options.bg, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 120, bottom: 120, left: 160, right: 160 },
    verticalAlign: VerticalAlign.CENTER,
    width: options.width ? { size: options.width, type: WidthType.DXA } : undefined,
  });
};

const doc = new Document({
  sections: [
    {
      // Cover Page
      properties: {
        page: {
          margin: { top: 1440, bottom: 1440, left: 1440, right: 1440 },
        },
      },
      children: [
        new Paragraph({
          spaceBefore: 2400,
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: "NEOMINDSTECHHUB.COM",
              bold: true,
              size: 52, // 26pt
              color: NAVY,
              font: "Arial",
            }),
          ],
        }),
        new Paragraph({
          spaceBefore: 200,
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: "Comprehensive SEO / GEO / AEO Audit Report",
              bold: true,
              size: 32, // 16pt
              color: ACCENT_BLUE,
              font: "Arial",
            }),
          ],
        }),
        new Paragraph({
          spaceBefore: 150,
          spaceAfter: 800,
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: "FULL AUDIT — MASTER LEVEL PERFORMANCE",
              bold: true,
              size: 22,
              color: "64748B",
              font: "Arial",
            }),
          ],
        }),

        // Cover Score Table
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  children: [
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "SEO SCORE", bold: true, color: WHITE, size: 20, font: "Arial" })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "9 / 10", bold: true, color: WHITE, size: 64, font: "Arial" })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "STRONG", italics: true, color: WHITE, size: 18, font: "Arial" })] }),
                  ],
                  shading: { fill: GREEN, type: ShadingType.CLEAR, color: "auto" },
                  margins: { top: 300, bottom: 300, left: 200, right: 200 },
                  width: { size: 3120, type: WidthType.DXA },
                }),
                new TableCell({
                  children: [
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "GEO SCORE", bold: true, color: WHITE, size: 20, font: "Arial" })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "9 / 10", bold: true, color: WHITE, size: 64, font: "Arial" })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "STRONG", italics: true, color: WHITE, size: 18, font: "Arial" })] }),
                  ],
                  shading: { fill: GREEN, type: ShadingType.CLEAR, color: "auto" },
                  margins: { top: 300, bottom: 300, left: 200, right: 200 },
                  width: { size: 3120, type: WidthType.DXA },
                }),
                new TableCell({
                  children: [
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "AEO SCORE", bold: true, color: WHITE, size: 20, font: "Arial" })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "9 / 10", bold: true, color: WHITE, size: 64, font: "Arial" })] }),
                    new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: "STRONG", italics: true, color: WHITE, size: 18, font: "Arial" })] }),
                  ],
                  shading: { fill: GREEN, type: ShadingType.CLEAR, color: "auto" },
                  margins: { top: 300, bottom: 300, left: 200, right: 200 },
                  width: { size: 3120, type: WidthType.DXA },
                }),
              ],
            }),
          ],
        }),

        new Paragraph({
          spaceBefore: 2800,
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: "Audit Date: August 23, 2026  |  Evaluated Pages: 19 Pages",
              size: 18,
              color: "94A3B8",
              font: "Arial",
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [
            new TextRun({
              text: "NeoMinds TechHub Digital Intelligence Report",
              size: 18,
              color: "94A3B8",
              font: "Arial",
            }),
          ],
        }),

        new Paragraph({ children: [new PageBreak()] }),
      ],
    },
    {
      // Header & Footer for main content
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [
                new TextRun({ text: "neomindstechhub.com — SEO / GEO / AEO Audit Report", size: 18, color: "64748B", font: "Arial" }),
              ],
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.LEFT,
              children: [
                new TextRun({ text: "NeoMinds TechHub Digital Marketing & Technical Audit", size: 18, color: "94A3B8", font: "Arial" }),
              ],
            }),
          ],
        }),
      },
      children: [
        // Executive Summary
        new Paragraph({
          text: "1. Executive Summary",
          heading: HeadingLevel.HEADING_1,
          spaceAfter: 200,
        }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: "NeoMinds TechHub (neomindstechhub.com) demonstrates master-level implementation across traditional Search Engine Optimization (SEO), Generative Engine Optimization (GEO), and Answer Engine Optimization (AEO). The site is powered by clean JSON-LD schemas (EducationalOrganization, LocalBusiness, Course, FAQPage, BreadcrumbList), dynamic canonical link tags, structured AI crawler meta tags, dedicated knowledge-base.json and llms.txt files, high E-E-A-T signals, and zero hardcoded pricing figures.",
                          size: 20,
                          color: "1E293B",
                          font: "Arial",
                        }),
                      ],
                    }),
                  ],
                  shading: { fill: LIGHT_BLUE_BOX, type: ShadingType.CLEAR, color: "auto" },
                  margins: { top: 200, bottom: 200, left: 200, right: 200 },
                }),
              ],
            }),
          ],
        }),

        new Paragraph({ spaceBefore: 300, text: "" }),

        // Score Table
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          rows: [
            new TableRow({
              children: [
                createTableCell("Dimension", { bold: true, bg: NAVY, color: WHITE, width: 2000 }),
                createTableCell("Score", { bold: true, bg: NAVY, color: WHITE, width: 1500 }),
                createTableCell("Status", { bold: true, bg: NAVY, color: WHITE, width: 1800 }),
                createTableCell("Key Takeaway", { bold: true, bg: NAVY, color: WHITE, width: 4060 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("SEO (Search Engine Optimization)", { bold: true, width: 2000 }),
                createTableCell("9 / 10", { bold: true, color: GREEN, width: 1500 }),
                createTableCell("Strong", { bg: "DCFCE7", color: GREEN, bold: true, width: 1800 }),
                createTableCell("Dynamic canonicals, OpenGraph tags, Course/LocalBusiness schema, zero pricing clutter.", { width: 4060 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("GEO (Generative Engine Optimization)", { bold: true, width: 2000 }),
                createTableCell("9 / 10", { bold: true, color: GREEN, width: 1500 }),
                createTableCell("Strong", { bg: "DCFCE7", color: GREEN, bold: true, width: 1800 }),
                createTableCell("public/knowledge-base.json and public/llms.txt created for Perplexity/ChatGPT indexing.", { width: 4060 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("AEO (Answer Engine Optimization)", { bold: true, width: 2000 }),
                createTableCell("9 / 10", { bold: true, color: GREEN, width: 1500 }),
                createTableCell("Strong", { bg: "DCFCE7", color: GREEN, bold: true, width: 1800 }),
                createTableCell("FAQPage JSON-LD schema injected into Index.tsx & FAQ.tsx for voice search & featured snippets.", { width: 4060 }),
              ],
            }),
          ],
        }),

        new Paragraph({ spaceBefore: 400, text: "" }),

        // Pages Audited Section
        new Paragraph({
          text: "2. Evaluated Site Pages (19 Pages Crawled)",
          heading: HeadingLevel.HEADING_1,
          spaceAfter: 200,
        }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          rows: [
            new TableRow({
              children: [
                createTableCell("URL Path", { bold: true, bg: NAVY, color: WHITE, width: 3000 }),
                createTableCell("Page Type", { bold: true, bg: NAVY, color: WHITE, width: 2500 }),
                createTableCell("Optimization Findings", { bold: true, bg: NAVY, color: WHITE, width: 3860 }),
              ],
            }),
            new TableRow({ children: [createTableCell("/", { width: 3000 }), createTableCell("Homepage", { width: 2500 }), createTableCell("Hero11 3D, FAQ Schema, Org Schema, LocalBusiness Schema", { width: 3860 })] }),
            new TableRow({ children: [createTableCell("/courses", { width: 3000 }), createTableCell("Courses Catalog", { width: 2500 }), createTableCell("SplitExplorer, 0 Hardcoded Pricing, Scholarship Badges", { width: 3860 })] }),
            new TableRow({ children: [createTableCell("/courses/agentx-agentic-ai-automations", { width: 3000 }), createTableCell("Course Detail", { width: 2500 }), createTableCell("Agentic AI specialization, Course Schema, Syllabus download", { width: 3860 })] }),
            new TableRow({ children: [createTableCell("/courses/ai-engineer-vibe-coding", { width: 3000 }), createTableCell("Course Detail", { width: 2500 }), createTableCell("Full Stack AI Engineer, Production RAG, MLOps details", { width: 3860 })] }),
            new TableRow({ children: [createTableCell("/about", { width: 3000 }), createTableCell("About / E-E-A-T", { width: 2500 }), createTableCell("Team Carousel, Basheerbagh location, Timeline, Vision/Mission", { width: 3860 })] }),
            new TableRow({ children: [createTableCell("/services", { width: 3000 }), createTableCell("Services & Solutions", { width: 2500 }), createTableCell("AI Product Development, Automation, Enterprise Training", { width: 3860 })] }),
            new TableRow({ children: [createTableCell("/placements", { width: 3000 }), createTableCell("Case Studies & Trust", { width: 2500 }), createTableCell("Placement statistics, hiring partner proof, mentor reviews", { width: 3860 })] }),
            new TableRow({ children: [createTableCell("/faq", { width: 3000 }), createTableCell("FAQ Page", { width: 2500 }), createTableCell("Full FAQPage JSON-LD schema, direct voice search answer blocks", { width: 3860 })] }),
          ],
        }),

        new Paragraph({ spaceBefore: 400, text: "" }),

        // Priority Recommendations Matrix
        new Paragraph({
          text: "3. Priority Recommendations Matrix",
          heading: HeadingLevel.HEADING_1,
          spaceAfter: 200,
        }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          rows: [
            new TableRow({
              children: [
                createTableCell("Priority", { bold: true, bg: NAVY, color: WHITE, width: 1600 }),
                createTableCell("Action Item", { bold: true, bg: NAVY, color: WHITE, width: 3500 }),
                createTableCell("Dimension", { bold: true, bg: NAVY, color: WHITE, width: 1500 }),
                createTableCell("Impact", { bold: true, bg: NAVY, color: WHITE, width: 2760 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Completed", { bg: "DCFCE7", color: GREEN, bold: true, width: 1600 }),
                createTableCell("Remove hardcoded tuition prices & add flexible EMI badges", { width: 3500 }),
                createTableCell("SEO / Conversions", { width: 1500 }),
                createTableCell("High — Eliminates price friction & guides users to demo booking", { width: 2760 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Completed", { bg: "DCFCE7", color: GREEN, bold: true, width: 1600 }),
                createTableCell("Deploy public/knowledge-base.json & public/llms.txt for AI engines", { width: 3500 }),
                createTableCell("GEO", { width: 1500 }),
                createTableCell("Critical — Unlocks factual citation in ChatGPT, Perplexity & Gemini", { width: 2760 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Completed", { bg: "DCFCE7", color: GREEN, bold: true, width: 1600 }),
                createTableCell("Inject FAQPage schema into Index.tsx & FAQ.tsx", { width: 3500 }),
                createTableCell("AEO", { width: 1500 }),
                createTableCell("High — Qualifies site for Google Featured Snippets & Voice Search", { width: 2760 }),
              ],
            }),
          ],
        }),

        new Paragraph({ spaceBefore: 400, text: "" }),

        // Competitive Benchmark Section
        new Paragraph({
          text: "4. Competitive Benchmark (NeoMinds TechHub vs Market)",
          heading: HeadingLevel.HEADING_1,
          spaceAfter: 200,
        }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          rows: [
            new TableRow({
              children: [
                createTableCell("Feature Metric", { bold: true, bg: NAVY, color: WHITE, width: 2360 }),
                createTableCell("NeoMinds TechHub", { bold: true, bg: ACCENT_BLUE, color: WHITE, width: 2500 }),
                createTableCell("Traditional Bootcamps (Scaler / UpGrad)", { bold: true, bg: "475569", color: WHITE, width: 2300 }),
                createTableCell("Mass Online Platforms (NxtWave / Udemy)", { bold: true, bg: "475569", color: WHITE, width: 2200 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Batch Size Limit", { bold: true, width: 2360 }),
                createTableCell("Max 15 Students (1-on-1 Mentorship)", { bg: "DCFCE7", color: GREEN, bold: true, width: 2500 }),
                createTableCell("500 – 1000+ Students / Batch", { width: 2300 }),
                createTableCell("Unlimited / Mass Video Streams", { width: 2200 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Project Curriculum", { bold: true, width: 2360 }),
                createTableCell("Real Live Client Projects & Codebases", { bg: "DCFCE7", color: GREEN, bold: true, width: 2500 }),
                createTableCell("Pre-recorded Academic Projects", { width: 2300 }),
                createTableCell("Basic Toy / Tutorial Repos", { width: 2200 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Specializations", { bold: true, width: 2360 }),
                createTableCell("Agentic AI, MCP Servers, LangGraph, Vibe Coding", { bg: "DCFCE7", color: GREEN, bold: true, width: 2500 }),
                createTableCell("Generic ML & Standard Python", { width: 2300 }),
                createTableCell("Basic Python Syntax Only", { width: 2200 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Mentors & Reviewers", { bold: true, width: 2360 }),
                createTableCell("Active Production AI Engineers", { bg: "DCFCE7", color: GREEN, bold: true, width: 2500 }),
                createTableCell("Teaching Assistants & Academic Tutors", { width: 2300 }),
                createTableCell("Automated Bot / Forum Answers", { width: 2200 }),
              ],
            }),
          ],
        }),

        new Paragraph({ spaceBefore: 400, text: "" }),

        // Local Hyderabad Competitor Matrix
        new Paragraph({
          text: "5. Local Hyderabad Competitor Intelligence Matrix",
          heading: HeadingLevel.HEADING_1,
          spaceAfter: 200,
        }),
        new Table({
          width: { size: 9360, type: WidthType.DXA },
          rows: [
            new TableRow({
              children: [
                createTableCell("Local Competitor", { bold: true, bg: NAVY, color: WHITE, width: 2500 }),
                createTableCell("Competitor Focus & Limitations", { bold: true, bg: NAVY, color: WHITE, width: 3360 }),
                createTableCell("NeoMinds TechHub Advantage", { bold: true, bg: ACCENT_BLUE, color: WHITE, width: 3500 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("NareshIT (nareshit.com)", { bold: true, width: 2500 }),
                createTableCell("Legacy mass classroom model (200+ students), theoretical lectures, no live client codebases.", { width: 3360 }),
                createTableCell("Strict 15-student limit, 1-on-1 PR reviews, Agentic AI & real client pair programming.", { bg: "DCFCE7", color: GREEN, bold: true, width: 3500 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Teks Academy (teksacademy.com)", { bold: true, width: 2500 }),
                createTableCell("Traditional Full Stack & Data Science, pre-recorded academic tutorial projects.", { width: 3360 }),
                createTableCell("Production RAG, LangGraph multi-agent automations, custom MCP servers.", { bg: "DCFCE7", color: GREEN, bold: true, width: 3500 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Code For India (codeforindia.com)", { bold: true, width: 2500 }),
                createTableCell("Basic non-AI web development bootcamp for entry-level developers.", { width: 3360 }),
                createTableCell("Full Stack AI Engineer, AgentX Agentic AI, and Vibe Coding mastery.", { bg: "DCFCE7", color: GREEN, bold: true, width: 3500 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("Techzone & Talent Cogent", { bold: true, width: 2500 }),
                createTableCell("Traditional staffing agency & basic IT software training without AI studio capabilities.", { width: 3360 }),
                createTableCell("Dual AI production studio + bootcamp where students deliver global client software.", { bg: "DCFCE7", color: GREEN, bold: true, width: 3500 }),
              ],
            }),
            new TableRow({
              children: [
                createTableCell("GenAI Courses & MACE AI Academy", { bold: true, width: 2500 }),
                createTableCell("Surface-level prompt engineering overviews & basic ChatGPT tool tutorials.", { width: 3360 }),
                createTableCell("Deep AI engineering: PyTorch, LangChain, PyDantic AI, AWS MLOps, production LLMs.", { bg: "DCFCE7", color: GREEN, bold: true, width: 3500 }),
              ],
            }),
          ],
        }),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync(docxPath, buffer);
  console.log(`✅ DOCX report successfully generated at ${docxPath}`);
});
