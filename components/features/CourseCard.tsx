
import Image from 'next/image';
import Link from 'next/link';
import { Star, Clock, Users, ArrowUpRight, Play, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CourseCardProps {
    title: string;
    description: string;
    imageSrc: string;
    duration: string;
    rating: number;
    students: number;
    slug: string;
    price: string;
    level?: string;
    category?: string;
    instructor?: {
        name: string;
        role: string;
        avatar: string;
    };
}

export function CourseCard({ title, description, imageSrc, duration, rating, students, slug, price, level, category, instructor }: CourseCardProps) {
    return (
        <Link href={`/courses/${slug}`}
            className="group flex flex-col h-full rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:-translate-y-1 relative bg-surface/40 hover:bg-surface/80"
        >
            {/* Image */}
            <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105 brightness-[0.75] group-hover:brightness-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-card)] via-transparent to-transparent" />

                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-start justify-between z-10">
                    <div className="flex flex-wrap gap-2">
                        {category && (
                            <span className="px-2.5 py-1 rounded-lg backdrop-blur-md bg-brand-500/15 text-[10px] font-semibold text-brand-500 uppercase tracking-wide">
                                {category}
                            </span>
                        )}
                        {level && (
                            <span className="px-2.5 py-1 rounded-lg backdrop-blur-md bg-black/40 text-[10px] font-semibold text-[#2D3436] uppercase tracking-wide">
                                {level}
                            </span>
                        )}
                    </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-400 scale-90 group-hover:scale-100">
                    <div className="h-14 w-14 rounded-full bg-brand-500 text-[#2D3436] flex items-center justify-center shadow-brand-lg">
                        <Play className="h-5 w-5 fill-current ml-0.5" />
                    </div>
                </div>

                {/* Price */}
                <div className="absolute bottom-4 right-4 z-10">
                    <div className="px-3.5 py-1.5 rounded-lg bg-text-primary text-base font-bold tracking-tight shadow-lg group-hover:bg-brand-500 group-hover:text-[#2D3436] transition-colors duration-400 dark:text-gray-950 dark:group-hover:text-[#2D3436]">
                        {price}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6 gap-5 relative z-10">
                {/* Stats */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                        <Star className="h-3.5 w-3.5 text-brand-500 fill-current" />
                        <span className="text-xs font-bold text-text-primary">{rating}</span>
                        <span className="text-text-muted text-[10px]">/ 5.0</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Clock className="h-3 w-3 text-text-muted" />
                        <span className="text-[10px] font-medium text-text-muted">{duration}</span>
                    </div>
                </div>

                {/* Title + desc */}
                <div className="space-y-2 flex-1">
                    <h3 className="text-text-primary font-bold text-lg leading-snug tracking-tight group-hover:text-brand-500 transition-colors duration-400 line-clamp-2">
                        {title}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">
                        {description}
                    </p>
                </div>

                {/* Instructor + Action */}
                <div className="flex items-center justify-between pt-5 border-t border-border">
                    {instructor && (
                        <div className="flex items-center gap-3">
                            <div className="relative h-8 w-8 rounded-lg overflow-hidden shrink-0">
                                <Image
                                    src={instructor.avatar}
                                    alt={instructor.name}
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                                />
                            </div>
                            <div className="min-w-0">
                                <span className="text-text-primary text-xs font-semibold block truncate">{instructor.name}</span>
                                <span className="text-text-muted text-[10px] font-medium block truncate">{instructor.role}</span>
                            </div>
                        </div>
                    )}

                    <div className="flex items-center justify-center h-9 w-9 rounded-lg bg-black/20 group-hover:bg-brand-500 group-hover:text-[#2D3436] transition-all duration-400 text-text-muted">
                        <ArrowUpRight className="h-4 w-4" />
                    </div>
                </div>
            </div>
        </Link>
    );
}
