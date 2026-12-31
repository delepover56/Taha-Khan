import { useEffect } from "react";
import DividedColumns from "@/components/DividedColumns";
import PageIntro from "@/components/layout/PageIntro";
import ResumeCertifications from "@/components/resume/ResumeCertifications";
import ResumeSection from "@/components/resume/ResumeSection";
import ResumeSkills from "@/components/resume/ResumeSkills";
import ResumeTimeline from "@/components/resume/ResumeTimeline";
import { useAppLoader } from "@/context/loaderContext";
import resumeData from "@/data/resumeData.json";
import "@/components/resume/resume.css";

const { intro, experience, certifications, education, skills, learning, download } = resumeData;

const Resume = () => {
  const { markRouteReady } = useAppLoader();

  useEffect(() => {
    markRouteReady();
  }, [markRouteReady]);

  return (
    <article aria-labelledby="resume-heading" className="flex flex-col gap-8 lg:gap-10">
      <PageIntro id="resume-heading" title={intro.title}>
        <p className="copy">{intro.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {intro.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </PageIntro>

      <ResumeSection id="experience-heading" title={experience.title} summary={experience.summary}>
        <ResumeTimeline items={experience.items} />
      </ResumeSection>

      <ResumeSection
        id="certifications-heading"
        title={certifications.title}
        summary={certifications.summary}
      >
        <ResumeCertifications items={certifications.items} />
      </ResumeSection>

      <ResumeSection id="education-heading" title={education.title} summary={education.summary}>
        <ResumeTimeline items={education.items} />
      </ResumeSection>

      <ResumeSection id="skills-heading" title={skills.title} summary={skills.summary}>
        <ResumeSkills groups={skills.groups} />
      </ResumeSection>

      <section aria-labelledby="learning-heading" className="spot panel p-5 md:p-8">
        <h2 id="learning-heading" className="title-lg text-[1.625rem]">
          {learning.title}
        </h2>
        <p className="copy mt-2 max-w-[62ch]">{learning.summary}</p>
        <DividedColumns items={learning.items} className="mt-6" />
      </section>

      <section
        aria-labelledby="download-heading"
        className="download spot panel flex flex-col gap-5 p-5 md:flex-row md:items-center md:justify-between md:gap-10 md:p-8"
      >
        <div aria-hidden="true" className="download__light" />
        <div>
          <h2 id="download-heading" className="title-lg text-[1.625rem]">
            {download.title}
          </h2>
          <p className="copy mt-2 max-w-[56ch]">{download.text}</p>
        </div>
        <a href={download.href} download className="btn btn-solid shrink-0">
          {download.label}
        </a>
      </section>
    </article>
  );
};

export default Resume;
