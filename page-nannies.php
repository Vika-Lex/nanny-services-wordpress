<?php
/**
 * Template Name: Nannies Page
 *
 * @package NannyServices
 */
get_header();
?>

    <!-- Filters Section -->
    <section class="section">
        <div class="filter">
            <label for="filterSelect" class="filter__label">Filters</label>
            <div class="filter__select">
                <button class="filter__button" id="filterButton" aria-haspopup="listbox" aria-expanded="false">
                    <span id="filterLabel">A to Z</span>
                    <svg class="filter__button-icon" viewBox="0 0 12 8" fill="none">
                        <path d="M1 1L6 6L11 1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>

                <div class="filter__dropdown" id="filterDropdown" role="listbox">
                    <ul class="filter__list">
                        <li class="filter__item filter__item--active" data-filter="a-z" role="option">A to Z</li>
                        <li class="filter__item" data-filter="z-a" role="option">Z to A</li>
                        <li class="filter__item" data-filter="less-10" role="option">Less than 10$</li>
                        <li class="filter__item" data-filter="greater-10" role="option">Greater than 10$</li>
                        <li class="filter__item" data-filter="popular" role="option">Popular</li>
                        <li class="filter__item" data-filter="not-popular" role="option">Not popular</li>
                        <li class="filter__item" data-filter="all" role="option">Show all</li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Nannies List -->
    <section class="section">
        <div class="grid grid--cards" id="nanniesGrid">
            <!-- Cards will be dynamically inserted here -->
        </div>

        <div class="flex flex--center mt-xl">
            <button class="button button--primary" id="loadMoreBtn">Load more</button>
        </div>
    </section>

<?php
get_footer();
