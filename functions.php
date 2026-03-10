<?php
/**
 * Nanny Services functions and definitions
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 * @package NannyServices
 * @since 1.0.0
 */


if (!defined('ABSPATH')) {
    exit;
}

/**
 * Defined constants
 */

define('NANNYSERVICES_VERSION', '1.0.0');
define('NANNYSERVICES_THEME_DIR', get_template_directory());
define('NANNYSERVICES_THEME_URL', get_template_directory_uri());
define('NANNYSERVICES_THEME_ASSETS', get_stylesheet_directory_uri() . '/assets');


/**
 * Theme Setup
 *
 * Регистрирует поддержку различных функций WordPress
 */
function nannyservices_setup()
{

    /*
     * Поддержка автоматического тега <title>
     * WordPress будет управлять <title> за нас
     */
    add_theme_support('title-tag');

    /*
     * Поддержка миниатюр постов (featured images)
     */
    add_theme_support('post-thumbnails');

    /*
     * Размеры миниатюр
     */
    add_image_size('nanny-thumbnail', 400, 400, true); // Квадрат 400x400, обрезка
    add_image_size('nanny-large', 800, 600, true);     // 800x600, обрезка

    /*
     * Поддержка пользовательского логотипа
     */
    add_theme_support('custom-logo', array(
        'height' => 100,
        'width' => 300,
        'flex-height' => true,
        'flex-width' => true,
    ));

    /*
     * HTML5 разметка для форм поиска, комментариев и т.д.
     */
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ));

    /*
     * Поддержка автоматических RSS ссылок в <head>
     */
    add_theme_support('automatic-feed-links');

    /*
     * Поддержка широких и полноширинных блоков (Gutenberg)
     */
    add_theme_support('align-wide');

    /*
     * Поддержка кастомного фона
     */
    add_theme_support('custom-background', array(
        'default-color' => '000000',
    ));

    /*
     * Загрузка текстового домена для переводов
     */
    load_theme_textdomain('nannyservices', NANNYSERVICES_THEME_DIR . '/languages');

    /*
     * Регистрация меню навигации
     */
    register_nav_menus(array(
        'primary' => esc_html__('Primary Menu', 'nannyservices'),
        'footer' => esc_html__('Footer Menu', 'nannyservices'),
        'mobile' => esc_html__('Mobile Menu', 'nannyservices'),
        'authorization' => esc_html__('Authorization Menu', 'nannyservices'),
    ));
}

add_action('after_setup_theme', 'nannyservices_setup');

function nannyservices_enqueue_styles()
{
    wp_enqueue_style(
        'nannyservices_styles',
        get_stylesheet_uri(),
        array(),
        NANNYSERVICES_VERSION
    );

    wp_enqueue_style(
        'nannyservices_main_styles',
        NANNYSERVICES_THEME_ASSETS . '/css/main.css',
        array(),
        NANNYSERVICES_VERSION
    );

}

add_action('wp_enqueue_scripts', 'nannyservices_enqueue_styles');

function nannyservices_enqueue_scripts()
{

}

add_action('wp_enqueue_scripts', 'nannyservices_enqueue_scripts');

add_action('wp_footer', function () {
    if (is_user_logged_in()) {
        echo '<!-- functions.php загружен! -->';
    }
});

function nannyservices_header_menu($classes, $item, $args)
{
    if($args->theme_location === 'authorization') {
        $classes[] = 'button';
    }
    if($item->title === 'Log In') {
        $classes[] = 'button--outline';
    }
    if($item->title === 'Registration'){
        $classes[] = 'button--primary';
    }
    return $classes;
}

add_filter('nav_menu_css_class', 'nannyservices_header_menu', 10, 3);



function nannyservices_nav_menu_link_class($atts, $item, $args)
{
    if($args->theme_location === 'primary') {
        $atts['class'] = 'header__link';
    }
    return $atts;
}

add_filter('nav_menu_link_attributes', 'nannyservices_nav_menu_link_class', 10, 3);

if(file_exists(NANNYSERVICES_THEME_DIR . '/inc/post-types.php')) {
    require_once NANNYSERVICES_THEME_DIR . '/inc/post-types.php';
}

if(file_exists(NANNYSERVICES_THEME_DIR . '/inc/post-taxonomies.php')) {
    require_once NANNYSERVICES_THEME_DIR . '/inc/post-taxonomies.php';
}