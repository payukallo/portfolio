import { Container } from "../components/common/Container";
import { SocialLink } from "../components/contact/SocialLink";

import { profile } from "../data/profile";

import "../assets/styles/contact.css";

export function ContactPage() {
  return (
    <section className="contact-section" aria-labelledby="contact-title">
      <Container className="contact-content">
        <h2 id="contact-title" className="contact-title">
          Let's Connect
        </h2>

        <div
          className="social-links contact-links"
          role="group"
          aria-label="Contact and social links"
        >
          <SocialLink
            platform="github"
            href={profile.githubUrl}
            label="GitHub"
          />

          {profile.linkedinUrl && (
            <SocialLink
              platform="linkedin"
              href={profile.linkedinUrl}
              label="LinkedIn"
            />
          )}

          {profile.email && (
            <SocialLink
              platform="email"
              href={`mailto:${profile.email}`}
              label="Email"
            />
          )}
        </div>
      </Container>
    </section>
  );
}
