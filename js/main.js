document.addEventListener('DOMContentLoaded', () => {
    // 1. Satın al butonlarına tıklandığında yapılacak işlem
    const buyButtons = document.querySelectorAll('.btn-neon');

    buyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Eğer buton sadece sayfada başka bir yere gitmiyorsa (link değilse)
            if (!button.getAttribute('href')) {
                e.preventDefault();
                alert('Satış ve destek işlemleri için Discord sunucumuza yönlendiriliyorsun...');
                // Buraya kendi Discord davet linkini yapıştır
                window.location.href = 'https://discord.gg/x7Crew'; 
            }
        });
    });

    // 2. Sayfa içi "Smooth Scroll" (Botlar bölümüne yumuşak geçiş)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});