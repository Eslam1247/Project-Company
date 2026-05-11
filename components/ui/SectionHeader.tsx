
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    align?: "left" | "center";
    className?: string;
}

export function SectionHeader({ title, subtitle, align = "center", className }: SectionHeaderProps) {
    return (
        <div className={cn("mb-12 md:mb-16 space-y-4", align === "center" ? "text-center" : "text-left", className)}>
            <h2 className="heading-2 text-[#2D3436]">
                {title}
            </h2>
            {subtitle && (
                <p className="mx-auto max-w-2xl text-base text-text-secondary leading-relaxed">
                    {subtitle}
                </p>
            )}
        </div>
    );
}
