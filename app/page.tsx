import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import BlogPreview from './components/BlogPreview';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { getProfile } from './services/profileService';
import { getFeaturedProjects } from './services/projectsService';
import { getCertifications } from './services/certificationsService';
import { getRecentBlogPosts } from './services/blogService';

export default async function Home() {
  const [profile, projects, certifications, posts] = await Promise.all([
    getProfile(), getFeaturedProjects(), getCertifications(), getRecentBlogPosts(4),
  ]);
  return (
    <main>
      <div className="noise-layer" />
      <div className="scan-line" />
      <CustomCursor />
      <Navbar />
      <Hero profile={profile} />
      <About profile={profile} />
      <Projects projects={projects} />
      <Certifications certifications={certifications} />
      <BlogPreview posts={posts} />
      <Contact profile={profile} />
      <Footer />
    </main>
  );
}
