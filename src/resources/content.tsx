import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Frizaski",
  lastName: "Al Fath",
  name: `Frizaski Al Fath`,
  role: "UI/UX Designer | Frontend Developer | Graphic Designer",
  avatar: "/images/avatar-new.jpg",
  email: "frizaskii@gmail.com",
  location: "Asia/Jakarta", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: ["English", "Indonesia"], // optional: Leave the array empty if you don't want to display languages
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
    link: "https://github.com/Frizaski",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/frizaskialfath",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/frizaskii/",
    essential: false,
  },
  {
    name: "Threads",
    icon: "threads",
    link: "https://www.threads.com/@fathgang",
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
  headline: <>Building bridges between design and code</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Student</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          IPB University
        </Text>
      </Row>
    ),
    href: "/work/building-once-ui-a-customizable-design-system",
  },
  subline: (
    <>
    I'm Frizaski, a Software Engineering student at <Text as="span" size="xl" weight="strong">IPB University</Text>, with a strong passion for UI/UX design. <br /> and creating intuitive digital experiences.
</>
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
        Frizaski is an IPB Vocational School Software Engineering student with a 
        passion for transforming complex problems into simple, intuitive design solutions. 
        His work focuses on digital interfaces, user experiences, and the intersection of 
        design and technology.
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Work Experience",
    experiences: [
      {
        company: "BGEO",
        timeframe: "2025 - Present",
        role: "UI/UX Designer & Frontend Developer",
        achievements: [
          <>
            Designed the UI/UX for CSCorp’s company profile website, 
            focusing on a clean layout and strong brand identity.
          </>,
          <>
            Developed the front-end and visual design for the FotoKAN photobooth website, 
            creating an interactive and user-friendly experience.
          </>,
          <>
            Led the UI/UX design for the Operational Patrolling System,
             a security monitoring application built to improve tracking and operational efficiency.
          </>,
        ],
        images: [
          // optional: leave the array empty if you don't want to display images
          {
            src: "/images/projects/project-01/CSCORP.png",
            alt: "CSCORP Project",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "OPS Project",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-01.jpg",
            alt: "FotoKAN Project",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        company: "Manika Brownies",
        timeframe: "2025 - Present",
        role: "Freelance Graphic Designer",
        achievements: [
          <>
            Designed the brand logo to establish a strong and recognizable visual identity.
          </>,
          <>
            Created packaging box designs for all Manika Brownies products, 
            ensuring visual consistency across the product line.
          </>,
          <>
            Designed promotional posters to support marketing campaigns and brand visibility.
          </>,
          <>
            Produced print-ready banners for offline promotions and events.
          </>,
        ],
        images: [],
      },
      {
        company: "Netcuan",
        timeframe: "2021 - 2022",
        role: "Founder and Runner, Graphic Designer",
        achievements: [
          <>
            Creating attractive designs as promotional media.
          </>,
          <>
            Fully responsible for serving more than 300+ customers.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Studies",
    institutions: [
      {
        name: "IPB University Vocational School",
        description: <>Studied software engineering.</>,
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical skills",
    skills: [
      {
        title: "Figma",
        description: (
          <>Designing user-centered interfaces, wireframes, high-fidelity prototypes,
          and design systems for web and mobile applications.</>
        ),
        tags: [
          {
            name: "Figma",
            icon: "figma",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Next.js",
        description: (
          <>Building responsive and interactive web applications with a 
          focus on clean UI implementation and performance optimization.</>
        ),
        tags: [
          {
            name: "JavaScript",
            icon: "javascript",
          },
          {
            name: "Next.js",
            icon: "nextjs",
          },
          {
            name: "Supabase",
            icon: "supabase",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-04.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
      {
        title: "Canva",
        description: (
          <>Creating visual assets for branding and promotion, including posters, 
          banners, social media content, and presentation materials.</>
        ),
        tags: [
          {
            name: "Canva",
            icon: "canva",
          },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [
          {
            src: "/images/projects/project-01/cover-02.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
          {
            src: "/images/projects/project-01/cover-03.jpg",
            alt: "Project image",
            width: 16,
            height: 9,
          },
        ],
      },
    ],
  },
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
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
      orientation: "vertical",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
      orientation: "horizontal",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
      orientation: "vertical",
    },
  ],
};

export { person, social, newsletter, home, about, blog, work, gallery };
