import { Nav } from "@/components/public/nav";
import { Hero } from "@/components/public/hero";
import { About } from "@/components/public/about";
import { Skills } from "@/components/public/skills";
import { Experience } from "@/components/public/experience";
import { Projects } from "@/components/public/projects";
import { Achievements } from "@/components/public/achievements";
import { Education } from "@/components/public/education";
import { Contact } from "@/components/public/contact";
import { Footer } from "@/components/public/footer";
import { getPortfolioData } from "@/lib/data";

// Revalidate the page periodically so admin edits show up without a redeploy.
export const revalidate = 60;

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <>
      <Nav profile={data.profile} />
      <main>
        <Hero profile={data.profile} socials={data.socials} />
        <About
          profile={data.profile}
          yearsExperience="2+ yrs"
          projectCount={data.projects.length}
        />
        <Skills skills={data.skills} />
        <Experience items={data.experience} />
        <Projects projects={data.projects} />
        <Achievements
          achievements={data.achievements}
          certifications={data.certifications}
        />
        <Education items={data.education} />
        <Contact profile={data.profile} socials={data.socials} />
      </main>
      <Footer profile={data.profile} socials={data.socials} />
    </>
  );
}
