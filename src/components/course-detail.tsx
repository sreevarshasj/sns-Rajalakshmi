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

// Reusable course detail page generator
export const CourseDetail = (course: Course) => {
    const syllabusHtml = course.syllabus
        .map(item => `<li class="flex items-start"><i class="fas fa-check text-[#B0CB1F] mr-2 mt-1"></i>${item}</li>`)
        .join('');

    const careersHtml = course.careers
        .map(c => `
            <div class="bg-white rounded-lg shadow p-6">
                <h4 class="font-semibold text-lg mb-2">${c.name}</h4>
                <p class="text-gray-700 text-sm leading-relaxed">${c.desc}</p>
            </div>
        `)
        .join('');

    const optionalSection = (title: string, value?: string) => {
        return value
            ? `<p><strong>${title}:</strong> ${value}</p>`
            : '';
    };

    return `
        ${PageHeader(
            course.title,
            course.tagline,
            course.image,
            `Programmes / ${course.slug.split('-')[0].toUpperCase()}`
        )}

        <section class="py-16 bg-white">
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex flex-col lg:flex-row lg:items-start gap-8">
                    <div class="lg:w-2/3">
                        <h2 class="text-3xl font-bold mb-4">About the Course</h2>
                        <p class="text-gray-700 leading-relaxed mb-6">${course.description}</p>

                        <h3 class="text-2xl font-semibold mb-3">What You Will Learn</h3>
                        <ul class="list-inside space-y-2 mb-6">
                            ${syllabusHtml}
                        </ul>

                        <h3 class="text-2xl font-semibold mb-3">Career Opportunities</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            ${careersHtml}
                        </div>

                        ${optionalSection('Eligibility Criteria', course.eligibility)}
                        ${optionalSection('Duration', course.duration)}
                        ${optionalSection('Accreditation / Approval', course.accreditation)}
                    </div>
                    <div class="lg:w-1/3 flex flex-col items-center">
                        <img src="${course.image}" alt="${course.title}" class="rounded-2xl shadow-lg w-full object-cover mb-6" />

                        <a href="/admissions" class="bg-[#B0CB1F] hover:bg-green-600 text-white px-8 py-3 rounded-full font-semibold transition shadow-lg mb-4 w-full text-center">Apply Now</a>
                        <a href="/contact" class="border border-[#B0CB1F] text-[#B0CB1F] hover:bg-[#B0CB1F] hover:text-white px-8 py-3 rounded-full font-semibold transition shadow-lg w-full text-center">Enquire</a>
                    </div>
                </div>
            </div>
        </section>
    `;
};
