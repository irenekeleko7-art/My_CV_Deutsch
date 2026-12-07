import '../scss/portfolio.scss';

import 'bootstrap-icons/font/bootstrap-icons.css';

import { Collapse } from 'bootstrap';


// Fermeture automatique du menu sur mobile

const menu = document.getElementById('menuNavigation');

if (menu) {

    const links = menu.querySelectorAll('a[href^="#"]');

    links.forEach(link => {

        link.addEventListener('click', () => {

            if (menu.classList.contains('show')) {

                const collapse = Collapse.getOrCreateInstance(
                    menu,
                    { toggle: false }
                );

                collapse.hide();

            }

        });

    });

}