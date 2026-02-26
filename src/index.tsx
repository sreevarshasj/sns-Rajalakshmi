import { Hono, type Context } from 'hono'
import { cors } from 'hono/cors'
import { Layout } from './components/layout'
import { HomePage } from './pages/home'
import { UGPage, PGPage, ResearchPage } from './pages/academics'
import { CourseDetail } from './components/course-detail'
import courses from './data/courses.json'
import { FacilitiesPage } from './pages/facilities'
import { InnovationPage, AboutPage, ContactPage, AdmissionsPage } from './pages/remaining'
import { MandatoryDisclosurePage } from './pages/mandatory-disclosure'
import { GalleryPage, SportsClubsPage, BrochurePage } from './pages/gallery-sports'
import { EnquiryPage } from './pages/enquiry'
import { TransportPage } from './pages/transport'
import { EventsPage } from './pages/events'
import { SuccessStoriesPage } from './pages/success-stories'
import { StanfordPathwayPage } from './pages/stanford-pathway'

const app = new Hono()

// Diagnostic route
app.get('/health', (c: Context) => c.text('Hono is running!'))
app.get('/api/test', (c: Context) => c.json({ status: 'ok', runtime: 'edge' }))

// Enable CORS for API routes
app.use('/api/*', cors())

// API route for admission inquiry
app.post('/api/admission-inquiry', async (c: Context) => {
    const data = await c.req.json()
    console.log('Admission Inquiry:', data)
    return c.json({
        success: true,
        message: 'Thank you! Our admissions team will contact you within 24 hours.'
    })
})

// Home Page
app.get('/', (c: Context) => {
    return c.html(Layout(HomePage(), 'Home', 'home'))
})

// Programme Pages
app.get('/programmes/ug.html', (c: Context) => {
    return c.html(Layout(UGPage(), 'Undergraduate Programmes', 'programmes-ug'))
})
app.get('/programmes/ug', (c: Context) => {
    return c.html(Layout(UGPage(), 'Undergraduate Programmes', 'programmes-ug'))
})

app.get('/programmes/pg.html', (c: Context) => {
    return c.html(Layout(PGPage(), 'Postgraduate Programmes', 'programmes-pg'))
})
app.get('/programmes/pg', (c: Context) => {
    return c.html(Layout(PGPage(), 'Postgraduate Programmes', 'programmes-pg'))
})

app.get('/programmes/research.html', (c: Context) => {
    return c.html(Layout(ResearchPage(), 'Research Programmes', 'programmes-research'))
})
app.get('/programmes/research', (c: Context) => {
    return c.html(Layout(ResearchPage(), 'Research Programmes', 'programmes-research'))
})

// Dynamic course detail pages for UG/PG/M.Phil
app.get('/programmes/:category/:slug', (c: Context) => {
    const category = c.req.param('category')
    const slug = c.req.param('slug')
    const list: any[] | undefined = (courses as any)[category]
    const course = list?.find((x) => x.slug === slug)
    if (!course) {
        return c.html(Layout('<h1 class="text-center mt-32">Course not found</h1>', 'Not Found', `programmes-${category}`), 404)
    }
    return c.html(
        Layout(CourseDetail(course), course.title, `programmes-${category}`, course.metaDescription),
    )
})

// Redirect old academic paths to new programme paths
app.get('/academics/*', (c: Context) => {
    return c.redirect('/programmes/ug', 301)
})

// Facilities Page
app.get('/facilities', (c: Context) => {
    return c.html(Layout(FacilitiesPage(), 'Facilities', 'facilities'))
})

// Innovation Hub Page
app.get('/innovation', (c: Context) => {
    return c.html(Layout(InnovationPage(), 'Innovation Hub', 'innovation'))
})

// About Page
app.get('/about', (c: Context) => {
    return c.html(Layout(AboutPage(), 'About Us', 'about'))
})

// Contact Page
app.get('/contact', (c: Context) => {
    return c.html(Layout(ContactPage(), 'Contact Us', 'contact'))
})

// Mandatory Disclosure Page
app.get('/mandatory-disclosure', (c: Context) => {
    return c.html(Layout(MandatoryDisclosurePage(), 'Mandatory Disclosure', 'mandatory-disclosure'))
})

// Admissions Page
app.get('/admissions', (c: Context) => {
    return c.html(Layout(AdmissionsPage(), 'Admissions', 'admissions'))
})

// Enquiry Page
app.get('/enquiry', (c: Context) => {
    return c.html(Layout(EnquiryPage(), 'Admission Enquiry', 'enquiry'))
})

// Gallery Page
app.get('/gallery', (c: Context) => {
    return c.html(Layout(GalleryPage(), 'Campus Gallery', 'gallery'))
})

// Sports & Clubs Page
app.get('/sports-clubs', (c: Context) => {
    return c.html(Layout(SportsClubsPage(), 'Sports & Clubs', 'sports-clubs'))
})

// Brochure Page
app.get('/brochure', (c: Context) => {
    return c.html(Layout(BrochurePage(), 'Digital Brochure', 'brochure'))
})

// Transport Page
app.get('/transport', (c: Context) => {
    return c.html(Layout(TransportPage(), 'Transport Services', 'transport'))
})

// Events & Celebrations Page
app.get('/events', (c: Context) => {
    return c.html(Layout(EventsPage(), 'Events & Celebrations', 'events'))
})

// Success Stories Page
app.get('/success-stories', (c: Context) => {
    return c.html(Layout(SuccessStoriesPage(), 'Success Stories', 'success-stories'))
})

// Stanford Pathway Page
app.get('/stanford-pathway', (c: Context) => {
    return c.html(Layout(StanfordPathwayPage(), 'Pathway to Stanford', 'stanford-pathway'))
})

export default app
