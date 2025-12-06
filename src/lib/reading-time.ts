/**
 * Calculate estimated reading time for text content
 * @param text - The text content to calculate reading time for
 * @param wordsPerMinute - Average reading speed (default: 200 wpm)
 * @returns Formatted reading time string (e.g., "5 min read")
 */
export function calculateReadingTime(text: string, wordsPerMinute = 200): string {
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return minutes === 1 ? '1 min read' : `${minutes} min read`;
}

/**
 * Calculate reading time from an array of text sections
 */
export function calculateReadingTimeFromSections(sections: string[], wordsPerMinute = 200): string {
    const combinedText = sections.join(' ');
    return calculateReadingTime(combinedText, wordsPerMinute);
}
