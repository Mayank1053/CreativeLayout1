/**
 * Home Page — cinematic hero, about section, featured projects, CTA.
 */
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { getProjects } from "../api";
import ProjectCard from "../components/ProjectCard";
import "./Home.css";

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const sectionRefs = useRef([]);

  // Fetch featured projects (first 3)
  useEffect(() => {
    getProjects()
      .then((res) => {
        const projects = res.data?.projects || res.data || [];
        setFeaturedProjects(projects.slice(0, 3));
      })
      .catch(() => {
        // Silently fail — page still works without projects
      });
  }, []);

  // Intersection Observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.15 },
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [featuredProjects]);

  const addRef = (el) => {
    if (el && !sectionRefs.current.includes(el)) {
      sectionRefs.current.push(el);
    }
  };

  return (
    <div className="home page-enter">
      {/* ── Hero Section ──────────────────────── */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__grain" />
        <div className="hero__content container">
          <div className="hero__text">
            <p className="hero__label">Architecture · Construction · Design</p>
            <h1 className="hero__title">
              We Design Spaces
              <br />
              <span className="hero__title-accent">That Endure</span>
            </h1>
            <p className="hero__subtitle">
              Led by Ar. Prashant Ambilkar, Creative Layout transforms your
              vision into timeless architectural experiences that balance
              beauty, function, and lasting value.
            </p>
            <div className="hero__actions">
              <Link to="/projects" className="btn btn-primary">
                View Projects
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero__scroll">
          <div className="hero__scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── About Section ─────────────────────── */}
      <section className="section home-about" ref={addRef}>
        <div className="container fade-in" ref={addRef}>
          <div className="home-about__grid">
            <div className="home-about__left">
              <span className="section-label">About the Studio</span>
              <h2 className="section-title">
                Rooted in Craft,
                <br />
                Guided by Vision
              </h2>
              <div className="gold-line" />
            </div>
            <div className="home-about__right">
              <p>
                Creative Layout is an architecture and construction practice
                based in Raipur, Chhattisgarh, led by Ar. Prashant Ambilkar. We
                believe every space should tell a story — combining traditional
                craftsmanship with contemporary design thinking to create
                buildings that feel both timeless and alive.
              </p>
              <p>
                From initial concept to final handover, we maintain an
                unwavering attention to detail — because the spaces we inhabit
                shape the lives we lead.
              </p>
              <Link to="/process" className="btn-ghost">
                Our Process →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Projects ─────────────────── */}
      <section className="section home-projects" ref={addRef}>
        <div className="container">
          <div className="fade-in" ref={addRef}>
            <span className="section-label">Selected Work</span>
            <h2 className="section-title">Featured Projects</h2>
            <div className="gold-line" />
          </div>

          {featuredProjects.length > 0 ? (
            <div className="home-projects__grid fade-in" ref={addRef}>
              {featuredProjects.map((project) => (
                <ProjectCard
                  key={project._id || project.id}
                  project={project}
                />
              ))}
            </div>
          ) : (
            <p className="home-projects__empty fade-in" ref={addRef}>
              Projects coming soon. Stay tuned.
            </p>
          )}

          <div className="home-projects__cta fade-in" ref={addRef}>
            <Link to="/projects" className="btn btn-outline">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA Section ───────────────────────── */}
      <section className="section home-cta" ref={addRef}>
        <div className="container fade-in" ref={addRef}>
          <div className="home-cta__inner">
            <h2>Ready to Build Something Remarkable?</h2>
            <p>
              Let's discuss your vision. Every great project starts with a
              conversation.
            </p>
            <Link to="/contact" className="btn btn-primary">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
