
import { PageHeader } from '../components/page-header'

export const UGPage = () => {
    return `
    ${PageHeader(
        'Undergraduate Programmes',
        'Discover a world of opportunities with our undergraduate courses designed to groom industry-ready professionals.',
        '/static/images/ug-programs.png',
        'Programmes / UG'
    )}

    <!-- Programs Grid -->
    <section class="py-24 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold text-gray-900 mb-6">Our UG Departments</h2>
                <p class="text-xl text-gray-600 max-w-2xl mx-auto">Innovative curriculum with Design Thinking at the core.</p>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                <!-- Commerce -->
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:-translate-y-1 transition duration-300">
                    <div class="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-calculator text-3xl text-green-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Commerce</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed text-sm">
                        B.Com (General, Computer Applications, Professional Accounting, Finance, Banking & Insurance).
                    </p>
                    <ul class="space-y-3 text-sm text-gray-500">
                        <li class="flex items-center"><i class="fas fa-check text-[#B0CB1F] mr-2"></i>Tally & GST Certification</li>
                        <li class="flex items-center"><i class="fas fa-check text-[#B0CB1F] mr-2"></i>CA/CS Foundation Coaching</li>
                        <li class="flex items-center"><i class="fas fa-check text-[#B0CB1F] mr-2"></i>Industry Internship</li>
                    </ul>
                </div>

                <!-- Management -->
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:-translate-y-1 transition duration-300">
                    <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-briefcase text-3xl text-blue-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Management</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed text-sm">
                        BBA (Computer Applications, Logistics, Digital Marketing).
                    </p>
                    <ul class="space-y-3 text-sm text-gray-500">
                        <li class="flex items-center"><i class="fas fa-check text-blue-500 mr-2"></i>Entrepreneurship Cells</li>
                        <li class="flex items-center"><i class="fas fa-check text-blue-500 mr-2"></i>Leadership Workshops</li>
                        <li class="flex items-center"><i class="fas fa-check text-blue-500 mr-2"></i>Strategic Management</li>
                    </ul>
                </div>

                <!-- Science & CS -->
                <div class="bg-white rounded-2xl p-8 shadow-lg hover:-translate-y-1 transition duration-300">
                    <div class="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-code text-3xl text-purple-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Computer Science</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed text-sm">
                        B.Sc Computer Science, BCA, B.Sc Information Technology.
                    </p>
                    <ul class="space-y-3 text-sm text-gray-500">
                        <li class="flex items-center"><i class="fas fa-check text-purple-500 mr-2"></i>Cloud & Cyber Security</li>
                        <li class="flex items-center"><i class="fas fa-check text-purple-500 mr-2"></i>AI & Data Science Labs</li>
                        <li class="flex items-center"><i class="fas fa-check text-purple-500 mr-2"></i>Full Stack Development</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Learning Methodology -->
    <section class="py-24 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-16">
                <!-- Design Thinking -->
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

                <!-- Career Ready -->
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
                <a href="/admissions" class="bg-white text-green-900 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition shadow-lg shrink-0">
                    Apply Now
                </a>
                <a href="/contact" class="bg-green-800 border border-green-700 hover:bg-green-700 px-10 py-4 rounded-full font-bold text-lg transition shrink-0">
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

    <!-- Programs Grid -->
    <section class="py-24 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-bold text-gray-900 mb-6">Specialized PG Degrees</h2>
                <p class="text-xl text-gray-600 max-w-2xl mx-auto">Elevate your career with research-oriented PG programs.</p>
            </div>
            
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <!-- Management & Analytics -->
                <div class="bg-white rounded-2xl p-10 shadow-lg hover:-translate-y-1 transition duration-300">
                    <div class="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-chart-line text-3xl text-blue-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">Management & Financial Studies</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed">
                        M.Com (International Business, Finance), MBA (Affiliated pathways). Focus on case studies and industry consulting.
                    </p>
                    <ul class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-500">
                        <li class="flex items-center"><i class="fas fa-check text-blue-500 mr-2"></i>Global Case Studies</li>
                        <li class="flex items-center"><i class="fas fa-check text-blue-500 mr-2"></i>Executive Seminars</li>
                        <li class="flex items-center"><i class="fas fa-check text-blue-500 mr-2"></i>Consultancy Projects</li>
                        <li class="flex items-center"><i class="fas fa-check text-blue-500 mr-2"></i>Advanced Analytics</li>
                    </ul>
                </div>

                <!-- Computer Science & AI -->
                <div class="bg-white rounded-2xl p-10 shadow-lg hover:-translate-y-1 transition duration-300">
                    <div class="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                        <i class="fas fa-rocket text-3xl text-purple-600"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-4">CS, IT & Mathematics</h3>
                    <p class="text-gray-600 mb-6 leading-relaxed">
                        M.Sc Computer Science, M.Sc Information Technology, M.Sc Data Science.
                    </p>
                    <ul class="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-gray-500">
                        <li class="flex items-center"><i class="fas fa-check text-purple-500 mr-2"></i>Machine Learning Labs</li>
                        <li class="flex items-center"><i class="fas fa-check text-purple-500 mr-2"></i>Publication Support</li>
                        <li class="flex items-center"><i class="fas fa-check text-purple-500 mr-2"></i>Industry Certification</li>
                        <li class="flex items-center"><i class="fas fa-check text-purple-500 mr-2"></i>Advanced Cryptography</li>
                    </ul>
                </div>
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
                <a href="/admissions" class="bg-white text-blue-900 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition shadow-lg shrink-0">
                    Apply for PG
                </a>
                <a href="/contact" class="bg-blue-800 border border-blue-700 hover:bg-blue-700 px-10 py-4 rounded-full font-bold text-lg transition shrink-0">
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

    <!-- CTA Section -->
    <section class="py-24 bg-green-900 text-white relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 class="text-4xl font-bold mb-6">Drive Impact Through Research</h2>
            <p class="text-xl mb-10 text-green-100 font-light">
                Join our vibrant research community and work on transformative projects.
            </p>
             <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/contact" class="bg-white text-green-900 hover:bg-gray-100 px-10 py-4 rounded-full font-bold text-lg transition shadow-lg shrink-0">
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
