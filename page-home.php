<?php
/**
 * Template Name: Home Page
 * @package NannyServices
 *
 */
get_header();
?>

<section class="hero" style="background: linear-gradient(to right, var(--primary-color) 0%, var(--primary-color) 50%, transparent 50%);">
    <div class="hero__container">
        <div class="hero__content">
            <h1 class="hero__title">Make Life Easier for the Family:</h1>
            <p class="hero__subtitle">Find Babysitters Online for All Occasions</p>
            <div class="hero__cta">
                <a href="nannies.html" class="button button--outline-white">Get started →</a>
            </div>
        </div>

        <div class="hero__image" style="background-image: url('https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=800&h=600&fit=crop'); background-size: cover; background-position: center;">
            <div class="hero__stats">
                <div class="hero__stats-icon">✓</div>
                <div class="hero__stats-content">
                    <span class="hero__stats-label">Experienced nannies</span>
                    <span class="hero__stats-value">15,000</span>
                </div>
            </div>
        </div>
    </div>
</section>

<?php
get_footer();
