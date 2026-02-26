import { PageHeader } from '../components/page-header'

export const EnquiryPage = () => {
    return `
    ${PageHeader(
        'Admission Enquiry',
        'Your journey towards excellence starts here. Fill out the form below and our team will get back to you.',
        '/static/images/hero.png',
        'Enquiry'
    )}

    <section class="py-20 bg-white">
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="bg-gray-50 rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-gray-100">
                <div class="text-center mb-12">
                    <h2 class="text-3xl font-bold text-gray-900 mb-4">Express Your Interest</h2>
                    <p class="text-gray-600">Please provide your details and our admission counselor will contact you shortly.</p>
                </div>

                <form id="enquiryForm" class="space-y-6">
                    <div class="grid md:grid-cols-2 gap-6">
                        <!-- Full Name -->
                        <div class="space-y-2">
                            <label class="block text-sm font-bold text-gray-700 ml-1">Full Name *</label>
                            <input type="text" name="name" required placeholder="Enter your full name" 
                                class="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-[#B0CB1F] focus:ring-4 focus:ring-green-50 outline-none transition-all" />
                        </div>

                        <!-- Email Address -->
                        <div class="space-y-2">
                            <label class="block text-sm font-bold text-gray-700 ml-1">Email Address *</label>
                            <input type="email" name="email" required placeholder="example@domain.com" 
                                class="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-[#B0CB1F] focus:ring-4 focus:ring-green-50 outline-none transition-all" />
                        </div>

                        <!-- Phone Number -->
                        <div class="space-y-2">
                            <label class="block text-sm font-bold text-gray-700 ml-1">Phone Number *</label>
                            <input type="tel" name="phone" required placeholder="+91 XXXXX XXXXX" 
                                class="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-[#B0CB1F] focus:ring-4 focus:ring-green-50 outline-none transition-all" />
                        </div>

                        <!-- Degree Completed -->
                        <div class="space-y-2">
                            <label class="block text-sm font-bold text-gray-700 ml-1">Degree Completed *</label>
                            <select name="degree" required 
                                class="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-[#B0CB1F] focus:ring-4 focus:ring-green-50 outline-none transition-all bg-white appearance-none">
                                <option value="" disabled selected>Select your qualification</option>
                                <option value="+2 / HSC">+2 / HSC</option>
                                <option value="Diploma">Diploma</option>
                                <option value="UG Degree">UG Degree</option>
                                <option value="PG Degree">PG Degree</option>
                            </select>
                        </div>

                        <!-- Percentage -->
                        <div class="space-y-2">
                            <label class="block text-sm font-bold text-gray-700 ml-1">Percentage of Last Degree *</label>
                            <input type="text" name="percentage" required placeholder="e.g. 85%" 
                                class="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-[#B0CB1F] focus:ring-4 focus:ring-green-50 outline-none transition-all" />
                        </div>

                        <!-- College Choice -->
                        <div class="space-y-2">
                            <label class="block text-sm font-bold text-gray-700 ml-1">Preferred College *</label>
                            <select name="college" required 
                                class="w-full px-6 py-4 rounded-2xl border border-gray-200 focus:border-[#B0CB1F] focus:ring-4 focus:ring-green-50 outline-none transition-all bg-white appearance-none">
                                <option value="" disabled selected>Select College</option>
                                <option value="Dr. SNS Rajalakshmi CAS">Dr. SNS Rajalakshmi CAS</option>
                                <option value="SNS College of Technology">SNS College of Technology</option>
                                <option value="SNS College of Engineering">SNS College of Engineering</option>
                            </select>
                        </div>
                    </div>

                    <div class="pt-6">
                        <button type="submit" class="w-full bg-[#B0CB1F] text-white py-5 rounded-2xl font-extrabold text-lg shadow-lg hover:shadow-green-200/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3">
                            <i class="fas fa-paper-plane"></i>
                            Submit Enquiry
                        </button>
                    </div>
                </form>

                <div id="successMessage" class="hidden text-center p-8 bg-green-50 rounded-3xl mt-8">
                    <div class="w-16 h-16 bg-[#B0CB1F] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas fa-check text-2xl"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
                    <p class="text-gray-600">Your enquiry has been received. Our team will contact you within 24 hours.</p>
                </div>
            </div>
        </div>
    </section>

    <script>
        document.getElementById('enquiryForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData);
            
            try {
                const response = await fetch('/api/admission-inquiry', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                
                if (response.ok) {
                    document.getElementById('enquiryForm').classList.add('hidden');
                    document.getElementById('successMessage').classList.remove('hidden');
                }
            } catch (err) {
                alert('Something went wrong. Please try again later.');
            }
        });
    </script>
    `;
};
