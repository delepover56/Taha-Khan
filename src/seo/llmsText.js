import { PAGE_METADATA, SITE, absoluteUrl } from "./siteMetadata.js";
import { getProjectSummary } from "../lib/projects.js";

// Build only: a plain-text summary for AI assistants, made from the same data as the pages.
export const buildLlmsText = ({ aboutData, resumeData, projectsData }) => {
  const list = (items) => items.join("\n");
  const pages = ["/", "/resume", "/portfolio", "/contact"].map((route) => PAGE_METADATA[route]);

  return `# ${SITE.shortName}

> ${PAGE_METADATA["/"].description}

- Full name: ${SITE.fullName}
- Role: ${SITE.role}
- Location: ${SITE.location} (works remotely)
- Contact: ${SITE.emailAddress}, ${absoluteUrl("/contact")}
- Profiles: ${SITE.socialLinks.join(", ")}
- Last updated: ${SITE.dateModified}

## Pages

${list(pages.map((page) => `- [${page.breadcrumbName}](${absoluteUrl(page.path)}): ${page.description}`))}

## Experience

${list(resumeData.experience.items.map((job) => `- ${job.title}, ${job.place} (${job.period}): ${job.note}`))}

## Education and certifications

${list(
  resumeData.certifications.items
    .filter((item) => item.category)
    .map((item) => `- ${item.link ? `[${item.title}](${item.link})` : item.title}, ${item.place}. ${item.period}.`)
)}

## Skills

${list(resumeData.skills.groups.map((group) => `- ${group.title}: ${group.items.join(", ")}`))}

## Projects

${list(
  projectsData.map(
    (project) =>
      `- ${project.link ? `[${project.name}](${project.link})` : project.name}: ${getProjectSummary(project)} Built with ${project.stack.join(", ")}.`
  )
)}

## Common questions

${aboutData.faqSection.items.map(({ question, answer }) => `### ${question}\n\n${answer}`).join("\n\n")}
`;
};
