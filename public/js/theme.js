// Custom OpenClaw Dashboard Theme - JavaScript
// Funcionalidades interactivas para el dashboard personalizado

document.addEventListener('DOMContentLoaded', function() {
    // Inicializar el dashboard
    initDashboard();
    
    // Añadir eventos a los elementos interactivos
    addEventListeners();
});

function initDashboard() {
    console.log("Inicializando el dashboard personalizado de OpenClaw");
    
    // Actualizar el reloj en tiempo real
    updateClock();
    setInterval(updateClock, 1000);
    
    // Cargar estadísticas del sistema
    loadSystemStats();
    
    // Marcar el ítem activo en la navegación
    setActiveNavItem();
}

function updateClock() {
    const now = new Date();
    const timeElement = document.querySelector('.header h1');
    if(timeElement) {
        timeElement.textContent = `Panel de Control OpenClaw - ${formatTime(now)}`;
    }
}

function formatTime(date) {
    return date.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit' 
    });
}

function loadSystemStats() {
    // Simular carga de estadísticas del sistema
    setTimeout(() => {
        const stats = {
            skillsActive: Math.floor(Math.random() * 5) + 8, // Entre 8 y 12
            activeSessions: Math.floor(Math.random() * 3) + 1, // Entre 1 y 3
            connectedNodes: Math.floor(Math.random() * 2) + 1  // Entre 1 y 2
        };
        
        document.querySelectorAll('.stat-item p')[0].textContent = `${stats.skillsActive} de 12`;
        document.querySelectorAll('.stat-item p')[1].textContent = stats.activeSessions;
        document.querySelectorAll('.stat-item p')[2].textContent = stats.connectedNodes;
    }, 500);
}

function setActiveNavItem() {
    const navLinks = document.querySelectorAll('.sidebar-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function addEventListeners() {
    // Añadir evento para los botones de acción rápida
    const quickActionBtns = document.querySelectorAll('.card-content .btn');
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const action = this.textContent.trim();
            console.log(`Acción ejecutada: ${action}`);
            
            // Mostrar feedback visual
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Ejecutando...';
            setTimeout(() => {
                this.innerHTML = this.dataset.originalContent || this.innerHTML.replace('<i class="fas fa-spinner fa-spin"></i> Ejecutando...', '');
                if (!this.dataset.originalContent) {
                    this.dataset.originalContent = this.innerHTML;
                }
                
                // Restaurar contenido original después de un tiempo
                setTimeout(() => {
                    this.innerHTML = this.dataset.originalContent;
                }, 2000);
            }, 1500);
        });
    });
    
    // Añadir evento para las categorías de habilidades
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach(category => {
        category.addEventListener('click', function() {
            const title = this.querySelector('.category-title').textContent;
            console.log(`Seleccionada categoría: ${title}`);
            
            // Alternar estado activo
            this.classList.toggle('active');
        });
    });
    
    // Añadir evento para la barra de búsqueda
    const searchInput = document.querySelector('.search-bar input');
    if(searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if(e.key === 'Enter') {
                performSearch(this.value);
            }
        });
        
        searchInput.addEventListener('search', function() {
            performSearch(this.value);
        });
    }
}

function performSearch(query) {
    if(query.length > 2) {
        console.log(`Buscando: ${query}`);
        // Aquí iría la lógica de búsqueda real
        showNotification(`Resultados para: ${query}`, 'info');
    }
}

function showNotification(message, type = 'info') {
    // Crear notificación temporal
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#2ecc71' : type === 'warning' ? '#f39c12' : type === 'danger' ? '#e74c3c' : '#4a6fa5'};
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 1000;
        animation: fadeInOut 3s forwards;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Funcionalidades específicas por categoría de skill
const skillFunctions = {
    'Playwright CLI 2': () => {
        console.log('Iniciando Playwright CLI...');
        // Aquí iría la lógica específica para Playwright
        showNotification('Navegador iniciado correctamente', 'success');
    },
    
    'SSH Exec': () => {
        console.log('Conectando mediante SSH...');
        // Aquí iría la lógica específica para SSH
        showNotification('Conexión SSH establecida', 'success');
    },
    
    'IP Lookup': () => {
        console.log('Obteniendo información de IP...');
        // Aquí iría la lógica específica para IP Lookup
        showNotification('Información de IP obtenida', 'success');
    },
    
    'Bird': () => {
        console.log('Accediendo a Twitter/X...');
        // Aquí iría la lógica específica para Bird
        showNotification('Cliente Twitter/X listo', 'success');
    },
    
    'System Info': () => {
        console.log('Monitoreando sistema...');
        // Aquí iría la lógica específica para System Info
        showNotification('Monitoreo del sistema iniciado', 'success');
    },
    
    'Media Player': () => {
        console.log('Iniciando reproductor multimedia...');
        // Aquí iría la lógica específica para Media Player
        showNotification('Reproductor multimedia listo', 'success');
    },
    
    'Ollama Local': () => {
        console.log('Iniciando Ollama...');
        // Aquí iría la lógica específica para Ollama
        showNotification('Modelo de IA cargado', 'success');
    },
    
    'WhatsApp GUF': () => {
        console.log('Conectando a WhatsApp...');
        // Aquí iría la lógica específica para WhatsApp
        showNotification('WhatsApp conectado', 'success');
    },
    
    'Telegram': () => {
        console.log('Conectando a Telegram...');
        // Aquí iría la lógica específica para Telegram
        showNotification('Bot de Telegram activo', 'success');
    },
    
    'Dating': () => {
        console.log('Accediendo a plataforma de citas...');
        // Aquí iría la lógica específica para Dating
        showNotification('Perfil de citas actualizado', 'success');
    },
    
    'Elite Longterm Memory': () => {
        console.log('Sincronizando memoria...');
        // Aquí iría la lógica específica para Elite Longterm Memory
        showNotification('Memoria sincronizada', 'success');
    }
};

// Añadir estilos adicionales para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(100%); }
        10% { opacity: 1; transform: translateX(0); }
        90% { opacity: 1; transform: translateX(0); }
        100% { opacity: 0; transform: translateX(100%); }
    }
    
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 1000;
        animation: fadeInOut 3s forwards;
    }
    
    .skill-category.active {
        background: rgba(255, 255, 255, 0.2) !important;
    }
`;
document.head.appendChild(style);

// Añadir funcionalidad para actualizar estado de skills
function updateSkillStatus(skillName, status) {
    const skillElements = document.querySelectorAll('.skill-category');
    skillElements.forEach(element => {
        const title = element.querySelector('.category-title').textContent;
        if(title === skillName) {
            const statusIndicator = element.querySelector('.status-indicator');
            statusIndicator.className = 'status-indicator';
            
            switch(status) {
                case 'active':
                    statusIndicator.classList.add('status-active');
                    break;
                case 'inactive':
                    statusIndicator.classList.add('status-inactive');
                    break;
                case 'warning':
                    statusIndicator.classList.add('status-warning');
                    break;
            }
        }
    });
}

// Permitir actualización dinámica del estado de los skills
window.updateSkillStatus = updateSkillStatus;