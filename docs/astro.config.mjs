// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import mermaid from 'astro-mermaid';

import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/guides/integrations-guide/starlight/
export default defineConfig({
  integrations: [
      mermaid(), // must come before starlight
      starlight({
          favicon: './src/content/docs/assets/team/nsdflogo.png',
          title: 'NEXUS-DM Documentation',
          logo: {
              src: './src/content/docs/assets/team/nsdflogo.png'
          },
          customCss: [
              "./src/styles/global.css"
          ],
          social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/nsdf-fabric/nexus-dm' }],
          sidebar: [
              {
                  label: 'Guides',
                  items: [
                      { label: 'NSDF CLI Guide', slug: 'cli' },
                      { label: 'NSDF Library Guide', slug: 'library' },
                      { label: 'NSDF Dashboard Guide', slug: 'dashboard' },
                  ],
              },
              {
                  label: 'Tutorials',
                  items: [{ label: 'Visualizing Pulses', slug: 'plotting_tutorial' }],
              },
              {
                  label: 'Contributing',
                  items: [
                      { label: 'Opening Issues', slug: 'issues' },
                      {
                          label: 'Contributing Guide',
                          items: [
                              { label: 'Contributing', slug: 'contributing' },
                              { label: 'CLI', slug: 'cli_contrib' },
                              { label: 'Library', slug: 'library_contrib' },
                              { label: 'Documentation', slug: 'documentation_contrib' },
                              { label: 'Pull Requests', slug: 'pullrequests' },
                          ],
                      },
                      { label: 'Code of Conduct', slug: 'CODE_OF_CONDUCT' },
                  ],
              },
              {
                  label: 'Community',
                  items: [{ label: 'Zulip Channel', slug: 'community' }],
              },
              {
                  label: 'Research',
                  items: [
                      { label: 'Citations', slug: 'citations' },
                      { label: 'Acknowledgements', slug: 'acknowledgment' },
                  ],
              },
          ],
      }),
	],

  vite: {
    plugins: [tailwindcss()],
  },
});