// Welcome message with user name
function updateWelcome() {
    const userName = prompt("What's your name?") || "Guest";
    document.getElementById('userName').textContent = userName;
}

// Update current time
function updateTime() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true 
    };
    document.getElementById('currentTime').textContent = now.toLocaleString('en-US', options);
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Form validation and display
document.addEventListener('DOMContentLoaded', function() {
    // Initialize welcome and time
    updateWelcome();
    updateTime();
    setInterval(updateTime, 1000);
    
    // Smooth scroll for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });

    // Form submission handler
    document.getElementById('messageForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nama = document.getElementById('nama').value.trim();
        const tanggalLahir = document.getElementById('tanggalLahir').value;
        const jenisKelamin = document.querySelector('input[name="jenisKelamin"]:checked').value;
        const pesan = document.getElementById('pesan').value.trim();
        
        // Validate form
        if (!nama || !tanggalLahir || !pesan) {
            alert('Mohon isi semua field yang diperlukan!');
            return;
        }
        
        // Display submitted data - replace the entire content
        const submittedDataDiv = document.getElementById('submittedData');
        submittedDataDiv.innerHTML = `
            <div class="info-item"><strong>Nama :</strong> ${nama}</div>
            <div class="info-item"><strong>Tanggal Lahir :</strong> ${tanggalLahir}</div>
            <div class="info-item"><strong>Jenis Kelamin :</strong> ${jenisKelamin}</div>
            <div class="info-item"><strong>Pesan :</strong> ${pesan}</div>
        `;
        
        alert('Pesan berhasil dikirim!');
    });
});