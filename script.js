document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');

    mobileBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on link click
    const mobileLinks = document.querySelectorAll('.mobile-nav a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            const icon = mobileBtn.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // WhatsApp Link Generation
    const waLinks = document.querySelectorAll('#waLink, #stickyWa');
    if (waLinks.length > 0) {
        // Change number to the actual business number provided by client
        const phoneNo = "910000000000";
        const message = "Hello Anu Pet Clinic! I would like to know more about your services.";
        const url = `https://wa.me/${phoneNo}?text=${encodeURIComponent(message)}`;

        waLinks.forEach(link => {
            link.href = url;
        });
    }

    // Form Handling
    const bookingForm = document.getElementById('bookingForm');
    const successMsg = document.getElementById('formSuccess');

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Gather form data to simulate storage
            const formData = {
                name: document.getElementById('fullName').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                petType: document.getElementById('petType').value,
                date: document.getElementById('prefDate').value,
                time: document.getElementById('prefTime').value,
                message: document.getElementById('message').value
            };

            console.log('Booking submitted:', formData);

            // Simulate saving / API call
            setTimeout(() => {
                // Change button state
                const submitBtn = bookingForm.querySelector('button[type="submit"]');
                const originalBtnHtml = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    // Show success block and clear form
                    successMsg.style.display = 'flex';
                    bookingForm.reset();

                    // Reset button
                    submitBtn.innerHTML = originalBtnHtml;
                    submitBtn.disabled = false;

                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successMsg.style.display = 'none';
                    }, 5000);

                }, 800);
            }, 200);
        });
    }

    // Set minimum date for appointment to today
    const dateInput = document.getElementById('prefDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
});
