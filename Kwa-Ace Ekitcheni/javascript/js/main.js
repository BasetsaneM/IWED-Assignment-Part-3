/**
 * Kwa-Ace eKitcheni - Main JavaScript File
 * Following course material: External JavaScript file linked before </body>
 * Uses jQuery library loaded in <head>
 */


// DOCUMENT READY FUNCTION (jQuery)

$(document).ready(function() {
    
   
    // 1. AUTOMATIC DATE (jQuery)
    // Displays current date in footer/header
   
    function displayCurrentDate() {
        var now = new Date();  // Creates date object as per course notes
        var options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        var dateString = now.toLocaleDateString('en-US', options);
        
        // jQuery selector with # for ID
        // Using .text() to change content
        $('#currentDate').text('📅 Today: ' + dateString + ' - Welcome to Kwa-Ace eKitcheni!');
    }
    
    // Call the function if the element exists
    if ($('#currentDate').length > 0) {
        displayCurrentDate();
    }
    
    
    // 2. GALLERY LIGHTBOX (jQuery)

    // Lightbox options 
    if (typeof lightbox !== 'undefined'){

        lightbox.option({
        'resizeDuration': 200,
        'wrapAround': true,
        'albumLabel': 'Image %1 of %2'
    });
    
    console.log('Gallery lightbox initialized');
} else {
    console.log ('Lightbox not loaded on this page');
}
    
    // 3. SUBSCRIPTION FORM VALIDATION (jQuery)
  
    $('#subscribeForm').submit(function(e) {
        e.preventDefault();  // Prevent actual form submission
        
        // Clear previous error messages
        $(this).find('.error-message').hide().removeClass('show');
        $(this).find('.form-group input').removeClass('error');
        
        var isValid = true;
        
        // Get values using .val() as taught
        var name = $('#name').val().trim();
        var email = $('#email').val().trim();
        
        // Validate Name (not empty)
        if (name === '' || name.length < 2) {
            $('#nameError').text('Please enter your full name (minimum 2 characters)')
                           .show().addClass('show');
            $('#name').addClass('error');
            isValid = false;
        }
        
        // Validate Email (not empty and valid format)
    
        if (email === '') {
            $('#emailError').text('Please enter your email address')
                           .show().addClass('show');
            $('#email').addClass('error');
            isValid = false;
        } else if (email.indexOf('@') === -1 || email.indexOf('.') === -1) {
            $('#emailError').text('Please enter a valid email address (e.g., name@domain.com)')
                           .show().addClass('show');
            $('#email').addClass('error');
            isValid = false;
        }
        
        // If form is valid
        if (isValid) {
            // Show success message
            $('#subscribeSuccess').show();
            
            // Hide success message after 5 seconds
            setTimeout(function() {
                $('#subscribeSuccess').fadeOut('slow');
                $('#subscribeForm')[0].reset();  // Reset form
            }, 5000);
            
            console.log('Subscription Form Submitted Successfully!');
            console.log('Name:', name);
            console.log('Email:', email);
            console.log('Occasion:', $('#occasion').val());
        }
    });
    
  
    // 4. RESERVATION FORM VALIDATION (jQuery)
    
    $('#reservationForm').submit(function(e) {
        e.preventDefault();
        
        // Clear previous errors
        $(this).find('.error-message').hide().removeClass('show');
        $(this).find('.form-group input, .form-group select').removeClass('error');
        
        var isValid = true;
        
        // Get values
        var name = $('#res-name').val().trim();
        var phone = $('#res-phone').val().trim();
        var date = $('#res-date').val();
        var time = $('#res-time').val();
        
        // Validate Name
        if (name === '' || name.length < 2) {
            $('#resNameError').text('Please enter your full name')
                             .show().addClass('show');
            $('#res-name').addClass('error');
            isValid = false;
        }
        
        // Validate Phone
        if (phone === '' || phone.length < 10) {
            $('#resPhoneError').text('Please enter a valid phone number (minimum 10 digits)')
                               .show().addClass('show');
            $('#res-phone').addClass('error');
            isValid = false;
        }
        
        // Validate Date
        if (date === '') {
            $('#resDateError').text('Please select a preferred date')
                             .show().addClass('show');
            $('#res-date').addClass('error');
            isValid = false;
        } else {
            // Date validation: Prevent future dates? Actually we want future dates for bookings
            var selectedDate = new Date(date);
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            
            if (selectedDate < today) {
                $('#resDateError').text('Please select a future date (cannot book in the past)')
                                 .show().addClass('show');
                $('#res-date').addClass('error');
                isValid = false;
            }
        }
        
        // Validate Time
        if (time === '') {
            $('#resTimeError').text('Please select a preferred time')
                             .show().addClass('show');
            $('#res-time').addClass('error');
            isValid = false;
        }
        
        // If form is valid
        if (isValid) {
            // Show success message
            $('#reservationSuccess').show();
            
            // Hide success message after 5 seconds
            setTimeout(function() {
                $('#reservationSuccess').fadeOut('slow');
                $('#reservationForm')[0].reset();
            }, 5000);
            
            // Console output
            console.log('Reservation Form Submitted Successfully!');
            console.log('Name:', name);
            console.log('Phone:', phone);
            console.log('Date:', date);
            console.log('Time:', time);
            console.log('People:', $('#res-people').val());
        }
    });
    

    // 5. REAL-TIME VALIDATION (jQuery)

    $('#name, #email, #res-name, #res-phone, #res-date, #res-time').on('input change', function() {
        $(this).removeClass('error');
        $(this).siblings('.error-message').hide().removeClass('show');
    });
    
  
    // 6. DATE VALIDATION FUNCTION (JavaScript)
  
    // Function to check if a date is in the future
    function isDateInFuture(dateString) {
        var selectedDate = new Date(dateString);
        var today = new Date();
        today.setHours(0, 0, 0, 0);
        return selectedDate >= today;
    }
    
    // Function to calculate age from birth date
    function calculateAge(birthDateString) {
        var birthDate = new Date(birthDateString);
        var today = new Date();
        var age = today.getFullYear() - birthDate.getFullYear();
        var monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }
    
   
    // 7. SMOOTH SCROLL (jQuery)
  
    $('a[href^="#"]').click(function(e) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            e.preventDefault();
            $('html, body').animate({
                scrollTop: target.offset().top - 60
            }, 600);
        }
    });
    
    // 8. CONSOLE WELCOME MESSAGE
  
    console.log('%c Welcome to Kwa-Ace eKitcheni! 🍲', 
                'color: firebrick; font-size: 20px; font-weight: bold;');
    console.log('%c Authentic African Flavours in Khayelitsha', 
                'color: saddlebrown; font-size: 14px;');
    console.log('Visit us at: 56 Phakamani Rd, Khayelitsha');
    
}); // END $(document).ready


// 9. VANILLA JAVASCRIPT

// Using DOMContentLoaded as taught in course notes
document.addEventListener('DOMContentLoaded', function() {
    console.log('Kwa-Ace eKitcheni - Page fully loaded');
    
    // Lazy loading images using Intersection Observer
    var images = document.querySelectorAll('img[data-src]');
    
    if (images.length > 0) {
        var imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    var img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(function(img) {
            imageObserver.observe(img);
        });
    }
});


// 10. ERROR HANDLING FOR EXTERNAL RESOURCES
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        console.warn('Image failed to load: ' + e.target.src);
    }
}, true);

var galleryImages = [
    {
        src: 'images/products image 3.jpg',
        alt: 'Delicious African dish served at Kwa-Ace eKitcheni restaurant',
        caption: 'Delicious African Dish'
    },
    {
        src: 'images/products image 4.jpg',
        alt: 'Traditional African cuisine plate at Kwa-Ace eKitcheni',
        caption: 'Traditional African Cuisine'
    },
    {
        src: 'images/products image 5.jpg',
        alt: 'Mouth-watering African meal at Kwa-Ace eKitcheni',
        caption: 'Mouth-watering Meal'
    },
    {
        src: 'images/products image 6.jpg',
        alt: 'Authentic African flavours served at Kwa-Ace eKitcheni',
        caption: 'Authentic African Flavours'
    },
    {
        src: 'images/products image 7.jpg',
        alt: 'Delicious meal at Kwa-Ace eKitcheni',
        caption: 'Delicious Meal'
    },
    {
        src: 'images/products image 8.jpg',
        alt: 'Traditional dish at Kwa-Ace eKitcheni',
        caption: 'Traditional Dish'
    },
    {
        src: 'images/products image 9.jpg',
        alt: 'African cuisine at Kwa-Ace eKitcheni',
        caption: 'African Cuisine'
    },
    {
        src: 'images/products image 10.jpg',
        alt: 'Special dish at Kwa-Ace eKitcheni',
        caption: 'Special Dish'
    }
];