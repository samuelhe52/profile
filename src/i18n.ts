export type Lang = 'en' | 'zh';

export interface Link {
  label: string;
  href: string;
}

export interface Work {
  name: string;
  kind: string;
  description: string;
  href: string;
  links: Link[];
}

export interface Strings {
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  name: string;
  role: string;
  intro: string[];
  switchLabel: string;
  switchHref: string;
  navLabel: string;
  linksLabel: string;
  backToTop: string;
  sections: { works: string; writing: string };
  works: Work[];
  writing: { allPosts: string; empty: string; feed: string };
  blogHref: string;
  elsewhere: Link[];
  colophon: { built: string; source: string };
  feedHref: string;
  notFound: { title: string; body: string; moved: string; home: string };
}

const GITHUB = 'https://github.com/samuelhe52';
const EMAIL = 'samuelhe52@outlook.com';
export const REPO = `${GITHUB}/profile`;

export const strings: Record<Lang, Strings> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    title: 'konakona — Samuel He',
    description:
      'Samuel He (konakona): Swift developer building native apps for Apple platforms, and ML researcher working on post-training, agentic RL, and recommender systems.',
    name: 'Samuel He',
    role: 'Swift · ML research',
    intro: [
      'I’m a Swift developer building native apps for Apple platforms.',
      'I also do ML research, mostly on post-training, agentic RL, and recommender systems.',
      'Anime fan. I write about what I build and learn on my blog.',
    ],
    switchLabel: '中文',
    switchHref: '/zh/',
    navLabel: 'Sections',
    linksLabel: 'Links',
    backToTop: 'Top',
    sections: { works: 'Works', writing: 'Writing' },
    works: [
      {
        name: 'AniShelf',
        kind: 'iPhone · iPad · Mac',
        description: 'A native app for tracking and managing your anime library.',
        href: 'https://anishelf.konakona.dev',
        links: [
          { label: 'App Store', href: 'https://apps.apple.com/app/id6759359144' },
          { label: 'GitHub', href: `${GITHUB}/AniShelf` },
        ],
      },
      {
        name: 'Kasumi',
        kind: 'iPhone · iPad',
        description: 'A Markdown reader with its own typesetting engine, for prose, math, and diagrams.',
        href: 'https://apps.apple.com/app/id6836632794',
        links: [
          { label: 'App Store', href: 'https://apps.apple.com/app/id6836632794' },
          { label: 'GitHub', href: `${GITHUB}/Kasumi` },
        ],
      },
      {
        name: 'Offhand',
        kind: 'macOS',
        description: 'Voice typing in any app, with local or cloud speech recognition.',
        href: `${GITHUB}/Offhand`,
        links: [
          { label: 'Download', href: `${GITHUB}/Offhand/releases/latest` },
        ],
      },
      {
        name: 'Teleport',
        kind: 'macOS',
        description: 'Simulate iOS device locations from your Mac, on simulators and on real devices over USB or Wi-Fi.',
        href: `${GITHUB}/Teleport`,
        links: [
          { label: 'Download', href: `${GITHUB}/Teleport/releases/latest` },
        ],
      },
      {
        name: 'Tidemark',
        kind: 'macOS',
        description: 'Shows your Claude Code and Codex quotas at the edge of the screen.',
        href: `${GITHUB}/Tidemark`,
        links: [
          { label: 'Download', href: `${GITHUB}/Tidemark/releases/latest` },
        ],
      },
      {
        name: 'FlClash for iOS',
        kind: 'iPhone',
        description: 'An iOS port of FlClash, the open-source multi-platform proxy client.',
        href: `${GITHUB}/FlClash-iOS`,
        links: [],
      },
      {
        name: 'SubjectFrame',
        kind: 'Swift package',
        description: 'Crops images around their subject at any size, using Apple Vision.',
        href: `${GITHUB}/SubjectFrame`,
        links: [
          { label: 'Documentation', href: 'https://swiftpackageindex.com/samuelhe52/SubjectFrame/~/documentation/subjectframe' },
        ],
      },
      {
        name: 'thread',
        kind: 'CLI · Go',
        description: 'Read, search, and control Claude Code, Codex, and OMP sessions from one command line tool.',
        href: `${GITHUB}/thread`,
        links: [],
      },
      {
        name: 'agentic-tart',
        kind: 'Agent skill · Python',
        description: 'Lets coding agents test apps in macOS virtual machines, with Tart and Computer Use.',
        href: `${GITHUB}/agentic-tart`,
        links: [],
      },
      {
        name: 'hashring-rs',
        kind: 'Rust',
        description: 'A replicated in-memory cache built on consistent hashing, with online resharding.',
        href: `${GITHUB}/hashring-rs`,
        links: [],
      },
    ],
    writing: {
      allPosts: 'All posts',
      empty: 'Recent posts are on the blog.',
      feed: 'RSS',
    },
    blogHref: 'https://blog.konakona.dev/en/',
    feedHref: 'https://blog.konakona.dev/en/rss.xml',
    elsewhere: [
      { label: 'GitHub', href: GITHUB },
      { label: 'X', href: 'https://x.com/SamuelHe89' },
      { label: 'Blog', href: 'https://blog.konakona.dev/en/' },
      { label: 'Email', href: `mailto:${EMAIL}` },
    ],
    colophon: { built: 'Built with Astro', source: 'Source on GitHub' },
    notFound: {
      title: 'Nothing here',
      body: 'This page doesn’t exist.',
      moved: 'Looking for a blog post? The blog lives at',
      home: 'Back to the front page',
    },
  },
  zh: {
    htmlLang: 'zh-Hans',
    ogLocale: 'zh_CN',
    title: 'konakona — Samuel He',
    description: 'Samuel He（konakona）：Swift 开发者，做 Apple 平台的原生应用；机器学习研究方向为后训练、Agentic RL 和推荐系统。',
    name: 'Samuel He',
    role: 'Swift · 机器学习研究',
    intro: [
      'Swift 开发者，做 Apple 平台上的原生应用。',
      '同时在做机器学习研究，主要方向是后训练、Agentic RL 和推荐系统。',
      '动漫爱好者。做过的东西和学到的东西，会写在博客里。',
    ],
    switchLabel: 'English',
    switchHref: '/',
    navLabel: '页内导航',
    linksLabel: '链接',
    backToTop: '顶部',
    sections: { works: '作品', writing: '文章' },
    works: [
      {
        name: 'AniShelf',
        kind: 'iPhone · iPad · Mac',
        description: '一款原生的动漫收藏管理应用。',
        href: 'https://anishelf.konakona.dev/zh/',
        links: [
          { label: 'App Store', href: 'https://apps.apple.com/app/id6759359144' },
          { label: 'GitHub', href: `${GITHUB}/AniShelf` },
        ],
      },
      {
        name: 'Kasumi',
        kind: 'iPhone · iPad',
        description: '一款 Markdown 阅读器，用自己的排版引擎呈现正文、公式和图表。',
        href: 'https://apps.apple.com/app/id6836632794',
        links: [
          { label: 'App Store', href: 'https://apps.apple.com/app/id6836632794' },
          { label: 'GitHub', href: `${GITHUB}/Kasumi` },
        ],
      },
      {
        name: 'Offhand',
        kind: 'macOS',
        description: '在任何应用里用语音输入，支持本地和云端语音识别。',
        href: `${GITHUB}/Offhand`,
        links: [
          { label: '下载', href: `${GITHUB}/Offhand/releases/latest` },
        ],
      },
      {
        name: 'Teleport',
        kind: 'macOS',
        description: '在 Mac 上模拟 iOS 设备定位，支持模拟器，以及通过 USB 或 Wi-Fi 连接的实体设备。',
        href: `${GITHUB}/Teleport`,
        links: [
          { label: '下载', href: `${GITHUB}/Teleport/releases/latest` },
        ],
      },
      {
        name: 'Tidemark',
        kind: 'macOS',
        description: '停靠在屏幕边缘，显示 Claude Code 和 Codex 的额度。',
        href: `${GITHUB}/Tidemark`,
        links: [
          { label: '下载', href: `${GITHUB}/Tidemark/releases/latest` },
        ],
      },
      {
        name: 'FlClash for iOS',
        kind: 'iPhone',
        description: '开源多平台代理客户端 FlClash 的 iOS 移植版。',
        href: `${GITHUB}/FlClash-iOS`,
        links: [],
      },
      {
        name: 'SubjectFrame',
        kind: 'Swift 包',
        description: '借助 Apple Vision，围绕画面主体把图片裁剪成任意尺寸。',
        href: `${GITHUB}/SubjectFrame`,
        links: [
          { label: '文档', href: 'https://swiftpackageindex.com/samuelhe52/SubjectFrame/~/documentation/subjectframe' },
        ],
      },
      {
        name: 'thread',
        kind: 'CLI · Go',
        description: '用一个命令行工具读取、搜索和控制 Claude Code、Codex 与 OMP 会话。',
        href: `${GITHUB}/thread`,
        links: [],
      },
      {
        name: 'agentic-tart',
        kind: 'Agent skill · Python',
        description: '让编程 Agent 通过 Tart 和 Computer Use 在 macOS 虚拟机里测试应用。',
        href: `${GITHUB}/agentic-tart`,
        links: [],
      },
      {
        name: 'hashring-rs',
        kind: 'Rust',
        description: '基于一致性哈希的分布式内存缓存，支持多副本和在线重新分片。',
        href: `${GITHUB}/hashring-rs`,
        links: [],
      },
    ],
    writing: {
      allPosts: '全部文章',
      empty: '最近的文章都在博客上。',
      feed: 'RSS',
    },
    blogHref: 'https://blog.konakona.dev/zh/',
    feedHref: 'https://blog.konakona.dev/rss.xml',
    elsewhere: [
      { label: 'GitHub', href: GITHUB },
      { label: 'X', href: 'https://x.com/SamuelHe89' },
      { label: '博客', href: 'https://blog.konakona.dev/zh/' },
      { label: '邮箱', href: `mailto:${EMAIL}` },
    ],
    colophon: { built: '使用 Astro 构建', source: 'GitHub 上的源码' },
    notFound: {
      title: '这里什么都没有',
      body: '页面不存在。',
      moved: '在找博客文章？博客在',
      home: '回到首页',
    },
  },
};
