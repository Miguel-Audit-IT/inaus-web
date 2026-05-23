<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>INAUS Technologies | Arquitectura Financiera & Data</title>
    <meta name="description" content="Firma de consultoría de élite. Fusión de Auditoría Financiera (NIIF/NIA), Desarrollo de Software Multicloud y Microelectrónica de Alta Gama.">

    <meta property="og:type" content="website">
    <meta property="og:title" content="INAUS Technologies | Arquitectura Financiera & Data">
    <meta property="og:description" content="Firma de consultoría binacional. Integramos la Fe Pública contable con infraestructura Multicloud.">
    <meta property="og:image" content="img/logo-inaus.png">

    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Urbanist:wght@300;400;500;700&family=Fira+Code:wght@400;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
    <meta name="theme-color" content="#111211">
</head>

<body style="background-color: #111211; color: #f5f5f5; font-family: 'Urbanist', sans-serif; overflow-x: hidden;">

    <div id="preloader" style="background-color: #111211; position: fixed; top:0; left:0; width:100vw; height:100vh; z-index:9999; display:flex; justify-content:center; align-items:center;">
        <div class="loader-content text-center">
            <img src="img/logo-inaus.png" alt="INAUS" class="loader-logo" style="height: 60px; animation: pulse 2s infinite ease-in-out;">
            <div class="loader-bar-container mt-4" style="background: rgba(182, 139, 75, 0.1); width: 200px; height: 2px; border-radius: 2px; overflow:hidden; margin: 0 auto;">
                <div class="loader-bar" style="background: #B68B4B; height: 100%; width: 40%; animation: load 1.5s infinite ease-in-out;"></div>
            </div>
        </div>
    </div>

    <nav class="navbar navbar-expand-lg navbar-dark fixed-top py-3" style="background-color: rgba(22, 23, 22, 0.8); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.03);">
        <div class="container-fluid px-lg-5">
            <a class="navbar-brand" href="index.html">
                <img src="img/logo-inaus.png" alt="INAUS" style="height: 42px; width: auto; object-fit: contain;">
            </a>
            <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#megaNavbar">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="megaNavbar">
                <ul class="navbar-nav ms-auto align-items-center">
                    <li class="nav-item dropdown has-megamenu">
                        <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Nuestra Firma</a>
                        <div class="dropdown-menu megamenu p-4" style="background: rgba(22, 24, 22, 0.98); border: 1px solid rgba(255,255,255,0.05); border-radius: 8px;">
                            <div class="row">
                                <div class="col-md-4">
                                    <h5 style="font-family: 'Space Grotesk', sans-serif; color: #B68B4B; font-size: 1rem;">Ecosistema INAUS</h5>
                                    <a href="nosotros.html" class="d-block text-white-50 text-decoration-none py-2 small hover-white">Directorio Ejecutivo</a>
                                    <a href="nodos.html" class="d-block text-white-50 text-decoration-none py-2 small hover-white">Nodos Binacionales</a>
                                </div>
                                <div class="col-md-8 border-start border-secondary border-opacity-25 ps-4">
                                    <span class="font-code small" style="color: #B68B4B;">PROPÓSITO</span>
                                    <p class="small text-white-50 mt-2">Conectamos la certidumbre de la auditoría externa con la agilidad de los entornos de datos modernos para la minería e industria regional.</p>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li class="nav-item"><a class="nav-link" href="auditoria.html">Servicios</a></li>
                    <li class="nav-item"><a class="nav-link" href="perspectivas.html">Perspectivas</a></li>
                    <li class="nav-item"><a class="nav-link font-code text-white bg-dark px-3 py-1 rounded mx-lg-2" href="academia.html" style="border: 1px solid rgba(182, 139, 75, 0.3); font-size: 0.85rem;"><i class="fa-solid fa-graduation-cap text-gold me-1"></i> ACADEMY</a></li>
                    <li class="nav-item ms-lg-3"><a href="contacto.html" class="btn btn-sm px-4" style="background: #B68B4B; color: #111211; font-weight: 700; border-radius: 4px;">PORTAL CLIENTES</a></li>
                </ul>
            </div>
        </div>
    </nav>

    <header style="position: relative; height: 100vh; width: 100vw; overflow: hidden; display: flex; align-items: center; background: #111211;">
        <div style="position: absolute; top:0; left:0; width:100%; height:100%; background: url('img/tech-terminal.png') center/cover no-repeat; opacity: 0.12; z-index: 1; filter: grayscale(100%);"></div>
        <div style="position: absolute; top:0; left:0; width:100%; height:100%; background: radial-gradient(circle at 70% 30%, transparent 30%, #111211 80%); z-index: 2;"></div>

        <div class="container position-relative" style="z-index: 3;">
            <div class="row">
                <div class="col-lg-7" data-aos="fade-right">
                    <span class="font-code small text-uppercase px-2 py-1 rounded mb-4 d-inline-block" style="background: rgba(182, 139, 75, 0.1); color: #B68B4B; font-size: 0.75rem; letter-spacing: 2px;">PERSPECTIVA GLOBAL, EJECUCIÓN LOCAL</span>
                    <h1 class="display-3 mb-4" style="font-family: 'Space Grotesk', sans-serif; font-weight: 500; line-height: 1.1; letter-spacing: -1px;">
                        Conectar los puntos.<br><strong style="color: #B68B4B; font-weight: 700;">Eso es lo que hacemos.</strong>
                    </h1>
                    <p class="lead text-white-50 mb-5 font-code" style="font-size: 1rem; max-width: 85%;">
                        Firma binacional de consultoría. Fusionamos el rigor normativo de la alta auditoría con el despliegue de infraestructuras críticas y análisis transaccional de datos.
                    </p>
                    <div class="d-flex gap-3">
                        <a href="contacto.html" class="btn px-4 py-3" style="background: #B68B4B; color: #111211; font-weight: 700; border-radius: 4px;">Agendar Consultoría</a>
                        <a href="#servicios" class="btn btn-outline-light px-4 py-3 border-0 text-white opacity-75">Explorar Soluciones <i class="fa-solid fa-arrow-down ms-2"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </header>

    <div style="background: #161716; border-top: 1px solid rgba(255,255,255,0.03); border-bottom: 1px solid rgba(255,255,255,0.03); padding: 15px 0; overflow:hidden;">
        <div class="trust-ticker-track font-code" style="font-size: 0.75rem; color: rgba(255,255,255,0.4); display: flex; gap: 40px; white-space: nowrap;">
            <div><i class="fa-solid fa-scale-balanced text-gold me-2"></i> IFRS / NIIF COMPLIANCE</div>
            <div><i class="fa-brands fa-python text-gold me-2"></i> PYTHON ENVIRONMENT</div>
            <div><i class="fa-solid fa-database text-gold me-2"></i> SQL ARCHITECTURE</div>
            <div><i class="fa-brands fa-aws text-gold me-2"></i> AWS MULTICLOUD</div>
            <div><i class="fa-solid fa-microchip text-gold me-2"></i> HARDWARE FORENSICS</div>
        </div>
    </div>

    <main id="servicios" class="py-5">
        <div class="container py-5">
            <div class="row align-items-center mb-5 pb-5">
                <div class="col-lg-5 mb-4 mb-lg-0" data-aos="fade-up">
                    <div style="position: relative; overflow: hidden; border-radius: 6px; border: 1px solid rgba(255,255,255,0.05);">
                        <img src="img/miguel-perfil.jpg" alt="Miguel Jorge" class="img-fluid" style="filter: grayscale(100%); transition: filter 0.5s;" onmouseover="this.style.filter='grayscale(20%)'" onmouseout="this.style.filter='grayscale(100%)'">
                    </div>
                </div>
                <div class="col-lg-6 offset-lg-1" data-aos="fade-up" data-aos-delay="100">
                    <span class="font-code small" style="color: #B68B4B;">01 // DIRECCIÓN EJECUTIVA</span>
                    <h2 class="display-5 my-3" style="font-family: 'Space Grotesk', sans-serif;">Miguel <strong style="color: #B68B4B;">Jorge</strong></h2>
                    <p class="text-white-50" style="line-height: 1.7;">El Auditor que programa el futuro. Liderando la integración de la fe pública contable con modelos de persistencia inmutable de datos para optimizar el rendimiento corporativo y mitigar riesgos tributarios binacionales.</p>
                    <div class="d-flex gap-3 mt-4">
                        <div class="px-3 py-2 rounded font-code small text-white-50" style="background:#161716; border: 1px solid rgba(182, 139, 75, 0.2);">MATRÍCULA CAUB</div>
                        <div class="px-3 py-2 rounded font-code small text-white-50" style="background:#161716; border: 1px solid rgba(182, 139, 75, 0.2);">REGISTRO CAULP</div>
                    </div>
                </div>
            </div>

            <div class="row align-items-center flex-lg-row-reverse">
                <div class="col-lg-5 mb-4 mb-lg-0" data-aos="fade-up">
                    <div class="p-5 rounded" style="background: #161716; border: 1px solid rgba(255,255,255,0.05);">
                        <div class="font-code small text-white-50">
                            <span style="color: #B68B4B;"># CORE_ENGINE_ACTIVE</span><br>
                            >> ANALYZING REVENUE STREAMS...<br>
                            >> EXPLAIN PLAN OPTIMIZATION [OK]<br>
                            <span class="text-success">>> INTEGRITY VALIDATION: 100% SECURE</span>
                        </div>
                    </div>
                </div>
                <div class="col-lg-6" data-aos="fade-up" data-aos-delay="100">
                    <span class="font-code small" style="color: #B68B4B;">02 // AUDITORÍA 4.0</span>
                    <h2 class="display-5 my-3" style="font-family: 'Space Grotesk', sans-serif;">Análisis <strong style="color: #B68B4B;">Forense</strong></h2>
                    <p class="text-white-50" style="line-height: 1.7;">Sustituimos las revisiones basadas en muestras aisladas por una auditoría integral continua. Desarrollamos y aplicamos motores analíticos que inspeccionan los flujos de información contable directamente desde el motor de su base de datos.</p>
                </div>
            </div>
        </div>
    </main>

    <footer style="background: #161716; border-top: 1px solid rgba(255,255,255,0.05);" class="py-5">
        <div class="container text-center text-white-50 small font-code">
            <p class="mb-2">&copy; 2026 INAUS Ecosystem. Arquitectura Corporativa Avanzada.</p>
            <p style="opacity: 0.4;">La Paz, Bolivia &bull; Calama, Chile</p>
        </div>
    </footer>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script>
        AOS.init({ duration: 800, once: true });
        window.addEventListener('load', () => {
            const preloader = document.getElementById('preloader');
            if(preloader) preloader.style.display = 'none';
        });
    </script>
</body>
</html>