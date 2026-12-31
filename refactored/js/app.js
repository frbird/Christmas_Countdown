/**
 * Main application entry point
 * Initializes and manages the Christmas countdown timer
 */
import { CountdownTimer } from './CountdownTimer.js';

/**
 * Initialize the application when DOM is ready
 */
function init() {
    try {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                startApplication();
            });
        } else {
            startApplication();
        }
    } catch (error) {
        console.error('Failed to initialize application:', error);
    }
}

/**
 * Start the countdown application
 */
function startApplication() {
    try {
        const timer = new CountdownTimer();
        
        // Make timer available globally for debugging (optional)
        if (typeof window !== 'undefined') {
            window.countdownTimer = timer;
        }
        
        // Handle page visibility changes for performance
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                // Page is hidden, could pause updates (optional optimization)
                // timer.stop();
            } else {
                // Page is visible, ensure timer is running
                // timer.start();
            }
        });
        
        // Cleanup on page unload
        window.addEventListener('beforeunload', () => {
            timer.destroy();
        });
    } catch (error) {
        console.error('Failed to start application:', error);
        showFallbackError();
    }
}

/**
 * Show fallback error message if initialization fails
 */
function showFallbackError() {
    const container = document.querySelector('.countdown');
    if (container) {
        container.innerHTML = '<div style="text-align: center; color: white; padding: 2rem;">Unable to load countdown timer. Please refresh the page.</div>';
    }
}

// Start the application
init();

