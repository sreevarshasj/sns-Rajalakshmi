import { PageHeader } from './page-header'

// Layout component with navigation and footer
export const Layout = (content: string, title: string, activePage: string = 'home', metaDescription?: string) => {
    const description = metaDescription || 'Empowering students with industry-ready skills and academic excellence at Dr. SNS Rajalakshmi College of Arts and Science.';
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>${title} | Dr. SNS Rajalakshmi College of Arts and Science</title>
        <meta name="description" content="${description}">
        
        <!-- Tailwind CSS -->
        <script src="https://cdn.tailwindcss.com"></script>
        
        <!-- Font Awesome -->
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        
        <!-- Google Fonts -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Poppins:wght@600;700;800&display=swap" rel="stylesheet">
        
        <style>
            * { font-family: 'Inter', sans-serif; }
            h1, h2, h3, h4, h5, h6 { font-family: 'Poppins', sans-serif; }
            html { scroll-behavior: smooth; }
            
            .gradient-bg {
                background: linear-gradient(-45deg, #a0b81c, #B0CB1F, #829a13, #94ad1a);
                background-size: 400% 400%;
                animation: gradient 15s ease infinite;
            }
            
            /* Gradient Text Effect */
            .gradient-text {
                background: linear-gradient(135deg, #B0CB1F 0%, #a0b81c 50%, #829a13 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            
            .gradient-text-blue {
                background: linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #1d4ed8 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                background-clip: text;
            }
            
            /* Softer Hero Gradients */
            .hero-gradient-warm {
                background: linear-gradient(135deg, #f7fee7 0%, #ecfccb 25%, #d9f99d 50%, #bef264 75%, #a3e635 100%);
            }
            
            .hero-gradient-cool {
                background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 25%, #bfdbfe 50%, #93c5fd 75%, #60a5fa 100%);
            }
            
            /* Better Card Shadows */
            .card-shadow-sm {
                box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
            }
            
            .card-shadow {
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
            }
            
            .card-shadow-lg {
                box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            }
            
            .card-shadow-xl {
                box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
            }
            
            @keyframes gradient {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
            }
            
            .float {
                animation: float 6s ease-in-out infinite;
            }
            
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
            }
            
            .card-hover {
                transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            .card-hover:hover {
                transform: translateY(-10px) scale(1.02);
                box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
            }
            
            .pulse-slow {
                animation: pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }
            
            @keyframes swing {
                0%, 100% { transform: rotate(-3deg); }
                50% { transform: rotate(3deg); }
            }
            
            .swing {
                animation: swing 2s ease-in-out infinite;
                transform-origin: top center;
            }
            
            /* Badge/Tag Styles */
            .badge-glow {
                box-shadow: 0 0 20px rgba(251, 146, 60, 0.5);
                animation: glow 2s ease-in-out infinite;
            }
            
            @keyframes glow {
                0%, 100% { box-shadow: 0 0 20px rgba(251, 146, 60, 0.5); }
                50% { box-shadow: 0 0 30px rgba(251, 146, 60, 0.8); }
            }
            
            /* Smooth Transitions */
            .transition-smooth {
                transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            /* Better Line Heights */
            body {
                line-height: 1.6;
            }
            
            h1 { line-height: 1.2; letter-spacing: -0.02em; }
            h2 { line-height: 1.3; letter-spacing: -0.01em; }
            h3 { line-height: 1.4; }

            /* WhatsApp Floating Button */
            .whatsapp-float {
                position: fixed;
                width: 60px;
                height: 60px;
                bottom: 40px;
                right: 40px;
                background-color: #25d366;
                color: #FFF;
                border-radius: 50%;
                text-align: center;
                font-size: 32px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                animation: pulse-whatsapp 2s infinite;
            }

            .whatsapp-float:hover {
                transform: scale(1.1) translateY(-5px);
                background-color: #128c7e;
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
                color: white;
            }

            /* Instagram Floating Button */
            .instagram-float {
                position: fixed;
                width: 60px;
                height: 60px;
                bottom: 110px;
                right: 40px;
                background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
                color: #FFF;
                border-radius: 50%;
                text-align: center;
                font-size: 32px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                z-index: 1000;
                display: flex;
                align-items: center;
                justify-content: center;
                text-decoration: none;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                animation: pulse-instagram 2s infinite;
            }

            .instagram-float:hover {
                transform: scale(1.1) translateY(-5px);
                background: linear-gradient(45deg, #e6683c 0%, #dc2743 25%, #cc2366 50%, #bc1888 75%, #f09433 100%);
                box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
                color: white;
            }

            @keyframes pulse-whatsapp {
                0% {
                    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.5);
                }
                70% {
                    box-shadow: 0 0 0 15px rgba(37, 211, 102, 0);
                }
                100% {
                    box-shadow: 0 0 0 0 rgba(37, 211, 102, 0);
                }
            }

            @keyframes pulse-instagram {
                0% {
                    box-shadow: 0 0 0 0 rgba(225, 48, 108, 0.5);
                }
                70% {
                    box-shadow: 0 0 0 15px rgba(225, 48, 108, 0);
                }
                100% {
                    box-shadow: 0 0 0 0 rgba(225, 48, 108, 0);
                }
            }

            @media screen and (max-width: 768px) {
                .whatsapp-float {
                    width: 50px;
                    height: 50px;
                    bottom: 25px;
                    right: 25px;
                    font-size: 28px;
                }
                .instagram-float {
                    width: 50px;
                    height: 50px;
                    bottom: 85px;
                    right: 25px;
                    font-size: 28px;
                }
            }
        </style>
    </head>
    <body class="antialiased bg-gray-50">
        
        <!-- Hanging Tag 1: Autonomous Status -->
            <div class="bg-gradient-to-br from-[#B0CB1F] to-green-600 text-white px-4 py-6 rounded-l-2xl shadow-2xl">
                <span class="font-extrabold text-sm uppercase tracking-widest" style="writing-mode: vertical-rl; text-orientation: mixed; letter-spacing: 0.2em;">AUTONOMOUS</span>
            </div>
        
        <!-- Hanging Tag 2: Brochure -->
        <div class="fixed top-[36%] right-0 z-50 swing" style="animation-delay: 0.3s;">
            <a href="https://main.snsgroups.com/brochure/" target="_blank" class="bg-gradient-to-br from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white px-4 py-8 rounded-l-2xl shadow-2xl flex flex-col items-center space-y-3 group transition-all">
                <i class="fas fa-file-pdf text-2xl group-hover:scale-110 transition-transform duration-300"></i>
                <span class="font-extrabold text-sm uppercase tracking-widest" style="writing-mode: vertical-rl; text-orientation: mixed; letter-spacing: 0.2em;">BROCHURE</span>
            </a>
        </div>
        
        <!-- Floating CTA Button (Mobile) -->
        <div class="fixed bottom-6 left-6 z-50 lg:hidden">
            <a href="/admissions" class="bg-[#B0CB1F] hover:bg-green-600 text-white px-6 py-4 rounded-full shadow-2xl flex items-center space-x-2 pulse-slow">
                <i class="fas fa-pen-to-square"></i>
                <span class="font-bold">Apply Now</span>
            </a>
        </div>

        <!-- Navigation -->
        <nav class="bg-white shadow-md sticky top-0 z-40">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <a href="/" class="flex items-center space-x-3">
                        <img src="/static/images/Logo.png" alt="Dr. SNS Rajalakshmi CAS Logo" class="h-16 w-auto">
                        <div>
                            <h1 class="text-xl font-bold text-gray-900 leading-tight">Dr. SNS Rajalakshmi College of Arts and Science</h1>
                        </div>
                    </a>
                    
                    <div class="hidden md:flex items-center space-x-6">
                        <a href="/" class="${activePage === 'home' ? 'text-[#B0CB1F] font-bold' : 'text-gray-700 hover:text-[#B0CB1F]'} font-medium">Home</a>
                        
                        <!-- Academics Dropdown -->
                        <div class="relative group">
                            <button class="${activePage.startsWith('programmes') || activePage === 'stanford-pathway' ? 'text-[#B0CB1F] font-bold' : 'text-gray-700 hover:text-[#B0CB1F]'} font-medium flex items-center">
                                Programmes <i class="fas fa-chevron-down ml-1 text-xs"></i>
                            </button>
                            <div class="absolute hidden group-hover:block bg-white shadow-xl rounded-lg py-2 w-64 mt-0 z-50">
                                <a href="/programmes/ug" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Undergraduate (UG)</a>
                                <a href="/programmes/pg" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Postgraduate (PG)</a>
                                <a href="/programmes/research" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Research (M.Phil/Ph.D)</a>
                                <div class="border-t my-2"></div>
                                <a href="/stanford-pathway" class="block px-4 py-2 hover:bg-green-50 text-gray-700 font-semibold">
                                    <i class="fas fa-university text-[#B0CB1F] mr-2"></i>Pathway to Stanford
                                </a>
                            </div>
                        </div>
                        
                        <!-- Infrastructure Dropdown -->
                        <div class="relative group">
                            <button class="${['facilities', 'gallery', 'transport'].includes(activePage) ? 'text-[#B0CB1F] font-bold' : 'text-gray-700 hover:text-[#B0CB1F]'} font-medium flex items-center">
                                Campus <i class="fas fa-chevron-down ml-1 text-xs"></i>
                            </button>
                            <div class="absolute hidden group-hover:block bg-white shadow-xl rounded-lg py-2 w-48 mt-0 z-50">
                                <a href="/facilities" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Facilities</a>
                                <a href="/gallery" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Gallery</a>
                                <a href="/transport" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Transport</a>
                            </div>
                        </div>
                        
                        <!-- Beyond Academics Dropdown -->
                        <div class="relative group">
                            <button class="${['sports-clubs', 'innovation', 'events', 'success-stories'].includes(activePage) ? 'text-[#B0CB1F] font-bold' : 'text-gray-700 hover:text-[#B0CB1F]'} font-medium flex items-center">
                                Student Life <i class="fas fa-chevron-down ml-1 text-xs"></i>
                            </button>
                            <div class="absolute hidden group-hover:block bg-white shadow-xl rounded-lg py-2 w-56 mt-0 z-50">
                                <a href="/sports-clubs" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Sports & Clubs</a>
                                <a href="/innovation" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Innovation Hub</a>
                                <a href="/events" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Events & Celebrations</a>
                                <a href="/success-stories" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Success Stories</a>
                            </div>
                        </div>
                        
                        <!-- Meet Us Dropdown -->
                        <div class="relative group">
                            <button class="${['about', 'contact', 'mandatory-disclosure'].includes(activePage) ? 'text-[#B0CB1F] font-bold' : 'text-gray-700 hover:text-[#B0CB1F]'} font-medium flex items-center">
                                Connect <i class="fas fa-chevron-down ml-1 text-xs"></i>
                            </button>
                            <div class="absolute hidden group-hover:block bg-white shadow-xl rounded-lg py-2 w-56 mt-0 z-50">
                                <a href="/about" class="block px-4 py-2 hover:bg-green-50 text-gray-700">About Us</a>
                                <a href="/contact" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Contact Us</a>
                                <a href="/mandatory-disclosure" class="block px-4 py-2 hover:bg-green-50 text-gray-700">Mandatory Disclosure</a>
                            </div>
                        </div>
                        
                        <a href="/admissions" class="bg-[#B0CB1F] hover:bg-green-600 text-white px-6 py-3 rounded-lg font-bold transition">
                            Apply Now <i class="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                    
                    <button id="mobile-menu-btn" class="md:hidden text-gray-700">
                        <i class="fas fa-bars text-2xl"></i>
                    </button>
                </div>
            </div>
            
            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden bg-white border-t">
                <div class="px-4 py-4 space-y-3">
                    <a href="/" class="block text-gray-700 hover:text-[#B0CB1F] font-medium py-2">Home</a>
                    
                    <!-- Academics -->
                    <div>
                        <button class="w-full text-left text-gray-700 hover:text-[#B0CB1F] font-medium py-2 flex justify-between items-center" onclick="document.getElementById('mobile-academics').classList.toggle('hidden')">
                            Programmes <i class="fas fa-chevron-down"></i>
                        </button>
                        <div id="mobile-academics" class="hidden pl-4 space-y-2 mt-2">
                            <a href="/programmes/ug.html" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Undergraduate (UG)</a>
                            <a href="/programmes/pg.html" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Postgraduate (PG)</a>
                            <a href="/programmes/research.html" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Research (M.Phil/Ph.D)</a>
                            <div class="border-t my-2"></div>
                            <a href="/stanford-pathway" class="block text-gray-600 hover:text-[#B0CB1F] py-1 font-semibold">
                                <i class="fas fa-university text-[#B0CB1F] mr-2"></i>Pathway to Stanford
                            </a>
                        </div>
                    </div>
                    
                    <!-- Infrastructure -->
                    <div>
                        <button class="w-full text-left text-gray-700 hover:text-[#B0CB1F] font-medium py-2 flex justify-between items-center" onclick="document.getElementById('mobile-infrastructure').classList.toggle('hidden')">
                            Campus <i class="fas fa-chevron-down"></i>
                        </button>
                        <div id="mobile-infrastructure" class="hidden pl-4 space-y-2 mt-2">
                            <a href="/facilities" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Facilities</a>
                            <a href="/gallery" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Gallery</a>
                            <a href="/transport" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Transport</a>
                        </div>
                    </div>
                    
                    <!-- Beyond Academics -->
                    <div>
                        <button class="w-full text-left text-gray-700 hover:text-[#B0CB1F] font-medium py-2 flex justify-between items-center" onclick="document.getElementById('mobile-beyond').classList.toggle('hidden')">
                            Student Life <i class="fas fa-chevron-down"></i>
                        </button>
                        <div id="mobile-beyond" class="hidden pl-4 space-y-2 mt-2">
                            <a href="/sports-clubs" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Sports & Clubs</a>
                            <a href="/innovation" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Innovation Hub</a>
                            <a href="/events" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Events & Celebrations</a>
                            <a href="/success-stories" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Success Stories</a>
                        </div>
                    </div>
                    
                    <!-- Meet Us -->
                    <div>
                        <button class="w-full text-left text-gray-700 hover:text-[#B0CB1F] font-medium py-2 flex justify-between items-center" onclick="document.getElementById('mobile-meetus').classList.toggle('hidden')">
                            Connect <i class="fas fa-chevron-down"></i>
                        </button>
                        <div id="mobile-meetus" class="hidden pl-4 space-y-2 mt-2">
                            <a href="/about" class="block text-gray-600 hover:text-[#B0CB1F] py-1">About Us</a>
                            <a href="/contact" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Contact Us</a>
                            <a href="/mandatory-disclosure" class="block text-gray-600 hover:text-[#B0CB1F] py-1">Mandatory Disclosure</a>
                        </div>
                    </div>
                    
                    <a href="/admissions" class="block bg-[#B0CB1F] text-white text-center px-6 py-3 rounded-lg font-bold">
                        Apply Now <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
            </div>
        </nav>

        <!-- Content -->
        ${content}

        <!-- Footer -->
        <footer class="bg-gray-900 text-gray-300 py-12">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid md:grid-cols-4 gap-8 mb-8">
                    <div>
                        <div class="flex items-center space-x-3 mb-4">
                            <img src="/static/images/Logo.png" alt="Dr. SNS Rajalakshmi College Logo" class="h-12 w-auto bg-white rounded p-1">
                            <div>
                                <h3 class="text-white font-bold leading-tight">Dr. SNS Rajalakshmi College of Arts and Science</h3>
                            </div>
                        </div>
                        <p class="text-sm leading-relaxed">
                            Accredited by NAAC<br>
                            Established: 1999<br>
                            Coimbatore, Tamil Nadu
                        </p>
                    </div>
                    
                    <div>
                        <h4 class="text-white font-bold mb-4">Quick Links</h4>
                        <ul class="space-y-2 text-sm">
                            <li><a href="/" class="hover:text-white transition">Home</a></li>
                            <li><a href="/about" class="hover:text-white transition">About Us</a></li>
                            <li><a href="/facilities" class="hover:text-white transition">Facilities</a></li>
                            <li><a href="/gallery" class="hover:text-white transition">Gallery</a></li>
                            <li><a href="/sports-clubs" class="hover:text-white transition">Sports & Clubs</a></li>
                            <li><a href="/events" class="hover:text-white transition">Events & Celebrations</a></li>
                            <li><a href="/success-stories" class="hover:text-white transition">Success Stories</a></li>
                            <li><a href="/transport" class="hover:text-white transition">Transport</a></li>
                            <li><a href="/innovation" class="hover:text-white transition">Innovation Hub</a></li>
                            <li><a href="/brochure" class="hover:text-white transition">Download Brochure</a></li>
                            <li><a href="/admissions" class="hover:text-white transition">Admissions</a></li>
                            <li><a href="/contact" class="hover:text-white transition">Contact</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="text-white font-bold mb-4">Programmes</h4>
                        <ul class="space-y-2 text-sm">
                            <li><a href="/programmes/ug.html" class="hover:text-white transition">Undergraduate (UG)</a></li>
                            <li><a href="/programmes/pg.html" class="hover:text-white transition">Postgraduate (PG)</a></li>
                            <li><a href="/programmes/research.html" class="hover:text-white transition">Research</a></li>
                            <li><a href="/stanford-pathway" class="hover:text-white transition">Pathway to Stanford</a></li>
                            <li><a href="/mandatory-disclosure" class="hover:text-white transition">Institutional Disclosure</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 class="text-white font-bold mb-4">Connect</h4>
                        <ul class="space-y-2 text-sm mb-4">
                            <li><i class="fas fa-map-marker-alt mr-2 text-[#B0CB1F]"></i>538, Thudiyalur - Saravanampatti Road,<br />Vellakinar Post,<br />Coimbatore - 641029.</li>
                            <li><a href="tel:+919629937861" class="hover:text-white transition"><i class="fas fa-phone mr-2 text-[#B0CB1F]"></i>Admission: +91 96299 37861</a></li>
                            <li><a href="tel:+917530093730" class="hover:text-white transition"><i class="fas fa-phone mr-2 text-[#B0CB1F]"></i>Landline: +91 75300 93730</a></li>
                            <li><a href="mailto:office@snsrcas.ac.in" class="hover:text-white transition"><i class="fas fa-envelope mr-2 text-[#B0CB1F]"></i>office@snsrcas.ac.in</a></li>
                            <li><a href="mailto:job@snsgroups.com" class="hover:text-white transition"><i class="fas fa-briefcase mr-2 text-[#B0CB1F]"></i>Career: job@snsgroups.com</a></li>
                        </ul>
                        <div class="flex space-x-3">
                            <a href="https://www.facebook.com/snsinstitutions" target="_blank" class="w-10 h-10 bg-gray-800 hover:bg-[#B0CB1F] rounded-lg flex items-center justify-center transition">
                                <i class="fab fa-facebook-f"></i>
                            </a>
                            <a href="https://www.instagram.com/snsinstitutions" target="_blank" class="w-10 h-10 bg-gray-800 hover:bg-[#B0CB1F] rounded-lg flex items-center justify-center transition">
                                <i class="fab fa-instagram"></i>
                            </a>
                            <a href="https://www.youtube.com/@snsinstitutions" target="_blank" class="w-10 h-10 bg-gray-800 hover:bg-[#B0CB1F] rounded-lg flex items-center justify-center transition">
                                <i class="fab fa-youtube"></i>
                            </a>
                            <a href="https://www.linkedin.com/school/snsinstitutions/" target="_blank" class="w-10 h-10 bg-gray-800 hover:bg-[#B0CB1F] rounded-lg flex items-center justify-center transition">
                                <i class="fab fa-linkedin-in"></i>
                            </a>
                        </div>
                    </div>
                </div>
                
                <div class="border-t border-gray-800 pt-8 text-center text-sm">
                    <p>&copy; 2026 Dr. SNS Rajalakshmi College of Arts and Science. All rights reserved.</p>
                    <p class="mt-2 text-[#B0CB1F] font-semibold">Redesigning Common Minds | We are Design Thinkers</p>
                    <p class="mt-1 text-xs">SNS Core Value: Sincerity, Nobility, Service</p>
                    <p class="mt-3 text-[#B0CB1F] font-bold"><i class="fas fa-headset mr-2"></i>Helpline: 95644 23456</p>
                </div>
            </div>
        </footer>

        <!-- JavaScript -->
        <script src="https://cdn.jsdelivr.net/npm/axios@1.6.0/dist/axios.min.js"></script>
        <script>
            // Mobile menu toggle
            const mobileMenuBtn = document.getElementById('mobile-menu-btn');
            const mobileMenu = document.getElementById('mobile-menu');
            
            if (mobileMenuBtn && mobileMenu) {
                mobileMenuBtn.addEventListener('click', function() {
                    mobileMenu.classList.toggle('hidden');
                });
            }
            
            // Close mobile menu when clicking a link
            document.querySelectorAll('#mobile-menu a').forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });
        </script>
        <!-- Instagram Floating Icon -->
        <a href="https://www.instagram.com/snsinstitutions" class="instagram-float" target="_blank" rel="noopener noreferrer"
            title="Follow us on Instagram">
            <i class="fab fa-instagram"></i>
        </a>
        <!-- WhatsApp Floating Icon -->
        <a href="https://wa.me/919629937861" class="whatsapp-float" target="_blank" rel="noopener noreferrer"
            title="Chat with us on WhatsApp">
            <i class="fab fa-whatsapp"></i>
        </a>
    </body>
    </html>
  `;
};

// Export PageHeader for use in other components
export { PageHeader };
