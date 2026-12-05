import PageHero from "@/components/site/PageHero";
import InternshipForm from "@/components/site/InternshipForm";

export const metadata = { alternates: { canonical: "/internships/apply" }, title: "Apply for Internship", description: "Apply online for an AI, ML, Data Science, GenAI, Cloud or Full Stack internship at Kongu A2 Technologies." };

export default function Apply() {
  return (
    <>
      <PageHero kicker="Internship application" title="Apply for an internship" sub="Takes about 3 minutes. You'll get an application ID to track your status." />
      <section className="section"><div className="wrap max-w-[860px]"><div className="glass p-6 sm:p-10"><InternshipForm /></div></div></section>
    </>
  );
}
