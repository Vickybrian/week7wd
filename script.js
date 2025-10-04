// =============================================
// JAVASCRIPT FUNDAMENTALS DEMONSTRATION
// =============================================

/**
 * MAIN APPLICATION INITIALIZATION
 * Demonstrates variable scope and application structure
 */
// Global scope variables
const app = {
    isInitialized: false,
    currentTheme: 'light',
    loadedProjects: 0,
    maxProjects: 6
};

// Module-scoped variables
const DOM = {
    elements: {},
    selectors: {
        themeToggle: '#themeToggle',
        exploreBtn: '#exploreBtn',
        contactBtn: '#contactBtn',
        loadMoreBtn: '#loadMoreBtn',
        shuffleBtn: '#shuffleBtn',
        contactForm: '#contactForm',
        projectsGrid: '#projectsGrid',
        toast: '#toast'
    }
};

// =============================================
// PART 1: VARIABLE SCOPE DEMONSTRATION
// =============================================

/**
 * Function demonstrating different variable scopes
 * Shows global, function, and block scope
 */
function demonstrateVariableScope() {
    // Function-scoped variable
    let functionScoped = "I'm function scoped";
    
    // Block scope demonstration
    if (true) {
        // Block-scoped variable (let/const)
        let blockScoped = "I'm block scoped";
        const blockScopedConst = "I'm also block scoped";
        
        console.log("Inside block:", blockScoped);
        console.log("Inside block:", blockScopedConst);
    }
    
    // This would cause an error - blockScoped is not accessible here
    // console.log(blockScoped);
    
    // Hoisting demonstration
    console.log("Hoisted variable:", hoistedVar); // undefined
    var hoistedVar = "I was hoisted";
    
    return {
        functionScoped,
        hoistedVar,
        globalAppState: app.isInitialized
    };
}

/**
 * Closure example demonstrating scope retention
 * Returns a function that remembers its lexical environment
 */
function createCounter() {
    // Private variable - only accessible through returned functions
    let count = 0;
    
    // Return an object with methods that close over 'count'
    return {
        increment: function() {
            count++;
            return count;
        },
        decrement: function() {
            count--;
            return count;
        },
        getCount: function() {
            return count;
        },
        reset: function() {
            count = 0;
            return count;
        }
    };
}

// =============================================
// PART 2: PARAMETERS AND RETURN VALUES
// =============================================

/**
 * Function demonstrating parameters with default values
 * @param {string} name - The name to greet
 * @param {string} greeting - Custom greeting message
 * @param {number} times - Number of times to repeat
 * @returns {string} Formatted greeting message
 */
function createGreeting(name, greeting = "Hello", times = 1) {
    // Parameter validation
    if (!name || typeof name !== 'string') {
        throw new Error('Name must be a non-empty string');
    }
    
    if (times < 1) {
        return "Times must be at least 1";
    }
    
    // Using parameters to create return value
    const message = `${greeting}, ${name}!`.repeat(times);
    
    // Return value with additional processing
    return {
        message: message,
        length: message.length,
        timestamp: new Date().toISOString(),
        containsName: message.includes(name)
    };
}

/**
 * Function demonstrating rest parameters and return object
 * @param {...number} numbers - Numbers to process
 * @returns {Object} Statistics about the numbers
 */
function calculateStatistics(...numbers) {
    if (numbers.length === 0) {
        return {
            average: 0,
            sum: 0,
            min: 0,
            max: 0,
            count: 0
        };
    }
    
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const average = sum / numbers.length;
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    
    // Return multiple values as an object
    return {
        average: parseFloat(average.toFixed(2)),
        sum: sum,
        min: min,
        max: max,
        count: numbers.length,
        hasNegative: numbers.some(num => num < 0),
        allPositive: numbers.every(num => num > 0)
    };
}

/**
 * Higher-order function that returns a function
 * Demonstrates function composition and parameter binding
 * @param {number} base - The base number
 * @returns {Function} A function that multiplies by the base
 */
function createMultiplier(base) {
    // Validate parameter
    if (typeof base !== 'number') {
        throw new Error('Base must be a number');
    }
    
    // Return a new function that remembers the base parameter
    return function(multiplier) {
        return base * multiplier;
    };
}

// =============================================
// PART 3: ANIMATION TRIGGERS AND DOM MANIPULATION
// =============================================

/**
 * Initialize all animation triggers and event listeners
 * Demonstrates DOM manipulation and event handling
 */
function initializeAnimations() {
    // Theme toggle animation
    DOM.elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Button click animations
    DOM.elements.exploreBtn.addEventListener('click', triggerExploreAnimation);
    DOM.elements.contactBtn.addEventListener('click', triggerContactAnimation);
    
    // Project controls
    DOM.elements.loadMoreBtn.addEventListener('click', loadMoreProjects);
    DOM.elements.shuffleBtn.addEventListener('click', shuffleProjects);
    
    // Form submission with animation
    DOM.elements.contactForm.addEventListener('submit', handleFormSubmit);
    
    // Scroll-triggered animations
    window.addEventListener('scroll', handleScrollAnimations);
    
    // Initialize skill animations when in view
    initializeSkillAnimations();
}

/**
 * Theme toggle with smooth transition
 * Demonstrates CSS class manipulation and state management
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Update global state
    app.currentTheme = newTheme;
    
    // Apply theme with transition
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Update button text with animation
    const button = DOM.elements.themeToggle;
    button.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    button.style.transform = 'scale(0.8)';
    
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
    
    showToast(`Switched to ${newTheme} mode`);
}

/**
 * Trigger explore section animation sequence
 * Demonstrates chained animations and timing
 */
function triggerExploreAnimation() {
    const aboutSection = document.getElementById('about');
    
    // Smooth scroll to section
    aboutSection.scrollIntoView({ behavior: 'smooth' });
    
    // Add entrance animation after scroll
    setTimeout(() => {
        aboutSection.style.animation = 'fadeInUp 1s ease-out';
        
        // Trigger stat counter animations
        animateStatCounters();
    }, 800);
}

/**
 * Animate statistic counters with incremental values
 * Demonstrates requestAnimationFrame for smooth animations
 */
function animateStatCounters() {
    const statCards = document.querySelectorAll('.stat-card h3');
    
    statCards.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const stepTime = 20; // Update every 20ms
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
                
                // Add completion animation
                stat.parentElement.style.animation = 'pulse 0.5s ease-in-out';
            } else {
                stat.textContent = Math.floor(current);
            }
        }, stepTime);
    });
}

/**
 * Handle contact form submission with validation and animation
 * @param {Event} event - Form submission event
 */
function handleFormSubmit(event) {
    event.preventDefault();
    
    // Get form data using parameters
    const formData = getFormData(event.target);
    
    // Validate form data
    const validationResult = validateFormData(formData);
    
    if (validationResult.isValid) {
        // Show loading animation
        const submitBtn = DOM.elements.contactForm.querySelector('#submitBtn');
        const originalText = submitBtn.textContent;
        submitBtn.innerHTML = '<span class="loading"></span> Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            submitBtn.textContent = 'Message Sent!';
            submitBtn.style.background = 'var(--success-color)';
            
            // Reset form with animation
            setTimeout(() => {
                event.target.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                showToast('Message sent successfully!');
            }, 2000);
        }, 1500);
    } else {
        // Show error animations
        showFormErrors(validationResult.errors);
    }
}

/**
 * Extract form data and return as object
 * @param {HTMLFormElement} form - The form element
 * @returns {Object} Form data as key-value pairs
 */
function getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    return data;
}

/**
 * Validate form data and return result object
 * @param {Object} data - Form data to validate
 * @returns {Object} Validation result with isValid flag and errors
 */
function validateFormData(data) {
    const errors = {};
    
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        errors.name = 'Name must be at least 2 characters long';
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.email = 'Please enter a valid email address';
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        errors.message = 'Message must be at least 10 characters long';
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors: errors
    };
}

/**
 * Display form errors with shake animation
 * @param {Object} errors - Error messages by field name
 */
function showFormErrors(errors) {
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
    });
    
    document.querySelectorAll('.form-group input, .form-group textarea').forEach(el => {
        el.classList.remove('error');
    });
    
    // Show new errors with animation
    Object.keys(errors).forEach(fieldName => {
        const field = document.getElementById(fieldName);
        const errorElement = document.getElementById(fieldName + 'Error');
        
        if (field && errorElement) {
            field.classList.add('error');
            errorElement.textContent = errors[fieldName];
            
            // Trigger shake animation
            field.style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => {
                field.style.animation = '';
            }, 500);
        }
    });
    
    showToast('Please fix the form errors', 'error');
}

// =============================================
// PROJECT MANAGEMENT FUNCTIONS
// =============================================

/**
 * Load more projects with fade-in animation
 * Demonstrates dynamic DOM manipulation
 */
function loadMoreProjects() {
    if (app.loadedProjects >= app.maxProjects) {
        showToast('No more projects to load');
        return