//switch Theme
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

const currentTheme = localStorage.getItem('theme');
if (currentTheme === 'light') {
    body.classList.add('light-theme');
    icon.classList.replace('fa-sun', 'fa-moon');
}

//switch Theme(button click)
themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');

    // Swap icon
    if (body.classList.contains('light-theme')) {
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    } else {
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    }
});

//mobile nav
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
//close mobile nav when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});
//contacts
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        
        const successMessage = document.createElement('p');
        successMessage.innerText = `Hi ${name}! Thanks for reaching out. We'll get back to you at ${email}.`;
        successMessage.style.color = 'var(--accent-color)';
        successMessage.style.marginTop = '1rem';
        contactForm.appendChild(successMessage);

        //Reset form after showing message
        contactForm.reset();

        //Remove message after 7 seconds
        setTimeout(() => {
            successMessage.remove();
        }, 7000);
    });
}
function removeSpaces() {
    const input = document.getElementById('mp1-input').value;
    
    const result = input.replace(/ /g, ""); 
    document.getElementById('mp1-output').innerText = result;
}
function searchWord() {
    const sentence = document.getElementById('sentence-input').value;
    const word = document.getElementById('word-input').value;
    
    if (word && sentence.toLowerCase().includes(word.toLowerCase())) {
        document.getElementById('mp2-output').innerText = "Found";
        document.getElementById('mp2-output').style.color = "#4ade80";
    } else {
        document.getElementById('mp2-output').innerText = "Not Found";
        document.getElementById('mp2-output').style.color = "#f87171";
    }
}
function replaceWord() {
    const sentence = document.getElementById('mp3-sentence').value;
    const target = document.getElementById('mp3-target').value;
    const newWord = document.getElementById('mp3-new').value;

    if (!sentence || !target || !newWord) {
        document.getElementById('mp3-output').innerText = "Please fill all fields";
        return;
    }

    const result = sentence.replace(target, newWord);
    document.getElementById('mp3-output').innerText = result;
}
function countCharacters() {
    const text = document.getElementById('mp4-input').value;
    
    const result = text.trim().length;
    
    document.getElementById('mp4-output').innerText = result;
}
function checkEmail() {
    const email = document.getElementById('mp5-input').value;
    
    if (email.includes("@")) {
        document.getElementById('mp5-output').innerText = "Valid";
        document.getElementById('mp5-output').style.color = "#4ade80"; 
    } else {
        document.getElementById('mp5-output').innerText = "Invalid";
        document.getElementById('mp5-output').style.color = "#f87171";
    }
}
