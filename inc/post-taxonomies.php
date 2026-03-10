<?php

function nannyservices_register_cities_taxonomy() {
    $labels = array(
        'name'                       => _x('Міста', 'Taxonomy General Name', 'nannyservices'),
        'singular_name'              => _x('Місто', 'Taxonomy Singular Name', 'nannyservices'),
        'menu_name'                  => __('Міста', 'nannyservices'),
        'all_items'                  => __('Всі Міста', 'nannyservices'),
        'parent_item'                => __('Parent City', 'nannyservices'),
        'parent_item_colon'          => __('Parent City:', 'nannyservices'),
        'new_item_name'              => __('Нове Місто', 'nannyservices'),
        'add_new_item'               => __('Створити нове', 'nannyservices'),
        'edit_item'                  => __('Редагувати', 'nannyservices'),
        'update_item'                => __('Оновити', 'nannyservices'),
        'view_item'                  => __('Перегляд', 'nannyservices'),
        'separate_items_with_commas' => __('Separate cities with commas', 'nannyservices'),
        'add_or_remove_items'        => __('Додати або видалити Місто', 'nannyservices'),
        'choose_from_most_used'      => __('Choose from the most used', 'nannyservices'),
        'popular_items'              => __('Популярні', 'nannyservices'),
        'search_items'               => __('Пошук', 'nannyservices'),
        'not_found'                  => __('Не знайдено', 'nannyservices'),
        'no_terms'                   => __('No cities', 'nannyservices'),
        'items_list'                 => __('Cities list', 'nannyservices'),
        'items_list_navigation'      => __('Cities list navigation', 'nannyservices'),
    );

    $args = array(
        'labels'                     => $labels,
        'hierarchical'               => false,
        'public'                     => true,
        'show_ui'                    => true,
        'show_admin_column'          => true,
        'show_in_nav_menus'          => true,
        'show_tagcloud'              => false,
        'show_in_rest'               => true,
        'rewrite'                    => array('slug' => 'city'),
    );

    register_taxonomy('nanny_city', array('nannies'), $args);
}

add_action('init', 'nannyservices_register_cities_taxonomy');
