import Section from "@/components/ui/Section";
import CaseStudyGrid from "./CaseStudyGrid";

export default function CaseStudies() {
    return (
        <Section id="case-studies" title="Case studies" intro="The problem, the decisions and what they cost.">
            <CaseStudyGrid headingLevel="h3" />
        </Section>
    );
}
