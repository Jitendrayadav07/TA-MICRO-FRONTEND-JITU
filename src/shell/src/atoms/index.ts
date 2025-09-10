// Core utilities
export { cn } from "./utils";

// Form components
export { Button, buttonVariants } from "./button";
export { Input } from "./input";
export { Label } from "./label";
export { Textarea } from "./textarea";
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
} from "./select";

// Layout components
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "./card";

// Display components
export { Badge, badgeVariants } from "./badge";

// Re-export commonly used types
export type { VariantProps } from "class-variance-authority";

// Shared components
export { default as ModuleHeader } from "../components/ModuleHeader";
export { default as LoadingSpinner } from "../components/LoadingSpinner";

// Services
export { pageInfoService } from "../services/pageInfoService";

// Hooks (for micro frontends to use)
export { usePageInfo } from "../hooks/usePageInfo";
