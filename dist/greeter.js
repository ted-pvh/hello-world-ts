"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatName = exports.greet = void 0;
function greet(options) {
    return `${options.greeting}, ${options.name}!`;
}
exports.greet = greet;
/**
 * Formats a name string to capitalize the first letter and trim whitespace.
 * @param name - The input name string
 * @returns The formatted name
 */
function formatName(name) {
    const trimmed = name.trim();
    if (!trimmed)
        return "World";
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}
exports.formatName = formatName;
