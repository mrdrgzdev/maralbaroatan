from pathlib import Path
path = Path('styles.css')
text = path.read_text(encoding='utf-8')
start = text.index('/* ===========================\n   GALLERY SECTION')
end = text.index('/* ===========================\n   RESIDENCES SECTION')
new_block = """/* ===========================
   GALLERY SECTION
   =========================== */
.gallery {
    padding: var(--section-padding) 0;
    background: var(--warm-white);
    position: relative;
}

.gallery::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background:
        radial-gradient(circle at 20% 30%, rgba(24, 131, 118, 0.06) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(241, 184, 73, 0.06) 0%, transparent 50%);
    pointer-events: none;
}

.gallery-shell {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 var(--container-padding);
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}

.gallery-intro {
    max-width: 560px;
}

.gallery-description {
    font-size: clamp(1rem, 1.5vw, 1.2rem);
    font-weight: 200;
    line-height: 1.8;
    color: var(--deep-navy);
    opacity: 0.9;
}

.gallery-meta {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.25rem;
}

.gallery-meta-card {
    background: white;
    border-radius: 12px;
    padding: 1.1rem 1.4rem;
    border: 1px solid rgba(24, 131, 118, 0.1);
    box-shadow: 0 15px 35px rgba(10, 18, 29, 0.08);
    min-height: 120px;
}

.gallery-meta-card h4 {
    font-size: 0.85rem;
    letter-spacing: 0.4em;
    text-transform: uppercase;
    color: var(--dark-cyan);
    margin-bottom: 0.4rem;
}

.gallery-meta-card p {
    margin: 0;
    font-size: 0.95rem;
    font-weight: 200;
    color: var(--deep-navy);
    opacity: 0.8;
    line-height: 1.6;
}

.gallery-splide {
    position: relative;
    margin-top: 1.5rem;
}

.gallery-splide .splide__track {
    padding: 0 calc(var(--container-padding) / 2);
}

.splide__slide {
    display: flex;
    justify-content: center;
}

.gallery-card {
    width: 100%;
    max-width: 680px;
    border-radius: 16px;
    overflow: hidden;
    background: #040912;
    border: 1px solid rgba(255, 255, 255, 0.08);
    box-shadow: 0 35px 55px rgba(2, 7, 15, 0.35);
}

.gallery-card-media {
    position: relative;
}

.gallery-card-media img {
    width: 100%;
    height: 360px;
    object-fit: cover;
    display: block;
}

.gallery-card-chip {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 999px;
    padding: 0.35rem 1rem;
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.15);
}

.gallery-card-body {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
}

.gallery-card-heading {
    font-family: var(--font-display);
    font-size: clamp(1.6rem, 2.5vw, 2.1rem);
    color: white;
    letter-spacing: 0.02em;
}

.gallery-card-text {
    margin: 0;
    font-size: 1rem;
    font-weight: 200;
    line-height: 1.7;
    color: rgba(255, 255, 255, 0.8);
}

.gallery-card-meta {
    display: flex;
    gap: 0.75rem;
    font-size: 0.75rem;
    letter-spacing: 0.35em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.7);
}

.gallery-splide .splide__arrow {
    background: rgba(255, 255, 255, 0.15);
    border: none;
    width: 48px;
    height: 48px;
    border-radius: 999px;
    color: white;
    box-shadow: 0 10px 25px rgba(2, 7, 15, 0.35);
}

.gallery-splide .splide__pagination {
    margin-top: 1rem;
}

@media (max-width: 1024px) {
    .gallery-splide .splide__track {
        padding: 0 0.3rem;
    }

    .gallery-card {
        border-radius: 12px;
    }
}

@media (max-width: 768px) {
    .gallery-meta {
        grid-template-columns: 1fr;
    }

    .gallery-card-media img {
        height: 300px;
    }

    .gallery-card-body {
        padding: 1.2rem;
    }

    .gallery-card-chip {
        top: 0.75rem;
        right: 0.75rem;
    }
}
"""
path.write_text(text[:start] + new_block + text[end:], encoding='utf-8')
