<?php
/**
 * Custom Post Types and Taxonomies
 *
 * Registers custom post types and taxonomies for NannyServices theme
 *
 * @package NannyServices
 * @since 1.0.0
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly
}

function nannyservices_register_nannies() {
// Labels (подписи)
    $nannies_labels = array(
        'name'                  => _x('Няні', 'Post type general name', 'nannyservices'),
        'singular_name'         => _x('Няня', 'Post type singular name', 'nannyservices'),
        'menu_name'             => _x('Няні', 'Admin Menu text', 'nannyservices'),
        'name_admin_bar'        => _x('Няня', 'Add New on Toolbar', 'nannyservices'),
        'add_new'               => __('Створити няню', 'nannyservices'),
        'add_new_item'          => __('Створити нову няню', 'nannyservices'),
        'new_item'              => __('Нова няня', 'nannyservices'),
        'edit_item'             => __('Редагувати', 'nannyservices'),
        'view_item'             => __('Перегляд', 'nannyservices'),
        'all_items'             => __('Показати всіх', 'nannyservices'),
        'search_items'          => __('Пошук', 'nannyservices'),
        'parent_item_colon'     => __('Parent Nannies:', 'nannyservices'),
        'not_found'             => __('Нянь не знайдено.', 'nannyservices'),
        'not_found_in_trash'    => __('No nannies found in Trash.', 'nannyservices'),
        'featured_image'        => _x('Фото няні', 'Overrides the "Featured Image" phrase', 'nannyservices'),
        'set_featured_image'    => _x('Встановити фото', 'Overrides the "Set featured image" phrase', 'nannyservices'),
        'remove_featured_image' => _x('Видалити фото', 'Overrides the "Remove featured image" phrase', 'nannyservices'),
        'use_featured_image'    => _x('Використати фото', 'Overrides the "Use as featured image" phrase', 'nannyservices'),
        'archives'              => _x('Архівувати', 'The post type archive label used in nav menus', 'nannyservices'),
        'insert_into_item'      => _x('Insert into nanny', 'Overrides the "Insert into post" phrase', 'nannyservices'),
        'uploaded_to_this_item' => _x('Uploaded to this nanny', 'Overrides the "Uploaded to this post" phrase', 'nannyservices'),
        'filter_items_list'     => _x('Filter nannies list', 'Screen reader text for the filter links heading', 'nannyservices'),
        'items_list_navigation' => _x('Nannies list navigation', 'Screen reader text for the pagination heading', 'nannyservices'),
        'items_list'            => _x('Nannies list', 'Screen reader text for the items list heading', 'nannyservices'),
    );

// Arguments (настройки)
    $nannies_args = array(
        'labels'             => $nannies_labels,
        'public'             => true,
        'publicly_queryable' => true,
        'show_ui'            => true,
        'show_in_menu'       => true,
        'query_var'          => true,
        'rewrite'            => array('slug' => 'nannies'),
        'capability_type'    => 'post',
        'map_meta_cap'       => true,
        'has_archive'        => true,
        'hierarchical'       => false,
        'menu_position'      => 2,
        'menu_icon'          => 'dashicons-businesswoman',
        'supports'           => array('title', 'editor', 'thumbnail', 'excerpt'),
        'show_in_rest'       => true,
    );

// Регистрация CPT
    register_post_type('nannies', $nannies_args);
}
add_action('init', 'nannyservices_register_nannies');

