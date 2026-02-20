// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Get DOM elements
    const dobInput = document.getElementById('dob');
    const calculateBtn = document.getElementById('calculateBtn');
    const resetBtn = document.getElementById('resetBtn');
    const errorMessage = document.getElementById('errorMessage');
    const resultSection = document.getElementById('resultSection');
    const yearsSpan = document.getElementById('years');
    const monthsSpan = document.getElementById('months');
    const daysSpan = document.getElementById('days');
    
    // Hide result section initially
    resultSection.style.animation = 'none';
    resultSection.style.opacity = '0';
    
    // Set max date to today
    const today = new Date();
    const maxDate = today.toISOString().split('T')[0];
    dobInput.setAttribute('max', maxDate);
    
    /**
     * Calculate age from birthdate
     * @param {Date} birthDate - The date of birth
     * @returns {Object} Age in years, months, and days
     */
    function calculateAge(birthDate) {
        const today = new Date();
        
        // Calculate years
        let years = today.getFullYear() - birthDate.getFullYear();
        
        // Calculate months
        let months = today.getMonth() - birthDate.getMonth();
        
        // Calculate days
        let days = today.getDate() - birthDate.getDate();
        
        // Adjust for negative days
        if (days < 0) {
            months--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days = lastMonth.getDate() + days;
        }
        
        // Adjust for negative months
        if (months < 0) {
            years--;
            months += 12;
        }
        
        return { years, months, days };
    }
    
    /**
     * Validate the selected date
     * @param {string} dateString - The date string from input
     * @returns {Object} Validation result
     */
    function validateDate(dateString) {
        // Check if date is selected
        if (!dateString) {
            return {
                isValid: false,
                message: '⚠️ Please select your date of birth'
            };
        }
        
        const birthDate = new Date(dateString);
        const today = new Date();
        
        // Check if date is valid
        if (isNaN(birthDate.getTime())) {
            return {
                isValid: false,
                message: '❌ Invalid date format'
            };
        }
        
        // Check if date is in the future
        if (birthDate > today) {
            return {
                isValid: false,
                message: '❌ Birth date cannot be in the future'
            };
        }
        
        // Check if date is too far in the past (optional, say max 150 years)
        const maxAgeDate = new Date();
        maxAgeDate.setFullYear(maxAgeDate.getFullYear() - 150);
        if (birthDate < maxAgeDate) {
            return {
                isValid: false,
                message: '❌ Please enter a valid date (max 150 years)'
            };
        }
        
        return { isValid: true, message: '' };
    }
    
    /**
     * Display age in the result section
     * @param {Object} age - Age object with years, months, days
     */
    function displayAge(age) {
        yearsSpan.textContent = age.years;
        monthsSpan.textContent = age.months;
        daysSpan.textContent = age.days;
        
        // Trigger fade-in animation
        resultSection.style.animation = 'none';
        resultSection.offsetHeight; // Trigger reflow
        resultSection.style.animation = 'fadeIn 0.5s ease forwards';
    }
    
    /**
     * Handle calculate button click
     */
    function handleCalculate() {
        const selectedDate = dobInput.value;
        
        // Validate date
        const validation = validateDate(selectedDate);
        
        if (!validation.isValid) {
            // Show error message
            errorMessage.textContent = validation.message;
            
            // Hide result
            resultSection.style.opacity = '0';
            
            return;
        }
        
        // Clear error message
        errorMessage.textContent = '';
        
        // Calculate age
        const birthDate = new Date(selectedDate);
        const age = calculateAge(birthDate);
        
        // Display result
        displayAge(age);
    }
    
    /**
     * Handle reset button click
     */
    function handleReset() {
        // Clear input
        dobInput.value = '';
        
        // Clear error message
        errorMessage.textContent = '';
        
        // Reset result display
        yearsSpan.textContent = '0';
        monthsSpan.textContent = '0';
        daysSpan.textContent = '0';
        
        // Hide result section
        resultSection.style.opacity = '0';
    }
    
    // Add event listeners
    calculateBtn.addEventListener('click', handleCalculate);
    resetBtn.addEventListener('click', handleReset);
    
    // Allow Enter key to trigger calculation
    dobInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            handleCalculate();
        }
    });
    
    // Clear error message when user starts typing
    dobInput.addEventListener('input', function() {
        errorMessage.textContent = '';
    });
});