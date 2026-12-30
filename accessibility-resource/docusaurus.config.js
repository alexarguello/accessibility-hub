// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';
import remarkStripHeadingEmojis from './plugins/remark-strip-heading-emojis.js';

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

// Spanish is being prepared and stays off in production until it is ready.
// To build or preview it locally, set A11YHUB_ENABLE_ES=true.
const spanishEnabled = process.env.A11YHUB_ENABLE_ES === 'true';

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

  onBrokenLinks: 'warn',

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
      onBrokenMarkdownLinks: 'warn',
    },
  },

  // ✅ Mermaid theme + search plugin
  // Makes wide tables keyboard-scrollable (WCAG 2.1.1)
  clientModules: ['./src/clientModules/scrollableTables.js'],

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
          // "About" opens the About section. It used to open the top of the whole
          // docs sidebar (the Site Overview page), which did not match its label.
          {
            to: '/docs/about',
            position: 'left',
            label: 'About',
          },
          // ✅ Added: primary sections now reachable from the top nav
          {
            to: '/docs/for-users',
            position: 'left',
            label: 'For Users',
          },
          {
            to: '/docs/for-developers',
            position: 'left',
            label: 'For Developers',
          },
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
              { label: 'Welcome', to: '/docs' },
              { label: 'Hot Topics', to: '/hot-topics' },
              { label: 'Use Cases', to: '/docs/use-cases' },
              { label: 'Resources', to: '/docs/resources' },
              { label: 'Browse by Tag', to: '/docs/tags' },
            ],
          },
          {
            title: 'Contribute',
            items: [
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
