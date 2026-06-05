/**
 * ============================================================
 * LotoTech - Sistema de Loterías
 * app.js - Utilidades globales y navegación
 * ============================================================
 */

(function() {
    'use strict';

    // ============================================================
    // FUNCIONES GLOBALES PARA SIDEBAR
    // Estas funciones se usan en todas las páginas.
    // ============================================================

    /**
     * Alterna la visibilidad del sidebar en móviles.
     */
    window.toggleSidebar = function() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        if (sidebar) sidebar.classList.toggle('open');
        if (overlay) overlay.classList.toggle('active');
    };

    /**
     * Cierra el sidebar (útil al hacer clic en el overlay).
     */
    window.closeSidebar = function() {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
    };

    // ============================================================
    // INICIALIZACIÓN CUANDO EL DOM ESTÁ LISTO
    // ============================================================
    document.addEventListener('DOMContentLoaded', function() {
        console.log('🎲 LotoTech - Sistema de Loterías cargado correctamente.');

        // --- Resaltar enlace activo en el sidebar ---
        highlightActiveLink();

        // --- Cerrar sidebar con tecla Escape ---
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeSidebar();
            }
        });

        // --- Cerrar sidebar al hacer clic en el overlay ---
        const overlay = document.getElementById('sidebarOverlay');
        if (overlay) {
            overlay.addEventListener('click', closeSidebar);
        }

        // --- Animación suave para todas las barras de progreso ---
        animateProgressBars();

        // --- Inicializar tooltips nativos (data-tooltip ya usa CSS) ---
        // No se requiere JS adicional para los tooltips básicos.

        console.log('✅ Utilidades globales inicializadas.');
    });

    /**
     * Resalta el enlace del sidebar que coincide con la página actual.
     */
    function highlightActiveLink() {
        const currentPath = window.location.pathname.split('/').pop() || 'dashboard.html';
        const sidebarLinks = document.querySelectorAll('.sidebar-link');

        sidebarLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPath) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Si no hay coincidencia exacta (ej: index.html redirige), no se resalta nada.
    }

    /**
     * Anima las barras de progreso cuando se hacen visibles.
     * (Efecto sutil: las barras parten de width 0 y llegan a su ancho original).
     */
    function animateProgressBars() {
        const bars = document.querySelectorAll('.mini-bar-fill');
        if (!bars.length) return;

        // Usamos IntersectionObserver para animar solo las visibles
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const finalWidth = bar.style.width;
                    bar.style.transition = 'none';
                    bar.style.width = '0%';
                    // Forzar reflow
                    void bar.offsetWidth;
                    bar.style.transition = 'width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
                    bar.style.width = finalWidth;
                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.2 });

        bars.forEach(bar => observer.observe(bar));
    }

})();

// ============================================================
// FUNCIONES ADICIONALES DE UTILIDAD
// ============================================================

/**
 * Muestra una notificación temporal (toast) en la esquina inferior derecha.
 * Uso: showToast('Mensaje', 'success' | 'error' | 'warning' | 'info')
 */
window.showToast = function(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : type === 'warning' ? '#f59e0b' : '#3b82f6'};
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-weight: 500;
        font-size: 0.875rem;
        z-index: 9999;
        box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        opacity: 0;
        transform: translateY(10px);
        transition: all 0.3s ease;
    `;
    document.body.appendChild(toast);

    // Mostrar
    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateY(0)';
    });

    // Ocultar después de 3 segundos
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

/**
 * Efecto de confirmación suave para acciones peligrosas.
 * Uso: if (await confirmAction('¿Eliminar?')) { ... }
 * (No es una función real asíncrona, solo retorna el confirm nativo.)
 */
window.confirmAction = function(message) {
    return confirm(message);
};
