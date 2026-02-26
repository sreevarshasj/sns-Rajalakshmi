# Available Course Detail Pages - Quick Reference

## 🎓 Undergraduate (UG) Programmes

### B.Sc Computer Science
- **URL**: `/programmes/ug/bsc-computer-science`
- **Duration**: 3 years (6 semesters)
- **Eligibility**: 10+2 with Mathematics or Computer Science

### BCA (Bachelor of Computer Applications)
- **URL**: `/programmes/ug/bca`
- **Duration**: 3 years (6 semesters)
- **Eligibility**: 10+2 with Mathematics

---

## 📚 Postgraduate (PG) Programmes

### M.Sc Computer Science
- **URL**: `/programmes/pg/msc-computer-science`
- **Duration**: 2 years (4 semesters)
- **Eligibility**: Bachelor's degree in CS or related field

---

## 🔬 M.Phil Programmes

### M.Phil Computer Science
- **URL**: `/programmes/mphil/mphil-computer-science`
- **Duration**: 1–2 years
- **Focus**: AI, Data Science, Computational Research
- **Description**: Advanced research program with expert supervision on emerging technologies

### M.Phil Management
- **URL**: `/programmes/mphil/mphil-management`
- **Duration**: 1–2 years
- **Focus**: Organisational Behaviour, Strategic Management
- **Description**: Specialized research in management theory and organizational practice

### M.Phil Commerce
- **URL**: `/programmes/mphil/mphil-commerce`
- **Duration**: 1–2 years
- **Focus**: Finance, Accounting, Business Economics
- **Description**: Research programme in commerce and financial management

### M.Phil Tamil
- **URL**: `/programmes/mphil/mphil-tamil`
- **Duration**: 1–2 years
- **Focus**: Tamil Literature, Linguistics, Cultural Studies
- **Description**: Scholarly investigation of Tamil language and literary traditions

### M.Phil English
- **URL**: `/programmes/mphil/mphil-english`
- **Duration**: 1–2 years
- **Focus**: English Literature, Linguistics
- **Description**: Research in literary criticism, language studies, and contemporary literature

### M.Phil Library Science
- **URL**: `/programmes/mphil/mphil-library-science`
- **Duration**: 1–2 years
- **Focus**: Information Science, Digital Archives, Knowledge Management
- **Description**: Research in library operations, information systems, and digital preservation

---

## 🔗 Programme Listing Pages

- **UG Programmes**: `/programmes/ug` or `/programmes/ug.html`
- **PG Programmes**: `/programmes/pg` or `/programmes/pg.html`
- **Research (M.Phil & PhD)**: `/programmes/research` or `/programmes/research.html`

---

## 📱 Features on Each Course Page

✅ **Hero Section**
- Course title with tagline
- Background image overlay
- Breadcrumb navigation

✅ **About the Course**
- 2-3 paragraph comprehensive description
- Course focus areas explained
- Industry relevance highlighted

✅ **What You Will Learn**
- 8-12 key syllabus topics
- Organized by semester/module
- 2-column responsive layout
- Check mark indicators

✅ **Career Opportunities**
- 4-6 career paths with descriptions
- Real job titles and roles
- Card-based layout
- Industry examples

✅ **Key Information Box**
- Eligibility criteria
- Programme duration
- Accreditation details
- Blue accent styling

✅ **Sidebar (Desktop)**
- Course image
- Quick stats card
- Apply Now button
- Request Info button
- Contact information card

✅ **Related Courses Section**
- Links to other programmes
- Quick preview cards
- Easy discovery navigation

---

## 🎨 Design Highlights

- **Brand Color**: #B0CB1F (Green accent)
- **Card Styling**: Rounded corners, border-left accent, shadow on hover
- **Animations**: Smooth hover transitions, scale effects
- **Responsive**: Mobile-first, tablet & desktop optimized
- **Typography**: Bold headings, readable body text, accent colors for CTAs

---

## 🚀 Adding New Courses

To add a new course:

1. Open `src/data/courses.json`
2. Add a new course object to the appropriate category (ug/pg/mphil)
3. Fill in all required fields: slug, title, tagline, image, description, syllabus, careers, eligibility, duration, accreditation
4. **That's it!** The route automatically generates:
   - Example: `/programmes/mphil/mphil-psychology` for a course with `slug: "mphil-psychology"`

---

## ⚙️ Technical Details

- **Framework**: Hono.js (Edge runtime)
- **Data Source**: `src/data/courses.json`
- **Component**: `src/components/course-detail.tsx`
- **Routing**: Dynamic routes in `src/index.tsx` (lines 59-67)
- **Styling**: Tailwind CSS + inline classes
- **SEO**: Dynamic titles, meta descriptions, proper heading hierarchy

---

## 📊 Course Statistics

| Category | Count | Total |
|----------|-------|-------|
| UG | 2 | 2 |
| PG | 1 | 1 |
| M.Phil | 6 | 6 |
| **Total** | **9** | **9** |

---

**Last Updated**: February 26, 2026
**Status**: ✅ Live & Functional
