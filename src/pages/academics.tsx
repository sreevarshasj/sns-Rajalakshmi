
import { PageHeader } from '../components/page-header'
import coursesData from '../data/courses.json'

export const UGPage = () => {
    const groups = [
        {
            name: "Management & Commerce",
            icon: "fas fa-chart-line",
            color: "bg-[#B0CB1F]",
            courses: (coursesData.ug as any[]).filter(c => c.group === "Management & Commerce")
        },
        {
            name: "Computing & IT",
            icon: "fas fa-microchip",
            color: "bg-[#B0CB1F]",
            courses: (coursesData.ug as any[]).filter(c => c.group === "Computing & IT")
        },
        {
            name: "Emerging Technologies",
            icon: "fas fa-rocket",
            color: "bg-[#B0CB1F]",
            courses: (coursesData.ug as any[]).filter(c => c.group === "Emerging Technologies")
        },
        {
            name: "Applied Sciences",
            icon: "fas fa-palette",
            color: "bg-[#B0CB1F]",
            courses: (coursesData.ug as any[]).filter(c => c.group === "Applied Sciences")
        }
    ];

    return `
    ${PageHeader(
        'Undergraduate Programmes',
        'Discover a world of opportunities with our undergraduate courses designed to groom industry-ready professionals.',
        '/static/images/ug-programs.png',
        'Programmes / UG'
    )}

    <!-- Grouped Programs Layout -->
    <section class="py-24 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <span class="text-[#B0CB1F] font-bold tracking-wider uppercase text-sm mb-2 block">Departments</span>
                <h2 class="text-4xl font-extrabold text-gray-900 mb-6">Our UG Departments</h2>
                <p class="text-xl text-gray-600 max-w-2xl mx-auto">Innovative curriculum with Design Thinking at the core of all streams.</p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-10">
                ${groups.map(group => `
                    <div class="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 flex flex-col h-full hover:shadow-2xl transition-all duration-500">
                        <!-- Group Header -->
                        <div class="flex items-center gap-6 mb-10">
                            <div class="w-16 h-16 ${group.color} text-white rounded-2xl flex items-center justify-center shadow-lg shadow-green-200">
                                <i class="${group.icon} text-3xl"></i>
                            </div>
                            <h3 class="text-3xl font-bold text-gray-900">${group.name}</h3>
                        </div>
                        
                        <!-- Course List -->
                        <div class="space-y-4 flex-grow">
                            ${group.courses.map(course => `
                                <a href="/programmes/ug/${course.slug}" class="flex items-center group/item hover:bg-gray-50 p-3 rounded-xl transition-all duration-300">
                                    <div class="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mr-4 group-hover/item:bg-[#B0CB1F] transition-colors">
                                        <i class="fas fa-check text-[#B0CB1F] group-hover/item:text-white text-[10px]"></i>
                                    </div>
                                    <span class="text-gray-700 font-medium group-hover/item:text-gray-900 transition-colors">${course.title}</span>
                                </a>
                            `).join('')}
                        </div>
                        
                        ${group.name === "Applied Sciences" ? `
                            <div class="mt-8 pt-6 border-t border-gray-100 italic text-gray-400 text-xs">
                                * Subject to approval
                            </div>
                        ` : ''}
                    </div>
                `).join('')}
            </div>
        </div>
    </section>

    <!-- Learning Methodology (same as before) -->
    <section class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-16">
                <div class="bg-green-50 rounded-3xl p-10">
                    <div class="flex items-center mb-6">
                        <div class="w-14 h-14 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                            <i class="fas fa-lightbulb text-2xl text-green-600"></i>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-900">Design Thinking</h3>
                    </div>
                    <p class="text-gray-700 leading-relaxed mb-8">
                        We are India's first college to implement a 5-pillar Design Thinking curriculum across all UG programs. This empowers students to solve real-world industry problems through empathy and innovation.
                    </p>
                    <ul class="space-y-4">
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-green-600 mt-1 mr-3"></i>
                            <span class="text-gray-700">Practical project-based learning</span>
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-green-600 mt-1 mr-3"></i>
                            <span class="text-gray-700">Industry-aligned skill modules</span>
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-green-600 mt-1 mr-3"></i>
                            <span class="text-gray-700">Collaboration with SNS iHub</span>
                        </li>
                    </ul>
                </div>

                <div class="bg-blue-50 rounded-3xl p-10">
                    <div class="flex items-center mb-6">
                        <div class="w-14 h-14 bg-white rounded-xl flex items-center justify-center mr-4 shadow-sm">
                            <i class="fas fa-user-graduate text-2xl text-blue-600"></i>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-900">Career Readiness</h3>
                    </div>
                    <p class="text-gray-700 leading-relaxed mb-8">
                        Our Placement Cell ensures that every UG student is equipped with the soft skills, technical expertise, and confidence to bag their dream job at top MNCs.
                    </p>
                    <ul class="space-y-4">
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                            <span class="text-gray-700">100% Placement Assistance</span>
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                            <span class="text-gray-700">Aptitude & Soft Skills Training</span>
                        </li>
                        <li class="flex items-start">
                            <i class="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                            <span class="text-gray-700">MOU with 500+ Top Recruiters</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA -->
    <section class="py-24 bg-green-900 text-white relative overflow-hidden">
         <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 class="text-4xl font-bold mb-6">Embark on Your Journey to Excellence</h2>
            <p class="text-xl mb-10 text-green-100 font-light">
                Admissions are open for the 2026-27 UG programs at Dr. SNS Rajalakshmi CAS.
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/enquiry" class="bg-white text-green-900 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition shadow-lg shrink-0">
                    Apply Now
                </a>
                <a href="/enquiry" class="bg-green-800 border border-green-700 hover:bg-green-700 px-10 py-4 rounded-full font-bold text-lg transition shrink-0">
                    Enquire More
                </a>
            </div>
        </div>
    </section>
  `;
};

export const PGPage = () => {
    return `
    ${PageHeader(
        'Postgraduate Programmes',
        'Advanced professional development and specialized expertise for career growth.',
        '/static/images/pg-programs.png',
        'Programmes / PG'
    )}

    <!-- Programs Grid (generated from data) -->
    <section class="py-24 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold text-gray-900 mb-6">Specialized PG Degrees</h2>
                <p class="text-xl text-gray-600 max-w-2xl mx-auto">Elevate your career with research-oriented PG programs.</p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                ${coursesData.pg.map((course: any) => `
                    <a href="/programmes/pg/${course.slug}" class="bg-white rounded-2xl p-10 shadow-lg hover:shadow-2xl card-hover hover:-translate-y-2 transition duration-300 border border-gray-100 flex flex-col">
                        <div class="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                            <i class="fas fa-book-open text-3xl text-purple-600"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4 flex-grow">${course.title}</h3>
                        <p class="text-gray-600 mb-6 leading-relaxed text-gray-700">${course.tagline}</p>
                        <div class="flex items-center text-[#B0CB1F] font-semibold text-sm hover:text-green-600 transition mt-auto pt-4 border-t border-gray-100">
                            <span>Explore Programme</span>
                            <i class="fas fa-arrow-right ml-2"></i>
                        </div>
                    </a>
                `).join('')}
            </div>
        </div>
    </section>

    <!-- Research Focus -->
    <section class="py-24 bg-white border-t border-gray-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 class="text-4xl font-bold text-gray-900 mb-6">Advanced Research Culture</h2>
                    <p class="text-lg text-gray-600 leading-relaxed mb-6">
                        Our PG programs are designed with a heavy emphasis on research methodology and practical innovation. Students are encouraged to publish papers in Scopus-indexed journals and participate in international conferences.
                    </p>
                    <div class="space-y-4">
                        <div class="flex items-center p-4 bg-gray-50 rounded-xl">
                            <i class="fas fa-microscope text-[#B0CB1F] text-2xl mr-4"></i>
                            <span class="font-semibold text-gray-800">State-of-the-art Research Labs</span>
                        </div>
                        <div class="flex items-center p-4 bg-gray-50 rounded-xl">
                            <i class="fas fa-file-invoice text-[#B0CB1F] text-2xl mr-4"></i>
                            <span class="font-semibold text-gray-800">Assistance in Patent Filing</span>
                        </div>
                    </div>
                </div>
                <div class="relative">
                    <img src="/static/images/pg-research.png" alt="PG Research" class="rounded-2xl shadow-2xl w-full object-cover h-[400px]">
                </div>
            </div>
        </div>
    </section>
    
    <!-- CTA -->
    <section class="py-24 bg-blue-900 text-white relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 class="text-4xl font-bold mb-6">Accelerate Your Career Today</h2>
            <p class="text-xl mb-10 text-blue-100 font-light">
                Enhance your profile with specialized postgraduate degrees.
            </p>
             <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/enquiry" class="bg-white text-blue-900 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition shadow-lg shrink-0">
                    Apply for PG
                </a>
                <a href="/enquiry" class="bg-blue-800 border border-blue-700 hover:bg-blue-700 px-10 py-4 rounded-full font-bold text-lg transition shrink-0">
                    Contact Faculty
                </a>
            </div>
        </div>
    </section>
  `;
}

export const ResearchPage = () => {
    return `
    ${PageHeader(
        'Research Programmes',
        'Pushing the boundaries of knowledge through M.Phil and Ph.D. initiatives.',
        '/static/images/research.png',
        'Programmes / Research'
    )}

    <!-- Program Overview -->
    <section class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-16 items-center">
                <div>
                     <span class="text-green-600 font-bold tracking-wider uppercase text-sm mb-2 block">Innovation Pillar</span>
                    <h2 class="text-4xl font-bold text-gray-900 mb-6">Future-Ready Research</h2>
                    <p class="text-lg text-gray-600 leading-relaxed mb-6">
                        Dr. SNS Rajalakshmi College of Arts and Science is a recognized research center for several disciplines. We offer full-time and part-time M.Phil and Ph.D. programs under Bharathiar University affiliation.
                    </p>
                    <p class="text-lg text-gray-600 leading-relaxed">
                        Our research scholars work under the mentorship of eminent faculty members on projects that address social, industrial, and environmental challenges, leveraging our unique Design Thinking approach.
                    </p>
                </div>
                <div class="bg-green-50 rounded-3xl p-10">
                    <h3 class="text-2xl font-bold text-gray-900 mb-6">Research Departments</h3>
                    <ul class="space-y-4">
                        <li class="flex items-start">
                             <div class="w-6 h-6 rounded-full bg-green-200 flex items-center justify-center mr-3 mt-0.5"><i class="fas fa-check text-green-700 text-xs"></i></div>
                            <span class="text-gray-700 text-lg">Commerce & Management</span>
                        </li>
                        <li class="flex items-start">
                             <div class="w-6 h-6 rounded-full bg-green-200 flex items-center justify-center mr-3 mt-0.5"><i class="fas fa-check text-green-700 text-xs"></i></div>
                            <span class="text-gray-700 text-lg">Computer Science</span>
                        </li>
                        <li class="flex items-start">
                             <div class="w-6 h-6 rounded-full bg-green-200 flex items-center justify-center mr-3 mt-0.5"><i class="fas fa-check text-green-700 text-xs"></i></div>
                            <span class="text-gray-700 text-lg">Mathematics</span>
                        </li>
                        <li class="flex items-start">
                             <div class="w-6 h-6 rounded-full bg-green-200 flex items-center justify-center mr-3 mt-0.5"><i class="fas fa-check text-green-700 text-xs"></i></div>
                            <span class="text-gray-700 text-lg">Social Work & Humanities</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Research Metrics -->
    <section class="py-24 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div class="text-center">
                    <div class="text-5xl font-extrabold text-[#B0CB1F] mb-2">50+</div>
                    <div class="text-gray-600 font-bold uppercase text-xs tracking-widest">Research Supervisors</div>
                </div>
                <div class="text-center">
                    <div class="text-5xl font-extrabold text-[#B0CB1F] mb-2">500+</div>
                    <div class="text-gray-600 font-bold uppercase text-xs tracking-widest">Scopus Papers</div>
                </div>
                <div class="text-center">
                    <div class="text-5xl font-extrabold text-[#B0CB1F] mb-2">15+</div>
                    <div class="text-gray-600 font-bold uppercase text-xs tracking-widest">Patents Filed</div>
                </div>
                <div class="text-center">
                    <div class="text-5xl font-extrabold text-[#B0CB1F] mb-2">10+</div>
                    <div class="text-gray-600 font-bold uppercase text-xs tracking-widest">Ongoing Grants</div>
                </div>
            </div>
        </div>
    </section>

    <!-- M.Phil Courses -->
    <section class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <span class="text-[#B0CB1F] font-bold tracking-wider uppercase text-sm mb-2 block">Scholarly Pursuits</span>
                <h2 class="text-4xl font-bold text-gray-900 mb-6">M.Phil Programmes</h2>
                <p class="text-xl text-gray-600 max-w-2xl mx-auto">Short research-focused courses with academic depth designed for scholars pursuing specialized research.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${coursesData.mphil.map((course: any) => `
                    <a href="/programmes/mphil/${course.slug}" class="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl card-hover hover:-translate-y-2 transition-all duration-500 border border-gray-100 flex flex-col h-full group">
                        <!-- Course Image -->
                        <div class="h-56 overflow-hidden relative">
                            <img src="${course.image}" alt="${course.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div class="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        
                        <!-- Course Content -->
                        <div class="p-8 flex flex-col flex-grow">
                            <h3 class="text-2xl font-bold text-gray-900 mb-4 group-hover:text-[#B0CB1F] transition-colors">${course.title}</h3>
                            
                            <!-- Description (2-3 lines as requested) -->
                            <p class="text-gray-600 leading-relaxed mb-6 text-sm flex-grow line-clamp-3">
                                ${course.description}
                            </p>
                            
                            <!-- Info Tags -->
                            <div class="flex flex-wrap gap-2 mb-6">
                                <span class="text-[10px] bg-green-50 text-green-700 px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-green-100">
                                    <i class="fas fa-clock mr-1"></i>${course.duration}
                                </span>
                                <span class="text-[10px] bg-blue-50 text-blue-700 px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-blue-100">
                                    <i class="fas fa-graduation-cap mr-1"></i>Research
                                </span>
                            </div>
                            
                            <!-- CTA -->
                            <div class="flex items-center text-[#B0CB1F] font-bold text-sm hover:gap-3 transition-all pt-6 border-t border-gray-100">
                                <span>View Course Details</span>
                                <i class="fas fa-arrow-right ml-2 transition-transform group-hover:translate-x-1"></i>
                            </div>
                        </div>
                    </a>
                `).join('')}
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="py-24 bg-green-900 text-white relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 class="text-4xl font-bold mb-6">Drive Impact Through Research</h2>
            <p class="text-xl mb-10 text-green-100 font-light">
                Join our vibrant research community and work on transformative projects.
            </p>
             <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/enquiry" class="bg-white text-green-900 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition shadow-lg shrink-0">
                    Contact Research Cell
                </a>
                <a href="/mandatory-disclosure" class="bg-green-800 border border-green-700 hover:bg-green-700 px-10 py-4 rounded-full font-bold text-lg transition shrink-0">
                    Scholars List
                </a>
            </div>
        </div>
    </section>
  `;
}
