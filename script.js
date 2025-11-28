document.addEventListener('DOMContentLoaded', () => {
    // 1. Referencias a todos los contenedores de pantalla (Pantallas)
    const reportsScreen = document.getElementById('reports-screen');
    const publishScreen = document.getElementById('publish-screen');
    const reviewScreen = document.getElementById('review-screen');
    const successScreen = document.getElementById('success-screen');
    const reporteCarlosScreen = document.getElementById('reporte-carlos-screen');
    const validationReasonsScreen = document.getElementById('validation-reasons-screen'); 
    const invalidationReasonsScreen = document.getElementById('invalidation-reasons-screen');
    const historyScreen = document.getElementById('history-screen');
    const viewHistoryReportScreen = document.getElementById('view-history-report-screen');
    const reviewListScreen = document.getElementById('review-list-screen'); // NUEVO: Lista de Revisión
    const moderationAvisoSscreen = document.getElementById('moderation-aviso-screen'); // NUEVO: Aviso de Moderación
    const validationAcceptedAvisoSscreen = document.getElementById('validation-accepted-aviso-screen'); // NUEVO: Aviso Final




    // 2. Referencias a los elementos de acción y navegación (Botones, Campos, Ítems)
    const goToPublishButton = document.getElementById('goToPublish');
    const confirmReportButton = document.querySelector('.btn-confirm');
    const returnToPublishButton = document.getElementById('returnToPublish');
    const closeSuccessButton = document.getElementById('closeSuccess');
    const verMasCarlosButton = document.getElementById('verMasCarlos');
    const goToValidationReasonsButton = document.getElementById('goToValidationReasons'); 
    const goToInvalidationReasonsButton = document.getElementById('goToInvalidationReasons'); // NUEVO: Botón No Válido
    const goToHistoryButton = document.getElementById('goToHistory'); // NUEVO: Botón Historial
    const viewHistoryReport1Button = document.getElementById('viewHistoryReport1'); // NUEVO: Botón 'Ver' del Historial
    const goToReviewButton = document.getElementById('goToReview'); // NUEVO: Botón Solicitar Revisión
    const goToModerationAvisoButton = document.getElementById('goToModerationAviso'); // NUEVO: Botón 'Revisar'
    const goToValidationAvisoButton = document.getElementById('goToValidationAviso'); // NUEVO: Botón 'Ok' del primer aviso
    const returnToReviewListButton = document.getElementById('returnToReviewList'); // NUEVO: Botón 'Ok' del aviso final




    // --- CONSOLIDADO Y CORREGIDO ---
    const validationReasonButtons = document.querySelectorAll('.validation-reason-btn');
    const carlosSotoItem = document.getElementById('carlos-soto-item');
    // ---------------------------------
    



    const descriptionField = document.getElementById('description');
    const OFFENSIVE_TEXT = "PALABRA OFENSIVA";
    
    // ... (El resto del código de la función navigate y event listeners es correcto)
    
    // --- FUNCIÓN DE NAVEGACIÓN GLOBAL MEJORADA ---

    // Esta función maneja la visibilidad y registra la navegación en el historial
    function navigate(showScreen, hideScreen, addToHistory = true) {
        if (hideScreen) {
            hideScreen.classList.remove('active-screen');
            hideScreen.classList.add('hidden-screen');
        }
        if (showScreen) {
            showScreen.classList.remove('hidden-screen');
            showScreen.classList.add('active-screen');

            // 💡 IMPORTANTE: Registramos la nueva pantalla en el historial del navegador.
            if (addToHistory) {
                // Usamos un ID único como URL (por ejemplo: #publish-screen)
                window.history.pushState({ screen: showScreen.id }, '', `#${showScreen.id}`);
            }
        }
    }
    
    // --- MANEJO DE RETROCESO GLOBAL (Global Back Button) ---
    
    // 💡 Paso 1: Capturar todos los elementos que deberían funcionar como "Volver"
    // Usamos la clase global .global-back-button (debes asegurarte de usarla en tu HTML)
    const globalBackButtons = document.querySelectorAll('.back-icon'); // Usaremos la clase .back-icon que ya tienes

    // 💡 Paso 2: Asignar el comportamiento nativo de retroceso a todos los botones
    globalBackButtons.forEach(button => {
        button.addEventListener('click', () => {
            // El navegador se encargará de mostrar la pantalla anterior registrada en el historial
            window.history.back();
        });
    });
    
    // Opcional: Manejo de popstate para que la visibilidad cambie si el usuario usa la flecha 'atrás' del navegador
    window.addEventListener('popstate', (event) => 
    {
    // Definimos un mapa de todas las pantallas
    const screens = {
        'reports-screen': reportsScreen,
        'publish-screen': publishScreen,
        'review-screen': reviewScreen,
        'success-screen': successScreen,
        'reporte-carlos-screen': reporteCarlosScreen,
        'validation-reasons-screen': validationReasonsScreen,
        'invalidation-reasons-screen': invalidationReasonsScreen, 
        'history-screen': historyScreen,
        'view-history-report-screen': viewHistoryReportScreen, 
        'review-list-screen': reviewListScreen,
        'moderation-aviso-screen': moderationAvisoSscreen,
        'validation-accepted-aviso-screen': validationAcceptedAvisoSscreen 
    };

    // Obtenemos el ID de la pantalla al que vamos (desde el estado o la URL)
    let targetScreenId = (event.state && event.state.screen) || window.location.hash.substring(1);

    // Si no hay hash (estamos en la raíz), asumimos que volvemos a la pantalla principal de reportes
    if (!targetScreenId || !screens[targetScreenId]) {
        targetScreenId = 'reports-screen';
    }

    const targetScreen = screens[targetScreenId];

    // Ocultamos todas las pantallas excepto la de destino
    Object.values(screens).forEach(screen => {
        if (screen) {
            if (screen.id === targetScreenId) {
                // 1. Mostrar la pantalla de destino
                screen.classList.remove('hidden-screen');
                screen.classList.add('active-screen');
            } else {
                // 2. Ocultar TODAS las demás (incluso las que eran active-screen)
                screen.classList.remove('active-screen');
                screen.classList.add('hidden-screen');
            }
        }
    });
});

// --- Inicialización (Corregida) ---
// Es importante que la pantalla de inicio (reportsScreen) se registre al cargar por primera vez
if (reportsScreen) {
    window.history.replaceState({ screen: reportsScreen.id }, '', `#${reportsScreen.id}`);
}

// ... (El resto del código de navegación de avance es correcto) ...


    // --- MANEJO DE NAVEGACIÓN HACIA ADELANTE (Pushing History) ---

    // De Lista a Publicar
    if (goToPublishButton) {
        goToPublishButton.addEventListener('click', () => {
            navigate(publishScreen, reportsScreen);
        });
    }

    // De Lista a Detalle de Carlos Soto
    if (verMasCarlosButton) {
        verMasCarlosButton.addEventListener('click', () => {
            navigate(reporteCarlosScreen, reportsScreen);
        });
    }


    if (goToValidationReasonsButton) {
        goToValidationReasonsButton.addEventListener('click', () => {
            navigate(validationReasonsScreen, reporteCarlosScreen); 
        });
    }

    if (goToHistoryButton) {
        goToHistoryButton.addEventListener('click', () => {
            navigate(historyScreen, reportsScreen);
        });
    }

    if (viewHistoryReport1Button) {
        viewHistoryReport1Button.addEventListener('click', () => {
            navigate(viewHistoryReportScreen, historyScreen);
        });
    }

    if (goToReviewButton) {
        goToReviewButton.addEventListener('click', () => {
            navigate(reviewListScreen, reportsScreen);
        });
    }  

    if (goToModerationAvisoButton) {
        goToModerationAvisoButton.addEventListener('click', () => {
            // Navega a la pantalla de aviso.
            navigate(moderationAvisoSscreen, reviewListScreen);
        });
    }

    if (goToInvalidationReasonsButton) {
        goToInvalidationReasonsButton.addEventListener('click', () => {
            navigate(invalidationReasonsScreen, reporteCarlosScreen); 
        });
    }

    if (goToValidationAvisoButton) {
        goToValidationAvisoButton.addEventListener('click', () => {
            // Navega al aviso de que la validación fue aceptada. (No registra historial)
            navigate(validationAcceptedAvisoSscreen, moderationAvisoSscreen, false);
        });
    }

    // 2. De Aviso de Aceptación de regreso a Lista de Revisión
    if (returnToReviewListButton) {
        returnToReviewListButton.addEventListener('click', () => {
            // Vuelve a la lista de revisión. (No registra historial)
            navigate(reviewListScreen, validationAcceptedAvisoSscreen, false);
        });
    }

   validationReasonButtons.forEach(button => {
        button.addEventListener('click', () => {
            
            // 1. Determinar de qué pantalla vino el clic
            const currentScreenToHide = button.closest('#validation-reasons-screen') || button.closest('#invalidation-reasons-screen');
            
            if (carlosSotoItem) {
                // Removemos ambas clases de estado antes de aplicar la nueva, para evitar conflictos
                carlosSotoItem.classList.remove('destacado-item');
                carlosSotoItem.classList.remove('sospechoso-item');
                
                // Ocultar todas las etiquetas de estado
                const allStatusLabels = carlosSotoItem.querySelectorAll('.destacado-label, .sospechoso-label');
                allStatusLabels.forEach(label => label.classList.add('hidden-label'));

                // 2. Aplicar la lógica de estado
                if (currentScreenToHide.id === 'validation-reasons-screen') {
                    // Acción: VALIDADO -> Marcar como DESTACADO
                    carlosSotoItem.classList.add('destacado-item');
                    const destacadoLabel = carlosSotoItem.querySelector('.destacado-label');
                    if (destacadoLabel) {
                        destacadoLabel.classList.remove('hidden-label');
                    }
                    
                } else if (currentScreenToHide.id === 'invalidation-reasons-screen') {
                    // Acción: NO VALIDADO -> Marcar como SOSPECHOSO
                    carlosSotoItem.classList.add('sospechoso-item');
                    const sospechosoLabel = carlosSotoItem.querySelector('.sospechoso-label');
                    if (sospechosoLabel) {
                        sospechosoLabel.classList.remove('hidden-label');
                    }
                }
            }
            
            // 3. Navegar de regreso a la pantalla de Reportes. 
            navigate(reportsScreen, currentScreenToHide, false);
        });
    });


    // --- MANEJO DE VALIDACIÓN CONDICIONAL (CONFIRMAR REPORTE) ---

    if (confirmReportButton) {
        confirmReportButton.addEventListener('click', () => {
            if (descriptionField) {
                const reportContent = descriptionField.value.toUpperCase();
                
                if (reportContent.includes(OFFENSIVE_TEXT)) {
                    // Navega a Revisión. Esto se registra en el historial.
                    navigate(reviewScreen, publishScreen); 
                } else {
                    // Navega a Éxito. Esto se registra en el historial.
                    navigate(successScreen, publishScreen);
                    descriptionField.value = "";
                }
            }
        });
    }

    // --- MANEJO DE PANTALLAS MODALES (No deben registrarse en el historial si solo son cierres/reintentos) ---
    
    // De Aviso (Revisión) a Publicar (Al presionar 'Ok')
    if (returnToPublishButton) {
        returnToPublishButton.addEventListener('click', () => {
            // No registramos en historial porque volvemos a una pantalla previa y no queremos que el botón "atrás" nos saque.
            navigate(publishScreen, reviewScreen, false);
        });
    }
    
    // De Éxito a Lista (Al presionar 'CERRAR')
    if (closeSuccessButton) {
        closeSuccessButton.addEventListener('click', () => {
            // Volvemos a la lista principal. No registramos en historial.
            navigate(reportsScreen, successScreen, false);
        });
    }
});