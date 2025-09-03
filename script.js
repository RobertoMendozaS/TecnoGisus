// Función para redirigir a WhatsApp
function contactarWhatsApp() {
    // Reemplaza este número con tu número de WhatsApp en formato internacional (sin +)
    const telefono = '6182713993';
    
    // Mensaje predefinido (opcional)
    const mensaje = 'Hola, me interesa tu servicio de reparación de computadoras.';
    
    // Crear el enlace de WhatsApp
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    
    // Abrir WhatsApp en una nueva pestaña
    window.open(url, '_blank');
}

// Agregar el evento al botón cuando se cargue la página
document.addEventListener('DOMContentLoaded', function() {
    const whatsappBtn = document.getElementById('whatsapp-btn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', contactarWhatsApp);
    }
    
    // Smooth scrolling para los enlaces de navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Ajuste para el header fijo
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Función para redirigir a Facebook
function contactarFacebook() {
    // Reemplaza este enlace con la URL de tu página de Facebook
    const facebookUrl = 'https://www.facebook.com/profile.php?id=61558537825121&locale=es_LA';
    
    // Abrir Facebook en una nueva pestaña
    window.open(facebookUrl, '_blank');
}

// Agregar el evento al botón cuando se cargue la página
document.addEventListener('DOMContentLoaded', function() {
    const facebookBtn = document.getElementById('facebook-btn');
    if (facebookBtn) {
        facebookBtn.addEventListener('click', contactarFacebook);
    }
    
    // Smooth scrolling para los enlaces de navegación (si es necesario)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Ajuste para el header fijo
                    behavior: 'smooth'
                });
            }
        });
    });
});