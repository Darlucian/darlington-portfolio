import {
  Button,
  Column,
  Grid,
  Heading,
  Meta,
  RevealFx,
  Row,
  Schema,
  Tag,
  Text,
} from "@once-ui-system/core";
import {
  baseURL,
  buildInPublic,
  featuredCapabilities,
  hero,
  process,
  projects,
  portfolioAbout,
  services,
  contact,
  isTodo,
  person,
  proofStrip,
  seo,
  testimonials,
} from "@/resources";
import { DayCounter } from "@/components/DayCounter";
// import { PipelineVisual } from "@/components/PipelineVisual";

export async function generateMetadata() {
  return Meta.generate({
    title: seo.title,
    description: seo.description,
    baseURL: baseURL,
    path: "/",
    image: seo.ogImage,
  });
}

export default function Home() {
  const visibleTestimonials = testimonials.filter((item) => !item.draft);

  return (
    <Column id="top" maxWidth="m" gap="l" paddingY="16" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path="/"
        title={seo.title}
        description={seo.description}
        image={seo.ogImage}
        author={{
          name: person.name,
          url: `${baseURL}/#about`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <Grid fillWidth columns="2" s={{ columns: 1 }} gap="l" style={{ alignItems: "start" }}>
        <Column gap="m">
          <RevealFx translateY="4">
            <Text variant="label-strong-m" onBackground="brand-weak">
              {hero.eyebrow}
            </Text>
          </RevealFx>
          <RevealFx translateY="8" delay={0.1}>
            <Heading wrap="balance" variant="display-strong-l">
              {hero.headline}
            </Heading>
          </RevealFx>
          <RevealFx translateY="12" delay={0.2}>
            <Text wrap="balance" onBackground="neutral-weak" variant="heading-default-xl">
              {hero.subline}
            </Text>
          </RevealFx>
          <RevealFx translateY="16" delay={0.3}>
            <Column gap="m">
              <Text variant="body-default-m">{hero.lookingFor}</Text>
              <Row gap="8" wrap>
                <Button href={hero.primaryCta.href} variant="primary" size="m" data-border="rounded">
                  {hero.primaryCta.label}
                </Button>
                <Button href={hero.secondaryCta.href} variant="secondary" size="m" data-border="rounded">
                  {hero.secondaryCta.label}
                </Button>
              </Row>
            </Column>
          </RevealFx>
        </Column>
        <Column gap="m">
          <RevealFx translateY="12" delay={0.35} fillWidth>
            <Column
              fillWidth
              radius="l"
              border="neutral-alpha-weak"
              background="surface"
              padding="0"
              horizontal="center"
              align="center"
              style={{
                aspectRatio: "3 / 4",
                justifyContent: "center",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {!isTodo(hero.photo.src) ? (
                <img
                  src={hero.photo.src}
                  alt={hero.photo.alt}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <Column
                  radius="m"
                  border="neutral-alpha-medium"
                  background="page"
                  horizontal="center"
                  align="center"
                  style={{ width: "100%", maxWidth: "100", aspectRatio: "3 / 4", justifyContent: "center" }}
                  aria-label="Profile photo placeholder"
                >
                  <Text variant="label-strong-s" onBackground="neutral-weak">
                    Profile photo
                  </Text>
                </Column>
              )}
              {!isTodo(hero.photo.src) && (
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    inset: "auto 0 0",
                    height: "24%",
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    maskImage: "linear-gradient(to bottom, transparent, #000 55%)",
                    WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 55%)",
                    pointerEvents: "none",
                  }}
                />
              )}
            </Column>
          </RevealFx>
          {/* <RevealFx translateY="16" delay={0.4} fillWidth>
            <PipelineVisual />
          </RevealFx> */}
        </Column>
      </Grid>

      <Grid fillWidth columns="4" s={{ columns: 2 }} xs={{ columns: 1 }} gap="12">
        {proofStrip.map((item) => (
          <Column
            key={item.label}
            fillWidth
            radius="m"
            border="neutral-alpha-weak"
            background="surface"
            padding="16"
            gap="8"
          >
            <Text variant="heading-strong-l" onBackground="brand-weak">
              {item.kind === "dayCounter" ? (
                <DayCounter
                  startDate={buildInPublic.startDate}
                  totalDays={buildInPublic.totalDays}
                />
              ) : (
                item.value
              )}
            </Text>
            <Text variant="body-default-s" onBackground="neutral-weak">
              {item.label}
            </Text>
          </Column>
        ))}
      </Grid>

      <Column fillWidth gap="m">
        <Heading as="h2" variant="heading-strong-xl">
          Featured capabilities
        </Heading>
        <Grid fillWidth columns="3" s={{ columns: 1 }} gap="16">
          {featuredCapabilities.map((capability, index) => (
            <Column
              key={capability.title}
              fillWidth
              radius="m"
              border="neutral-alpha-weak"
              background="surface"
              padding="l"
              gap="12"
            >
              <Tag size="l" label={`0${index + 1}`} />
              <Heading as="h3" variant="heading-strong-l">
                {capability.title}
              </Heading>
              <Text variant="body-default-m" onBackground="neutral-weak">
                {capability.description}
              </Text>
              <Button href="#services" variant="secondary" size="s" arrowIcon>
                View services
              </Button>
            </Column>
          ))}
        </Grid>
      </Column>

      <Column id="services" fillWidth gap="m">
        <Column maxWidth="s" gap="m">
          <Text variant="label-strong-m" onBackground="brand-weak">Services</Text>
          <Heading as="h2" variant="heading-strong-xl">Practical AI and automation for real business work.</Heading>
        </Column>
        <Grid fillWidth columns="2" s={{ columns: 1 }} gap="12">
          {services.map((service, index) => (
            <Column
              key={service.slug}
              className="shiny-outline"
              fillWidth
              radius="m"
              border="neutral-alpha-weak"
              background="surface"
              padding="l"
              gap="12"
            >
              <Tag size="l" label={`0${index + 1}`} />
              <Heading as="h3" variant="heading-strong-l">{service.title}</Heading>
              <Text variant="body-default-m" onBackground="neutral-weak">{service.summary}</Text>
              <Button
                href={`mailto:${contact.email}?subject=${encodeURIComponent(service.title)}`}
                variant="secondary"
                size="s"
              >
                Ask about this
              </Button>
            </Column>
          ))}
        </Grid>

        <Column fillWidth gap="12">
          <Heading as="h3" variant="heading-strong-xl">My process</Heading>
          <Grid fillWidth columns="5" s={{ columns: 1 }} gap="8">
          {process.map((step) => (
            <Column
              key={step.number}
              gap="8"
              padding="12"
              radius="m"
              border="neutral-alpha-weak"
              background="surface"
            >
              <Text variant="label-strong-m" onBackground="brand-weak">
                {step.number} {step.title}
              </Text>
              <Text variant="body-default-s" onBackground="neutral-weak">{step.description}</Text>
            </Column>
          ))}
          </Grid>
        </Column>
      </Column>

      <Column id="work" fillWidth gap="m">
        <Column maxWidth="s" gap="8">
          <Text variant="label-strong-m" onBackground="brand-weak">Work</Text>
          <Heading as="h2" variant="heading-strong-xl">Selected work</Heading>
        </Column>
        <Grid fillWidth columns="2" s={{ columns: 1 }} gap="16">
          {projects.map((project, index) => (
            <Column
              key={project.slug}
              className="shiny-outline"
              fillWidth
              radius="m"
              border="neutral-alpha-weak"
              background="surface"
              padding="l"
              gap="12"
              style={index === 1 ? { borderColor: "var(--brand-alpha-medium)" } : undefined}
            >
              {project.screenshots[0] ? (
                <img
                  src={project.screenshots[0]}
                  alt={`${project.title} project preview`}
                  style={{ width: "100%", aspectRatio: "16 / 9", objectFit: "cover", borderRadius: "6px" }}
                />
              ) : (
                <Column
                  fillWidth
                  radius="m"
                  border="neutral-alpha-weak"
                  background="page"
                  padding="24"
                  horizontal="center"
                  align="center"
                  style={{ minHeight: "190px", justifyContent: "center" }}
                  aria-label={`${project.title} image placeholder`}
                >
                  <Text variant="label-strong-s" onBackground="neutral-weak">Project image</Text>
                </Column>
              )}
              <Text variant="label-strong-s" onBackground="brand-weak">{project.category}</Text>
              <Heading as="h3" variant="heading-strong-l">{project.title}</Heading>
              <Text variant="body-default-s" onBackground="neutral-weak">{project.origin}</Text>
              <Text variant="body-default-m">{project.problem}</Text>
              <Row wrap gap="8">
                {project.technologies.map((technology) => (
                  <Tag key={technology} size="l" label={technology} />
                ))}
              </Row>
              <Row gap="8" wrap>
                {!isTodo(project.liveUrl) && <Button href={project.liveUrl} variant="primary" size="m">View live</Button>}
                {!isTodo(project.walkthroughVideo) && <Button href={project.walkthroughVideo} variant="secondary" size="m">Watch video</Button>}
                {!isTodo(project.codeUrl) && <Button href={project.codeUrl} variant="secondary" size="m">View code</Button>}
              </Row>
            </Column>
          ))}
        </Grid>
      </Column>

      <Column id="about" fillWidth gap="m">
        <Column maxWidth="s" gap="8">
          <Text variant="label-strong-m" onBackground="brand-weak">About</Text>
          <Heading as="h2" variant="heading-strong-xl">A bit about my background.</Heading>
          <Text variant="heading-default-l" onBackground="neutral-weak">{portfolioAbout.intro}</Text>
        </Column>
        <Grid fillWidth columns="2" s={{ columns: 1 }} gap="m">
          <Column gap="12">
            <Heading as="h3" variant="heading-strong-l">Before software</Heading>
            <Text variant="body-default-l" onBackground="neutral-weak">{portfolioAbout.beforeSoftware}</Text>
          </Column>
          <Column gap="8" padding="l" radius="m" border="neutral-alpha-weak" background="surface">
            {portfolioAbout.experience.map((item) => (
              <Column key={`${item.org}-${item.role}`} gap="2" paddingBottom="8">
                <Text variant="heading-strong-m">{item.role}</Text>
                <Text variant="body-default-s" onBackground="brand-weak">{item.org} · {item.dates}</Text>
                <Text variant="body-default-s" onBackground="neutral-weak">{item.detail}</Text>
              </Column>
            ))}
          </Column>
        </Grid>
        <Column fillWidth gap="12">
          <Heading as="h3" variant="heading-strong-xl">Tools I use</Heading>
          <Grid fillWidth columns="3" s={{ columns: 1 }} gap="12">
            {[
              { title: "Daily", items: portfolioAbout.capabilities.daily },
              { title: "Comfortable", items: portfolioAbout.capabilities.comfortable },
              { title: "Learning", items: portfolioAbout.capabilities.learning },
            ].map((group) => (
              <Column
                key={group.title}
                gap="12"
                padding="l"
                radius="m"
                border="neutral-alpha-weak"
                background="surface"
              >
                <Text variant="label-strong-m">{group.title}</Text>
                <Row wrap gap="8">
                  {group.items.map((tool) => (
                    <Tag key={tool} size="l" label={tool} />
                  ))}
                </Row>
              </Column>
            ))}
          </Grid>
        </Column>
      </Column>

      {visibleTestimonials.length > 0 && (
        <Column fillWidth gap="m">
          <Heading as="h2" variant="heading-strong-xl">
            What people said
          </Heading>
          <Grid fillWidth columns="3" s={{ columns: 1 }} gap="16">
            {visibleTestimonials.map((item) => (
              <Column
                key={`${item.name}-${item.source}`}
                radius="m"
                border="neutral-alpha-weak"
                background="surface"
                padding="l"
                gap="12"
              >
                <Text variant="body-default-m">“{item.quote}”</Text>
                <Text variant="label-strong-s">{item.name}</Text>
                <Text variant="body-default-s" onBackground="neutral-weak">
                  {item.role} · {item.source}
                </Text>
              </Column>
            ))}
          </Grid>
        </Column>
      )}

      <Column
        id="contact"
        className="shiny-outline"
        fillWidth
        radius="m"
        border="neutral-alpha-weak"
        background="surface"
        padding="l"
        gap="16"
        horizontal="center"
        align="center"
      >
        <Heading as="h2" align="center" variant="display-strong-s">
          Have a Business Process Worth Automating?
        </Heading>
        <Text align="center" wrap="balance" onBackground="neutral-weak">
          Let's explore how AI and automation can make your business operations more efficient.
        </Text>
        <Row gap="8" wrap horizontal="center">
          <Button href={`mailto:${contact.email}`} variant="primary" size="m">
            Start a Conversation
          </Button>
          <Button href={contact.linkedin} variant="secondary" size="m">
            Connect on LinkedIn
          </Button>
        </Row>
        <Text align="center" variant="body-default-s" onBackground="neutral-weak">
          Hiring for a team? I'm also open to junior full-stack, DevOps and cloud roles.
        </Text>
      </Column>
    </Column>
  );
}
