/* =========================================================
   ARCHIVO: script.js
   PROYECTO: LittleLegends Shop - Landing Page
   DESCRIPCIÓN: Interactividad del sitio 
   CREADOR: Sara Alvarez Bello
   ---------------------------------------------------------
   Funcionalidades:
   1. Scroll suave hacia secciones
   2. Mostrar/ocultar detalles ("ver más") en las tarjetas
   3. Validación del formulario de contacto
   4. Mensajes dinámicos (alertas)
   5. Botón "volver arriba" flotante
   6. Navbar que cambia al hacer scroll
   ========================================================= */


/* =========================================================
   1. SCROLL SUAVE HACIA UNA SECCIÓN
   ---------------------------------------------------------
   Esta función se llama desde los botones del hero.
   Aunque CSS ya tiene scroll-behavior: smooth, definirlo
   en JS permite usarlo desde botones que no son enlaces.
   ========================================================= */
function scrollASeccion(idSeccion) {
    // Buscamos el elemento por su ID
    const seccion = document.getElementById(idSeccion);

    // Verificamos que exista antes de intentar el scroll
    if (seccion) {
        seccion.scrollIntoView({
            behavior: 'smooth',  // animación suave
            block: 'start'        // alineamos al inicio de la sección
        });
    }
}


/* =========================================================
   2. MOSTRAR/OCULTAR DETALLES EN LAS TARJETAS DE SERVICIOS
   ---------------------------------------------------------
   Cuando el usuario hace clic en "Ver más", se despliega
   la información adicional. Si vuelve a hacer clic, se oculta.
   ========================================================= */
function alternarDetalle(idDetalle) {
    // Obtenemos el div con la información extra
    const detalle = document.getElementById(idDetalle);

    // El texto del botón cambia entre "Ver más" y "Ver menos"
    const textoBoton = document.getElementById('texto-btn-' + idDetalle);

    // El botón completo (para rotar el ícono con CSS)
    const botonCompleto = textoBoton.parentElement;

    // toggle() agrega la clase si no existe, o la quita si ya existe
    detalle.classList.toggle('mostrar');
    botonCompleto.classList.toggle('activo');

    // Cambiamos el texto según el estado actual
    if (detalle.classList.contains('mostrar')) {
        textoBoton.textContent = 'Ver menos';
    } else {
        textoBoton.textContent = 'Ver más';
    }
}


/* =========================================================
   3. NAVBAR QUE CAMBIA AL HACER SCROLL
   ---------------------------------------------------------
   Cuando el usuario baja más de 50px, el navbar se vuelve
   más opaco y compacto (mejora la legibilidad sobre el contenido).
   ========================================================= */
const navbar = document.getElementById('navbarPrincipal');

// El evento "scroll" se dispara cada vez que el usuario hace scroll
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        // Si bajó más de 50px, agregamos la clase
        navbar.classList.add('navbar-scrolled');
    } else {
        // Al volver arriba, la quitamos
        navbar.classList.remove('navbar-scrolled');
    }
});


/* =========================================================
   4. BOTÓN "VOLVER ARRIBA"
   ---------------------------------------------------------
   El botón aparece cuando el usuario ha bajado al menos 300px,
   y al hacer clic regresa al inicio del sitio con animación.
   ========================================================= */
const botonArriba = document.getElementById('botonArriba');

// Detectamos el scroll para mostrar/ocultar el botón
window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        botonArriba.classList.add('visible');
    } else {
        botonArriba.classList.remove('visible');
    }
});

// Función que se ejecuta al hacer clic en el botón
function volverArriba() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


/* =========================================================
   5. VALIDACIÓN DEL FORMULARIO DE CONTACTO
   ---------------------------------------------------------
   Validamos:
   - Que los campos obligatorios no estén vacíos
   - Que el correo tenga formato válido
   - Mostramos mensajes de error específicos por campo
   - Si todo está bien: mostramos mensaje de éxito
   ========================================================= */

// Capturamos el formulario por su ID
const formulario = document.getElementById('formularioContacto');

// addEventListener nos permite reaccionar al evento "submit" (envío)
formulario.addEventListener('submit', function(evento) {

    // preventDefault() evita que el formulario se envíe y la página se recargue
    evento.preventDefault();

    // Variable que guardará si el formulario es válido
    let formularioValido = true;

    // ----- CAMPO: NOMBRE / NICK -----
    const nombre = document.getElementById('nombre');
    const errorNombre = document.getElementById('error-nombre');

    if (nombre.value.trim() === '') {
        // Si está vacío: mostramos error y marcamos el campo en rojo
        mostrarError(nombre, errorNombre, 'Por favor ingresa tu nombre o nick');
        formularioValido = false;
    } else if (nombre.value.trim().length < 3) {
        // Validación adicional: mínimo 3 caracteres
        mostrarError(nombre, errorNombre, 'El nombre debe tener al menos 3 caracteres');
        formularioValido = false;
    } else {
        limpiarError(nombre, errorNombre);
    }

    // ----- CAMPO: EMAIL -----
    const email = document.getElementById('email');
    const errorEmail = document.getElementById('error-email');

    // Expresión regular para validar formato de correo
    // Verifica que tenga texto + @ + texto + . + texto
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() === '') {
        mostrarError(email, errorEmail, 'El correo es obligatorio');
        formularioValido = false;
    } else if (!formatoEmail.test(email.value.trim())) {
        mostrarError(email, errorEmail, 'Ingresa un correo válido (ej: tu@correo.com)');
        formularioValido = false;
    } else {
        limpiarError(email, errorEmail);
    }

    // ----- CAMPO: ASUNTO (select) -----
    const asunto = document.getElementById('asunto');
    const errorAsunto = document.getElementById('error-asunto');

    if (asunto.value === '') {
        mostrarError(asunto, errorAsunto, 'Selecciona qué te interesa');
        formularioValido = false;
    } else {
        limpiarError(asunto, errorAsunto);
    }

    // ----- CAMPO: MENSAJE -----
    const mensaje = document.getElementById('mensaje');
    const errorMensaje = document.getElementById('error-mensaje');

    if (mensaje.value.trim() === '') {
        mostrarError(mensaje, errorMensaje, 'Por favor escribe un mensaje');
        formularioValido = false;
    } else if (mensaje.value.trim().length < 10) {
        // Mínimo 10 caracteres para un mensaje útil
        mostrarError(mensaje, errorMensaje, 'El mensaje debe tener al menos 10 caracteres');
        formularioValido = false;
    } else {
        limpiarError(mensaje, errorMensaje);
    }

    // ----- RESULTADO FINAL -----
    if (formularioValido) {
        // Si todo está OK: mostramos mensaje dinámico de éxito
        const mensajeExito = document.getElementById('mensajeExito');
        mensajeExito.style.display = 'flex';

        // También dejamos un mensaje en consola para debugging
        console.log('✅ Formulario enviado correctamente');

        // Limpiamos los campos para que se vea como "enviado"
        formulario.reset();

        // Hacemos scroll hacia el mensaje de éxito
        mensajeExito.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Después de 5 segundos, ocultamos el mensaje de éxito
        setTimeout(function() {
            mensajeExito.style.display = 'none';
        }, 5000);
    } else {
        // Si hay errores: hacemos foco en el primer campo con error
        const primerError = document.querySelector('.form-control.error, .form-select.error');
        if (primerError) {
            primerError.focus();
        }
        console.log('❌ El formulario tiene errores');
    }
});


/* =========================================================
   FUNCIONES AUXILIARES PARA EL FORMULARIO
   ---------------------------------------------------------
   Las separamos para no repetir el mismo código en cada
   campo (principio DRY: Don't Repeat Yourself).
   ========================================================= */

// Marca un campo como inválido y muestra el mensaje
function mostrarError(campo, contenedorError, mensaje) {
    campo.classList.add('error');
    contenedorError.textContent = mensaje;
}

// Limpia el estado de error de un campo
function limpiarError(campo, contenedorError) {
    campo.classList.remove('error');
    contenedorError.textContent = '';
}


/* =========================================================
   6. LIMPIAR ERRORES MIENTRAS EL USUARIO ESCRIBE
   ---------------------------------------------------------
   Mejora la experiencia: si el usuario corrige el dato,
   el mensaje de error desaparece sin esperar a reenviar.
   ========================================================= */

// Lista de los campos que queremos vigilar
const camposFormulario = ['nombre', 'email', 'asunto', 'mensaje'];

// Recorremos cada uno y le agregamos el evento "input"
camposFormulario.forEach(function(idCampo) {
    const campo = document.getElementById(idCampo);
    const contenedorError = document.getElementById('error-' + idCampo);

    if (campo) {
        // El evento "input" se dispara cada vez que el usuario escribe/cambia el valor
        campo.addEventListener('input', function() {
            // Si el campo tiene contenido, quitamos el estado de error
            if (campo.value.trim() !== '') {
                limpiarError(campo, contenedorError);
            }
        });
    }
});


/* =========================================================
   7. MENSAJE DE BIENVENIDA EN LA CONSOLA
   ---------------------------------------------------------
   Un detalle divertido para visitantes que abran DevTools:
   refuerza la identidad de marca.
   ========================================================= */
console.log('%c💖 Bienvenido a LittleLegends Shop', 'color: #FF8FBF; font-size: 20px; font-weight: bold;');
console.log('%c¿Buscas una skin específica? Escríbenos por WhatsApp 🎮', 'color: #7CC1F5; font-size: 13px;');
