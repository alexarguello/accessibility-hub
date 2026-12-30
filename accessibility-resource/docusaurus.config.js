// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';
import remarkStripHeadingEmojis from './plugins/remark-strip-heading-emojis.js';
import docStatusPlugin, { isUnfinished } from './plugins/doc-status.js';
import { audiences } from './src/data/audiences.js';

// Code highlighting themes adjusted to meet WCAG 1.4.3 (4.5:1 contrast).
// No built-in prism light theme passes; vsLight is closest, with two colors darkened.
const lightCodeTheme = {
  ...prismThemes.vsLight,
  styles: [
    ...prismThemes.vsLight.styles,
    { types: ['attr-name'], style: { color: '#c00000' } },
    { types: ['class-name'], style: { color: '#1a6e80' } },
  ],
};
const darkCodeTheme = {
  ...prismThemes.dracula,
  styles: [
    ...prismThemes.dracula.styles,
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#a3acd6' } },
  ],
};

// Sidebar text for pages that are not finished, by frontmatter status.
const sidebarStatusText = { draft: 'draft', wip: 'in progress', planned: 'planned', 'review-needed': 'draft' };

/**
 * Adds "(draft)" and similar to the sidebar label of unfinished pages, so the
 * state of a page is known before it is opened. The text is part of the label,
 * not a CSS decoration, so screen readers and search both get it.
 */
function labelUnfinishedSidebarItems(items, docsById) {
  return items.map((item) => {
    if (item.type === 'category') {
      const linked = item.link?.type === 'doc' ? docsById.get(item.link.id) : undefined;
      return {
        ...item,
        ...(linked && isUnfinished(linked.frontMatter.status)
          ? { label: `${item.label ?? linked.title} (${sidebarStatusText[linked.frontMatter.status]})` }
          : {}),
        items: labelUnfinishedSidebarItems(item.items, docsById),
      };
    }
    if (item.type === 'doc') {
      const doc = docsById.get(item.id);
      const status = doc?.frontMatter.status;
      if (doc && isUnfinished(status)) {
        const name = item.label ?? doc.frontMatter.sidebar_label ?? doc.title;
        return { ...item, label: `${name} (${sidebarStatusText[status]})` };
      }
    }
    return item;
  });
}

// Spanish is being prepared and stays off in production until it is ready.
// To build or preview it locally, set A11YHUB_ENABLE_ES=true.
const spanishEnabled = process.env.A11YHUB_ENABLE_ES === 'true';

// Broken links fail the build only when A11YHUB_STRICT_LINKS=true, which the
// pull request checks set. The live deploy leaves it unset, so a broken link
// never stops the site from publishing: the deploy reports it instead.
const brokenLinks = process.env.A11YHUB_STRICT_LINKS === 'true' ? 'throw' : 'warn';

const byDisability = '/docs/for-users/by-disability-type';
const mergedPages = [
  { from: '/docs/hot-topics/seeing-ai', to: `${byDisability}/vision#apps-that-describe-the-world` },
  {
    from: '/docs/hot-topics/real-time-captions',
    to: `${byDisability}/hearing#captions-and-alerts-on-your-phone-or-computer`,
  },
  { from: '/docs/hot-topics/voice-navigation', to: `${byDisability}/mobility#using-a-phone-or-computer` },
  { from: '/docs/hot-topics/dyslexia-support', to: `${byDisability}/neurodiversity` },
  { from: '/docs/hot-topics/smart-homes', to: `${byDisability}/aging-dexterity#around-the-home` },
  {
    from: '/docs/hot-topics/color-contrast',
    to: '/docs/for-developers/accessible-web-dev-checklist#visual-design--contrast',
  },
  { from: '/docs/hot-topics/accessibility-audit', to: '/docs/hot-topics/accessibility-testing' },
  { from: '/docs/use-cases/future', to: '/docs/use-cases/home#future-possibilities' },
  { from: '/docs/community/events', to: '/docs/resources/conferences-events' },
  { from: ['/docs/community/forums', '/docs/community'], to: '/docs/resources/communities-groups' },
  {
    from: ['/docs/community-contributions/to-do-list', '/docs/community-contributions/whats-missing'],
    to: '/docs/community-contributions/contributing#find-something-to-work-on',
  },
];

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'A11YHub',
  tagline: 'A11YHub: Accessibility resources and tools',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://alexarguello.github.io',
  baseUrl: '/accessibility-hub/',

  trailingSlash: true,

  organizationName: 'alexarguello',
  projectName: 'accessibility-hub',

  onBrokenLinks: brokenLinks,

  i18n: {
    defaultLocale: 'en',
    locales: spanishEnabled ? ['en', 'es'] : ['en'],
    localeConfigs: {
      en: { label: 'English', htmlLang: 'en' },
      es: { label: 'Español', htmlLang: 'es' },
    },
  },

  // ✅ Mermaid + broken link hook (onBrokenMarkdownLinks moved here per v4 deprecation)
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: brokenLinks,
    },
  },

  // ✅ Mermaid theme + search plugin
  // Makes wide tables keyboard-scrollable (WCAG 2.1.1)
  clientModules: ['./src/clientModules/scrollableTables.js'],

  // Exposes each doc's frontmatter status to the homepage, audience pages and Hot Topics.
  plugins: [
    docStatusPlugin,
    [
      '@docusaurus/plugin-client-redirects',
      {
        // Very short pages that were merged into a fuller page. Their old
        // addresses keep working and lead to the part that covers the topic.
        redirects: mergedPages,
      },
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: spanishEnabled ? ['en', 'es'] : ['en'],
        highlightSearchTermsOnTargetPage: true,
        explicitSearchResultPath: true,
        docsRouteBasePath: 'docs',
        searchBarPosition: 'right',
        indexBlog: false,
        indexPages: true,
      },
    ],
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          async sidebarItemsGenerator({ defaultSidebarItemsGenerator, ...args }) {
            const items = await defaultSidebarItemsGenerator(args);
            const docsById = new Map(args.docs.map((doc) => [doc.id, doc]));
            return labelUnfinishedSidebarItems(items, docsById);
          },
          // ✅ Fixed: points to your actual repo (was pointing to facebook/docusaurus)
          editUrl:
            'https://github.com/alexarguello/accessibility-hub/edit/main/accessibility-resource/',
          showLastUpdateTime: true,
          remarkPlugins: [
            remarkStripHeadingEmojis,
          ],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // ✅ Mermaid theme setup
      mermaid: {
        theme: {
          light: 'neutral',
          dark: 'dark',
        },
      },
      image: 'img/a11yhub-social-card.png',
      navbar: {
        title: 'A11YHub',
        logo: {
          // Empty alt: the site name is the visible text right next to the logo,
          // so a text alternative here would make the link read "A11YHub A11YHub".
          alt: '',
          src: 'img/logo.svg',
          href: '/',
        },
        items: [
          // Primary navigation routes visitors by audience (see src/data/audiences.js).
          ...audiences.map((audience) => ({
            to: audience.to,
            position: 'left',
            label: audience.navLabel,
          })),
          {
            to: '/hot-topics',
            position: 'left',
            label: 'Hot Topics',
          },
          {
            to: '/docs/resources',
            position: 'left',
            label: 'Resources',
          },
          {
            href: 'https://github.com/alexarguello/accessibility-hub',
            label: 'GitHub',
            position: 'right',
          },
          ...(spanishEnabled ? [{ type: 'localeDropdown', position: 'right' }] : []),
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Explore',
            items: [
              { label: 'Home', to: '/' },
              ...audiences.map((audience) => ({ label: audience.title, to: audience.to })),
              { label: 'Hot Topics', to: '/hot-topics' },
              { label: 'Use Cases', to: '/docs/use-cases' },
              { label: 'Resources', to: '/docs/resources' },
              { label: 'Browse by Tag', to: '/docs/tags' },
            ],
          },
          {
            title: 'Contribute',
            items: [
              { label: 'Ways to Contribute', to: '/contributors' },
              { label: 'How to Contribute', to: '/docs/community-contributions/contributing' },
              { label: 'Open Issues', href: 'https://github.com/alexarguello/accessibility-hub/issues' },
              { label: 'Propose a Resource', href: 'https://github.com/alexarguello/accessibility-hub/issues/new' },
              { label: 'Frontmatter Guide', to: '/docs/community-contributions/FRONTMATTER_GUIDE' },
              { label: 'Topics Guide', to: '/docs/community-contributions/TOPICS_GUIDE' },
            ],
          },
          {
            title: 'Community',
            items: [
              // ✅ Fixed: was href="#" (dead anchor) — now points to real GitHub pages
              {
                label: 'GitHub Discussions',
                href: 'https://github.com/alexarguello/accessibility-hub/discussions',
              },
              {
                label: 'Open an Issue',
                href: 'https://github.com/alexarguello/accessibility-hub/issues/new',
              },
            ],
          },
          {
            title: 'About',
            items: [
              { label: 'About the Hub', to: '/docs/about/overview' },
              { label: 'Project Overview', to: '/docs' },
              { label: 'License', href: 'https://github.com/alexarguello/accessibility-hub/blob/main/LICENSE' },
              { label: 'GitHub', href: 'https://github.com/alexarguello/accessibility-hub' },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} A11YHub. Built with Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

export default config;
