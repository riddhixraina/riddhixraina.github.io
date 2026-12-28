// Photos that show other people. None of them is published until everyone in the picture agrees.
// To publish one: move its file from pending/ to public/img/ and set `approved: true`.
// `npm run review` builds a private copy in dist-review/ that shows the unapproved ones too.
const photos = [
  { file: 'ally-team', w: 1600, h: 1067, approved: true, page: 'ally', alt: 'The Ally team of four holding first-place certificates', caption: 'First place at the Cross-Campus Base44 Hackathon, April 2026.' },
  { file: 'docuflow-team', w: 1600, h: 1211, approved: true, page: 'docuflow', alt: 'The DocuFlow team holding their trophy beside Andrew Ng', caption: 'Second place at the AWS and LandingAI finals in New York, November 2025.' },
  { file: 'astro-team', w: 1600, h: 1200, approved: true, page: 'astro-rag', alt: 'The Astro-RAG team with two hackathon hosts', caption: 'Best Use of Cloudflare at NASA Space Apps in New York, October 2025.' },
  { file: 'pod-hackathon', w: 1600, h: 1200, approved: true, page: 'pod', alt: 'Participants at the Bilt Hackathon', caption: 'The Bilt Hackathon, December 2026.' },
  { file: 'we26-booth', w: 1200, h: 900, approved: true, page: 'home', alt: 'Riddhi and three others at the NYU Tandon booth', caption: 'At the NYU Tandon booth, WE26.' },
  { file: 'we26-group', w: 1600, h: 1200, approved: true, page: 'home', alt: 'Riddhi and four others on the WE26 red carpet', caption: 'With other attendees at WE26.' },
  { file: 'we26-travel', w: 1600, h: 1200, approved: true, page: 'home', alt: 'A large group of students at an airport gate', caption: 'Traveling for WE26.' },
]
const review = Boolean(import.meta.env.VITE_PENDING)
export const photosFor = (page) => photos.filter((p) => p.page === page && (p.approved || review)).map((p) => ({ ...p, src: `/${p.approved ? 'img' : 'pending'}/${p.file}-${p.w}.webp` }))
