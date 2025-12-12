// Student Radio JavaScript

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Audio player functionality
const playBtn = document.getElementById('playBtn');
const audioModal = document.getElementById('audioModal');
const audioPlayer = document.getElementById('audioPlayer');

let isPlaying = false;

playBtn.addEventListener('click', () => {
    if (!isPlaying) {
        audioModal.showModal();
        // In a real implementation, you would set the actual radio stream URL here
        // audioPlayer.src = 'https://your-radio-stream-url.com/stream.mp3';
        audioPlayer.play().catch(err => {
            console.log('Audio playback error:', err);
            // Show a message that the stream is not available
            alert('Радио поток временно недоступен. Скоро мы добавим реальный стрим!');
        });
        isPlaying = true;
        playBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
            </svg>
            Остановить
        `;
    } else {
        audioPlayer.pause();
        audioModal.close();
        isPlaying = false;
        playBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
            </svg>
            Слушать LIVE
        `;
    }
});

// Close modal when clicking outside
audioModal.addEventListener('click', (e) => {
    if (e.target === audioModal) {
        audioModal.close();
        audioPlayer.pause();
        isPlaying = false;
        playBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
            </svg>
            Слушать LIVE
        `;
    }
});

// Episode play buttons
document.querySelectorAll('.card button').forEach((btn, index) => {
    if (btn.textContent.includes('Слушать')) {
        btn.addEventListener('click', () => {
            const episodeTitle = btn.closest('.card').querySelector('.card-title').textContent;
            alert(`🎧 Воспроизведение эпизода: "${episodeTitle}"\n\nВ реальной версии здесь будет проигрыватель подкаста!`);
        });
    }
});

// Form submission
const contactForm = document.querySelector('#contact form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name') || contactForm.querySelector('input[type="text"]').value,
            email: formData.get('email') || contactForm.querySelector('input[type="email"]').value,
            university: contactForm.querySelectorAll('input[type="text"]')[1]?.value,
            topic: contactForm.querySelector('textarea').value
        };
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'alert alert-success mt-4';
        successMessage.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Спасибо! Твоя заявка отправлена. Мы свяжемся с тобой в ближайшее время! 🚀</span>
        `;
        
        contactForm.appendChild(successMessage);
        contactForm.reset();
        
        // Remove message after 5 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
        
        // In a real application, you would send this data to a server
        console.log('Form submitted:', data);
    });
}

// Add scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.card, section > div').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add typing effect to hero text (optional enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 2s infinite';
        alert('🎉 Пасхалка найдена! Ты настоящий студент! 🎓');
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
    }
});

// Add rainbow animation
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);
