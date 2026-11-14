export type ResourceKind =
  | 'archive'
  | 'blog'
  | 'book'
  | 'essay'
  | 'guide'
  | 'novella'
  | 'paper'
  | 'video';

export type Resource = {
  description: string;
  kind: ResourceKind;
  link: string;
  source?: string;
  title: string;
};

export const resources: Resource[] = [
  {
    description: 'real systems, scaling, infra + AI',
    kind: 'blog',
    link: 'https://www.uber.com/blog/engineering/',
    title: 'Uber Engineering',
  },
  {
    description: 'How git worktrees are different from normal git workflows.',
    kind: 'guide',
    link: 'https://gist.github.com/ThomasFrans/ab1cb531410ab0cd0616a88a735dd840',
    source: 'github.com',
    title: 'Understanding Git Worktrees',
  },
  {
    description: "Understanding SVG Paths and cryptic 'd' attributes.",
    kind: 'guide',
    link: 'https://www.nan.fyi/svg-paths',
    title: 'SVG Path Commands',
  },
  {
    description:
      'If computing speeds double every two years, what happens when computer-based AIs are doing the research?',
    kind: 'essay',
    link: 'https://web.archive.org/web/20070613184827/http://yudkowsky.net/singularity.html',
    source: 'yudkowsky.net',
    title: 'Staring into the Singularity',
  },
  {
    description:
      'UNQUALIFIED RESERVATIONS is a strange blog: its goal is to cure your brain.',
    kind: 'essay',
    link: 'https://www.unqualified-reservations.org/2008/04/open-letter-to-open-minded-progressives/',
    source: 'unqualified-reservations.org',
    title: 'Unqualified Reservations',
  },
  {
    description:
      "When you grow up, you learn to read and write. Welcome to Computer Literacy 101. Now let's get to work.",
    kind: 'guide',
    link: 'http://linuxcommand.org/lc3_learning_the_shell.php',
    title: 'Learning the Shell',
  },
  {
    description:
      "If you think “hacking” has anything to do with computer crime or security breaking and came here to learn that, you can go away now. There's nothing for you here.",
    kind: 'essay',
    link: 'https://www.catb.org/esr/faqs/hacker-howto.html',
    title: 'How to learn hacking',
  },
  {
    description:
      'This document is designed to give the reader a reasonable working knowledge of TCP/IP subnetting, addressing, and routing.',
    kind: 'guide',
    link: 'https://www.tldp.org/HOWTO/Unix-and-Internet-Fundamentals-HOWTO/index.html',
    title: 'The UNIX and Internet Fundamentals HOWTO',
  },
  {
    description:
      'In a time not far from our own, Lawrence sets out simply to build an artificial intelligence that can pass as human.',
    kind: 'novella',
    link: 'http://localroger.com/prime-intellect/mopi1.html',
    title: 'The Metamorphosis of Prime Intellect',
  },
  {
    description: 'Self-explanatory.',
    kind: 'video',
    link: 'https://www.youtube.com/watch?v=sTu3LwpF6XI',
    title: 'Making logic gates from transistors',
  },
  {
    description:
      'Imaginary numbers are not some wild invention, they are the deep and natural result of extending our number system.',
    kind: 'paper',
    link: 'https://static1.squarespace.com/static/54b90461e4b0ad6fb5e05581/t/5a6e7bd341920260ccd693cf/1517190204747/imaginary_numbers_are_real_rev2_for_screen.pdf',
    source: 'pdf',
    title: 'Imaginary numbers are real',
  },
  {
    description: 'This is a series of videos on how to build a GPT from scratch.',
    kind: 'video',
    link: 'https://www.youtube.com/watch?v=kCc8FmEb1nY',
    title: 'Building GPT',
  },
  {
    description: 'Self-explanatory.',
    kind: 'video',
    link: 'https://www.youtube.com/watch?v=uEl2KUZ3JWA',
    title: 'Sam Altman on Choosing Projects, Creating Value, and Finding Purpose',
  },
  {
    description: 'Steve Jobs in his own words.',
    kind: 'book',
    link: 'https://book.stevejobsarchive.com/',
    source: 'stevejobsarchive.com',
    title: 'Make something wonderful',
  },
  {
    description: 'A series of articles about science.',
    kind: 'archive',
    link: 'https://www.sciencedaily.com/',
    title: 'Science Daily',
  },
  {
    description: 'A 4 bit adder circuit example and explanation.',
    kind: 'video',
    link: 'https://www.youtube.com/watch?v=wvJc9CZcvBc',
    title: 'Learn how computers add numbers',
  },
  {
    description: 'Sebastian Lague ELIM5-like about computers.',
    kind: 'video',
    link: 'https://www.youtube.com/watch?v=QZwneRb-zqA',
    title: 'Exploring how computers work',
  },
  {
    description: 'Latches, flip flops, and registers!',
    kind: 'video',
    link: 'https://www.youtube.com/watch?v=I0-izyq6q5s',
    title: 'How computers remember',
  },
  {
    description: 'An essay by Paul Graham.',
    kind: 'essay',
    link: 'http://paulgraham.com/greatwork.html',
    title: 'How to do Great Work',
  },
  {
    description:
      'The harder we try with the conscious will to do something, the less we shall succeed.',
    kind: 'video',
    link: 'https://www.youtube.com/watch?v=VpcQVjSVqOM',
    title: 'Once you Stop Caring, Results Come',
  },
];
