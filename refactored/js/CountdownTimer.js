/**
 * CountdownTimer Class
 * Manages the countdown display and updates
 */
import { CONFIG } from './config.js';
import { padWithZero, calculateTimeRemaining, getNextTargetDate, isTargetDate } from './utils.js';

export class CountdownTimer {
    constructor() {
        this.targetDate = null;
        this.animationFrameId = null;
        this.lastUpdate = 0;
        this.elements = {};
        this.isRunning = false;
        
        this.initialize();
    }
    
    /**
     * Initialize the countdown timer
     */
    initialize() {
        try {
            this.cacheElements();
            this.targetDate = getNextTargetDate(CONFIG.targetMonth, CONFIG.targetDay);
            this.updateMessage();
            this.start();
        } catch (error) {
            console.error('Failed to initialize countdown timer:', error);
            this.showError('Failed to initialize countdown timer');
        }
    }
    
    /**
     * Cache DOM elements for performance
     */
    cacheElements() {
        const { elementIds } = CONFIG;
        
        this.elements = {
            days: document.getElementById(elementIds.days),
            hours: document.getElementById(elementIds.hours),
            minutes: document.getElementById(elementIds.minutes),
            seconds: document.getElementById(elementIds.seconds),
            message: document.getElementById(elementIds.message),
            container: document.getElementById(elementIds.container)
        };
        
        // Validate that all required elements exist
        const missingElements = Object.entries(this.elements)
            .filter(([key, value]) => !value)
            .map(([key]) => key);
            
        if (missingElements.length > 0) {
            throw new Error(`Missing required elements: ${missingElements.join(', ')}`);
        }
    }
    
    /**
     * Update the countdown display
     */
    update() {
        try {
            if (isTargetDate(this.targetDate)) {
                this.showChristmasMessage();
                return;
            }
            
            // Recalculate target date in case year changed
            this.targetDate = getNextTargetDate(CONFIG.targetMonth, CONFIG.targetDay);
            
            const time = calculateTimeRemaining(this.targetDate);
            this.updateDisplay(time);
        } catch (error) {
            console.error('Error updating countdown:', error);
        }
    }
    
    /**
     * Update the display with time values
     * @param {Object} time - Object with days, hours, minutes, seconds
     */
    updateDisplay(time) {
        const { days, hours, minutes, seconds } = time;
        
        this.updateElement(this.elements.days, days.toString());
        this.updateElement(this.elements.hours, padWithZero(hours));
        this.updateElement(this.elements.minutes, padWithZero(minutes));
        this.updateElement(this.elements.seconds, padWithZero(seconds));
        
        // Show all time units
        this.showTimeUnits();
    }
    
    /**
     * Update a single element's text content
     * @param {HTMLElement} element - The element to update
     * @param {string} value - The value to display
     */
    updateElement(element, value) {
        const timeValue = element.querySelector('.time-value');
        if (timeValue && timeValue.textContent !== value) {
            timeValue.textContent = value;
        }
    }
    
    /**
     * Show the Christmas message and hide countdown
     */
    showChristmasMessage() {
        this.elements.message.textContent = CONFIG.christmasMessage;
        this.elements.message.classList.add(CONFIG.classes.visible);
        this.hideTimeUnits();
    }
    
    /**
     * Show all time units
     */
    showTimeUnits() {
        const { hidden } = CONFIG.classes;
        [this.elements.days, this.elements.hours, this.elements.minutes, this.elements.seconds]
            .forEach(element => {
                element.classList.remove(hidden);
                element.style.display = 'flex';
            });
        this.elements.message.classList.remove(CONFIG.classes.visible);
    }
    
    /**
     * Hide all time units
     */
    hideTimeUnits() {
        const { hidden } = CONFIG.classes;
        [this.elements.days, this.elements.hours, this.elements.minutes, this.elements.seconds]
            .forEach(element => {
                element.classList.add(hidden);
                element.style.display = 'none';
            });
    }
    
    /**
     * Update the Christmas message text
     */
    updateMessage() {
        if (this.elements.message) {
            this.elements.message.textContent = CONFIG.christmasMessage;
        }
    }
    
    /**
     * Start the countdown animation loop
     */
    start() {
        if (this.isRunning) {
            return;
        }
        
        this.isRunning = true;
        this.update();
        this.lastUpdate = performance.now();
        this.animate();
    }
    
    /**
     * Stop the countdown animation loop
     */
    stop() {
        this.isRunning = false;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }
    
    /**
     * Animation loop using requestAnimationFrame
     * @param {number} timestamp - Current timestamp
     */
    animate(timestamp) {
        if (!this.isRunning) {
            return;
        }
        
        if (typeof timestamp === 'number' && timestamp - this.lastUpdate >= CONFIG.updateInterval) {
            this.update();
            this.lastUpdate = timestamp;
        }
        
        this.animationFrameId = requestAnimationFrame((ts) => this.animate(ts));
    }
    
    /**
     * Show error message
     * @param {string} message - Error message to display
     */
    showError(message) {
        console.error(message);
        if (this.elements.container) {
            this.elements.container.classList.add(CONFIG.classes.loading);
        }
    }
    
    /**
     * Cleanup method for proper resource management
     */
    destroy() {
        this.stop();
        this.elements = {};
    }
}

