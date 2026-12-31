/**
 * Configuration for Christmas Countdown
 * Modify these values to customize the countdown behavior
 */
export const CONFIG = {
    // Target date configuration
    targetMonth: 11, // December (0-indexed, so 11 = December)
    targetDay: 25,
    
    // Display messages
    christmasMessage: 'Merry Christmas!!!',
    
    // Update interval in milliseconds
    updateInterval: 1000, // 1 second
    
    // DOM element IDs
    elementIds: {
        days: 'days',
        hours: 'hours',
        minutes: 'minutes',
        seconds: 'seconds',
        message: 'christmas-message',
        container: 'countdown'
    },
    
    // CSS classes
    classes: {
        hidden: 'hidden',
        visible: 'visible',
        loading: 'loading'
    }
};

