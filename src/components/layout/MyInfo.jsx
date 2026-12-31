import { memo, useState } from "react";
import { Link } from "react-router";
import ContactIcon from "@/assets/icons/ContactIcon";
import ProfileIcon from "@/assets/icons/ProfileIcon";
import { preloadPage } from "@/components/layout/menuItems";
import { SpotlightCard } from "@/components/reactbits";
import sideInfoBox from "@/data/sideInfoBox.json";
import { cx } from "@/lib/cx";

const { profile, contactItems, socialLinks } = sideInfoBox;

const isExternal = (href) => href?.startsWith("http");

const ContactRow = ({ item }) => {
  const Row = item.href ? "a" : "div";

  return (
    <Row
      href={item.href}
      target={isExternal(item.href) ? "_blank" : undefined}
      rel={isExternal(item.href) ? "noopener noreferrer" : undefined}
      className="contact-row flex min-h-11 items-center gap-3 py-1.5"
    >
      <span className="icon-tile">
        <ContactIcon name={item.iconKey} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs text-muted">{item.label}</span>
        <span className="block truncate text-sm font-medium text-ink">{item.value}</span>
      </span>
    </Row>
  );
};

const MyInfo = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <aside
      aria-label="Profile and contact summary"
      className="min-w-0 lg:sticky lg:top-24 lg:w-[19rem] lg:shrink-0 xl:w-[21rem]"
    >
      <SpotlightCard className="rounded-panel overflow-hidden p-4 xs:p-5 lg:p-6">
        <div className="flex items-center gap-4">
          <img
            src={profile.avatarSrc}
            alt={profile.avatarAlt}
            width="512"
            height="512"
            fetchPriority="high"
            className="size-[4.5rem] shrink-0 rounded-2xl object-cover shadow-[0_0_44px_color-mix(in_srgb,var(--color-violet)_55%,transparent)] lg:size-[5.25rem]"
          />
          <div className="min-w-0">
            <p className="font-display text-xl font-bold leading-tight text-ink lg:text-[1.35rem]">
              {profile.name}
            </p>
            <p className="mt-1 text-sm text-muted">{profile.role}</p>
            {/* The negative margin keeps a 44px tap area without adding space. */}
            <Link
              to="/contact"
              onPointerEnter={() => preloadPage("/contact")}
              className="group -mb-3 -mt-1.5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink"
            >
              <span className="size-2 rounded-full bg-cyan animate-[status-pulse_2.8s_ease-in-out_infinite]" />
              <span className="underline decoration-cyan/60 underline-offset-4 transition-colors duration-200 group-hover:text-cyan group-hover:decoration-cyan">
                {profile.statusText}
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 lg:hidden">
          <p className="text-sm text-muted">{profile.experience}</p>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="profile-details"
            onClick={() => setIsOpen((open) => !open)}
            className="flex min-h-11 items-center gap-2 text-sm font-medium text-cyan"
          >
            Contact details
            <svg
              aria-hidden="true"
              viewBox="0 0 12 12"
              className={cx(
                "size-3 transition-transform duration-300 ease-settle",
                isOpen && "rotate-180"
              )}
            >
              <path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div
          id="profile-details"
          className={cx(
            "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-settle",
            "lg:visible lg:block lg:opacity-100",
            isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="min-h-0 overflow-hidden lg:overflow-visible">
            <p className="mt-2 text-sm leading-relaxed text-muted lg:mt-5">{profile.intro}</p>
            <p className="mt-3 hidden text-sm font-medium text-ink lg:block">{profile.experience}</p>

            <div className="mt-3 grid border-y border-line py-2 md:grid-cols-2 md:gap-x-8 lg:mt-4 lg:grid-cols-1">
              {contactItems.map((item) => (
                <ContactRow key={item.label} item={item} />
              ))}
            </div>

            <ul className="mt-4 grid grid-cols-4 gap-2">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="raised-tile"
                  >
                    <ProfileIcon name={item.iconKey} />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={profile.resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-quiet mt-3 w-full"
            >
              {profile.resumeLabel}
            </a>
          </div>
        </div>
      </SpotlightCard>
    </aside>
  );
};

export default memo(MyInfo);
