/** Styleguide demos — sample copy; `docs` describes each type for neutral bands. */
export default {
  keys: [
    'hero',
    'text',
    'statement',
    'list',
    'process',
    'feature',
    'accordion',
    'cta',
    'posts',
    'tags',
    'team',
    'form',
    'services',
    'tabs',
    'cases',
    'gallery'
  ],
  docs: {
    hero: {
      title: 'hero',
      body: ''
    },
    text: {
      title: 'text',
      body: ''
    },
    statement: {
      title: 'statement',
      body: ''
    },
    list: {
      title: 'list',
      body: ''
    },
    process: {
      title: 'process',
      body: ''
    },
    feature: {
      title: 'feature',
      body: ''
    },
    accordion: {
      title: 'accordion',
      body: ''
    },
    cta: {
      title: 'cta',
      body: ''
    },
    posts: {
      title: 'posts',
      body: ''
    },
    tags: {
      title: 'tags',
      body: ''
    },
    team: {
      title: 'team',
      body: ''
    },
    form: {
      title: 'form',
      body: ''
    },
    services: {
      title: 'services',
      body: ''
    },
    tabs: {
      title: 'tabs',
      body: ''
    },
    cases: {
      title: 'cases',
      body: ''
    },
    gallery: {
      title: 'gallery',
      body: ''
    }
  },
  hero: {
    type: 'hero',
    appearance: {
      theme: 'background-default',
      align: 'left',
      height: 'tall',
      background: 'teal-800'
    },
    title: 'A _clear_ headline that says _what_ you do.',
    subtitle: 'One or two sentences that explain the value you bring and who it is for.',
    button_text: 'Get in touch',
    button_target: 'https://example.com/book-a-call',
    image: './src/assets/images/backgrounds/background-01.jpg'
  },
  text: {
    type: 'text',
    appearance: {
      align: 'left',
      width: 'feature',
      theme: 'background-accent'
    },
    title: 'A short title with **an emphasised part.**',
    content: 'Full width content. A paragraph of supporting copy that expands on the title.',
    content_left: 'Left column: a paragraph of supporting copy that expands on the title.',
    content_right: '- First supporting point\n- Second point with **emphasis**\n- Third supporting point',
    decoration: 'brand/stack'
  },
  statement: {
    type: 'statement',
    appearance: {
      theme: 'teal',
      align: 'center',
      body_size: 'small'
    },
    eyebrow: 'Eyebrow',
    title: 'A bold statement that sums up the main idea of the page.',
    subtitle: 'A supporting sentence that adds context to the statement above.',
    decoration: 'brand/waves'
  },
  list: {
    type: 'list',
    appearance: {
      theme: 'gray-dark',
      width: 'feature',
      variant: 'stack',
      checks: true,
      bordered: true,
      highlight_header: true
    },
    title: 'A list of benefits',
    content: 'An introduction to the list below.',
    items: [
      {title: 'First benefit', content: 'A short explanation of the first benefit.'},
      {title: 'Second benefit', content: 'A short explanation of the second benefit.'},
      {title: 'Third benefit', content: 'A short explanation of the third benefit.'},
      {title: 'Fourth benefit', content: 'A short explanation of the fourth benefit.'}
    ]
  },
  process: {
    type: 'process',
    title1: 'How we',
    title2: 'work',
    decoration: 'brand/rings',
    appearance: {},
    items: [
      {title: 'Discover', content: 'Understand the goals and constraints.'},
      {title: 'Design', content: 'Shape a solution that fits.'},
      {title: 'Build', content: 'Deliver it step by step.'},
      {title: 'Improve', content: 'Measure, learn and refine.'}
    ]
  },
  feature: {
    type: 'feature',
    appearance: {
      width: 'feature',
      media_side: 'bottom'
    },
    title: 'A feature with an image',
    content: 'Describe the feature and why it matters to the reader.',
    button_text: 'Learn more',
    button_target: 'https://example.com/book-a-call',
    image: './src/assets/images/backgrounds/background-02.jpg',
    image_alt: 'Abstract gradient background',
    caption: 'An optional caption for the image.'
  },
  accordion: {
    type: 'accordion',
    appearance: {
      width: 'feature'
    },
    title: 'Common questions',
    intro: 'Short answers to the questions people ask most.',
    button_text: 'Contact us',
    button_target: 'https://example.com/book-a-call',
    items: [
      {title: 'First question?', content: 'The answer to the first question.'},
      {title: 'Second question?', content: 'The answer to the second question.'}
    ]
  },
  cta: {
    type: 'cta',
    appearance: {
      theme: 'gray-dark',
      align: 'left',
      background: 'teal-800',
      divider_top: 'divider/soft',
      divider: 'divider/soft'
    },
    title: 'Ready to get started?',
    subtitle: 'A sentence that invites the reader to take the next step.',
    button_text: 'Get in touch',
    button_target: 'https://example.com/book-a-call',
    image: './src/assets/images/backgrounds/background-03.jpg'
  },
  posts: {
    type: 'posts',
    appearance: {
      theme: 'background-default',
      width: 'feature',
      card_layout: '3',
      count: 3
    },
    title: 'Latest articles',
    intro: 'Selected articles. Check the blog for more.'
  },
  tags: {
    type: 'tags',
    appearance: {
      theme: 'background-default',
      align: 'left',
      width: 'feature'
    },
    title: 'Browse by topic',
    intro: 'Jump into articles by tag.'
  },
  team: {
    type: 'team',
    appearance: {
      theme: 'background-default',
      filter: 'show_on_about',
      header_layout: 'thirds'
    },
    title: 'Who we are',
    content: 'A short introduction to the people behind the work.'
  },
  form: {
    type: 'form',
    appearance: {
      theme: 'background-accent',
      width: 'content'
    },
    title: 'Stay in the loop',
    intro: 'Subscribe for occasional updates and new articles.'
  },
  services: {
    type: 'services',
    appearance: {
      theme: 'navy',
      width: 'feature'
    },
    title: 'What we offer',
    decoration: 'brand/arrows',
    items: [
      {
        prefix: 'Service',
        title: 'One',
        description: 'A one-line summary of the service.\n\n- First deliverable\n- Second deliverable\n- Third deliverable'
      },
      {
        prefix: 'Service',
        title: 'Two',
        description: 'A one-line summary of the service.\n\n- First deliverable\n- Second deliverable\n- Third deliverable'
      }
    ]
  },
  tabs: {
    type: 'tabs',
    appearance: {
      theme: 'background-default',
      width: 'feature'
    },
    title: 'Our process',
    intro: 'A two-stage process, step by step.',
    title_what: 'What we do?',
    title_outcomes: 'Outcomes:',
    stages: [
      {
        label: 'Stage 1',
        name: 'Plan',
        steps: [
          {label: 'Step 1', title: 'First step', content: 'What happens in this step.', outcomes: '- First outcome\n- Second outcome'},
          {label: 'Step 2', title: 'Second step', content: 'What happens in this step.', outcomes: '- First outcome\n- Second outcome'}
        ]
      },
      {
        label: 'Stage 2',
        name: 'Deliver',
        steps: [
          {label: 'Step 3', title: 'Third step', content: 'What happens in this step.', outcomes: '- First outcome\n- Second outcome'},
          {label: 'Step 4', title: 'Fourth step', content: 'What happens in this step.', outcomes: '- First outcome\n- Second outcome'}
        ]
      }
    ]
  },
  cases: {
    type: 'cases',
    appearance: {
      theme: 'background-default',
      width: 'feature',
      card_layout: '3'
    },
    title: 'Case studies',
    intro: 'Selected work. More coming soon.',
    count: 3
  },
  gallery: {
    type: 'gallery',
    appearance: {
      theme: 'background-default',
      width: 'feature'
    },
    title: 'Gallery',
    intro: 'Click an image to open it.',
    items: [
      {
        image: './src/assets/images/backgrounds/background-03.jpg',
        alt: 'Abstract gradient background',
        caption: 'An optional caption'
      },
      {
        image: './src/assets/images/backgrounds/background-01.jpg',
        alt: 'Abstract gradient background'
      }
    ]
  }
};
