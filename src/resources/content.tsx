import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Darlington",
  lastName: "Iroegbu",
  name: `Darlington Iroegbu`,
  role: "Full-Stack Engineer • Building toward Product Engineering",
  avatar: "/images/avata.jpg",
  email: "iroegbudarlington0@gmail.com",
  location: "Africa/Lagos", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Espanol"], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Darlucian",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/darlington-iroegbu-87b836293/",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/Dar_Ling_Khan",
    essential: false,
  },
  {
    name: "X",
    icon: "twitter",
    link: "https://www.x.com/wunderfashy",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>Product engineer. Design to deployment.</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Explore</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Highlights
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
      I'm {person.firstName}, a {person.role.toLowerCase()} roles.{" "}
      I build, design, and ship web products end to end, most recently Brandify, an AI-powered tool for creators. I care about clean execution and clear product thinking, and I use AI practically to move faster without cutting quality. Open to remote roles at startups    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} from ${person.location}`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: true,
    link: "https://cal.com",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        {person.firstName} is a {person.location.split("/")[1]?.replace("_", " ")}-based {person.role.toLowerCase()} I’m a full-stack developer in Nigeria building AI-powered products with Next.js, TypeScript, and Supabase. I’m working toward a product engineer role, with a Flutter internship behind me and AWS skills in progress. I like turning vague problems into things people can use.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "Demo Bank Website",
        timeframe: "Two Months",
        role: "Senior Full-Stack Engineer",
        achievements: [
          <>
            Redesigned the UI/UX for the demo finstack platform, resulting in a 20% increase in user
            engagement and 30% faster load times.
          </>,
          <>
            Optimized Database queries, improving response time by 50%.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/lacy.jpg",
            alt: "Darlington's Backend Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Excelerate",
        timeframe: "One Month",
        role: "Mobile App Development Intern",
        achievements: [
          <>
            Developed and coordinated a system that unified the brand across multiple platforms, improving
            app's consistency by 40%.
          </>,
          <>
            Led a cross-functional team to launch a new product line, contributing to a 15% improvement
            in overall company's product launch.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Achievements",
    institutions: [
      {
        name: "Software Development",
        description: <>Learnt NextJS and built a functional web application in less than 3 weeks.</>,
        
      },
      {
        name: "Account Management",
        description: <>Built a clients dying brand from scratch and grew traffic to four million views in less than 30 days.</>,
      },
      {
        name: "Leads Expert",
        description: <>Boosted a Healthcare Agency customer base and recorded 15% increase in prospects and longterm customers.</>
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Frontend Design",
        description: (
          <>Fully able to design, prototype and collaborate with engineers in Figma and deliver with unnatural speed.</>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
             {
            name: "React",
            icon: "react",
          },
          {
            name: "Nextjs",
            icon: "nextjs",
          },
            {
            name: "TailwiCSS",
            icon: "tailwind",
          },
  
  
          
          
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/crypt.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
           
        ],
      },
       {
        title: "AI & Cloud",
        description: (
          <>Leverage AI tools like claude to improve speed and refine projects. Flexible and able to adapt to any project environment.</>
        ),
        tags: [
          {
            name: "Vercel",
            icon: "vercel",
          },
          {
            name: "Google Gemini",
            icon: "globe",
          },
           {
            name: "Claude",
            icon: "anthropic",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
         
           
        ],
      },
        {
        title: "Backend & Data",
        description: (
          <>Able to engineer authentication, security and data handling securely.</>
        ),
        tags: [
          {
            name: "Supabase",
            icon: "supabase",
          },
          {
            name: "Github",
            icon: "github",
          },
           {
            name: "PHP",
            icon: "php",
          },
            {
            name: "Python",
            icon: "python",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
         
           
        ],
      },
        
      {
        title: "Saas Builder/Support",
        description: (
          <>Currently building next gen apps with my knowledge in engineering and IT support. Understanding clients needs and shipping would be frictionless.</>
        ),
        tags: [
          {
            name: "Customer Service",
            icon: "globe",
          },
          {
            name: "Next.js",
            icon: "globe",
          },
          {
            name: "IT Support",
            icon: "globe",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          // {
          //   src: "/images/projects/project-01/mc.jpg",
          //   alt: "Project image",
          //   width: 16,
          //   height: 9,
          // },
        ],
      },
    ],
  },
  // add other skills
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Design gallery – ${person.name}`,
  description: `UI Deisgn collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/pf.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vb.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/ivf.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/ve-003.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/ve-002.png",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/mk-001.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/cf-002.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/cf-001.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
