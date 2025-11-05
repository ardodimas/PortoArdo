// Scroll Animation dengan Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            // Optional: stop observing after animation
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Animasi untuk semua section
document.addEventListener('DOMContentLoaded', () => {
    // Animasi untuk headings
    const headings = document.querySelectorAll('.headings');
    headings.forEach(heading => {
        heading.classList.add('fade-in-up');
        observer.observe(heading);
    });

    // Animasi untuk section about
    const aboutPic = document.querySelector('#pic');
    if (aboutPic) {
        aboutPic.classList.add('fade-in-left');
        observer.observe(aboutPic);
    }

    const intro = document.querySelector('#intro');
    if (intro) {
        intro.classList.add('fade-in-right');
        observer.observe(intro);
    }

    // Animasi untuk gallery images
    const galleryImages = document.querySelectorAll('.gallery img');
    galleryImages.forEach((img, index) => {
        img.classList.add('fade-in-up');
        img.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(img);
    });

    // Animasi untuk skill boxes
    const skillBoxes = document.querySelectorAll('.box');
    skillBoxes.forEach((box, index) => {
        box.classList.add('fade-in-up');
        box.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(box);
    });

    // Animasi untuk form elements
    const formElements = document.querySelectorAll('.form input, .form textarea');
    formElements.forEach((element, index) => {
        element.classList.add('fade-in-up');
        element.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(element);
    });

    // Animasi untuk social media buttons
    const socialButtons = document.querySelectorAll('.button');
    socialButtons.forEach((button, index) => {
        button.classList.add('fade-in-up');
        button.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(button);
    });

    // Animasi untuk biodata items
    const biodataItems = document.querySelectorAll('.biodata p');
    biodataItems.forEach((item, index) => {
        item.classList.add('fade-in-up');
        item.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(item);
    });

    // Animasi untuk buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach((button, index) => {
        button.classList.add('fade-in-up');
        button.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(button);
    });

    // Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const icon = menuToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }

    // Setup EmailJS
    emailjs.init("Pdj7CSrtMhA85uZKL"); // ✅ Public Key sudah diisi
    
    // Handle Contact Form
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');
    
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('send');
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('msg').value;
            
            // Validasi
            if (!name || !email || !message) {
                showMessage('error', 'Mohon lengkapi semua field!');
                return;
            }
            
            // Validasi email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showMessage('error', 'Format email tidak valid!');
                return;
            }
            
            // Disable button dan show loading
            submitBtn.disabled = true;
            submitBtn.value = 'MENGIRIM...';
            formMessage.style.display = 'none';
            
            try {
                // Kirim email menggunakan EmailJS
                const response = await emailjs.send(
                    'service_3r50ntc',  // ✅ Service ID
                    'template_btpu95f', // ✅ Template ID
                    {
                        from_name: name,
                        from_email: email,
                        message: message,
                        to_email: 'ardodimas3@gmail.com' // Email tujuan
                    }
                );
                
                // Success
                showMessage('success', 'Pesan berhasil dikirim! Terima kasih atas pesannya.');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.value = 'SEND';
                
            } catch (error) {
                console.error('Error:', error);
                showMessage('error', 'Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi langsung melalui email.');
                submitBtn.disabled = false;
                submitBtn.value = 'SEND';
            }
        });
    }
    
    function showMessage(type, text) {
        formMessage.className = `form-message ${type}`;
        formMessage.textContent = text;
        formMessage.style.display = 'block';
        
        // Auto hide setelah 5 detik
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
});

