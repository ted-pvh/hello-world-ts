import { GreetOptions } from "./types";

export function greet(options: GreetOptions): string {
    return `${options.greeting}, ${options.name}!`;
}

/**
 * Formats a name string to capitalize the first letter and trim whitespace.
 * @param name - The input name string
 * @returns The formatted name
 */
export function formatName(name: string): string {
    const trimmed = name.trim();
    if (!trimmed) return "World";
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}
