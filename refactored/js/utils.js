/**
 * Utility functions for the countdown application
 */

/**
 * Pads a number with leading zeros
 * @param {number} number - The number to pad
 * @param {number} width - The desired width (default: 2)
 * @returns {string} Padded number as string
 */
export function padWithZero(number, width = 2) {
    return number.toString().padStart(width, '0');
}

/**
 * Calculates the time remaining until a target date
 * @param {Date} targetDate - The target date
 * @returns {Object} Object containing days, hours, minutes, and seconds
 */
export function calculateTimeRemaining(targetDate) {
    const now = new Date();
    const timeRemaining = targetDate - now;
    
    if (timeRemaining <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    
    const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
    
    return { days, hours, minutes, seconds };
}

/**
 * Gets the next occurrence of a target date
 * @param {number} month - Target month (0-indexed)
 * @param {number} day - Target day
 * @returns {Date} The next occurrence of the target date
 */
export function getNextTargetDate(month, day) {
    const now = new Date();
    const currentYear = now.getFullYear();
    const targetDate = new Date(currentYear, month, day, 0, 0, 0, 0);
    
    // If the date has passed this year, set it for next year
    if (now > targetDate) {
        targetDate.setFullYear(currentYear + 1);
    }
    
    return targetDate;
}

/**
 * Checks if today is the target date
 * @param {Date} targetDate - The target date to check
 * @returns {boolean} True if today matches the target date
 */
export function isTargetDate(targetDate) {
    const now = new Date();
    return now.getMonth() === targetDate.getMonth() && 
           now.getDate() === targetDate.getDate();
}

