import { formatDistanceToNow, format, isToday, isYesterday } from 'date-fns';

/**
 * Format a last seen timestamp into a human-readable string
 * @param lastSeen - The last seen Date or null/undefined
 * @param isOnline - Whether the user is currently online
 * @returns Formatted string like "Online", "2 minutes ago", "Yesterday at 3:45 PM", etc.
 */
export function formatLastSeen(
    lastSeen: Date | string | null | undefined,
    isOnline: boolean
): string {
    if (isOnline) {
        return 'Online';
    }

    if (!lastSeen) {
        return 'Offline';
    }

    const lastSeenDate = typeof lastSeen === 'string' ? new Date(lastSeen) : lastSeen;

    // If invalid date
    if (isNaN(lastSeenDate.getTime())) {
        return 'Offline';
    }

    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - lastSeenDate.getTime()) / 1000);

    // Less than 1 minute
    if (diffInSeconds < 60) {
        return 'Just now';
    }

    // Less than 1 hour - show minutes
    if (diffInSeconds < 3600) {
        const minutes = Math.floor(diffInSeconds / 60);
        return `${minutes} ${minutes === 1 ? 'minute' : 'minutes'} ago`;
    }

    // Less than 24 hours - show hours
    if (diffInSeconds < 86400) {
        const hours = Math.floor(diffInSeconds / 3600);
        return `${hours} ${hours === 1 ? 'hour' : 'hours'} ago`;
    }

    // Yesterday
    if (isYesterday(lastSeenDate)) {
        return `Yesterday at ${format(lastSeenDate, 'h:mm a')}`;
    }

    // Today (edge case if more than 24h but still today)
    if (isToday(lastSeenDate)) {
        return `Today at ${format(lastSeenDate, 'h:mm a')}`;
    }

    // Less than 7 days
    if (diffInSeconds < 604800) {
        return formatDistanceToNow(lastSeenDate, { addSuffix: true });
    }

    // Older - show full date
    return format(lastSeenDate, 'MMM d, yyyy');
}
