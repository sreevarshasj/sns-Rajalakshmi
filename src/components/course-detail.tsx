import { PageHeader } from './page-header';

interface Career {
    name: string;
    desc: string;
}

interface Course {
    slug: string;
    title: string;
    tagline: string;
    image: string;
    description: string;
    syllabus: string[];
    careers: Career[];
    eligibility?: string;
    duration?: string;
    accreditation?: string;
}

export const CourseDetail = (course: Course) => {
    // Split description into paragraphs
    const paragraphs = course.description.split('. ').map(p => {
        const text = p.trim();
        if (!text) return '';
        return `<p class="text-xl text-gray-700 leading-relaxed mb-8">${text}${text.endsWith('.') ? '' : '.'}</p>`;
    }).join('');

    const syllabusCards = course.syllabus
        .map((item) => `
            <div class="bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:border-[#B0CB1F] transition-all duration-300 group">
                <div class="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:bg-[#B0CB1F] transition-colors">
                    <i class="fas fa-book-reader text-[#B0CB1F] group-hover:text-white text-xl"></i>
                </div>
                <h4 class="text-lg font-bold text-gray-900 group-hover:text-[#B0CB1F] transition-colors">${item}</h4>
            </div>
        `)
        .join('');

    const careerModules = course.careers
        .map(c => `
            <div class="border-l-4 border-[#B0CB1F] pl-8 py-4">
                <h4 class="text-2xl font-bold text-gray-900 mb-3">${c.name}</h4>
                <p class="text-gray-600 leading-relaxed">${c.desc}</p>
            </div>
        `)
        .join('');

    return `
        ${PageHeader(
        course.title,
        course.tagline,
        course.image,
        `Programmes / Details`
    )}

        <!-- 1. Discovery & Philosophy Section -->
        <section class="py-24 bg-white overflow-hidden">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="relative">
                    <div class="absolute -left-20 top-0 text-[12rem] font-black text-gray-50 leading-none select-none -z-10">CORE</div>
                    <div class="mb-12">
                        <span class="text-[#B0CB1F] font-bold tracking-widest uppercase text-sm mb-4 block">Discovery Through Design Thinking</span>
                        <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-10 leading-tight">
                            Redesigning Minds for <span class="text-[#B0CB1F]">Excellence</span>
                        </h2>
                    </div>
                    <div class="prose prose-xl prose-slate">
                        ${paragraphs}
                    </div>
                </div>
            </div>
        </section>

        <!-- 2. Academic Modules (Syllabus) -->
        <section class="py-24 bg-gray-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="text-4xl font-bold text-gray-900 mb-4">Our Curriculum Modules</h2>
                    <p class="text-xl text-gray-600 max-w-2xl mx-auto">Tailored learning experiences for industry readiness.</p>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    ${syllabusCards}
                </div>
            </div>
        </section>

        <!-- 3. Professional Focus (Careers) -->
        <section class="py-24 bg-white">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="mb-16">
                    <h2 class="text-4xl font-bold text-gray-900 mb-6 font-primary">Professional Readiness</h2>
                    <p class="text-xl text-gray-600">Preparing you for high-impact roles in the global workforce. Median salaries for UG students reported around ₹2.52 Lakhs p.a. (Source: Careers360)</p>
                </div>
                
                <div class="space-y-12">
                    ${careerModules}
                </div>
            </div>
        </section>

        <!-- 4. Admission & Training Focus -->
        <section class="py-24 bg-gray-50 overflow-hidden relative">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid md:grid-cols-2 gap-16 items-center">
                    <div class="bg-white p-12 rounded-[2.5rem] shadow-xl border border-gray-100">
                        <div class="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-8">
                            <i class="fas fa-id-card text-3xl"></i>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-900 mb-6">Admission Policy</h3>
                        <p class="text-gray-600 leading-relaxed mb-6">
                            Eligibility: 12th standard pass from a recognized board. Candidates must demonstrate academic merit and a creative problem-solving mindset.
                        </p>
                        <div class="flex items-center text-[#B0CB1F] font-bold">
                            <i class="fas fa-check-circle mr-2"></i> Meritorious Students Preference
                        </div>
                    </div>
                    <div>
                        <div class="w-16 h-16 bg-green-50 text-[#B0CB1F] rounded-2xl flex items-center justify-center mb-8">
                            <i class="fas fa-building text-3xl"></i>
                        </div>
                        <h3 class="text-3xl font-bold text-gray-900 mb-6">Training & Placement</h3>
                        <p class="text-gray-600 leading-relaxed mb-8">
                            The institution provides comprehensive training and placement support in sectors like IT & ITES, Finance, Admin, and Marketing.
                        </p>
                        <ul class="space-y-4">
                            <li class="flex items-center gap-4 group">
                                <div class="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:bg-[#B0CB1F] transition-colors">
                                    <i class="fas fa-lightbulb text-[#B0CB1F] group-hover:text-white"></i>
                                </div>
                                <span class="text-gray-700 font-medium">Industry Specific Skill Modules</span>
                            </li>
                            <li class="flex items-center gap-4 group">
                                <div class="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center group-hover:bg-[#B0CB1F] transition-colors">
                                    <i class="fas fa-rocket text-[#B0CB1F] group-hover:text-white"></i>
                                </div>
                                <span class="text-gray-700 font-medium">100% Placement Assistance</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- 5. Quick Facts Bar -->
        <section class="py-12 bg-[#2B3467] text-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
                    <div class="py-6 md:py-0">
                        <p class="text-blue-200 text-xs font-bold uppercase tracking-widest mb-2">Duration</p>
                        <p class="text-2xl font-bold">${course.duration || '3 Years'}</p>
                    </div>
                    <div class="py-6 md:py-0">
                        <p class="text-blue-200 text-xs font-bold uppercase tracking-widest mb-2">Eligibility</p>
                        <p class="text-lg font-bold px-4">${course.eligibility || '10+2 / Any Stream'}</p>
                    </div>
                    <div class="py-6 md:py-0">
                        <p class="text-blue-200 text-xs font-bold uppercase tracking-widest mb-2">Accreditation</p>
                        <p class="text-lg font-bold px-4">${course.accreditation || 'Bharathiar University'}</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- 5. Final CTA -->
        <section class="py-24 bg-[#B0CB1F] relative overflow-hidden">
            <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <h2 class="text-4xl md:text-5xl font-black text-white mb-8">Ready to Start Your Journey?</h2>
                <p class="text-2xl text-white/90 mb-12 font-medium">
                    Join Dr. SNS Rajalakshmi CAS and watch your career thrive.
                </p>
                <div class="flex flex-col sm:flex-row gap-6 justify-center">
                    <a href="/enquiry" class="bg-white text-[#B0CB1F] hover:bg-gray-50 px-12 py-5 rounded-2xl font-black text-xl transition-all shadow-2xl hover:-translate-y-1">
                        Apply for Admission
                    </a>
                    <a href="/enquiry" class="bg-transparent border-2 border-white text-white hover:bg-white/10 px-12 py-5 rounded-2xl font-black text-xl transition-all">
                        Schedule Visit
                    </a>
                </div>
            </div>
        </section>

        <!-- Related Programmes -->
        <section class="py-24 bg-gray-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between mb-12">
                    <h2 class="text-3xl font-bold text-gray-900">Explore More</h2>
                    <a href="/programmes/ug" class="text-[#B0CB1F] font-bold hover:gap-3 transition-all flex items-center">
                        All Programmes <i class="fas fa-arrow-right ml-2"></i>
                    </a>
                </div>
                <div class="grid md:grid-cols-3 gap-8">
                    <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h4 class="font-bold text-xl mb-3">Computing & IT</h4>
                        <p class="text-gray-600 text-sm mb-6">Innovate with AI, Cyber Security and Data Science modules.</p>
                        <a href="/programmes/ug" class="text-[#B0CB1F] font-bold text-sm">View Courses</a>
                    </div>
                    <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h4 class="font-bold text-xl mb-3">Management</h4>
                        <p class="text-gray-600 text-sm mb-6">Lead with strategic business sense and creative marketing.</p>
                        <a href="/programmes/ug" class="text-[#B0CB1F] font-bold text-sm">View Courses</a>
                    </div>
                    <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                        <h4 class="font-bold text-xl mb-3">Applied Sciences</h4>
                        <p class="text-gray-600 text-sm mb-6">Discover the depths of human behavior and fashion design.</p>
                        <a href="/programmes/ug" class="text-[#B0CB1F] font-bold text-sm">View Courses</a>
                    </div>
                </div>
            </div>
        </section>
    `;
};
