/**
 * Storyset illustrations (Amico style), recoloured to the GLC palette
 * (olive / deep green / cream / tan / burnt orange), background layer
 * removed so they stand card-less on the page, bundled locally — see
 * docs/illustrations-storyset.md for sources and licence notes.
 * Attribution: "Illustrations by Storyset" in the site footer.
 */
// Hero illustration lives in public/ so index.html can preload it before JS runs.
const leadership = "/images/leadership.svg";
import coaching from "@/assets/storyset/coaching.svg";
import businessStrategy from "@/assets/storyset/business-strategy.svg";
import teamWork from "@/assets/storyset/team-work.svg";
import process from "@/assets/storyset/process.svg";
import bookLover from "@/assets/storyset/book-lover.svg";
import schedule from "@/assets/storyset/schedule.svg";
import blogging from "@/assets/storyset/blogging.svg";
import error404 from "@/assets/storyset/404-error.svg";
import contactUs from "@/assets/storyset/contact-us.svg";
import questions from "@/assets/storyset/questions.svg";
import ceo from "@/assets/storyset/ceo.svg";
import meeting from "@/assets/storyset/meeting.svg";
import cityHall from "@/assets/storyset/city-hall.svg";
import businessGrowth from "@/assets/storyset/business-growth.svg";
import volunteering from "@/assets/storyset/volunteering.svg";
import education from "@/assets/storyset/education.svg";
import partnership from "@/assets/storyset/partnership.svg";
import sharedGoals from "@/assets/storyset/shared-goals.svg";

interface ArtProps {
  className?: string;
  /** Accessible description; pass "" for purely decorative use. */
  title?: string;
}

const makeArt = (src: string, defaultTitle: string, eager = false) =>
  function StorysetArt({ className = "h-auto w-full", title = defaultTitle }: ArtProps) {
    return (
      <img
        src={src}
        alt={title}
        width={500}
        height={500}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    );
  };

export const LeadershipArt = makeArt(
  leadership,
  "Storyset illustration of a leader guiding a team up rising steps",
  true,
);
export const CoachingArt = makeArt(coaching, "Storyset illustration of a one-to-one coaching conversation");
export const StrategyArt = makeArt(businessStrategy, "Storyset illustration of a strategist with chess pieces");
export const TeamArt = makeArt(teamWork, "Storyset illustration of a team assembling puzzle pieces together");
export const StructureArt = makeArt(process, "Storyset illustration of a process being redesigned");
export const BooksArt = makeArt(bookLover, "Storyset illustration of a reader with a stack of books");
export const BookingArt = makeArt(schedule, "Storyset illustration of a consultation being scheduled on a calendar");
export const ReadingArt = makeArt(blogging, "Storyset illustration of an article being written");
export const CompassArt = makeArt(error404, "Storyset illustration of a 404 page-not-found error");
export const ContactArt = makeArt(contactUs, "Storyset illustration of contacting GLC by phone and email");
export const FaqArt = makeArt(questions, "Storyset illustration of people asking questions");
export const CeoArt = makeArt(ceo, "Storyset illustration of a chief executive leading from the front");
export const EnterpriseArt = makeArt(meeting, "Storyset illustration of an enterprise leadership team in a meeting");
export const GovernmentArt = makeArt(cityHall, "Storyset illustration of a city hall government building");
export const StartupArt = makeArt(businessGrowth, "Storyset illustration of a growing business climbing an upward arrow");
export const NgoArt = makeArt(volunteering, "Storyset illustration of volunteers helping their community");
export const EducationArt = makeArt(education, "Storyset illustration of learning with a blackboard and graduation cap");
export const PartnershipArt = makeArt(partnership, "Storyset illustration of two leaders shaking hands in partnership");
export const SharedGoalsArt = makeArt(sharedGoals, "Storyset illustration of hands holding a shared target with an arrow in the centre");
