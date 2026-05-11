import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Star, Clock, Users, BarChart2 } from "lucide-react";
import { featuredCourses } from "../../data/courses";
import { tracks } from "../../data/tracks";
import SectionShell from "../ui/SectionShell";
import SectionHeading from "../ui/SectionHeading";
import Container from "../ui/Container";

const EASE = [0.16, 1, 0.3, 1];

const DIFFICULTY_TONE = {
  Beginner:
    "bg-[color:color-mix(in_oklab,var(--success)_12%,transparent)] text-success border-[color:color-mix(in_oklab,var(--success)_25%,transparent)]",
  Intermediate: "bg-primary-soft text-primary border-primary/20",
  Advanced: "bg-accent-soft text-accent border-accent/20",
};

// Resolve the best-matching career track for a given course id, so each
// course card links into a real track page (and from there into the player).
function findTrackForCourse(courseId) {
  return tracks.find((t) => t.courseIds.includes(courseId)) || tracks[0];
}

function CourseCard({ course, index }) {
  const track = findTrackForCourse(course.id);
  const href = track ? `/tracks/${track.id}` : "/tracks";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.05 }}
      className="h-full"
    >
      <Link
        to={href}
        aria-label={`${course.title} — view syllabus`}
        className="group/course relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-elevated shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-border-strong hover:shadow-[var(--shadow-elevated)] focus-visible:-translate-y-1 focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {/* Cover image — `aspect-[16/10]` matches source ratio better, and
            `object-contain` ensures the title text + person are never cropped.
            A subtle dark fill blends with the artwork's own background so the
            framing looks intentional in both themes. */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b1020]">
          <img
            src={course.image}
            alt={course.title}
            loading="lazy"
            className="h-full w-full object-contain object-center transition-transform duration-500 group-hover/course:scale-[1.03]"
          />
          {/* Top gradient for difficulty-pill legibility */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-black/35 via-black/10 to-transparent"
          />
          {/* Difficulty pill — top right */}
          <span
            className={`absolute right-3 top-3 inline-flex items-center rounded-full border px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] backdrop-blur ${
              DIFFICULTY_TONE[course.difficulty] || DIFFICULTY_TONE.Intermediate
            }`}
          >
            {course.difficulty}
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-[16px] font-semibold leading-tight tracking-tight text-text transition-colors duration-200 group-hover/course:text-primary">
            {course.title}
          </h3>
          <p className="mt-1 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-subtle">
            {course.professor}
          </p>

          {/* Meta */}
          <div className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[12px] text-muted">
            <span className="inline-flex items-center gap-1">
              <Star
                size={12}
                className="fill-current text-primary"
                aria-hidden
              />
              <span className="font-semibold text-text">{course.rating}</span>
            </span>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={12} aria-hidden />
              {course.duration}
            </span>
            <span aria-hidden>·</span>
            <span className="inline-flex items-center gap-1">
              <BarChart2 size={12} aria-hidden />
              {course.modules} modules
            </span>
          </div>

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-[12px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Users size={12} aria-hidden />
              <span className="font-semibold text-text">
                {course.enrolled}
              </span>
              enrolled
            </span>
            <span className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-primary transition-colors duration-200 group-hover/course:text-primary-hover">
              View syllabus
              <ArrowRight
                size={12}
                aria-hidden
                className="transition-transform duration-200 group-hover/course:translate-x-0.5"
              />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function Courses() {
  return (
    <SectionShell id="courses" glow>
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Featured Courses"
          title="Career-aligned learning paths"
          highlight="built by senior engineers."
          description="Curated tracks designed for the next generation of cloud, AI, and full-stack engineers."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {featuredCourses.map((course, i) => (
            <CourseCard key={course.id} course={course} index={i} />
          ))}
        </div>

        {/* Footer link to full tracks listing */}
        <div className="mt-10 flex justify-center">
          <Link
            to="/tracks"
            className="group/all inline-flex items-center gap-1.5 rounded-lg border border-border bg-elevated px-5 py-2.5 text-[13.5px] font-semibold text-text transition-all duration-200 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            Browse all {tracks.length} career tracks
            <ArrowRight
              size={14}
              aria-hidden
              className="transition-transform duration-200 group-hover/all:translate-x-0.5"
            />
          </Link>
        </div>
      </Container>
    </SectionShell>
  );
}
