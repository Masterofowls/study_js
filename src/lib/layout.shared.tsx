import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, gitConfig } from './shared';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: appName,
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
    links: [
      {
        text: 'Study',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'Infinite',
        url: '/docs/infinite',
      },
      {
        text: 'Practice',
        url: '/docs/practice',
      },
    ],
  };
}
