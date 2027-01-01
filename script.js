/*************************************************
 * TRANSLATIONS (FR / EN)
 *************************************************/
const translations = {
    fr: {
        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ----------------------------------------------------------------------------------- NAVIGATION -------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        nav_about:      "À propos",
        nav_education:  "Formation",
        nav_experience: "Expérience",
        nav_games:      "Avis",
        nav_projects:   "Projets",
        nav_contact:    "Contact",

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------- ABOUT ----------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        name:           "MARTIN RECHER",
        job:            "Ingénieur / Développeur — C++ / Unreal Engine",
        about_title:    "À propos de moi",
        about_p1:       "Passionné par le jeu vidéo depuis petit, j’ai grandi à travers de nombreux univers qui m’ont offert de superbes souvenirs et émotions, que ce soit seul ou partagées avec des ami(e)s.",
        about_p2:       "Aujourd’hui, en tant que développeur / ingénieur en jeux vidéo, mon objectif est de contribuer à la création de jeux capables de transmettre des émotions, de marquer les joueurs et de leur offrir, à leur tour, des moments mémorables à travers les projets auxquels je participe.",

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ----------------------------------------------------------------------------------- FORMATION --------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        education_title: "Formation",

        edu_1_title:    "Maîtrise Informatique Cheminement en Jeux Vidéo - DDJV",
        edu_1_date:     "Septembre 2024 — Mai 2025",
        edu_1_location: "Université de Sherbrooke, Longueuil, Canada",
        edu_1_desc:     
            `
            <p>
                Formation intensive, enseignée par des professionnels actifs du milieu du jeu vidéo. Le programme associait cours spécialisés et projets de session en équipe, permettant de travailler dans des conditions proches d’un environnement de production réel. 
                Les principaux axes de formation incluaient : 

                <br>
                <br>

                <ul>
                    <li> <strong>Concepts mathématiques</strong> et <strong>physiques appliqués</strong> en jeu vidéo — avec    <a  href="https://www.linkedin.com/in/thomas-rouby/"
                                                                                                                                    target="_blank"
                                                                                                                                    rel="noopener noreferrer">
                                                                                                                                        Thomas Rouby.
                                                                                                                                </a>
                    </li>

                    <br>

                    <li> <strong>Concepts spécialisés de programmation</strong> en jeu vidéo — avec     <a  href="https://www.linkedin.com/in/patrice-roy-a050b02a4/"
                                                                                                            target="_blank"
                                                                                                            rel="noopener noreferrer">
                                                                                                                Patrice Roy.
                                                                                                        </a>
                    </li>

                    <br>

                    <li> <strong>Intelligence artificielle appliquée</strong> en jeu vidéo — avec   <a  href="https://www.linkedin.com/in/carlecote/"
                                                                                                        target="_blank"
                                                                                                        rel="noopener noreferrer">
                                                                                                            Carle Côté.
                                                                                                    </a>

                    </li>
                    <br>
                    <li> <strong>Gameplay</strong>, <strong>veille technologique</strong> en jeu vidéo et <strong>Unreal Engine</strong> — avec  <a  href="https://www.linkedin.com/in/mathieucharron/"
                                                                                                                                                    target="_blank"
                                                                                                                                                    rel="noopener noreferrer">
                                                                                                                                                        Matthieu Charron.
                                                                                                                                                </a>
                    </li>

                    <br>

                    <li> <strong>Éléments fondamentaux d'infographie</strong> en jeu vidéo — avec   <a  href="https://www.linkedin.com/in/jean-philip-desjardins-4834396/"
                                                                                                        target="_blank"
                                                                                                        rel="noopener noreferrer">
                                                                                                            Jean-Phillip Desjardins.
                                                                                                    </a>
                    </li>

                    <br>

                    <li> <strong>Intégration des médias numériques</strong> en jeu vidéo — avec     <a  href="https://www.linkedin.com/in/brian-mcwilliams-b68b63b8/"
                                                                                                        target="_blank"
                                                                                                        rel="noopener noreferrer">
                                                                                                            Brian McWilliams.
                                                                                                    </a>
                    </li>

                    <br>

                    <li> <strong>Gestion de projets</strong> en jeu vidéo — avec    <a  href="https://www.linkedin.com/in/michelcere/"
                                                                                        target="_blank"
                                                                                        rel="noopener noreferrer">
                                                                                            Michel Céré
                                                                                    </a>
                                                                                    &
                                                                                    <a  href="https://www.linkedin.com/in/jeanpierreparra/"
                                                                                        target="_blank"
                                                                                        rel="noopener noreferrer">
                                                                                            Jean-Pierre Parra.
                                                                                    </a>
                    </li>
                </ul>
            </p>
            `,
    
        edu_2_title:    "Cycle Ingénieur Informatique - Option Intelligence Artificielle",
        edu_2_date:     "Septembre 2022 — Mai 2025",
        edu_2_location: "Polytech Tours, France",
        edu_2_desc:     
            `
            <p>
                Le cycle ingénieur informatique de Polytech Tours m’a permis d’acquérir des bases solides et polyvalentes dans l’ensemble de ses domaines. Cette formation m’a appris à être autonome et à m’adapter rapidement, en développant une forte capacité d’apprentissage.",
            </p>
            `,

        edu_3_title:    "Parcours des Écoles d'Ingénieur Polytech - Option Mathématiques",
        edu_3_date:     "Septembre 2020 — Mai 2022",
        edu_3_location: "Polytech Clermont-Ferrand, France",
        edu_3_desc:     
            `
            <p>
                Années préparatoires au parcours ingénieur Polytech, axé sur l’acquisition de bases scientifiques, avec un approfondissement en mathématiques en deuxième année.
            </p>
            `,

        edu_4_title:    "Baccalauréat Scientifique - Mention Bien",
        edu_4_date:     "Mai 2020",
        edu_4_location: "Lycée Jean-Monnet, Joué-Les-Tours, France",
        edu_4_desc:     
            `
            <p>
                Baccalauréat scientifique français, diplôme de fin de lycée avec une spécialisation en mathématiques, préparant aux études supérieures scientifiques.
            </p>
            `,

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ---------------------------------------------------------------------------------- EXPERIENCES -------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        experience_title:   "Expériences professionnelles",
    
        exp_1_title:    "Ingénieur Développeur C++ / Unreal Engine (Stage & CDD)",
        exp_1_company:  "CORYS - Unité Transport",
        exp_1_date:     "Juillet 2025 — Janvier 2027",
        exp_1_location: "Grenoble, France",
        exp_1_desc:
        `
            <p>
                Lors de mon stage de fin d’études chez CORYS, à Grenoble, poursuivi par un CDD, j’ai intégré les équipes de l’unité Transport. Ma mission principale consistait à développer et améliorer des outils sous Unreal Engine 5 (UE5) afin de faciliter le travail quotidien des équipes de production. J’ai également assuré la maintenance des outils existants, leur optimisation et la résolution de problématiques techniques.
            </p>

            <p>
                Cette expérience m’a permis d’approfondir mes compétences sur Unreal Engine 5 et de gagner en autonomie dans la gestion de problématiques techniques. La collaboration quotidienne avec différents corps de métier m’a également appris à mieux comprendre les besoins des équipes, à communiquer efficacement et à concevoir des outils adaptés à leurs usages.
            </p>
        `,

        exp_2_title:    "Développeur IA & Logiciel (Stage)",
        exp_2_company:  "CHRU Tours (Hôspital)",
        exp_2_date:     "Juin 2024 — Août 2024",
        exp_2_location: "Tours, France",
        exp_2_desc: 
        `
            <p>
                Dans le cadre de ma quatrième année d’études, j’ai poursuivi un projet collectif en collaboration avec les équipes médicales du CHRU de Tours. Nous avons développé une extension pour le logiciel d’annotation médicale QuPath, en Java et JavaFX, ainsi qu’une intelligence artificielle capable d’identifier les zones cellulaires viables et nécrosées sur des images médicales. Nous avons également travaillé à l’optimisation de ses performances.
            </p>

            <p>
                Cette expérience m’a permis de développer mes compétences en programmation et en intelligence artificielle, tout en découvrant les applications du numérique dans le domaine médical. Les échanges avec les médecins m’ont appris à mieux comprendre les besoins métier, à adapter mes solutions techniques et à travailler dans un environnement pluridisciplinaire.
            </p>
        `,

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------ PROJETS ---------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        projects_title:     "Mes Projets",
        projects_school:    "Projets scolaires",
        projects_personal:  "Projets personnels",
        projects_view:      "Voir le projet",

        proj_1_title: "Projet de session d'hiver - Dubious Activites",
        proj_1_date: "Janvier 2025 - Mai 2025",
        proj_1_desc: `
        <p>
            Jeu vidéo d'infiltration développé sur <strong>Unreal Engine 5</strong> dans le cadre de la session d'hiver du parcours du DDJV de l'Université de Sherbrooke.

            <br>
            <br>

            Le jeu oppose deux équipes lors de quatre manches de cinq minutes, réparties sur deux cartes différentes. À chaque manche, une équipe attaque en accomplissant des objectifs pour marquer des points, tandis que l'autre défend en tentant de les en empêcher. L'équipe ayant cumulé le plus de points à l'issue des quatre manches remporte la partie. Chaque joueur choisit une classe pour deux manches, disposant de deux pouvoirs complémentaires autour d'un même thème : un pouvoir principal et un pouvoir secondaire. Enfin, deux gadgets sont proposés à chaque manche, permettant aux joueurs d'adapter leur équipement et leur stratégie aux différentes situations.
           
            <br>
            <br>

            Dans le cadre de ce projet, j’ai contribué au développement de la majorité des <strong>pouvoirs et gadgets</strong>, des <strong>interfaces utilisateur</strong>, du <strong>lobby</strong> ainsi que de la <strong>boucle de gameplay</strong>.        
        <p/>

        <p>
            Projet réalisé en équipe avec
            <a href="https://www.linkedin.com/in/fannydesjardins/"
               target="_blank"
               rel="noopener noreferrer">
                Fanny Desjardins,
            </a>
             
            <a href="https://www.linkedin.com/in/joris-casin/"
               target="_blank"
               rel="noopener noreferrer">
                Joris Casin,
            </a>

            <a href="https://www.linkedin.com/in/lucas-chatellier/"
               target="_blank"
               rel="noopener noreferrer">
                Lucas Chatellier,
            </a>

            <a href="https://www.linkedin.com/in/valarieraxel/"
               target="_blank"
               rel="noopener noreferrer">
                Axel Valarier,
            </a>
            et
            <a href="https://www.linkedin.com/in/olivier-blot-veillon/"
               target="_blank"
               rel="noopener noreferrer">
                Olivier Blot-Veillon.
            </a>

            <br>

            Sous la supervision et l'enseignement de
            <a href="https://www.linkedin.com/in/mathieucharron/"
               target="_blank"
               rel="noopener noreferrer">
                Matthieu Charron
            </a>
            et 
            <a href="https://www.linkedin.com/in/cbrunel/"
               target="_blank"
               rel="noopener noreferrer">
                Constant Brunel
            </a>
        </p> 

        <p>
            <a href="https://www.youtube.com/watch?v=y_d7LVCTl6g"
               target="_blank"
               rel="noopener noreferrer">
                Vidéo gameplay.
            </a>
        </p>

        `,
    
        proj_2_title: "Projet de session d'automne - Rocket Race",
        proj_2_date: "Octobre 2024 - Décembre 2024",
        proj_2_desc: `
        <p>
            Jeu vidéo de course de voiture développé avec <strong>DirectX11</strong> et <strong>PhysX</strong> dans le cadre de la session d'automne du parcours du DDJV de l'Université de Sherbrooke.
            <br>
            Le but du jeu est d'échapper le plus longtemps possible à la tempête en parcourant la planète à travers deux différents biomes.
            <br>
            Dans ce projet j'ai pu contribué au développement de la <strong>physique</strong>, du <strong>gameplay</strong>, de <strong>l'architecture</strong> ainsi que les <strong>sons</strong> du jeu.
        <p/>  

        <p>
            Projet réalisé en équipe avec
            <a href="https://www.linkedin.com/in/fannydesjardins/"
               target="_blank"
               rel="noopener noreferrer">
                Fanny Desjardins,
            </a>
             
            <a href="https://www.linkedin.com/in/joris-casin/"
               target="_blank"
               rel="noopener noreferrer">
                Joris Casin
            </a>
            et
            <a href="https://www.linkedin.com/in/lucas-chatellier/"
               target="_blank"
               rel="noopener noreferrer">
                Lucas Chatellier.
            </a>

            <br>

            Sous la supervision et l'enseignement de
            <a href="https://www.linkedin.com/in/thomas-rouby/"
               target="_blank"
               rel="noopener noreferrer">
                Thomas Rouby
            </a>
            et 
            <a href="https://www.linkedin.com/in/jean-philip-desjardins-4834396/"
               target="_blank"
               rel="noopener noreferrer">
                Jean-Phillip Desjardins.
            </a>
        </p> 

        <p>
            <a href="https://www.youtube.com/watch?v=WZbpfEnJUI4"
               target="_blank"
               rel="noopener noreferrer">
                Vidéo gameplay.
            </a>
        </p>
        `,

        proj_3_title: "Voyage - Jeu de mots",
        proj_3_date: "Décembre 2025",
        proj_3_desc: `
        <p>
            Le concept du jeu est inspiré d'un jeu que j'ai imaginé avec un ami lors de nos trajets en voiture : lorsqu'on croise un panneau indiquant le nom d'une ville, le but est de trouver le meilleur jeu de mots possible à partir de celui-ci.

            Ce projet, à la fois simple et ludique, m'a permis de faire mes premiers pas sur Unity et surtout d'explorer la conception et la mise en place d'interfaces utilisateur.
        </p>
        `,

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------- GAMES ----------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        games_title:            "Avis Jeux Vidéo",
        games_favorites:        "Mes jeux préférés",
        games_recent:           "Jeux récents",

        games_title_like:       "👍 Ce que j’ai adoré",
        games_title_dislike:    "👎 Ce que j’ai moins aimé",


        // Sekiro 
    
        sekiro_title:           "60 h · ⭐ 19/20 · Janvier 2026",
        sekiro_description:    
        `         
        <p>
            Un énorme coup de cœur, mon jeu préféré à ce jour ! La dynamique des combats, la satisfaction de réussir une parade parfaite et le plaisir de venir à bout d'un boss ont rendu l'expérience exceptionnelle du début à la fin.
            <br>
            Le combat final contre Isshin reste à ce jour mon affrontement de boss préféré parmi tous les jeux de type Souls-like auxquels j'ai joué.
        </p>
        `,

        sekiro_pros: 
        `
            <li>La satisfaction de réaliser une parade.</li>
            <li>La dynamique des combats.</li>
            <li>La fluidité du gameplay.</li>
            <li>La direction artistique asiatique.</li>
            <li>La verticalité de la carte.</li>
        `,
        
        sekiro_cons: 
        `
            <li>La satisfaction de réaliser une parade.</li>
            <li>La dynamique des combats.</li>
            <li>La fluidité du gameplay.</li>
            <li>La direction artistique asiatique.</li>
            <li>La verticalité de la carte.</li>
        `,


        // Inazuma Eleven

        inazuma_title:           "110 h · ⭐ 15/20 · Depuis Novembre 2025",
        inazuma_description:    
        `         
        <p>
            Étant un grand fan de la franchise Inazuma Eleven, j'attendais cette sortie avec beaucoup d'impatience, d'autant plus que je n'avais pas touché à un jeu de la licence depuis l'époque de la DS.
            <br>
            Je n'ai pas été déçu. J'ai consacré une bonne partie du mois de décembre 2025 au jeu et j'ai particulièrement apprécié le mode Histoire, qui est une véritable claque, aussi bien par son scénario que par la qualité de ses cinématiques.
            <br>
            Cependant, le jeu finit par devenir répétitif d'un point de vue gameplay, notamment avec le mode Chronique, et je ne suis pas particulièrement fan du mode en ligne.
            <br>
            Je reviendrai certainement sur le jeu à l'avenir, avec pour objectif de décrocher le trophée Platine !
        </p>
        `,

        inazuma_pros: 
        `
            <li>Cinématiques et musiques exceptionnelles en mode Histoire.</li>
            <li>La narration du mode histoire.</li>
            <li>Gameplay innovant par rapport aux précédents opus sur DS.</li>
        `,
        
        inazuma_cons: 
        `
            <li>Distance d'affichage faible dans l'open world en mode Histoire.</li>
            <li>Faire du pierre, feuille, ciseau une mécanique récurrente du jeu.</li>
            <li>Introduction du mode histoire un peu longue.</li>
            <li>En mode Histoire, lors du recrutement des 5 joueurs il faut faire QUINZE fois le même mini-jeu.</li>
        `,


        // AC Shadows

        ac_shadows_title:           "100 h · ⭐ 12/20 · Novembre 2025",
        ac_shadows_description:    
        `         
        <p>
            Étant un grand fan de la franchise Assassin's Creed depuis petit, je m'étais toujours dit qu'un Assassin's Creed dans un Japon Féodal en incarnant un ninja sera le meilleur Assassin's Creed possible.
            Et bien peut-être mais pas celui-ci en tout cas.
            <br>
            J'ai été globalement déçu par le jeu, autant par l'histoire que par le Gameplay.
            <br>
            Le jeu reste néanmoins très beau visuellement.
        </p>
        `,

        ac_shadows_pros: 
        `
            <li>Très beau graphiquement avec les différentes saisons.</li>
            <li>Très belles tenues.</li>
            <li>Pouvoir changer de Gameplay entre Yasuke et Naoe. Même si pour moi Yasuke n'a rien à faire un jeu Assassin's Creed d'un point de vue Gameplay.</li>
            <li>Combat Mitsuhide, l'alternation entre les deux personnages est agréable.</li>
            <li>Arme BO dans le DLC.</li>
        `,
        
        ac_shadows_cons: 
        `
            <li>Je ne comprends pas l'intêret des raretés de loots si c'est pour avoir un item "légendaire" au niveau 8.</li>
            <li>Carte trop grande, trop de temps de déplacement.</li>
            <li>Les combats de boss sont juste des sacs à PV.</li>
            <li>Histoire plus que classique, histoire de vengance où il faut tuer tous les méchants.</li>
            <li>Boss Yukari dans le DLC, un des pires rythmes que j'ai pu faire lors d'un combat de boss.</li>
        `,


        // Dark Souls 3

        ds3_title:           "71 h · ⭐ 17/20 · Septembre 2025",
        ds3_description:    
        `         
        <p>
            Ayant adoré le premier opus et un peu moins apprécié le deuxième, je me suis lancé dans ce dernier épisode de la franchise avec de grandes attentes, notamment parce qu'il est considéré comme le favori de la communauté.
            <br>
            Et je n'ai pas été déçu ! À mes yeux, il possède la meilleure direction artistique de toute la franchise. Un véritable régal du début à la fin, aussi bien visuellement que dans l'ambiance générale.
            <br>
            Je garde malgré tout une préférence pour Dark Souls I, probablement parce qu'il a été mon premier contact avec la licence et que le sentiment de découverte y était particulièrement fort.
        </p>
        `,

        ds3_pros: 
        `
            <li>La direction artistique.</li>
            <li>La bande son.</li>
            <li>La fluidité des combats.</li>
        `,
        
        ds3_cons: 
        `
            <li>Un peu trop linéaire par moment.</li>
            <li>Les murs qui laissent passer les coups.</li>
            <li>Des feux trop loins de certains boss.</li>
        `,


        // Mafia II

        mafia2_title:           "83 h · ⭐ 15/20 · Septembre 2025",
        mafia2_description:    
        `         
        <p>
            J'avais déjà découvert ce jeu étant plus jeune et j'en gardais un très bon souvenir. Après y avoir rejoué, je trouve qu'il reste un excellent jeu, avec une histoire toujours aussi prenante.
            <br>
            Cependant, je trouve que son gameplay a quelque peu vieilli, notamment au niveau de sa prise en main et de ses mécaniques. C'est peut-être aussi dû au fait que j'ai récemment terminé le premier opus dans sa version remasterisée, ce qui a accentué cette impression.
        </p>
        `,

        mafia2_pros: 
        `
            <li>Une histoire toujours aussi prenante.</li>
            <li>Des personnages mémorables.</li>
            <li>Une excellente bande-son.</li>
        `,
        
        mafia2_cons: 
        `
            <li>Un gameplay qui a mal vieilli.</li>
            <li>Des déplacements parfois rigides.</li>
            <li>Une caméra parfois capricieuse.</li>
        `,


        // Dark Souls 2

        ds2_title:           "92 h · ⭐ 14/20 · Août 2025",
        ds2_description:    
        `         
        <p>
            J'ai globalement apprécié mon expérience sur Dark Souls II. Le jeu propose un univers intéressant, une bonne variété d'environnements et une aventure qui mérite largement d'être découverte.
            <br>
            Cependant, j'ai parfois trouvé la difficulté artificiellement élevée. Certains passages deviennent inutilement frustrants, notamment à cause du nombre parfois démesuré d'ennemis à affronter simultanément. J'ai eu plusieurs fois l'impression que la difficulté reposait davantage sur l'accumulation de mobs que sur de véritables défis de gameplay.
            <br>
            Malgré ces quelques défauts, j'ai pris beaucoup de plaisir à parcourir le jeu et il reste une très bonne expérience dans l'ensemble.
        </p>
        `,

        ds2_pros: 
        `
            <li>La musique de Majula.</li>
            <li>La multitude de chemin possible depuis Majula.</li>
        `,
        
        ds2_cons: 
        `
            <li>Le tombeau des géants.</li>
            <li>Les inconhérences entre les différentes biomes.</li>
            <li>Beaucoup de boss oubliables.</li>
            <li>Le boss de fin.</li>
            <li>L'adaptabilité.</li>
            <li>Trop de mobs à certains endroits.</li>
        `,


        // Mafia I

        mafia1_title:           "25 h · ⭐ 17.5/20 · Juillet 2025",
        mafia1_description:    
        `         
        <p>
            Un énorme coup de cœur ! J'ai énormément apprécié mon expérience notamment grâce à son histoire qui m'a captivé du début à la fin. L'écriture, les personnages et les événements s'enchaînent parfaitement et donnent vraiment envie de découvrir la suite.
            <br>
            Le jeu est également très beau visuellement et le gameplay modernisé apporte un vrai confort par rapport à l'opus original. Une très belle remasterisation qui permet de redécouvrir cette aventure dans d'excellentes conditions.
            <br>
            Mon seul véritable regret concerne la structure du jeu, découpée en chapitres même si les Mafia sont comme ça. J'aurais préféré une expérience davantage orientée open world, avec plus de liberté dans l'exploration de la ville et les activités annexes.
            <br>
            Malgré cela, Mafia reste une expérience que j'ai adorée et que je recommande sans hésiter !
        </p>
        `,

        mafia1_pros: 
        `
            <li>Une histoire captivante du début à la fin.</li>
            <li>Un gameplay modernisé et agréable.</li>
            <li>Une ambiance mafieuse excellente.</li>
        `,
        
        mafia1_cons: 
        `
            <li>Une structure en chapitres trop restrictive.</li>
            <li>Un open world sous-exploité.</li>
        `,


        // Pico Park 2

        picoPark2_title:           "6 h · ⭐ 15/20 · Mai 2025",
        picoPark2_description:    
        `         
        <p>
            Une excellente expérience en multijoueur ! Nous avons joué à 6 avec l'équipe Team Hortons à l'Université de Sherbrooke et avons passé une superbe soirée.
            <br>
            Pico Park 2 est un jeu simple à prendre en main, mais qui demande une bonne dose de communication, de coordination et surtout de patience ! Les nombreux niveaux nous ont offert de bons moments de réflexion, mais surtout de nombreux fous rires.
        </p>
        `,

        picoPark2_pros: 
        `
            <li>Un jeu parfait pour jouer entre amis.</li>
            <li>De nombreux fous rires et situations mémorables.</li>
        `,
        
        picoPark2_cons: 
        `
            <li>Une expérience très dépendante du groupe.</li>
        `,


        // Gris

        gris_title:           "7 h · ⭐ 14/20 · Janvier 2025",
        gris_description:    
        `         
        <p>
            Une très belle expérience ! GRIS est un jeu magnifique, avec une direction artistique qui m'a énormément plu. Le gameplay est assez simple, mais reste satisfaisant tout au long de l'aventure. Un jeu agréable à parcourir, qui mise avant tout sur son ambiance et sa beauté visuelle.
        </p>
        `,

        gris_pros: 
        `
            <li>Une direction artistique magnifique.</li>
            <li>Une superbe ambiance sonore.</li>
        `,
        
        gris_cons: 
        `
            <li>Un manque de challenge à certains moments.</li>
        `,

    
        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------ CONTACTS --------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        contact_title: "Contact",
        contact_info_title: "Informations de contact",
        
        contact_email_label: "Email",
        contact_location_label: "Localisation",
        contact_location_value: "Grenoble, France",
        contact_phone_label: "Téléphone",
        
        contact_linkedin: "Mon LinkedIn",
        
        contact_availability_label: "Disponibilité",
        contact_availability_value: "Mars 2027",
           
    },


    
    en: {
        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ----------------------------------------------------------------------------------- NAVIGATION -------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        nav_about:      "About",
        nav_education:  "Education",
        nav_experience: "Experience",
        nav_games:      "Reviews",
        nav_contact:    "Contact",

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------- ABOUT ----------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        name:           "MARTIN RECHER",
        job:            "Game Developer / Engineer — C++ / Unreal Engine",
        about_title:    "About Me",
        about_p1:       "Passionate about video games from a young age, I grew up exploring many different worlds that gave me wonderful memories and strong emotions, whether experienced alone or shared with friends.",
        about_p2:       "Today, as a game developer / engineer, my goal is to contribute to the creation of games that convey emotions, leave a lasting impression on players, and in turn offer them memorable moments through the projects I take part in.",

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ----------------------------------------------------------------------------------- FORMATION --------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        education_title: "Education",

        edu_1_title:    "Master in Computer Science - Video Game Development",
        edu_1_date:     "September 2024 — May 2025",
        edu_1_location: "Longueuil, Canada",
        edu_1_desc:                 
            `
            <p>
                Intensive training program taught by active professionals from the video game industry. The curriculum combined specialized courses and team-based semester projects, allowing students to work in conditions close to a real production environment. 
                The main areas of training included : 

                <br>
                <br>

                <ul>
                    <li> <strong>Mathematical</strong> and <strong>applied physics concepts</strong> for video games — with     <a  href="https://www.linkedin.com/in/thomas-rouby/"
                                                                                                                                    target="_blank"
                                                                                                                                    rel="noopener noreferrer">
                                                                                                                                        Thomas Rouby.
                                                                                                                                </a>
                    </li>

                    <br>

                    <li> <strong>Specialized programming concepts</strong> for video games — with   <a  href="https://www.linkedin.com/in/patrice-roy-a050b02a4/"
                                                                                                        target="_blank"
                                                                                                        rel="noopener noreferrer">
                                                                                                            Patrice Roy.
                                                                                                    </a>
                    </li>

                    <br>

                    <li> <strong>Applied artificial intelligence</strong> for video games — with    <a  href="https://www.linkedin.com/in/carlecote/"
                                                                                                        target="_blank"
                                                                                                        rel="noopener noreferrer">
                                                                                                            Carle Côté.
                                                                                                    </a>

                    </li>
                    <br>
                    <li> <strong>Gameplay</strong>, <strong>technology watch</strong> in video games & <strong>Unreal Engine</strong> — with    <a  href="https://www.linkedin.com/in/mathieucharron/"
                                                                                                                                                    target="_blank"
                                                                                                                                                    rel="noopener noreferrer">
                                                                                                                                                        Matthieu Charron.
                                                                                                                                                </a>
                    </li>

                    <br>

                    <li> <strong>Fundamental elements of computer graphics</strong> for video games — with  <a  href="https://www.linkedin.com/in/jean-philip-desjardins-4834396/"
                                                                                                                target="_blank"
                                                                                                                rel="noopener noreferrer">
                                                                                                                    Jean-Phillip Desjardins.
                                                                                                            </a>
                    </li>

                    <br>

                    <li> <strong>Digital media integration</strong> for video games — with  <a  href="https://www.linkedin.com/in/brian-mcwilliams-b68b63b8/"
                                                                                                target="_blank"
                                                                                                rel="noopener noreferrer">
                                                                                                    Brian McWilliams.
                                                                                            </a>
                    </li>

                    <br>

                    <li> <strong>Project management</strong> for video games — with    <a  href="https://www.linkedin.com/in/michelcere/"
                                                                                            target="_blank"
                                                                                            rel="noopener noreferrer">
                                                                                                Michel Céré
                                                                                        </a>
                                                                                        &
                                                                                        <a  href="https://www.linkedin.com/in/jeanpierreparra/"
                                                                                            target="_blank"
                                                                                            rel="noopener noreferrer">
                                                                                                Jean-Pierre Parra.
                                                                                        </a>
                    </li>
                </ul>
            </p> 
            `,
    
        edu_2_title:    "Software Engineer - Artificial Intelligence Option",
        edu_2_date:     "September 2022 — May 2025",
        edu_2_location: "Tours, France",
        edu_2_desc:                 
            `
            <p>
                The computer engineering program at Polytech Tours provided me with foundations across all areas of computer science. It also helped me develop autonomy, adaptability, and a ability to learn quickly.
            </p> 
            `,

        edu_3_title:    "Preparatory Engineering School Polytech - Mathematics Option",
        edu_3_date:     "September 2020 — May 2022",
        edu_3_location: "Polytech Clermont-Ferrand, France",
        edu_3_desc:     
            `
            <p>
                Preparatory years for the Polytech engineering program, focused on building scientific foundations, with a specialization in mathematics during the second year.
            </p> 
            `,

        edu_4_title:    "High School Diploma (Science Focus)",
        edu_4_date:     "May 2020",
        edu_4_location: "Lycée Jean-Monnet, Joué-Les-Tours, France",
        edu_4_desc:     
            `
            <p>
                French Scientific Baccalaureate, a high school diploma with a specialization in mathematics, preparing students for scientific higher education.            
            </p> 
            `,

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ---------------------------------------------------------------------------------- EXPERIENCES -------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */

        experience_title: "Professional Experience",
        nav_experience: "Experience",
    
        exp_1_title:    "Developer Engineer C++ / Unreal Engine (Internship)",
        exp_1_company:  "CORYS - Transport Unit",
        exp_1_date:     "July 2025 — January 2026",
        exp_1_location: "Grenoble, France",
        exp_1_desc:     "Tantum autem cuique tribuendum, primum quantum ipse efficere possis, deinde etiam quantum ille quem diligas atque adiuves, sustinere.",

        exp_2_title:    "AI & Software Developer (Internship)",
        exp_2_company:  "CHRU Tours (Hospital)",
        exp_2_date:     "June 2024 — August 2024",
        exp_2_location: "Tours, France",
        exp_2_desc:     "Tantum autem cuique tribuendum, primum quantum ipse efficere possis, deinde etiam quantum ille quem diligas atque adiuves, sustinere.",

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------ PROJETS ---------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
           
        nav_projects: "Projects",
        projects_title: "My Projects",
        projects_school: "School Projects",
        projects_personal: "Personal Projects",
        projects_view: "View project",
    
        proj_1_title: "Unreal Gameplay Project",
        proj_1_date: "2023",
        proj_1_desc: "School project focused on gameplay programming in C++ using Unreal Engine.",
    
        proj_2_title: "Personal AI Project",
        proj_2_date: "2024",
        proj_2_desc: "Personal project exploring AI systems and advanced behaviors in Unreal Engine.",


        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------- GAMES ----------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        games_title:        "Video Games Reviews",
        games_favorites:    "My Favourites Games",
        games_recent:       "Jeux récents",

        /* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------ CONTACTS --------------------------------------------------------------------------------
           ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
        contact_title: "Contact",
        contact_info_title: "Contact Information",

        contact_email_label: "Email",
        contact_location_label: "Location",
        contact_location_value: "Tours, France",
        contact_phone_label: "Phone",

        contact_linkedin: "My LinkedIn",

        contact_availability_label: "Availability",
        contact_availability_value: "Available from March 2026",


    }
};

/*************************************************
 * LANGUAGE SWITCH
 *************************************************/
const langButtons = document.querySelectorAll(".lang-switch button");
const translatableElements = document.querySelectorAll("[data-i18n]");

function setLanguage(lang) {
    // Text only
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // HTML content (paragraphs, links, etc.)
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
        const key = el.dataset.i18nHtml;
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Active button
    document.querySelectorAll(".lang-switch button")
        .forEach(btn => btn.classList.remove("active"));
    document.querySelector(`[data-lang="${lang}"]`).classList.add("active");

    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
}


/*************************************************
 * FADE-IN ANIMATION ON SCROLL
 *************************************************/
const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // perf friendly
            }
        });
    },
    { threshold: 0.2 }
);

fadeElements.forEach(el => observer.observe(el));

/*************************************************
 * EVENTS
 *************************************************/
langButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        setLanguage(btn.dataset.lang);
    });
});

/*************************************************
 * INIT
 *************************************************/
const savedLang = localStorage.getItem("lang") || "fr";
setLanguage(savedLang);

/*************************************************
 * SCROLL SPY - ACTIVE NAV LINK
 *************************************************/
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".top-nav a");

const sectionObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");

                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${id}`
                    );
                });
            }
        });
    },
    {
        rootMargin: "-40% 0px -50% 0px"
    }
);

sections.forEach(section => sectionObserver.observe(section));

/*************************************************
 * PROJECTS ACCORDION
 *************************************************/
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {
    const button = card.querySelector(".project-toggle");

    button.addEventListener("click", () => {
        const isOpen = card.classList.contains("open");

        projectCards.forEach(c => c.classList.remove("open"));

        if (!isOpen) {
            card.classList.add("open");
        }
    });
});

/*************************************************
 * PROJECT MEDIA CAROUSEL + DOTS
 *************************************************/
document.querySelectorAll(".project-card").forEach(card => {
    const mediaItems = card.querySelectorAll(".media-item");
    const prevBtn = card.querySelector(".media-btn.prev");
    const nextBtn = card.querySelector(".media-btn.next");
    const dotsContainer = card.querySelector(".media-dots");

    if (mediaItems.length === 0 || !prevBtn || !nextBtn || !dotsContainer) return;

    let index = 0;
    const dots = [];

    // Create dots
    mediaItems.forEach((_, i) => {
        const dot = document.createElement("div");
        dot.classList.add("media-dot");
        if (i === 0) dot.classList.add("active");

        dot.addEventListener("click", () => {
            index = i;
            showMedia(index);
        });

        dotsContainer.appendChild(dot);
        dots.push(dot);
    });

    function showMedia(i) {
        mediaItems.forEach(item => {
            // Reset YouTube iframe if present
            if (item.classList.contains("youtube")) {
                const iframe = item.querySelector("iframe");
                iframe.src = iframe.src;
            }
            item.classList.remove("active");
        });

        dots.forEach(d => d.classList.remove("active"));

        mediaItems[i].classList.add("active");
        dots[i].classList.add("active");
    }

    prevBtn.addEventListener("click", () => {
        index = (index - 1 + mediaItems.length) % mediaItems.length;
        showMedia(index);
    });

    nextBtn.addEventListener("click", () => {
        index = (index + mediaItems.length + 1) % mediaItems.length;
        showMedia(index);
    });
});

/*************************************************
 * RECENTS GAMES
 *************************************************/

document.querySelectorAll(".recent-game").forEach(game => {
    const btn = game.querySelector(".recent-toggle");

    btn.addEventListener("click", () => {
        const open = game.classList.contains("open");
        document.querySelectorAll(".recent-game")
            .forEach(g => g.classList.remove("open"));
        if (!open) game.classList.add("open");
    });
});

document.querySelectorAll('a[href="#contact"]').forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector("#contact").scrollIntoView({
      behavior: "smooth"
    });
  });
});

const scrollTopBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add("visible");
    } else {
        scrollTopBtn.classList.remove("visible");
    }
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
