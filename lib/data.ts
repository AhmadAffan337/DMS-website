// All copy below is taken from the original digitalmigrationservices.com pages.

export type Service = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  features: string[];
  price?: string;
};

export const services: Service[] = [
  {
    slug: "immigration",
    title: "Immigration",
    category: "Immigration Services",
    summary:
      "We simplify complex immigration processes, specializing in programs like EB-1A and EB-2 NIW. Our expertise ensures a seamless journey to achieving your U.S. residency goals.",
    image: "/images/services/e.jpg",
    features: [
      "Expert guidance for EB-1A, EB-2 NIW, and family-based green cards.",
      "Comprehensive document preparation for error-free submissions.",
      "Legal collaboration to ensure compliance with USCIS regulations.",
      "Assistance with Adjustment of Status and naturalization processes.",
      "Integration support for smooth transitions to U.S. residency.",
    ],
  },
  {
    slug: "study",
    title: "Study",
    category: "Study",
    summary:
      "We guide students pursuing advanced degrees in the U.S., offering support in university selection, scholarships, and integration, while aligning academic achievements with long-term immigration pathways.",
    image: "/images/services/d.jpg",
    features: [
      "Tailored advice on selecting top U.S. universities and programs.",
      "Assistance with personal statements, resumes, and recommendation letters.",
      "Guidance on securing scholarships and financial aid opportunities.",
      "Cultural orientation to prepare students for academic life abroad.",
      "Strategic alignment of academic goals with long-term immigration pathways.",
    ],
    price: "$255.00",
  },
  {
    slug: "visa",
    title: "VISA",
    category: "VISA",
    summary:
      "From eligibility assessment to application submission, we provide precise and efficient visa processing services tailored to your goals, ensuring compliance and success at every step.",
    image: "/images/services/a.jpg",
    features: [
      "Assistance with all visa categories, including F-1, H-1B, and O-1 visas.",
      "Eligibility assessment to match clients with the right visa type.",
      "Detailed documentation and interview preparation for visa approval.",
      "Support for transitioning from temporary visas to permanent residency.",
      "Reapplication and appeals guidance for denied visas.",
    ],
    price: "$645.00",
  },
  {
    slug: "business",
    title: "Business",
    category: "Business",
    summary:
      "For entrepreneurs, we offer end-to-end support in establishing and growing your business in the U.S., from legal registration and funding opportunities to strategic market insights.",
    image: "/images/services/c.jpg",
    features: [
      "Help with business registration and legal compliance in the U.S.",
      "Market research and strategic planning for successful launches.",
      "Guidance on funding options, including grants and investments.",
      "Networking opportunities to connect with U.S. industry leaders.",
      "Scaling and growth strategies for long-term success.",
    ],
    price: "$695.00",
  },
  {
    slug: "work-career",
    title: "Work/Career",
    category: "Work – Career",
    summary:
      "Our career services are designed to help skilled professionals navigate the U.S. job market, build networks, and access opportunities that align with their expertise and immigration goals.",
    image: "/images/services/b.jpg",
    features: [
      "Career planning tailored to the U.S. job market.",
      "Professional resume and LinkedIn profile optimization.",
      "Licensing and certification guidance for regulated professions.",
      "Networking support to connect with employers and industry leaders.",
      "Assistance with securing jobs aligned with immigration goals.",
    ],
    price: "$475.00",
  },
  {
    slug: "refusal-inadmissibility",
    title: "Refusal/Inadmissibility",
    category: "Refusal – Inadmissibility",
    summary:
      "Facing visa refusals or inadmissibility issues? We review your case, develop tailored strategies, and assist with waivers and reapplications to overcome challenges and secure approval.",
    image: "/images/services/f.jpg",
    features: [
      "Expert case review to identify and address denial reasons.",
      "Reapplication support with stronger, error-free submissions.",
      "Assistance with filing motions to reopen or reconsider.",
      "Waiver preparation to overcome inadmissibility issues.",
      "Collaboration with legal partners for complex cases.",
    ],
    price: "$475.00",
  },
  {
    slug: "coaching",
    title: "Int’l Students Coaching",
    category: "Int’l Students Coaching",
    summary:
      "We coach and train students pursuing advanced degrees in the U.S., offering support in university selection, scholarships, and integration, while aligning academic achievements with long-term immigration pathways.",
    image: "/images/services/coaching.jpg",
    features: [
      "Pre-departure training on cultural, academic, and social adaptation.",
      "Guidance on creating compelling university applications.",
      "Visa application and interview preparation tailored for students.",
      "Soft skills development, including communication and networking.",
      "Post-arrival support to ensure a smooth transition to academic life.",
    ],
    price: "$350.00",
  },
  {
    slug: "consultancy",
    title: "Tailored Consultations",
    category: "Consultancy Services",
    summary:
      "Every journey is unique. Our personalized consultations provide in-depth assessments and customized strategies to align your goals with the best immigration, business, or career pathways.",
    image: "/images/services/g.jpg",
    features: [
      "Personalized advice based on individual immigration goals.",
      "In-depth eligibility assessments for the best pathways.",
      "Step-by-step application planning and strategy development.",
      "Progress tracking to keep clients on course for success.",
      "Solutions for unique challenges, including visa refusals.",
    ],
    price: "$575.00",
  },
  {
    slug: "dedicated-support",
    title: "Dedicated Support",
    category: "Ongoing Support",
    summary:
      "Our commitment goes beyond application success. From integration assistance to long-term career and business guidance, we are here to support you every step of the way.",
    image: "/images/services/h.jpg",
    features: [
      "Post-approval integration services, including housing and financial advice.",
      "Long-term career and business mentorship for lasting success.",
      "Legal compliance monitoring for immigration status maintenance.",
      "Personalized updates on new opportunities and immigration changes.",
      "Continuous support to help clients thrive in the U.S. environment.",
    ],
    price: "$255.00",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const heroSlides = [
  {
    lead: "Connecting Global Dreams with",
    highlight: "U.S.",
    trail: "Opportunities",
    body: "We provide a complete immigration & visa services for USA, Canada & Australia for travel & education.",
    person: "/images/hero/slide-1.png",
    personW: 518,
    personH: 660,
    flag: "/images/hero/flag-1.png",
    flagW: 868,
    flagH: 393,
  },
  {
    lead: "Transforming Aspirations into",
    highlight: "Achievements",
    trail: "Across Borders",
    body: "We provide a complete immigration & visa services for USA, Canada & Australia for travel & education.",
    person: "/images/hero/slide-2.png",
    personW: 651,
    personH: 726,
    flag: "/images/hero/flag-2.png",
    flagW: 1046,
    flagH: 583,
  },
  {
    lead: "Empowering Global Talents to",
    highlight: "Succeed",
    trail: "in the USA",
    body: "We provide a complete immigration & visa services for USA, Canada & Australia for travel & education.",
    person: "/images/hero/slide-3.png",
    personW: 603,
    personH: 727,
    flag: "/images/hero/flag-3.png",
    flagW: 1031,
    flagH: 379,
  },
];

export const commitments = [
  {
    title: "Quality Visa Services",
    body: "At Digital Migration Services, we are committed to delivering top-notch visa services tailored to your unique needs. From eligibility assessments to seamless application support, we ensure accuracy, compliance, and excellence at every step.",
  },
  {
    title: "Professional & Expert Team",
    body: "Our team consists of seasoned immigration specialists, legal experts, and business advisors who bring years of experience to the table. With their in-depth knowledge and personalized approach, you are in trusted hands throughout your immigration journey.",
  },
  {
    title: "100% Satisfaction Guaranteed",
    body: "Your success is our priority. At Digital Migration Services, we go above and beyond to ensure every client receives exceptional service, personalized guidance, and results that exceed expectations. Your satisfaction is our commitment.",
  },
];

export const aboutIntro = {
  title: "We Help Make your Dream a Reality",
  body: "Digital Migration Services was founded with a mission to bridge the gap between global talent and U.S. opportunities, focusing on EB-1A and EB-2 NIW green card programs. Inspired by the transformative impact of skilled migration, we provide end-to-end support, empowering individuals and enriching American society.",
  mission:
    "To simplify U.S. immigration for talented individuals, fostering global connections and promoting economic and cultural diversity.",
  vision:
    "To become the leading partner for exceptional global talent pursuing professional and entrepreneurial opportunities in the United States.",
};

export const whyChoose = [
  {
    title: "Global Connection",
    body: "We connect exceptional global talent with opportunities in the U.S., creating pathways for success that transcend borders.",
  },
  {
    title: "Expertise visa Processing",
    body: "Specializing in complex visas like EB-1A and EB-2 NIW, we offer precise and reliable immigration solutions.",
  },
  {
    title: "Fastest Working Process",
    body: "Our streamlined approach ensures prompt application submissions for faster results without compromising quality.",
  },
  {
    title: "Expert Support Panel",
    body: "Personalized guidance and unwavering support from our professional team, every step of the way.",
  },
];

// NOTE: the live site's counters render as "1" (their target values are missing),
// so only figures that actually appear on the site are used here. Update as needed.
export const stats = [
  { value: "1k+", label: "Trusted Clients" },
  { value: "2+", label: "Years of Service" },
  { value: "75%", label: "Quickest Response" },
  { value: "95%", label: "Customer Satisfaction" },
];

export const visaTypes = [
  "Green Card (EB1 & EB2 Visa)",
  "Visitors Visa (B1/B2)",
  "Student Visa (F1) & Admission",
  "Work Visa – H1B",
  "Business Visa (B1)",
];

export type Country = { slug: string; name: string; flag?: string };

export const countries: Country[] = [
  { slug: "korea", name: "Korea", flag: "/images/flags/korea.jpg" },
  { slug: "finland", name: "Finland", flag: "/images/flags/finland.jpg" },
  { slug: "japan", name: "Japan", flag: "/images/flags/japan.jpg" },
  { slug: "australia", name: "Australia", flag: "/images/flags/australia.jpg" },
  { slug: "france", name: "France", flag: "/images/flags/france.jpg" },
  { slug: "germany", name: "Germany", flag: "/images/flags/germany.jpg" },
  { slug: "uk", name: "UK", flag: "/images/flags/uk.jpg" },
  { slug: "worldwide", name: "Worldwide" },
];

export type Testimonial = {
  name: string;
  country: string;
  rating: number;
  quote: string;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Amara Okafor",
    country: "Nigeria",
    rating: 4.8,
    avatar: "/images/people/amara.webp",
    quote:
      "I was overwhelmed by the EB-2 NIW application process until I found Digital Migration Services. Their team guided me every step of the way, and today, I am living my dream in the U.S. Thank you for making this possible!",
  },
  {
    name: "Isabella Rossi",
    country: "Italy",
    rating: 4.7,
    avatar: "/images/people/avatar-2.jpg",
    quote:
      "Digital Migration Services helped me overcome my green card denial and build a stronger application. Their expertise turned my frustration into success!",
  },
  {
    name: "Adwoa Mensah",
    country: "Ghana",
    rating: 4.8,
    avatar: "/images/people/adwoa.webp",
    quote:
      "From start to finish, the support I received from Digital Migration Services was outstanding. They turned my dream of living in the U.S. into reality!",
  },
  {
    name: "Fernanda Castillo",
    country: "Brazil",
    rating: 4.9,
    avatar: "/images/people/avatar-1.jpg",
    quote:
      "I can’t thank Digital Migration Services enough for their support in securing my EB-1A green card. They truly understand the challenges of international professionals.",
  },
  {
    name: "Sophia Müller",
    country: "Germany",
    rating: 4.8,
    avatar: "/images/people/avatar-2.jpg",
    quote:
      "Digital Migration Services helped me showcase my extraordinary abilities for the EB-1A application. Their strategic advice was critical to my success.",
  },
];

export type Faq = { q: string; a: string };

export const homeFaqs: Faq[] = [
  {
    q: "What is the EB-1A green card program?",
    a: "The EB-1A green card program is designed for individuals with extraordinary abilities in fields such as science, arts, education, business, or athletics. Applicants must demonstrate sustained national or international acclaim and provide evidence of their achievements, such as awards, publications, or significant contributions to their field.",
  },
  {
    q: "What is the EB-2 NIW green card program?",
    a: "The EB-2 NIW (National Interest Waiver) program is for individuals with advanced degrees or exceptional abilities whose work benefits the national interest of the United States. This category waives the requirement for a job offer, allowing applicants to self-petition.",
  },
  {
    q: "Who is eligible for a green card under the EB-1A category?",
    a: "Eligibility requires evidence of extraordinary ability in your field, such as receiving major awards, publishing in renowned journals, or holding a critical role in a significant organization. Applicants must meet at least three of ten USCIS-defined criteria.",
  },
  {
    q: "What types of professionals are suitable for the EB-2 NIW category?",
    a: "Professionals in healthcare, engineering, education, research, and entrepreneurship often qualify for EB-2 NIW if their work provides significant benefit to the U.S., such as addressing public health issues or contributing to technological advancements.",
  },
  {
    q: "How long does the EB-1A or EB-2 NIW process take?",
    a: "Processing times vary based on USCIS workload and the complexity of the case but generally range from 8 to 14 months. Premium processing is available for EB-1A applications, potentially reducing the timeline to 15 calendar days.",
  },
];

export const faqGroups: { title: string; items: Faq[] }[] = [
  {
    title: "General Immigration FAQs",
    items: [
      {
        q: "What is the key mission of Digital Migration Services?",
        a: "Digital Migration Services was founded with a mission to bridge the gap between global talent and U.S. opportunities, focusing on EB-1A and EB-2 NIW green card programs. Inspired by the transformative impact of skilled migration, we provide end-to-end support, empowering individuals and enriching American society.",
      },
      {
        q: "Why choose Digital Migration Services?",
        a: "We combine legal expertise, personalized guidance, and end-to-end support to ensure a seamless and successful immigration journey.",
      },
      ...homeFaqs,
      {
        q: "Can I apply for an EB-1A or EB-2 NIW green card without a sponsor?",
        a: "Yes, both EB-1A and EB-2 NIW allow applicants to self-petition, meaning no employer sponsorship is required.",
      },
      {
        q: "Can my family members also get green cards?",
        a: "Yes, immediate family members (spouse and unmarried children under 21) are eligible for derivative green cards when the principal applicant is approved.",
      },
      {
        q: "What is premium processing, and should I use it?",
        a: "Premium processing expedites the application process for EB-1A petitions, reducing USCIS decision time to 15 days. It is recommended for individuals with time-sensitive needs.",
      },
      {
        q: "What if my application is denied?",
        a: "If denied, you can file a Motion to Reopen or Reconsider or appeal to the Administrative Appeals Office (AAO). Our legal partners can assist in addressing deficiencies and reapplying.",
      },
      {
        q: "Can I apply for both EB-1A and EB-2 NIW simultaneously?",
        a: "Yes, applying for both increases your chances of approval, as each has distinct eligibility criteria. However, filing fees and documentation will apply separately.",
      },
    ],
  },
  {
    title: "Study in the U.S. FAQs",
    items: [
      {
        q: "What are the benefits of studying in the U.S.?",
        a: "Studying in the U.S. provides access to world-class education, diverse career opportunities, and pathways to permanent residency, such as EB-2 NIW for advanced degree holders.",
      },
      {
        q: "What is an F-1 visa, and how do I apply for it?",
        a: "The F-1 visa is for international students pursuing academic programs in the U.S. Applicants must secure admission to a SEVP-certified school, pay the SEVIS fee, and attend a visa interview.",
      },
      {
        q: "Can I work while studying on an F-1 visa?",
        a: "Yes, students on an F-1 visa can work part-time on campus during their first year and apply for off-campus work options like CPT (Curricular Practical Training) or OPT (Optional Practical Training) later.",
      },
      {
        q: "Are scholarships available for international students?",
        a: "Yes, many U.S. universities offer merit-based and need-based scholarships for international students. We assist clients in identifying and applying for such opportunities.",
      },
      {
        q: "How does studying in the U.S. help with an EB-2 NIW application?",
        a: "Advanced degrees earned in the U.S. strengthen an EB-2 NIW application, especially if research or academic work has a significant national impact.",
      },
    ],
  },
  {
    title: "Visa Services FAQs",
    items: [
      {
        q: "What visa options are available for entrepreneurs?",
        a: "Entrepreneurs may apply for EB-2 NIW, E-2 Investor Visas, or L-1 Visas, depending on their business model, investment capital, and long-term goals.",
      },
      {
        q: "Can I change my visa status in the U.S.?",
        a: "Yes, you can file a Change of Status application with USCIS if you meet eligibility criteria and maintain lawful status.",
      },
      {
        q: "How do I prepare for a U.S. visa interview?",
        a: "Key steps include gathering required documents, understanding your visa purpose, and preparing to answer questions about your intent, ties to your home country, and financial capacity.",
      },
      {
        q: "What happens if my visa is denied?",
        a: "If denied, you may reapply after addressing the reasons for refusal or request a waiver for ineligibility, depending on the circumstances.",
      },
      {
        q: "What is the difference between immigrant and non-immigrant visas?",
        a: "Immigrant visas allow permanent residency, while non-immigrant visas are for temporary purposes, such as study, work, or tourism.",
      },
    ],
  },
  {
    title: "Business Services FAQs",
    items: [
      {
        q: "How can I start a business in the U.S. as a foreign national?",
        a: "We guide clients through registering a business, obtaining necessary permits, and fulfilling legal requirements, such as obtaining an EIN.",
      },
      {
        q: "What is the E-2 Investor Visa?",
        a: "The E-2 visa allows foreign entrepreneurs to invest in and manage a business in the U.S. Applicants must meet specific investment and operational criteria.",
      },
      {
        q: "Can I sponsor myself for a green card as a business owner?",
        a: "Yes, EB-2 NIW allows self-petitioning for entrepreneurs whose work benefits the U.S. economy or public interest.",
      },
      {
        q: "What legal support is available for entrepreneurs?",
        a: "We provide resources for business incorporation, intellectual property protection, and compliance with U.S. laws.",
      },
      {
        q: "What industries are ideal for foreign entrepreneurs in the U.S.?",
        a: "Healthcare, technology, renewable energy, and education are popular sectors for foreign entrepreneurs seeking growth and impact.",
      },
    ],
  },
  {
    title: "Work/Career Services FAQs",
    items: [
      {
        q: "How do I find a job in the U.S. as a foreign professional?",
        a: "Our services include resume writing, LinkedIn optimization, and networking strategies tailored to the U.S. job market.",
      },
      {
        q: "Can I work while my green card application is pending?",
        a: "Yes, applicants can apply for an Employment Authorization Document (EAD) to work legally during the processing period.",
      },
      {
        q: "Are there licensing requirements for regulated professions?",
        a: "Yes, professions like medicine, law, and engineering require state-specific licenses. We guide clients through the licensing process.",
      },
      {
        q: "Can I transition from an H-1B to a green card?",
        a: "Yes, transitioning from H-1B to EB-2 or EB-1 is common. We assist in navigating this process to ensure compliance and success.",
      },
      {
        q: "What are the benefits of obtaining a U.S. work visa?",
        a: "Work visas offer opportunities for career advancement, higher salaries, and potential pathways to permanent residency.",
      },
    ],
  },
  {
    title: "Refusal/Inadmissibility FAQs",
    items: [
      {
        q: "What causes visa refusals?",
        a: "Common reasons include incomplete documentation, failure to prove ties to the home country, or ineligibility under U.S. immigration laws.",
      },
      {
        q: "How do I appeal a visa refusal?",
        a: "You can file a Motion to Reopen or Reconsider with USCIS or reapply after addressing the denial reasons.",
      },
      {
        q: "What are grounds for inadmissibility?",
        a: "Inadmissibility may result from prior overstays, criminal records, misrepresentation, or lack of proper documentation.",
      },
      {
        q: "Can inadmissibility be waived?",
        a: "Yes, waivers are available for certain grounds of inadmissibility. We assist in preparing waiver applications with supporting evidence.",
      },
      {
        q: "What should I do if my green card is denied?",
        a: "We review the denial, address deficiencies, and guide clients through refiling or appealing the decision.",
      },
    ],
  },
];

export const processSteps = [
  {
    title: "Initial Consultation and Assessment",
    body: "We begin with a detailed consultation to understand your goals, assess your eligibility, and outline the best immigration or business pathway tailored to your unique needs.",
    image: "/images/misc/process-1.jpg",
  },
  {
    title: "Comprehensive Documentation and Application Support",
    body: "Our team assists in gathering, organizing, and preparing all required documentation, ensuring your application meets legal and regulatory standards for a smooth submission process.",
    image: "/images/misc/process-2.jpg",
  },
  {
    title: "Ongoing Support and Integration",
    body: "After approval, we provide post-immigration services, including integration assistance, career or business support, and guidance to help you thrive in the U.S.",
    image: "/images/misc/process-3.jpg",
  },
];

export const aboutReasons = [
  {
    title: "Unmatched Expertise",
    body: "Benefit from a team of seasoned immigration professionals and legal advisors specializing in complex processes like EB-1A and EB-2 NIW, ensuring precision and compliance.",
  },
  {
    title: "Tailored and Comprehensive Support",
    body: "Enjoy personalized guidance, from eligibility assessments to document preparation and post-approval integration, crafted to meet your unique needs.",
  },
  {
    title: "Beyond Immigration Assistance",
    body: "Thrive in the U.S. with long-term support, including career guidance, networking opportunities, business mentorship, and seamless integration into your new environment.",
  },
];

export type NewsPost = {
  slug: string;
  title: string;
  date: string;
  category: string;
  image: string;
  excerpt: string;
};

export const news: NewsPost[] = [
  {
    slug: "changes-in-recent-consultancy-styles-now-a-days",
    title: "Changes in recent consultancy styles now a days",
    date: "October 19, 2023",
    category: "Campaign",
    image: "/images/news/consultancy-styles.jpg",
    excerpt:
      "Our business consulting programs helps to break the performance of your business down into customers and product groups so you know exactly.",
  },
  {
    slug: "how-consultation-is-affecting-new-ventures-in-2023",
    title: "How consultation is affecting new ventures in 2023",
    date: "October 19, 2023",
    category: "Marketing",
    image: "/images/news/new-ventures.jpg",
    excerpt:
      "Our business consulting programs helps to break the performance of your business down into customers and product groups so you know exactly.",
  },
  {
    slug: "we-work-more-to-help-you-makes-your-brand-unique",
    title: "We work more to help you makes your brand unique",
    date: "October 19, 2023",
    category: "Business",
    image: "/images/news/brand-unique.jpg",
    excerpt:
      "Our business consulting programs helps to break the performance of your business down into customers and product groups so you know exactly.",
  },
  {
    slug: "revitalising-your-people-in-to-a-retail-downturn",
    title: "Revitalising your people in to a retail downturn",
    date: "October 19, 2023",
    category: "Business",
    image: "/images/news/retail-downturn.jpg",
    excerpt:
      "Our business consulting programs helps to break the performance of your business down into customers and product groups so you know exactly.",
  },
];

export const getPost = (slug: string) => news.find((p) => p.slug === slug);
