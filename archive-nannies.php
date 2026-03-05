<?php
get_header();
?>

    <h1>Nannies archive</h1>

<?php
if (have_posts()) : while (have_posts()) : the_post(); ?>

    <article>
        <h2>
            <a href="<?php the_permalink(); ?>">
                <?php the_title(); ?>
            </a>
        </h2>
    <?php the_excerpt(); ?>
        <?php the_post_thumbnail(); ?>
    </article>

<?php
endwhile;
endif; ?>