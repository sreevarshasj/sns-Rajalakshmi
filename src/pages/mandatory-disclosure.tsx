import { PageHeader } from '../components/page-header'

export const MandatoryDisclosurePage = () => {
    return `
    ${PageHeader(
        'Mandatory Disclosure',
        'Official Institutional Documents, Accreditations and Statutory Information | Dr. SNS Rajalakshmi CAS (Autonomous)',
        '/static/images/hero.png',
        'Mandatory Disclosure'
    )}

    <!-- Main Disclosure Document -->
    <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="bg-[#2B3467] rounded-[3rem] p-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
                <div class="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
                <div class="relative z-10 max-w-2xl text-center md:text-left">
                    <h2 class="text-4xl font-bold mb-4">Official Disclosure Document</h2>
                    <p class="text-blue-100 text-lg leading-relaxed mb-0">
                        Access the complete, verified mandatory disclosure document and statutory information as per institutional norms.
                    </p>
                </div>
                <a href="https://bitrix24public.com/sns.bitrix24.in/docs/pub/fe5ae0aca4e0589a2379153776972b9d/default/?&" target="_blank" 
                    class="relative z-10 bg-[#B0CB1F] hover:bg-white hover:text-[#B0CB1F] text-white px-10 py-5 rounded-2xl font-black text-lg transition-all shadow-2xl flex items-center gap-3 shrink-0">
                    <i class="fas fa-file-pdf text-2xl"></i>
                    Download PDF
                </a>
            </div>
        </div>
    </section>

    <!-- Accreditation & Statutory Links -->
    <section class="py-20 bg-gray-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-16">
                <h2 class="text-4xl font-extrabold text-gray-900 mb-4">Accreditations & Quality Assurance</h2>
                <p class="text-xl text-gray-600">Committed to transparency and academic excellence.</p>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- NIRF -->
                <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                    <div class="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                        <i class="fas fa-award text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-3">NIRF</h3>
                    <p class="text-gray-600 text-sm mb-6">National Institutional Ranking Framework data and reports.</p>
                    <a href="https://drsnsrcas.ac.in/nirfdrsnsrcas/" class="text-[#B0CB1F] font-bold text-sm flex items-center gap-2">
                        View Details <i class="fas fa-external-link-alt text-[10px]"></i>
                    </a>
                </div>

                <!-- AQAR -->
                <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                    <div class="w-14 h-14 bg-green-50 text-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                        <i class="fas fa-check-double text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-3">AQAR</h3>
                    <p class="text-gray-600 text-sm mb-6">Annual Quality Assurance Reports submitted to NAAC.</p>
                    <a href="https://drsnsrcas.ac.in/aqardrsnsrcas/" class="text-[#B0CB1F] font-bold text-sm flex items-center gap-2">
                        View Details <i class="fas fa-external-link-alt text-[10px]"></i>
                    </a>
                </div>

                <!-- AICTE -->
                <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                    <div class="w-14 h-14 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                        <i class="fas fa-university text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-3">AICTE</h3>
                    <p class="text-gray-600 text-sm mb-6">All India Council for Technical Education approvals and disclosures.</p>
                    <a href="https://sns.bitrix24.com/~e5Dxy" class="text-[#B0CB1F] font-bold text-sm flex items-center gap-2">
                        View Details <i class="fas fa-external-link-alt text-[10px]"></i>
                    </a>
                </div>

                <!-- IQAC -->
                <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                    <div class="w-14 h-14 bg-orange-50 text-orange-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        <i class="fas fa-shield-alt text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-3">IQAC</h3>
                    <p class="text-gray-600 text-sm mb-6">Internal Quality Assurance Cell initiatives and documentation.</p>
                    <a href="https://drsnsrcas.ac.in/iqacdrsnsrcas/" class="text-[#B0CB1F] font-bold text-sm flex items-center gap-2">
                        View Details <i class="fas fa-external-link-alt text-[10px]"></i>
                    </a>
                </div>

                <!-- Startup Policy -->
                <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                    <div class="w-14 h-14 bg-red-50 text-red-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:text-white transition-colors">
                        <i class="fas fa-rocket text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-3">NISP / Startup Policy</h3>
                    <p class="text-gray-600 text-sm mb-6">National Innovation and Startup Policy guidelines for the institution.</p>
                    <a href="https://drsnsrcas.ac.in/innovation-startup-policy/" class="text-[#B0CB1F] font-bold text-sm flex items-center gap-2">
                        View Details <i class="fas fa-external-link-alt text-[10px]"></i>
                    </a>
                </div>

                <!-- Code of Conduct -->
                <div class="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group">
                    <div class="w-14 h-14 bg-gray-50 text-gray-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gray-600 group-hover:text-white transition-colors">
                        <i class="fas fa-gavel text-2xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-gray-900 mb-3">Code of Conduct</h3>
                    <p class="text-gray-600 text-sm mb-6">Ethical guidelines and behavior standards for students and faculty.</p>
                    <a href="https://drsnsrcas.ac.in/CodeofConduct/" class="text-[#B0CB1F] font-bold text-sm flex items-center gap-2">
                        View Details <i class="fas fa-external-link-alt text-[10px]"></i>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- Quick Links Grid -->
    <section class="py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 class="text-3xl font-bold text-gray-900 mb-12 flex items-center">
                <i class="fas fa-link text-[#B0CB1F] mr-4"></i> Quick Links & Resources
            </h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                <a href="https://drsnsrcas.ac.in/centrallibrarydrsnsrcas/" class="p-6 rounded-2xl bg-gray-50 hover:bg-[#B0CB1F] hover:text-white transition-all text-center group">
                    <i class="fas fa-book text-2xl mb-3 block text-[#B0CB1F] group-hover:text-white"></i>
                    <span class="font-bold text-sm">Central Library</span>
                </a>
                <a href="https://drsnsrcas.ac.in/hosteldrsnsrcas/" class="p-6 rounded-2xl bg-gray-50 hover:bg-[#B0CB1F] hover:text-white transition-all text-center group">
                    <i class="fas fa-bed text-2xl mb-3 block text-[#B0CB1F] group-hover:text-white"></i>
                    <span class="font-bold text-sm">Hostel Facilities</span>
                </a>
                <a href="https://drsnsrcas.ac.in/transportationdrsnsrcas/" class="p-6 rounded-2xl bg-gray-50 hover:bg-[#B0CB1F] hover:text-white transition-all text-center group">
                    <i class="fas fa-bus text-2xl mb-3 block text-[#B0CB1F] group-hover:text-white"></i>
                    <span class="font-bold text-sm">Transportation</span>
                </a>
                <a href="https://drsnsrcas.ac.in/placementdrsnsrcas/" class="p-6 rounded-2xl bg-gray-50 hover:bg-[#B0CB1F] hover:text-white transition-all text-center group">
                    <i class="fas fa-user-graduate text-2xl mb-3 block text-[#B0CB1F] group-hover:text-white"></i>
                    <span class="font-bold text-sm">Placement cell</span>
                </a>
                 <a href="https://drsnsrcas.ac.in/scholarshipsadmisisonsdrsnsrcas/" class="p-6 rounded-2xl bg-gray-50 hover:bg-[#B0CB1F] hover:text-white transition-all text-center group">
                    <i class="fas fa-hand-holding-usd text-2xl mb-3 block text-[#B0CB1F] group-hover:text-white"></i>
                    <span class="font-bold text-sm">Scholarships</span>
                </a>
                <a href="http://www.snsalumni.in/" class="p-6 rounded-2xl bg-gray-50 hover:bg-[#B0CB1F] hover:text-white transition-all text-center group">
                    <i class="fas fa-users text-2xl mb-3 block text-[#B0CB1F] group-hover:text-white"></i>
                    <span class="font-bold text-sm">Alumni</span>
                </a>
                <a href="https://drsnsrcas.ac.in/studentswelfarecell/" class="p-6 rounded-2xl bg-gray-50 hover:bg-[#B0CB1F] hover:text-white transition-all text-center group">
                    <i class="fas fa-heart text-2xl mb-3 block text-[#B0CB1F] group-hover:text-white"></i>
                    <span class="font-bold text-sm">Student Cells</span>
                </a>
                <a href="https://drsnsrcas.ac.in/QualityAudit/" class="p-6 rounded-2xl bg-gray-50 hover:bg-[#B0CB1F] hover:text-white transition-all text-center group">
                    <i class="fas fa-microscope text-2xl mb-3 block text-[#B0CB1F] group-hover:text-white"></i>
                    <span class="font-bold text-sm">Quality Audit</span>
                </a>
            </div>
        </div>
    </section>

    <!-- Institutional Contact -->
    <section class="py-20 bg-[#B0CB1F] text-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 class="text-3xl font-black mb-12">Institutional Queries</h2>
            <div class="grid md:grid-cols-2 gap-8">
                <div class="bg-black/5 p-8 rounded-3xl backdrop-blur-sm">
                    <i class="fas fa-envelope-open-text text-3xl mb-4"></i>
                    <p class="text-sm font-bold uppercase tracking-widest mb-1 text-white/70">General Office</p>
                    <a href="mailto:office@drsnsrcas.ac.in" class="text-2xl font-bold hover:underline">office@drsnsrcas.ac.in</a>
                </div>
                <div class="bg-black/5 p-8 rounded-3xl backdrop-blur-sm">
                    <i class="fas fa-briefcase text-3xl mb-4"></i>
                    <p class="text-sm font-bold uppercase tracking-widest mb-1 text-white/70">Careers / HR</p>
                    <a href="mailto:job@snsgroups.com" class="text-2xl font-bold hover:underline">job@snsgroups.com</a>
                </div>
            </div>
        </div>
    </section>
    `;
};
