import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { BlogPost } from '@/lib/data';

export const BlogPostCard = ({ post }: { post: BlogPost }) => {
    return (
        <Link href={`/blog/${post.slug}`} className="group card-hover p-0 overflow-hidden flex flex-col h-full bg-surface/30">
            {/* Image Container */}
            <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
            </div>

            {/* Content Segment */}
            <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-4">
                    <span className="badge-orange bg-primary-500/10 text-primary-500 border-primary-500/20 text-xs py-0.5 px-2.5 rounded-md font-bold">
                        {post.category}
                    </span>
                    <span className="text-xs text-text-muted font-medium">{post.readingTime}</span>
                </div>

                <h3 className="heading-5 text-text-primary group-hover:text-primary-500 transition-colors mb-3 line-clamp-2">
                    {post.title}
                </h3>

                <p className="body-small line-clamp-2 mb-6 flex-1">
                    {post.excerpt}
                </p>

                <div className="pt-4 mt-auto border-t border-border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="relative h-8 w-8 rounded-full overflow-hidden border border-border">
                            <Image src={post.author.avatar} fill alt={post.author.name} className="object-cover" />
                        </div>
                        <div className="flex flex-col">
                           <span className="text-xs font-bold text-text-primary">{post.author.name}</span>
                           <span className="text-[10px] text-text-muted">{post.date}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};
