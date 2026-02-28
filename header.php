<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>


<header class="header">
    <div class="header__container">
        <a href="index.html" class="header__logo">Nanny.Services</a>

        <?php
        wp_nav_menu(array(
                'theme_location' => 'primary',
                'menu_class' => 'header__menu',
                'container' => 'nav',
                'container_class' => 'header__nav',
        ));

        wp_nav_menu(array(
                'theme_location' => 'authorization',
                'menu_class' => 'header__auth',
                'container' => false,
        ));
        ?>

<!--        <nav class="header__nav" id="headerNav">-->
<!--            <ul class="header__menu">-->
<!--                <li><a href="index.html" class="header__link header__link--active">Home</a></li>-->
<!--                <li><a href="nannies.html" class="header__link">Nannies</a></li>-->
<!--            </ul>-->
<!---->
<!--            <div class="header__auth" id="headerAuth">-->
<!--                <button class="button button--outline" id="loginBtn">Log In</button>-->
<!--                <button class="button button--primary" id="registrationBtn">Registration</button>-->
<!--            </div>-->
<!--        </nav>-->
<!---->
<!--        <button class="header__toggle" id="menuToggle" aria-label="Toggle menu">-->
<!--            <span class="header__toggle-line"></span>-->
<!--            <span class="header__toggle-line"></span>-->
<!--            <span class="header__toggle-line"></span>-->
<!--        </button>-->
    </div>
</header>

