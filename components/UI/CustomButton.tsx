import Link from "next/link";

type ButtonVariant = "primary" | "outline";

interface ButtonProps {
    children: React.ReactNode;
    variant?: ButtonVariant;
    onClick?: () => void;
    className?: string;
    // When set, the button is rendered as a link that looks the same,
    // so a link is never wrapped around a button.
    href?: string;
}

export default function CustomButton({
    children,
    variant = "primary",
    onClick,
    className = "",
    href,
}: ButtonProps) {
    const baseStyles =
        "font-manrope inline-flex items-center justify-center gap-3 rounded-full px-6 py-3 text-sm md:text-base font-semibold transition-all duration-200 cursor-pointer ";

    const variants = {
        primary:
            "bg-primary text-primary-foreground hover:bg-[#700042] ",

        outline:
            "border border-white bg-transparent text-white ",
    };

    const classes = `${baseStyles} ${variants[variant]} ${className}  `;
    const content = <span className="flex items-center gap-2.5 "  >{children}</span>;

    if (href) {
        return (
            <Link href={href} onClick={onClick} className={classes}>
                {content}
            </Link>
        );
    }

    return (
        <button
            onClick={onClick}
            className={classes}
        >
            {content}
        </button>
    );
}
