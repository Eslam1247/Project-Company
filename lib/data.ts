
export interface Lesson {
    id: string;
    title: string;
    duration: string;
    isCompleted?: boolean;
    videoUrl?: string;
}

export interface Module {
    id: string;
    title: string;
    lessons: Lesson[];
}

export interface Course {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    description: string;
    instructor: {
        name: string;
        role: string;
        avatar: string;
    };
    image: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    category: string;
    price: string;
    duration: string;
    rating: number;
    students: number;
    learningOutcomes: string[];
    curriculum: Module[];
}

export const COURSES: Course[] = [
    {
        id: '1',
        slug: 'ux-foundations',
        title: 'UX Design Foundations',
        subtitle: 'Master the core design process from user research to interactive wireframes.',
        description: 'Learn the fundamental principles of user experience design. We cover everything from empathy mapping and user personas to wireframing and prototyping.',
        instructor: {
            name: 'Sarah Ahmed',
            role: 'Senior Product Designer at Google',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1586717791821-3f44a563de4c?q=80&w=1200&h=800&auto=format&fit=crop',
        level: 'Beginner',
        category: 'UX Design',
        price: '$199',
        duration: '8 Weeks',
        rating: 4.9,
        students: 1240,
        learningOutcomes: [
            'Conducting effective user research',
            'Creating detailed user personas',
            'Designing low-fidelity wireframes',
            'Prototyping in Figma',
            'Usability testing principles'
        ],
        curriculum: [
            {
                id: 'm1',
                title: 'Introduction to UX',
                lessons: [
                    { id: 'l1', title: 'What is UX Design?', duration: '15:00' },
                    { id: 'l2', title: 'The Design Thinking Process', duration: '25:00' }
                ]
            },
            {
                id: 'm2',
                title: 'User Research',
                lessons: [
                    { id: 'l3', title: 'Planning your research', duration: '20:00' },
                    { id: 'l4', title: 'Interviewing Users', duration: '45:00' }
                ]
            }
        ]
    },
    {
        id: '2',
        slug: 'saas-design',
        title: 'SaaS Product Design',
        subtitle: 'The ultimate guide to building complex B2B platforms and scaling design systems.',
        description: 'Learn how to design complex dashboards, manage data-heavy interfaces, and build scalable design systems for SaaS products.',
        instructor: {
            name: 'Omar Khalid',
            role: 'Principal Designer at Careem',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=1200&h=800&auto=format&fit=crop',
        level: 'Advanced',
        category: 'Product Design',
        price: '$299',
        duration: '12 Weeks',
        rating: 5.0,
        students: 2400,
        learningOutcomes: [
            'Designing complex data tables',
            'Building multi-tenant architecture UIs',
            'Advanced Figma component strategies',
            'Governance in Design Systems',
            'Metrics for SaaS UX'
        ],
        curriculum: [
            {
                id: 'm1',
                title: 'SaaS Ecosystem Strategy',
                lessons: [
                    { id: 'l1', title: 'B2B vs B2C Architectural Logic', duration: '24:00' },
                    { id: 'l2', title: 'The Modern SaaS Tech Stack for Designers', duration: '32:00' },
                    { id: 'l3', title: 'North Star Metric Alignment', duration: '18:00' }
                ]
            },
            {
                id: 'm2',
                title: 'Complex Dashboard Architecture',
                lessons: [
                    { id: 'l4', title: 'Information Hierarchy in Data-Heavy UIs', duration: '45:00' },
                    { id: 'l5', title: 'Designing for Multi-Tenant Ecosystems', duration: '38:00' },
                    { id: 'l6', title: 'Responsive Strategies for Enterprise Control', duration: '29:00' }
                ]
            },
            {
                id: 'm3',
                title: 'Design System Engineering',
                lessons: [
                    { id: 'l7', title: 'Token-Driven Design Architectures', duration: '55:00' },
                    { id: 'l8', title: 'Atomic Governance & Component Lifecycle', duration: '42:00' }
                ]
            }
        ]
    },
    {
        id: '3',
        slug: 'design-leadership',
        title: 'Strategic Design Leadership',
        subtitle: 'Develop the executive strategy and leadership logic needed to lead high-performing architects.',
        description: 'Move from design management to executive leadership. Learn how to drive organizational strategy, influence the C-suite, and scale high-performance design cultures that deliver massive business ROI.',
        instructor: {
            name: 'Layla Jameel',
            role: 'Strategy Director @ Atlassian',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop'
        },
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&h=800&auto=format&fit=crop',
        level: 'Advanced',
        category: 'UX Research',
        price: '$399',
        duration: '6 Weeks',
        rating: 4.8,
        students: 1850,
        learningOutcomes: [
            'Executing organizational design transformations',
            'C-Suite communication & business case logic',
            'Scaling design operations (DesignOps)',
            'Measuring & reporting business impact (ROI)',
            'Recruiting & scaling senior talent'
        ],
        curriculum: [
            {
                id: 'm1',
                title: 'The Executive Mindset',
                lessons: [
                    { id: 'l1', title: 'From Lead Designer to Principal Architect', duration: '35:00' },
                    { id: 'l2', title: 'Business Strategy for Design Leaders', duration: '42:00' }
                ]
            },
            {
                id: 'm2',
                title: 'Organizational Architecture',
                lessons: [
                    { id: 'l3', title: 'Structuring High-Impact Teams', duration: '28:00' },
                    { id: 'l4', title: 'DesignOps: The Engine of Maturity', duration: '50:00' }
                ]
            }
        ]
    }
];

/** قائمة الفئات المستخرجة من الكورسات - مصدر واحد للحقيقة */
export const COURSE_CATEGORIES = [...new Set(COURSES.map((c) => c.category))].sort();

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    image: string;
    date: string;
    author: {
        name: string;
        role: string;
        avatar: string;
    };
    category: string;
    readingTime: string;
}

export const BLOG_POSTS: BlogPost[] = [
    {
        id: '1',
        slug: 'psychology-of-saas-pricing',
        title: 'The Psychology of SaaS Pricing: How to Design for Conversion',
        excerpt: 'Why $49 felt better than $50. Unpacking the cognitive biases that drive subscription decisions.',
        content: `
            <p>Pricing is one of the most powerful levers in a SaaS product, but it's often the one least tested by designers. In this article, we'll dive deep into the psychology behind successful pricing pages.</p>
            <h2>1. The Decoy Effect</h2>
            <p>Ever wondered why companies offer a 'Middle' option that seems just slightly better than the 'Basic' one? That's the decoy effect in action.</p>
            <h2>2. Anchoring Biases</h2>
            <p>Showing the most expensive plan first sets a high anchor, making subsequent plans appear more affordable.</p>
            <h2>3. Social Proof in Pricing</h2>
            <p>Highlighting the 'Most Popular' plan reduces decision fatigue for the user.</p>
        `,
        image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&h=800&auto=format&fit=crop',
        date: 'Oct 24, 2025',
        author: {
            name: 'Omar Khalid',
            role: 'Principal Designer',
            avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&h=150&auto=format&fit=crop'
        },
        category: 'Strategy',
        readingTime: '8 min read'
    },
    {
        id: '2',
        slug: 'mastering-design-tokens-2025',
        title: 'Mastering Design Tokens in 2025: A Practical Workflow',
        excerpt: 'Beyond basic colors. How to build a multi-mode, enterprise-ready token system in Figma and React.',
        content: `
            <p>Design tokens are no longer just a trend—they are the backbone of modern design systems. However, many teams still struggle to scale them across multiple products and themes.</p>
            <h2>The Token Hierarchy</h2>
            <p>We'll look at the three-tier system: Primitive, Semantic, and Component-specific tokens.</p>
        `,
        image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=1200&h=800&auto=format&fit=crop',
        date: 'Oct 12, 2025',
        author: {
            name: 'Sarah Ahmed',
            role: 'Senior Product Designer',
            avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&h=150&auto=format&fit=crop'
        },
        category: 'Systems',
        readingTime: '12 min read'
    },
    {
        id: '3',
        slug: 'future-of-ai-design-tools',
        title: 'The Future of AI Design Tools: Human vs Machine',
        excerpt: 'Will AI replace UX designers? Or will it just make us super-human editors?',
        content: `
            <p>The rise of generative AI has sent shockwaves through the design community. But as we move past the initial hype, we can see a clearer picture of how these tools will truly integrate into our craft.</p>
        `,
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&h=800&auto=format&fit=crop',
        date: 'Sep 28, 2025',
        author: {
            name: 'Layla Jameel',
            role: 'AI Research Lead',
            avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&h=150&auto=format&fit=crop'
        },
        category: 'AI & Future',
        readingTime: '6 min read'
    }
];

/** Blog categories derived from posts – single source of truth */
export const BLOG_CATEGORIES = [...new Set(BLOG_POSTS.map((p) => p.category))].sort();
