import { AlumniSuccessStories } from '../components/testimonials'

export const HomePage = () => {
    return `
    <!-- Hero Section with College Content -->
    <section class="relative text-white py-24 lg:py-32 overflow-hidden">
        <!-- Background Image with Overlay -->
        <div class="absolute inset-0 z-0">
            <img src="/static/images/hero.png" alt="Dr. SNS Rajalakshmi College Campus" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
        </div>
        
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <div class="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-4 py-2 mb-6">
                        <i class="fas fa-medal text-[#B0CB1F] mr-2"></i>
                        <span class="text-sm font-semibold tracking-wide uppercase">Autonomous Institution | Re-accredited by NAAC with 'A' Grade</span>
                    </div>
                    
                    <h1 class="text-3xl lg:text-5xl font-extrabold mb-6 leading-tight font-display">
                        Empowering <br/>
                        <span class="text-[#B0CB1F]">Excellence</span>
                    </h1>
                    
                    <div class="h-1 w-24 bg-[#B0CB1F] mb-8 rounded-full"></div>

                    <p class="text-xl lg:text-2xl mb-6 text-gray-100 leading-relaxed max-w-xl">
                        At <strong class="text-[#B0CB1F]">Dr. SNS Rajalakshmi College of Arts and Science</strong>, we nurture industry-ready professionals through innovative <strong class="text-white">Design Thinking</strong> methodologies.
                    </p>

                    <p class="text-sm lg:text-base mb-8 text-gray-200 leading-relaxed max-w-xl">
                        Join Dr. SNS Rajalakshmi College of Arts and Science to build a professional career powered by India's first Design Thinking incubation center and global industry collaborations.
                    </p>
                    
                    <div class="flex flex-col sm:flex-row gap-4 mb-10">
                        <a href="/admissions" class="bg-[#B0CB1F] hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-green-500/30 transition transform hover:-translate-y-1 flex items-center justify-center">
                            Apply for 2026-27
                            <i class="fas fa-arrow-right ml-2 text-sm"></i>
                        </a>
                        <a href="/about" class="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center">
                            <i class="fas fa-university mr-2 text-sm"></i>
                            Discovery SNS
                        </a>
                    </div>

                    <div class="flex flex-col sm:flex-row gap-4 text-xs text-gray-200">
                        <div class="inline-flex items-center">
                            <i class="fas fa-circle-check text-[#B0CB1F] mr-2"></i>
                            UG, PG & Research Programs
                        </div>
                        <div class="inline-flex items-center">
                            <i class="fas fa-shield-halved text-[#B0CB1F] mr-2"></i>
                            Innovative Curriculum
                        </div>
                        <div class="inline-flex items-center">
                            <i class="fas fa-user-graduate text-[#B0CB1F] mr-2"></i>
                            100% Placement Assistance
                        </div>
                    </div>
                </div>
                
                <div class="hidden lg:block relative">
                    <!-- Optional: Add a floated refined card or keep clean to show the background image -->
                    <!-- Keeping it clean to showcase the 'Real' image -->
                    <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl">
                        <div class="grid grid-cols-2 gap-4">
                            <div class="bg-white/10 border border-white/10 rounded-xl p-5 text-center transition-all duration-300 ease-out hover:scale-105 hover:bg-white/20 hover:shadow-xl hover:border-white/30 cursor-pointer">
                                <div class="text-4xl font-extrabold text-white transition-transform duration-300 hover:scale-110">25+</div>
                                <div class="text-xs text-gray-200 mt-1">Years of Excellence</div>
                            </div>
                            <div class="bg-white/10 border border-white/10 rounded-xl p-5 text-center transition-all duration-300 ease-out hover:scale-105 hover:bg-white/20 hover:shadow-xl hover:border-white/30 cursor-pointer">
                                <div class="text-4xl font-extrabold text-white transition-transform duration-300 hover:scale-110">45+</div>
                                <div class="text-xs text-gray-200 mt-1">Acclaimed Courses</div>
                            </div>
                            <div class="bg-white/10 border border-white/10 rounded-xl p-5 text-center transition-all duration-300 ease-out hover:scale-105 hover:bg-white/20 hover:shadow-xl hover:border-white/30 cursor-pointer">
                                <div class="text-4xl font-extrabold text-white transition-transform duration-300 hover:scale-110">150+</div>
                                <div class="text-xs text-gray-200 mt-1">Expert Faculty</div>
                            </div>
                            <div class="bg-white/10 border border-white/10 rounded-xl p-5 text-center transition-all duration-300 ease-out hover:scale-105 hover:bg-white/20 hover:shadow-xl hover:border-white/30 cursor-pointer">
                                <div class="text-4xl font-extrabold text-white transition-transform duration-300 hover:scale-110">100%</div>
                                <div class="text-xs text-gray-200 mt-1">Placement Goal</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Trust Bar -->
    <section class="py-10 bg-white border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8 items-center text-center divide-x divide-gray-100">
                <div class="p-4">
                    <div class="text-4xl font-bold text-gray-900 mb-2">1999</div>
                    <div class="text-sm text-gray-500 font-medium uppercase tracking-wide">Established</div>
                </div>
                <div class="p-4">
                    <div class="text-4xl font-bold text-gray-900 mb-2">5000+</div>
                    <div class="text-sm text-gray-500 font-medium uppercase tracking-wide">Graduates</div>
                </div>
                <div class="p-4">
                    <div class="text-4xl font-bold text-gray-900 mb-2">NAAC 'A'</div>
                    <div class="text-sm text-gray-500 font-medium uppercase tracking-wide">Accreditation</div>
                </div>
                <div class="p-4">
                    <div class="text-4xl font-bold text-gray-900 mb-2">SNS iHub</div>
                    <div class="text-sm text-gray-500 font-medium uppercase tracking-wide">Innovation Center</div>
                </div>
            </div>
        </div>
    </section>

    <!-- Why Dr. SNS Rajalakshmi CAS -->
    <section class="py-24 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl lg:text-5xl font-bold mb-6 text-[#B0CB1F]">Why Dr. SNS Rajalakshmi CAS?</h2>
                <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                    We redefine the educational landscape through Design Thinking, ensuring our graduates are not just degree holders, but innovative problem solvers.
                </p>
            </div>
            
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Card 1 -->
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group">
                    <div class="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                        <i class="fas fa-lightbulb text-3xl text-[#B0CB1F]"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Design Thinking Curriculum</h3>
                    <p class="text-gray-600 leading-relaxed">
                        The first college in India to implement a <strong>Design Thinking Framework</strong> across all programs. We foster empathy-based learning and innovative problem-solving.
                    </p>
                </div>
                
                <!-- Card 2 -->
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group">
                    <div class="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                        <i class="fas fa-users text-3xl text-blue-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">3P Culture Framework</h3>
                    <p class="text-gray-600 leading-relaxed">
                        <strong>Purpose, Process, People</strong>—our holistic approach ensures every child develops academically, socially, emotionally, and ethically.
                    </p>
                </div>
                
                <!-- Card 3 -->
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group">
                    <div class="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                        <i class="fas fa-hand-holding-heart text-3xl text-green-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">10:1 Personalized Care</h3>
                    <p class="text-gray-600 leading-relaxed">
                        Ultra-low student-teacher ratio ensures every child receives individual attention. 60% of our faculty have 10+ years of experience.
                    </p>
                </div>
                
                <!-- Card 4 -->
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group">
                    <div class="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                        <i class="fas fa-rocket text-3xl text-purple-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">SNS Innovation Hub</h3>
                    <p class="text-gray-600 leading-relaxed">
                        Access to SNS iHub—India's Y-Combinator equivalent. Students work with AI, IoT, Robotics, AR/VR labs preparing them for future careers.
                    </p>
                </div>
                
                <!-- Card 5 -->
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group">
                    <div class="w-16 h-16 bg-pink-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                        <i class="fas fa-building text-3xl text-pink-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">World-Class SPINE Center</h3>
                    <p class="text-gray-600 leading-relaxed">
                        5-level activity center with swimming pool, indoor cricket, gym, music studio, dance studio, theater, and more—everything under one roof.
                    </p>
                </div>
                
                <!-- Card 6 -->
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition duration-300 border border-gray-100 group">
                    <div class="w-16 h-16 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition">
                        <i class="fas fa-layer-group text-3xl text-indigo-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">5 Pillars Development</h3>
                    <p class="text-gray-600 leading-relaxed">
                        <strong>Learning, Upskilling, Innovation, Networking, Character Building</strong>—comprehensive development for future leaders.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Academic Programs Overview -->
    <section class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                 <span class="text-[#B0CB1F]">Academic Programmes</span>
                </h2>
                <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                    A diverse range of Undergraduate, Postgraduate, and Research programs designed for the modern world.
                </p>
            </div>
            
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <!-- Program 1 -->
                <a href="/programmes/ug.html" class="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
                    <div class="h-56 overflow-hidden relative">
                        <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition z-10"></div>
                        <img src="/static/images/pre-primary.png" alt="Undergraduate" class="w-full h-full object-cover transform group-hover:scale-110 transition duration-700">
                    </div>
                    <div class="p-6 bg-white relative z-20">
                        <h3 class="text-2xl font-bold text-gray-900 mb-1">Undergraduate</h3>
                        <p class="text-[#B0CB1F] font-semibold text-sm mb-3">Arts, Science & Commerce</p>
                        <p class="text-gray-600 text-sm line-clamp-3">
                            Comprehensive degree programs focusing on foundational knowledge and industry skills.
                        </p>
                        <div class="mt-4 text-[#B0CB1F] font-bold text-sm flex items-center">
                            View Courses <i class="fas fa-arrow-right ml-2 opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-2 group-hover:translate-x-0"></i>
                        </div>
                    </div>
                </a>
                
                <!-- Program 2 -->
                <a href="/programmes/pg.html" class="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
                    <div class="h-56 overflow-hidden relative">
                        <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition z-10"></div>
                        <img src="/static/images/primary.png" alt="Postgraduate" class="w-full h-full object-cover transform group-hover:scale-110 transition duration-700">
                    </div>
                    <div class="p-6 bg-white relative z-20">
                        <h3 class="text-2xl font-bold text-gray-900 mb-1">Postgraduate</h3>
                        <p class="text-blue-600 font-semibold text-sm mb-3">Advanced Studies</p>
                        <p class="text-gray-600 text-sm line-clamp-3">
                            Specialized Masters programs for deep expertise and professional growth.
                        </p>
                        <div class="mt-4 text-blue-600 font-bold text-sm flex items-center">
                             View Courses <i class="fas fa-arrow-right ml-2 opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-2 group-hover:translate-x-0"></i>
                        </div>
                    </div>
                </a>
                
                <!-- Program 3 -->
                <a href="/programmes/research.html" class="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
                    <div class="h-56 overflow-hidden relative">
                        <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition z-10"></div>
                        <img src="/static/images/middle.png" alt="Research" class="w-full h-full object-cover transform group-hover:scale-110 transition duration-700">
                    </div>
                    <div class="p-6 bg-white relative z-20">
                        <h3 class="text-2xl font-bold text-gray-900 mb-1">Research</h3>
                        <p class="text-purple-600 font-semibold text-sm mb-3">M.Phil & Ph.D</p>
                        <p class="text-gray-600 text-sm line-clamp-3">
                            Fostering a culture of inquiry and discovery through advanced research programs.
                        </p>
                        <div class="mt-4 text-purple-600 font-bold text-sm flex items-center">
                             Learn More <i class="fas fa-arrow-right ml-2 opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-2 group-hover:translate-x-0"></i>
                        </div>
                    </div>
                </a>
                
                <!-- Program 4 -->
                <a href="/stanford-pathway" class="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-500">
                    <div class="h-56 overflow-hidden relative">
                        <div class="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition z-10"></div>
                        <img src="/static/images/secondary.png" alt="Stanford Pathway" class="w-full h-full object-cover transform group-hover:scale-110 transition duration-700">
                    </div>
                    <div class="p-6 bg-white relative z-20">
                        <h3 class="text-2xl font-bold text-gray-900 mb-1">Stanford Pathway</h3>
                        <p class="text-green-600 font-semibold text-sm mb-3">Global Education</p>
                        <p class="text-gray-600 text-sm line-clamp-3">
                            Exclusive partnership providing a pathway to Stanford University for elite students.
                        </p>
                        <div class="mt-4 text-green-600 font-bold text-sm flex items-center">
                             Learn More <i class="fas fa-arrow-right ml-2 opacity-0 group-hover:opacity-100 transition-opacity transform -translate-x-2 group-hover:translate-x-0"></i>
                        </div>
                    </div>
                </a>
            </div>
        </div>
    </section>

    ${AlumniSuccessStories()}

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-green-600 to-green-800 text-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-4xl lg:text-5xl font-bold mb-4">
                Step into a World of Innovation
            </h2>
            <p class="text-xl opacity-90 mb-8">
                Admissions are open for the 2026-27 Academic Year. Secure your future with us.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/admissions" class="bg-white text-green-700 hover:bg-gray-100 px-8 py-4 rounded-xl font-bold text-lg transition shadow-xl">
                    <i class="fas fa-pen-to-square mr-2"></i>
                    Apply for Admission
                </a>
                <a href="/contact" class="bg-white/20 backdrop-blur-lg hover:bg-white/30 text-white px-8 py-4 rounded-xl font-bold text-lg transition">
                    <i class="fas fa-phone mr-2"></i>
                    Schedule a Campus Visit
                </a>
            </div>
        </div>
    </section>
  `;
};
