// components/NavLink.tsx
import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  /** Base className applied to the link */
  className?: string;
  /** ClassName applied when the link is active */
  activeClassName?: string;
  /** ClassName applied when the link is pending (loading) */
  pendingClassName?: string;
  /** Optional icon to display before the children */
  icon?: React.ReactNode;
  /** Icon position (left or right) */
  iconPosition?: "left" | "right";
  /** Show active state indicator */
  showActiveIndicator?: boolean;
  /** Active indicator color */
  activeIndicatorColor?: string;
  /** Children can be a function that receives isActive state */
  children?: React.ReactNode | ((props: { isActive: boolean }) => React.ReactNode);
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ 
    className, 
    activeClassName, 
    pendingClassName, 
    to, 
    icon,
    iconPosition = "left",
    showActiveIndicator = false,
    activeIndicatorColor = "bg-blue-600",
    children,
    ...props 
  }, ref) => {
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) =>
          cn(
            "inline-flex items-center gap-2 transition-all duration-200",
            className,
            isActive && activeClassName,
            isActive && showActiveIndicator && "relative",
            isPending && pendingClassName
          )
        }
        {...props}
      >
        {({ isActive, isPending }) => (
          <>
            {/* Active Indicator Dot */}
            {showActiveIndicator && isActive && (
              <span 
                className={cn(
                  "absolute -left-2 w-1.5 h-1.5 rounded-full",
                  activeIndicatorColor
                )} 
              />
            )}

            {/* Icon on left */}
            {icon && iconPosition === "left" && (
              <span className={cn(
                "flex-shrink-0 transition-colors",
                isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-500 dark:text-gray-400"
              )}>
                {icon}
              </span>
            )}

            {/* Content */}
            <span className={cn(
              isActive && "font-medium"
            )}>
              {typeof children === "function" ? children({ isActive }) : children}
            </span>

            {/* Icon on right */}
            {icon && iconPosition === "right" && (
              <span className={cn(
                "flex-shrink-0 transition-colors",
                isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-500 dark:text-gray-400"
              )}>
                {icon}
              </span>
            )}

            {/* Loading Spinner */}
            {isPending && (
              <span className="absolute right-0">
                <svg className="animate-spin h-4 w-4 text-gray-400" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </span>
            )}
          </>
        )}
      </RouterNavLink>
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };