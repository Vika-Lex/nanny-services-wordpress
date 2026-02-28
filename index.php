<?php
/**
* Main template file
*
* @package NannyServices
*/

get_header();
?>

<main id="primary" class="site-main">

    <?php
    if (have_posts()) :

        // Если это главная страница блога - показываем заголовок
        if (is_home() && !is_front_page()) :
            ?>
            <header class="page-header">
                <h1 class="page-title">
                    <?php single_post_title(); ?>
                </h1>
            </header>
        <?php
        endif;

        /* Начинаем Loop (цикл) */
        while (have_posts()) :
            the_post();

            /*
             * Подключаем template part для вывода контента
             *
             * Формат: get_template_part( 'template-parts/content', get_post_type() );
             *
             * Примеры:
             * - post → template-parts/content-post.php
             * - page → template-parts/content-page.php
             * - teacher → template-parts/content-teacher.php
             *
             * Пока у нас нет template-parts/, выводим просто:
             */
            ?>
            <article id="post-<?php the_ID(); ?>" <?php post_class(); ?>>
                <header class="entry-header">
                    <?php
                    // Заголовок поста
                    if (is_singular()) :
                        the_title('<h1 class="entry-title">', '</h1>');
                    else :
                        the_title('<h2 class="entry-title"><a href="' . esc_url(get_permalink()) . '">', '</a></h2>');
                    endif;

                    // Мета-информация (дата, автор)
                    if ('post' === get_post_type()) :
                        ?>
                        <div class="entry-meta">
                            <span class="posted-on">
                                <?php echo get_the_date(); ?>
                            </span>
                            <span class="byline">
                                by <?php the_author(); ?>
                            </span>
                        </div>
                    <?php
                    endif;
                    ?>
                </header><!-- .entry-header -->

                <?php
                // Миниатюра (featured image)
                if (has_post_thumbnail()) :
                    ?>
                    <div class="post-thumbnail">
                        <?php the_post_thumbnail('large'); ?>
                    </div>
                <?php
                endif;
                ?>

                <div class="entry-content">
                    <?php
                    // Если это страница поста - показываем весь контент
                    if (is_singular()) :
                        the_content();
                    else :
                        // Если архив - показываем excerpt (отрывок)
                        the_excerpt();
                    endif;

                    // Постраничная навигация внутри поста (если есть <!--nextpage-->)
                    wp_link_pages(array(
                            'before' => '<div class="page-links">' . esc_html__('Pages:', 'learnlingo'),
                            'after'  => '</div>',
                    ));
                    ?>
                </div><!-- .entry-content -->

                <footer class="entry-footer">
                    <?php
                    // Категории и теги
                    if ('post' === get_post_type()) :
                        $categories_list = get_the_category_list(', ');
                        if ($categories_list) :
                            echo '<span class="cat-links">' . $categories_list . '</span>';
                        endif;

                        $tags_list = get_the_tag_list('', ', ');
                        if ($tags_list) :
                            echo '<span class="tags-links">' . $tags_list . '</span>';
                        endif;
                    endif;
                    ?>
                </footer><!-- .entry-footer -->
            </article><!-- #post-<?php the_ID(); ?> -->

        <?php
        endwhile;

        // Навигация между страницами
        the_posts_pagination(array(
                'mid_size'  => 2,
                'prev_text' => __('&laquo; Previous', 'learnlingo'),
                'next_text' => __('Next &raquo;', 'learnlingo'),
        ));

    else :
        // Если постов нет
        ?>
        <section class="no-results not-found">
            <header class="page-header">
                <h1 class="page-title"><?php esc_html_e('Nothing Found', 'learnlingo'); ?></h1>
            </header>

            <div class="page-content">
                <p><?php esc_html_e('It looks like nothing was found at this location.', 'learnlingo'); ?></p>
            </div>
        </section>
    <?php
    endif;
    ?>

</main><!-- #primary -->

<?php
get_footer();