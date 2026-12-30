/**
 * The three audiences the homepage and navigation route visitors by.
 *
 * To change what an audience sees, edit this file only. Links to pages whose
 * frontmatter says `status: draft`, `wip` or `planned` get a label on their
 * own, so there is no status to keep in sync here.
 *
 * - `featured` shows on the homepage card (keep it to finished pages).
 * - `groups` shows on the audience's own page.
 * - `map` is the generated section diagram, offered as a secondary way in.
 */
const GITHUB = 'https://github.com/alexarguello/accessibility-hub';

export const audiences = [
  {
    id: 'people',
    to: '/people-and-caregivers',
    navLabel: 'People & Caregivers',
    title: 'People with disabilities and caregivers',
    summary:
      'Find tools and plain-language guides for daily life, reading, communication and care.',
    intro:
      'Guides and tools for people with disabilities, and for the family and friends who support them. No technical knowledge needed.',
    featured: [
      {
        label: 'Screen readers',
        to: '/docs/for-users/by-disability-type/vision/screen-readers',
      },
      {
        label: 'Aphasia communication quick start for caregivers',
        to: '/docs/for-users/by-disability-type/mobility/aphasia-communication-quickstart',
      },
      {
        label: 'Communities and groups',
        to: '/docs/resources/communities-groups',
      },
    ],
    groups: [
      {
        title: 'Start here',
        description: 'Complete guides you can use today.',
        links: [
          {
            label: 'Screen readers',
            to: '/docs/for-users/by-disability-type/vision/screen-readers',
            description: 'What they are, which ones exist, and how to start.',
          },
          {
            label: 'Aphasia communication quick start for caregivers',
            to: '/docs/for-users/by-disability-type/mobility/aphasia-communication-quickstart',
            description: 'First steps to communicate with someone after a stroke.',
          },
        ],
      },
      {
        title: 'Browse by need',
        description: 'Tools and resources grouped by type of disability.',
        links: [
          { label: 'Vision', to: '/docs/for-users/by-disability-type/vision' },
          { label: 'Hearing', to: '/docs/for-users/by-disability-type/hearing' },
          { label: 'Mobility', to: '/docs/for-users/by-disability-type/mobility' },
          { label: 'Speech and language', to: '/docs/for-users/by-disability-type/speech-language' },
          { label: 'Cognitive', to: '/docs/for-users/by-disability-type/cognitive' },
          { label: 'Neurodiversity', to: '/docs/for-users/by-disability-type/neurodiversity' },
          { label: 'Aging and dexterity', to: '/docs/for-users/by-disability-type/aging-dexterity' },
        ],
      },
      {
        title: 'After a stroke',
        description: 'For caregivers and families supporting communication recovery.',
        links: [
          {
            label: 'Communication needs checklist',
            to: '/docs/for-users/by-disability-type/speech-language/stroke-communication-checklist',
          },
          {
            label: 'Communication profile questionnaire',
            to: '/docs/for-users/by-disability-type/speech-language/stroke-profile-questionnaire',
          },
          {
            label: 'AAC tools for stroke recovery',
            to: '/docs/for-users/by-disability-type/speech-language/stroke-aac-tools',
          },
          {
            label: 'Caregiver guide for post-stroke communication',
            to: '/docs/for-users/by-disability-type/speech-language/stroke-caregiver-guide',
          },
        ],
      },
      {
        title: 'Tools and everyday life',
        links: [
          { label: 'Accessible e-readers', to: '/docs/for-users/by-disability-type/vision/e-readers' },
          { label: 'Applications', to: '/docs/for-users/applications' },
          { label: 'Home and daily life', to: '/docs/use-cases/home' },
          { label: 'Communities and groups', to: '/docs/resources/communities-groups' },
        ],
      },
      {
        title: 'Tell us what works for you',
        description: 'Your experience helps the next person. One form, no account or technical skills needed.',
        links: [
          {
            label: 'Share your knowledge',
            to: '/docs/community-contributions/share-your-knowledge',
          },
        ],
      },
    ],
    map: { label: 'Visual map of the For Users section', to: '/docs/for-users' },
  },
  {
    id: 'developers',
    to: '/developers-and-designers',
    navLabel: 'Developers & Designers',
    title: 'Developers and designers',
    summary:
      'Build and test accessible products with checklists, testing guides and working examples.',
    intro:
      'Practical guidance for building, designing and testing accessible products, from a first checklist to accessibility tests in CI.',
    featured: [
      {
        label: 'Accessible web development checklist',
        to: '/docs/for-developers/accessible-web-dev-checklist',
      },
      {
        label: 'Test what scanners miss',
        to: '/docs/for-developers/test-what-scanners-miss',
      },
      {
        label: 'What to do next: six steps for your own app',
        to: '/docs/for-developers/what-to-do-next',
      },
    ],
    groups: [
      {
        title: 'Start here',
        links: [
          {
            label: 'Accessible web development checklist',
            to: '/docs/for-developers/accessible-web-dev-checklist',
            description: 'What to check before you ship a page.',
          },
          {
            label: 'What to do next: six steps for your own app',
            to: '/docs/for-developers/what-to-do-next',
            description: 'A short plan for an existing product.',
          },
          {
            label: 'Quickstart guide with free and open source tools',
            to: '/docs/resources/learning-paths/quickstart-guide',
          },
        ],
      },
      {
        title: 'Test',
        links: [
          {
            label: 'Test what scanners miss',
            to: '/docs/for-developers/test-what-scanners-miss',
            description: 'Manual checks that automated tools cannot do.',
          },
          {
            label: 'Accessibility tests in CI with Playwright',
            to: '/docs/for-developers/accessibility-tests-in-ci',
          },
          { label: 'Accessibility testing', to: '/docs/hot-topics/accessibility-testing' },
        ],
      },
      {
        title: 'Build and design',
        links: [
          { label: 'ARIA roles', to: '/docs/hot-topics/aria-roles' },
          {
            label: 'Accessible API design',
            to: '/docs/for-developers/accessible-api-design-guide',
          },
          {
            label: 'AI agents read your accessibility tree, not your HTML',
            to: '/docs/for-developers/ai-agents-read-your-accessibility-tree',
          },
          { label: 'Developer case studies', to: '/docs/for-developers/case-studies' },
          { label: 'Inclusive design', to: '/docs/hot-topics/inclusive-design' },
          { label: 'Color contrast', to: '/docs/hot-topics/color-contrast' },
        ],
      },
      {
        title: 'Learn and reference',
        links: [
          { label: 'Learning paths', to: '/docs/resources/learning-paths' },
          { label: 'Courses and programs', to: '/docs/resources/learning-paths/courses-programs' },
          { label: 'Certifications', to: '/docs/resources/learning-paths/certifications' },
          { label: 'Guides, open source tools and patterns', to: '/docs/resources/free-oss-resources' },
          { label: 'External resources for developers', to: '/docs/for-developers/external-resources' },
          { label: 'Legal standards', to: '/docs/resources/legal-standards' },
        ],
      },
    ],
    map: { label: 'Visual map of the For Developers section', to: '/docs/for-developers' },
  },
  {
    id: 'contributors',
    to: '/contributors',
    navLabel: 'Contribute',
    title: 'Contributors',
    summary:
      'Share a tool, a tip or your own experience, or help finish the pages still in draft.',
    intro:
      'The hub grows through people who share what they know. You can contribute with a form, or by editing pages on GitHub.',
    featured: [
      {
        label: 'Share your knowledge, no technical skills needed',
        to: '/docs/community-contributions/share-your-knowledge',
      },
      {
        label: 'Getting started: your first contribution',
        to: '/docs/community-contributions/getting-started',
      },
      {
        label: 'Contributing guide',
        to: '/docs/community-contributions/contributing',
      },
    ],
    groups: [
      {
        title: 'Share without Git',
        description: 'Tell us about a tool, a tip or your experience by filling in one form.',
        links: [
          {
            label: 'Share your knowledge, no technical skills needed',
            to: '/docs/community-contributions/share-your-knowledge',
          },
          {
            label: 'Testimony interview template',
            to: '/docs/community-contributions/interview-template',
            description: 'Questions and consent steps for sharing someone else\'s experience.',
          },
          { label: 'Suggest a resource or report a problem', to: `${GITHUB}/issues/new/choose` },
        ],
      },
      {
        title: 'Write or edit a page',
        links: [
          {
            label: 'Getting started: your first contribution',
            to: '/docs/community-contributions/getting-started',
            description: 'A step-by-step tutorial, in your browser or on your computer.',
          },
          { label: 'Contributing guide', to: '/docs/community-contributions/contributing' },
          { label: 'Frontmatter guide', to: '/docs/community-contributions/FRONTMATTER_GUIDE' },
          { label: 'Topics guide', to: '/docs/community-contributions/TOPICS_GUIDE' },
          { label: 'Map legend', to: '/docs/about/legend' },
        ],
      },
      {
        title: 'Find something to work on',
        description: 'Many pages are still drafts. Each one is labelled, and each one is an invitation.',
        links: [
          { label: 'Open issues on GitHub', to: `${GITHUB}/issues` },
          { label: 'Contributor dashboard', to: '/docs/contribute' },
          { label: 'Unmet needs and future possibilities', to: '/docs/unmet-needs/unmet-needs' },
          { label: 'Discussions on GitHub', to: `${GITHUB}/discussions` },
        ],
      },
    ],
    map: { label: 'Visual map of the contribution guides', to: '/docs/community-contributions' },
  },
];

/** Secondary ways in, shown under the audience cards on the homepage. */
export const alsoOnTheHub = [
  {
    label: 'Hot topics',
    to: '/hot-topics',
    description: 'Frequently requested topics in accessibility and AI.',
  },
  {
    label: 'Resource library',
    to: '/docs/resources',
    description: 'Events, communities, open source tools and learning paths.',
  },
  {
    label: 'Full site map',
    to: '/docs/full-sitemap',
    description: 'Every page on one diagram, with a text list.',
  },
  {
    label: 'About the hub',
    to: '/docs/about/overview',
    description: 'What this project is and who it is for.',
  },
];

export function getAudience(id) {
  return audiences.find((audience) => audience.id === id);
}
