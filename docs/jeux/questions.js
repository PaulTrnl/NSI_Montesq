/* =========================================================
   QUESTIONS DU MUR NSI
   ========================================================= */

   const questions = [

    /* =====================================================
       PYTHON
       ===================================================== */

    {
        theme: "Python",
        question: "Que renvoie len([10, 20, 30, 40]) ?",
        reponse: "4"
    },

    {
        theme: "Python",
        question: "Que vaut [x * 2 for x in range(4)] ?",
        reponse: "[0, 2, 4, 6]"
    },
    
    {
        theme: "Python",
        question: "Que vaut 17 % 5 ?",
        reponse: "2"
    },
    
    {
        theme: "Python",
        question: "Quelle est la complexité de l'accès à un élément d'une liste Python par son indice ?",
        reponse: "O(1)"
    },
    
    {
        theme: "Python",
        question: "Quelle différence entre une copie superficielle et une copie profonde d'une structure contenant des listes ?",
        reponse: "La copie profonde recopie également les structures imbriquées"
    },

    {
        theme: "Python",
        question: "Quel symbole permet de commencer un commentaire en Python ?",
        reponse: "#"
    },

    {
        theme: "Python",
        question: "Quel mot-clé permet de définir une fonction ?",
        reponse: "def"
    },

    {
        theme: "Python",
        question: "Que vaut 3 ** 2 en Python ?",
        reponse: "9"
    },

    {
        theme: "Python",
        question: "Que vaut [1, 2, 3][1] ?",
        reponse: "2"
    },

    {
        theme: "Python",
        question: "Que vaut len('NSI') ?",
        reponse: "3"
    },

    {
        theme: "Python",
        question: "Quelle est la différence entre = et == en Python ?",
        reponse: "= affecte une valeur ; == compare deux valeurs"
    },

    {
        theme: "Python",
        question: "Que vaut 10 // 3 ?",
        reponse: "3"
    },

    {
        theme: "Python",
        question: "Que vaut 10 % 3 ?",
        reponse: "1"
    },

    {
        theme: "Python",
        question: "Que vaut [1, 2] + [3, 4] ?",
        reponse: "[1, 2, 3, 4]"
    },


    /* =====================================================
       ALGORITHMIQUE
       ===================================================== */

    {
        theme: "Algorithmique",
        question: "Quelle est la complexité du tri par sélection dans le pire des cas ?",
        reponse: "O(n²)"
    },

    {
        theme: "Algorithmique",
        question: "Quelle est la complexité d'une recherche dichotomique ?",
        reponse: "O(log n)"
    },
    

    {
        theme: "Algorithmique",
        question: "Quel est le principe de la méthode diviser pour régner ?",
        reponse: "Diviser le problème en sous-problèmes plus petits puis combiner les résultats"
    },

    {
        theme: "Algorithmique",
        question: "Quelle est la complexité du tri par insertion dans le pire des cas ?",
        reponse: "O(n²)"
    },

    {
        theme: "Algorithmique",
        question: "Quel algorithme permet de rechercher le plus court chemin dans un graphe pondéré à poids positifs ?",
        reponse: "L'algorithme de Dijkstra"
    },

    {
        theme: "Algorithmique",
        question: "Quelle structure permet de représenter un algorithme sous forme graphique ?",
        reponse: "Un organigramme"
    },

    {
        theme: "Algorithmique",
        question: "Quelle est la complexité d'une boucle qui parcourt exactement n éléments ?",
        reponse: "O(n)"
    },

    {
        theme: "Algorithmique",
        question: "Deux boucles imbriquées parcourant chacune n éléments ont généralement quelle complexité ?",
        reponse: "O(n²)"
    },

    {
        theme: "Algorithmique",
        question: "Un algorithme en O(1) dépend-il de la taille des données ?",
        reponse: "Non, son temps d'exécution est indépendant de n"
    },

    {
        theme: "Algorithmique",
        question: "Quel est le principe général d'un algorithme glouton ?",
        reponse: "Choisir à chaque étape la meilleure décision locale"
    },

    {
        theme: "Algorithmique",
        question: "Un algorithme plus rapide est-il nécessairement meilleur dans tous les cas ?",
        reponse: "Non, cela dépend notamment des contraintes et des ressources utilisées"
    },

    {
        theme: "Algorithmique",
        question: "Quelle complexité est généralement meilleure : O(n) ou O(n²) ?",
        reponse: "O(n)"
    },

    {
        theme: "Algorithmique",
        question: "Peut-on dire qu'un algorithme en O(n²) prend exactement n² opérations ?",
        reponse: "Non, O(n²) donne un ordre de grandeur asymptotique"
    },


    /* =====================================================
       BASES DE DONNÉES
       ===================================================== */

    {
        theme: "Bases de données",
        question: "Quel langage permet d'interroger une base de données relationnelle ?",
        reponse: "SQL"
    },

    {
        theme: "Bases de données",
        question: "Comment appelle-t-on un attribut qui identifie de manière unique une ligne d'une table ?",
        reponse: "Une clé primaire"
    },

    {
        theme: "Bases de données",
        question: "À quoi sert une clé étrangère ?",
        reponse: "À établir une relation entre deux tables"
    },

    {
        theme: "Bases de données",
        question: "Quelle clause SQL permet de regrouper des lignes ayant une même valeur ?",
        reponse: "GROUP BY"
    },
    
    {
        theme: "Bases de données",
        question: "Quelle différence entre WHERE et HAVING ?",
        reponse: "WHERE filtre les lignes ; HAVING filtre les groupes"
    },
    
    {
        theme: "Bases de données",
        question: "Quelle jointure conserve toutes les lignes de la table de gauche, même sans correspondance ?",
        reponse: "LEFT JOIN"
    },
    
    {
        theme: "Bases de données",
        question: "Une clé étrangère peut-elle référencer une clé primaire d'une autre table ?",
        reponse: "Oui"
    },

    {
        theme: "Bases de données",
        question: "Quelle commande SQL permet de récupérer des données ?",
        reponse: "SELECT"
    },

    {
        theme: "Bases de données",
        question: "Quelle commande SQL permet d'ajouter une ligne dans une table ?",
        reponse: "INSERT"
    },

    {
        theme: "Bases de données",
        question: "Quelle commande SQL permet de modifier des données existantes ?",
        reponse: "UPDATE"
    },

    {
        theme: "Bases de données",
        question: "Quelle commande SQL permet de supprimer des lignes ?",
        reponse: "DELETE"
    },

    {
        theme: "Bases de données",
        question: "À quoi sert la clause WHERE ?",
        reponse: "À sélectionner les lignes qui vérifient une condition"
    },

    {
        theme: "Bases de données",
        question: "Quelle clause permet de trier le résultat d'une requête SQL ?",
        reponse: "ORDER BY"
    },

    {
        theme: "Bases de données",
        question: "Pourquoi une clé primaire doit-elle être unique ?",
        reponse: "Pour identifier sans ambiguïté chaque ligne"
    },


    /* =====================================================
   RÉSEAUX — QUESTIONS COMPLÉMENTAIRES
   ===================================================== */

{
    theme: "Réseaux",
    question: "Combien d'octets composent une adresse IPv4 ?",
    reponse: "4 octets"
},

{
    theme: "Réseaux",
    question: "Que signifie la notation CIDR /24 ?",
    reponse: "Les 24 premiers bits de l'adresse correspondent à la partie réseau"
},

{
    theme: "Réseaux",
    question: "Quel est le masque décimal correspondant à /24 ?",
    reponse: "255.255.255.0"
},

{
    theme: "Réseaux",
    question: "À quel réseau appartient l'adresse 192.168.1.25/24 ?",
    reponse: "192.168.1.0/24"
},

{
    theme: "Réseaux",
    question: "Combien de bits restent disponibles pour identifier les machines dans un réseau en /24 ?",
    reponse: "8 bits"
},

{
    theme: "Réseaux",
    question: "Quelle commande permet d'afficher la configuration réseau sous Windows ?",
    reponse: "ipconfig"
},

{
    theme: "Réseaux",
    question: "Quelle commande permet d'afficher les interfaces réseau sous macOS ?",
    reponse: "ifconfig"
},

{
    theme: "Réseaux",
    question: "Quelle adresse utilise principalement un switch pour acheminer les trames ?",
    reponse: "L'adresse MAC"
},

{
    theme: "Réseaux",
    question: "Quelle information un ordinateur utilise-t-il pour savoir si une destination appartient à son réseau local ?",
    reponse: "Le masque de sous-réseau"
},

{
    theme: "Réseaux",
    question: "Que fait un ordinateur lorsque le destinataire appartient à un autre réseau ?",
    reponse: "Il transmet le paquet à sa passerelle par défaut"
},

{
    theme: "Réseaux",
    question: "Que signifie une route directement connectée ?",
    reponse: "Une route vers un réseau auquel une interface du routeur est directement reliée"
},

{
    theme: "Réseaux",
    question: "Que signifie le symbole — dans la colonne prochain saut d'une table de routage ?",
    reponse: "Le réseau est directement connecté au routeur"
},

{
    theme: "Réseaux",
    question: "Que signifie la destination 0.0.0.0/0 dans une table de routage ?",
    reponse: "La route par défaut"
},

{
    theme: "Réseaux",
    question: "À quoi sert la route par défaut d'un routeur ?",
    reponse: "À transmettre les paquets lorsqu'aucune route plus précise ne correspond à leur destination"
},

{
    theme: "Réseaux",
    question: "Que contient une table de routage ?",
    reponse: "Les réseaux de destination, les prochains sauts et les interfaces de sortie"
},

{
    theme: "Réseaux",
    question: "Qu'est-ce que le routage statique ?",
    reponse: "Un routage dans lequel les routes sont configurées manuellement par l'administrateur"
},

{
    theme: "Réseaux",
    question: "Quel est le principal inconvénient du routage statique dans un grand réseau ?",
    reponse: "Il nécessite de configurer et de mettre à jour manuellement de nombreuses routes"
},

{
    theme: "Réseaux",
    question: "Qu'est-ce que le routage dynamique ?",
    reponse: "Un routage dans lequel les routeurs échangent des informations pour construire automatiquement leurs tables de routage"
},

{
    theme: "Réseaux",
    question: "Qu'est-ce qu'une métrique dans un protocole de routage ?",
    reponse: "Une valeur permettant d'évaluer et de comparer les chemins possibles"
},

{
    theme: "Réseaux",
    question: "Que signifie RIP ?",
    reponse: "Routing Information Protocol"
},

{
    theme: "Réseaux",
    question: "Quelle est la métrique utilisée par RIP ?",
    reponse: "Le nombre de sauts"
},

{
    theme: "Réseaux",
    question: "À partir de quel nombre de sauts RIP considère-t-il un réseau comme inaccessible ?",
    reponse: "16 sauts"
},

{
    theme: "Réseaux",
    question: "Quel est le nombre maximal de sauts autorisé pour une route RIP ?",
    reponse: "15 sauts"
},

{
    theme: "Réseaux",
    question: "À quelle fréquence les routeurs RIP échangent-ils périodiquement leurs tables de routage ?",
    reponse: "Toutes les 30 secondes"
},

{
    theme: "Réseaux",
    question: "Que doit faire un routeur RIP lorsqu'il apprend une route annoncée par un voisin ?",
    reponse: "Ajouter 1 à la distance annoncée par le voisin"
},

{
    theme: "Réseaux",
    question: "Que se passe-t-il si RIP découvre une route plus courte vers un réseau déjà connu ?",
    reponse: "Il remplace l'ancienne route par la nouvelle"
},

{
    theme: "Réseaux",
    question: "Que signifie OSPF ?",
    reponse: "Open Shortest Path First"
},

{
    theme: "Réseaux",
    question: "Quelle est la principale différence entre RIP et OSPF ?",
    reponse: "RIP utilise le nombre de sauts tandis qu'OSPF utilise le coût des liaisons"
},

{
    theme: "Réseaux",
    question: "Comment OSPF représente-t-il la topologie d'un réseau ?",
    reponse: "Sous la forme d'un graphe"
},

{
    theme: "Réseaux",
    question: "Que représentent les sommets d'un graphe utilisé par OSPF ?",
    reponse: "Les routeurs"
},

{
    theme: "Réseaux",
    question: "Que représentent les arêtes d'un graphe utilisé par OSPF ?",
    reponse: "Les liaisons entre les routeurs"
},

{
    theme: "Réseaux",
    question: "Comment OSPF détermine-t-il le coût total d'un chemin ?",
    reponse: "En additionnant les coûts de toutes les liaisons traversées"
},

{
    theme: "Réseaux",
    question: "Quel algorithme permet à OSPF de rechercher les chemins de coût minimal ?",
    reponse: "L'algorithme de Dijkstra"
},

{
    theme: "Réseaux",
    question: "Dans l'algorithme de Dijkstra, que représente la valeur initiale attribuée au sommet de départ ?",
    reponse: "Un coût nul"
},

{
    theme: "Réseaux",
    question: "Dans l'algorithme de Dijkstra, que représente le prédécesseur d'un sommet ?",
    reponse: "Le sommet précédent permettant d'obtenir le meilleur chemin connu"
},

{
    theme: "Réseaux",
    question: "Que signifie NAT ?",
    reponse: "Network Address Translation"
},

{
    theme: "Réseaux",
    question: "Quel est le rôle principal du NAT dans un réseau domestique ?",
    reponse: "Traduire les adresses IP privées en adresse IP publique pour communiquer avec Internet"
},

{
    theme: "Réseaux",
    question: "Pourquoi plusieurs ordinateurs d'un réseau local peuvent-ils partager une même adresse IP publique ?",
    reponse: "Grâce à la traduction d'adresses effectuée par le routeur"
},

{
    theme: "Réseaux",
    question: "Que doit conserver une box pour transmettre les réponses aux bonnes machines après une traduction NAT/PAT ?",
    reponse: "Une table de correspondance des traductions"
},

{
    theme: "Réseaux",
    question: "Que signifie PAT ?",
    reponse: "Port Address Translation"
},

{
    theme: "Réseaux",
    question: "Quel élément permet au PAT de différencier les communications de plusieurs machines utilisant la même adresse IP publique ?",
    reponse: "Les numéros de port"
},

{
    theme: "Réseaux",
    question: "Combien de valeurs différentes un numéro de port peut-il prendre ?",
    reponse: "65 536 valeurs, de 0 à 65 535"
},

{
    theme: "Réseaux",
    question: "Quel est le rôle d'un port réseau ?",
    reponse: "Identifier une application ou un service sur une machine"
},

{
    theme: "Réseaux",
    question: "Quel est le port TCP habituellement utilisé par SSH ?",
    reponse: "22"
},

{
    theme: "Réseaux",
    question: "Quel est le port habituellement utilisé par DNS ?",
    reponse: "53"
},

{
    theme: "Réseaux",
    question: "Quel est le port TCP habituellement utilisé par HTTP ?",
    reponse: "80"
},

{
    theme: "Réseaux",
    question: "Quel est le port TCP habituellement utilisé par HTTPS ?",
    reponse: "443"
},

{
    theme: "Réseaux",
    question: "Pourquoi un serveur Web utilise-t-il généralement un port fixe ?",
    reponse: "Pour que les clients sachent à quel port envoyer leurs requêtes"
},

{
    theme: "Réseaux",
    question: "Pourquoi une box doit-elle effectuer une redirection de port pour rendre un serveur local accessible depuis Internet ?",
    reponse: "Pour transmettre les connexions reçues sur un port public vers le serveur du réseau local"
},

{
    theme: "Réseaux",
    question: "Que signifie firewall en français ?",
    reponse: "Pare-feu"
},

{
    theme: "Réseaux",
    question: "Quel est le rôle d'un pare-feu ?",
    reponse: "Contrôler les communications réseau en autorisant ou en bloquant certaines connexions"
},

{
    theme: "Réseaux",
    question: "Sur quels critères un pare-feu peut-il filtrer les communications ?",
    reponse: "Les adresses IP, les protocoles, les ports et le sens de la communication"
},

{
    theme: "Réseaux",
    question: "Une box Internet peut-elle assurer à la fois le routage, le NAT, le PAT et le filtrage par pare-feu ?",
    reponse: "Oui"
},


    /* =====================================================
       CRYPTOGRAPHIE
       ===================================================== */

    {
        theme: "Cryptographie",
        question: "Quelle clé est utilisée pour chiffrer dans un système de chiffrement asymétrique destiné à un destinataire ?",
        reponse: "La clé publique du destinataire"
    },

    {
        theme: "Cryptographie",
        question: "Combien de clés différentes utilise le chiffrement symétrique ?",
        reponse: "Une seule clé"
    },

    {
        theme: "Cryptographie",
        question: "Dans un chiffrement asymétrique, combien de clés possède chaque utilisateur ?",
        reponse: "Deux : une clé publique et une clé privée"
    },

    {
        theme: "Cryptographie",
        question: "La clé privée doit-elle être communiquée aux autres utilisateurs ?",
        reponse: "Non"
    },

    {
        theme: "Cryptographie",
        question: "À quoi sert principalement le chiffrement ?",
        reponse: "À assurer la confidentialité des données"
    },

    {
        theme: "Cryptographie",
        question: "Une fonction de hachage est-elle conçue pour être facilement réversible ?",
        reponse: "Non"
    },

    {
        theme: "Cryptographie",
        question: "À quoi peut servir une fonction de hachage pour stocker des mots de passe ?",
        reponse: "À stocker une empreinte plutôt que le mot de passe en clair"
    },

    {
        theme: "Cryptographie",
        question: "Pour vérifier une signature numérique, utilise-t-on la clé privée du signataire ?",
        reponse: "Non, on utilise sa clé publique"
    },

    {
        theme: "Cryptographie",
        question: "Quel problème principal résout le chiffrement asymétrique par rapport au chiffrement symétrique ?",
        reponse: "L'échange de la clé secrète"
    },

    {
        theme: "Cryptographie",
        question: "HTTPS utilise-t-il uniquement du chiffrement asymétrique pendant toute la communication ?",
        reponse: "Non, il utilise notamment un échange sécurisé puis du chiffrement symétrique"
    },


    /* =====================================================
       INTELLIGENCE ARTIFICIELLE
       ===================================================== */

    {
        theme: "Intelligence artificielle",
        question: "Que signifie l'acronyme IA ?",
        reponse: "Intelligence artificielle"
    },

    {
        theme: "Intelligence artificielle",
        question: "Dans le machine learning, comment appelle-t-on les données utilisées pour entraîner un modèle ?",
        reponse: "Les données d'entraînement"
    },

    {
        theme: "Intelligence artificielle",
        question: "Qu'est-ce qu'un modèle en apprentissage automatique ?",
        reponse: "Un système appris à partir de données pour réaliser une tâche"
    },

    {
        theme: "Intelligence artificielle",
        question: "À quoi sert un jeu de données de test ?",
        reponse: "À évaluer le modèle sur des données qu'il n'a pas utilisées pour son entraînement"
    },

    {
        theme: "Intelligence artificielle",
        question: "Qu'est-ce que le surapprentissage ?",
        reponse: "Lorsque le modèle apprend trop précisément les données d'entraînement et généralise mal"
    },

    {
        theme: "Intelligence artificielle",
        question: "Dans un apprentissage supervisé, les données d'entraînement sont-elles généralement associées à des réponses attendues ?",
        reponse: "Oui"
    },

    {
        theme: "Intelligence artificielle",
        question: "Qu'est-ce qu'une classification ?",
        reponse: "Attribuer une donnée à une catégorie"
    },

    {
        theme: "Intelligence artificielle",
        question: "Prédire le prix d'une maison est-il un problème de classification ?",
        reponse: "Non, c'est généralement un problème de régression"
    },

    {
        theme: "Intelligence artificielle",
        question: "Un modèle d'IA donne-t-il nécessairement une réponse correcte ?",
        reponse: "Non"
    },

    {
        theme: "Intelligence artificielle",
        question: "Pourquoi sépare-t-on les données d'entraînement et de test ?",
        reponse: "Pour évaluer la capacité du modèle à généraliser"
    },


    /* =====================================================
       STRUCTURES DE DONNÉES
       ===================================================== */

    {
        theme: "Structures de données",
        question: "Quelle structure fonctionne selon le principe LIFO ?",
        reponse: "Une pile"
    },

    {
        theme: "Structures de données",
        question: "Quelle structure fonctionne selon le principe FIFO ?",
        reponse: "Une file"
    },

    {
        theme: "Structures de données",
        question: "Dans une pile, où ajoute-t-on un nouvel élément ?",
        reponse: "Au sommet de la pile"
    },

    {
        theme: "Structures de données",
        question: "Quelle structure permet généralement d'accéder au sommet en temps constant ?",
        reponse: "Une pile"
    },
    
    {
        theme: "Structures de données",
        question: "Quelle structure est adaptée à un parcours en largeur d'un graphe ?",
        reponse: "Une file"
    },
    
    {
        theme: "Structures de données",
        question: "Quelle structure est utilisée par un algorithme de parcours en profondeur récursif ?",
        reponse: "Une pile d'appels"
    },

    {
        theme: "Structures de données",
        question: "Dans une file, quel élément est retiré en premier ?",
        reponse: "Le plus ancien"
    },

    {
        theme: "Structures de données",
        question: "Quelle structure est adaptée à la gestion d'une file d'attente ?",
        reponse: "Une file"
    },

    {
        theme: "Structures de données",
        question: "Quelle structure est naturellement adaptée à la gestion des appels récursifs ?",
        reponse: "Une pile"
    },

    {
        theme: "Structures de données",
        question: "Une liste Python est-elle nécessairement une liste chaînée ?",
        reponse: "Non"
    },

    {
        theme: "Structures de données",
        question: "Quel avantage présente une structure de données adaptée au problème ?",
        reponse: "Elle peut rendre les opérations plus efficaces"
    },

    {
        theme: "Structures de données",
        question: "Dans une pile vide, peut-on retirer un élément ?",
        reponse: "Non"
    },

    {
        theme: "Structures de données",
        question: "Une file respecte-t-elle le principe LIFO ?",
        reponse: "Non, elle respecte FIFO"
    },


    /* =====================================================
       Paradigmes
       ===================================================== */

    {
        theme: "Paradigmes de programmation",
        question: "Que signifie POO ?",
        reponse: "Programmation orientée objet"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Comment appelle-t-on le modèle permettant de créer des objets ?",
        reponse: "Une classe"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Que devient un itérateur après avoir été entièrement parcouru ?",
        reponse: "Il est épuisé"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Quel est le paradigme privilégiant la modification explicite de l'état du programme ?",
        reponse: "La programmation impérative"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Pourquoi une fonction qui utilise une variable globale peut-elle ne pas être pure ?",
        reponse: "Son résultat peut dépendre d'un état extérieur à ses paramètres"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Une fonction qui modifie une liste reçue en paramètre peut-elle être pure ?",
        reponse: "Non"
    },
    

    {
        theme: "Paradigmes de programmation",
        question: "Comment appelle-t-on une instance d'une classe ?",
        reponse: "Un objet"
    },

    {
        theme: "Paradigmes de programmation",
        question: "À quoi sert la méthode __init__ en Python ?",
        reponse: "À initialiser un objet lors de sa création"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Que représente généralement self dans une méthode Python ?",
        reponse: "L'objet sur lequel la méthode est appelée"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Une classe peut-elle créer plusieurs objets ?",
        reponse: "Oui"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Une classe et un objet sont-ils la même chose ?",
        reponse: "Non"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Comment appelle-t-on une variable appartenant à un objet ?",
        reponse: "Un attribut"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Comment appelle-t-on une fonction définie dans une classe ?",
        reponse: "Une méthode"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Quels sont les trois paradigmes de programmation étudiés en Terminale NSI ?",
        reponse: "La programmation impérative, la programmation fonctionnelle et la programmation orientée objet"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Quel paradigme décrit un programme comme une suite d'instructions modifiant un état ?",
        reponse: "La programmation impérative"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Une fonction peut-elle être considérée comme une donnée en programmation fonctionnelle ?",
        reponse: "Oui"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Comment appelle-t-on une fonction qui reçoit une autre fonction en argument ou renvoie une fonction ?",
        reponse: "Une fonction d'ordre supérieur"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Comment appelle-t-on une fonction qui peut être utilisée comme une valeur ou passée en argument à une autre fonction ?",
        reponse: "Une fonction de première classe"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Qu'est-ce qu'une fonction pure ?",
        reponse: "Une fonction dont le résultat dépend uniquement de ses paramètres et qui n'a pas d'effet de bord"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Une fonction pure peut-elle modifier une variable globale ?",
        reponse: "Non"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Une fonction pure peut-elle produire un affichage avec print() ?",
        reponse: "Non"
    },
    
    {
        theme: "Paradigmes de programmation",
        question: "Qu'appelle-t-on un effet de bord ?",
        reponse: "Une modification de l'état du programme ou une interaction avec l'extérieur d'une fonction"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Modifier une liste reçue en paramètre constitue-t-il un effet de bord ?",
        reponse: "Oui"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Une fonction qui retourne toujours le même résultat pour les mêmes paramètres est-elle nécessairement pure ?",
        reponse: "Non, elle ne doit également pas avoir d'effet de bord"
    },

    {
        theme: "Paradigmes de programmation",
        question: "À quoi sert la fonction map en programmation fonctionnelle ?",
        reponse: "À appliquer une fonction à chaque élément d'un itérable"
    },

    {
        theme: "Paradigmes de programmation",
        question: "À quoi sert la fonction filter en programmation fonctionnelle ?",
        reponse: "À sélectionner les éléments qui vérifient une condition"
    },

    {
        theme: "Paradigmes de programmation",
        question: "À quoi sert la fonction reduce en programmation fonctionnelle ?",
        reponse: "À combiner les éléments d'un itérable pour obtenir une seule valeur"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Que renvoie map en Python ?",
        reponse: "Un itérateur"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Que renvoie filter en Python ?",
        reponse: "Un itérateur"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Un itérateur peut-il être parcouru plusieurs fois sans être recréé ?",
        reponse: "Non"
    },

    {
        theme: "Paradigmes de programmation",
        question: "La programmation fonctionnelle interdit-elle complètement les boucles en Python ?",
        reponse: "Non"
    },

    {
        theme: "Paradigmes de programmation",
        question: "La présence d'une fonction def signifie-t-elle qu'un programme est impératif ?",
        reponse: "Non"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Un même programme Python peut-il utiliser plusieurs paradigmes de programmation ?",
        reponse: "Oui"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Quel est le rôle principal d'une classe ?",
        reponse: "Définir la structure et le comportement des objets qui en sont issus"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Deux objets issus de la même classe peuvent-ils avoir des attributs différents ?",
        reponse: "Oui"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Quel paradigme cherche principalement à décrire comment un résultat est obtenu étape par étape ?",
        reponse: "La programmation impérative"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Quel paradigme cherche davantage à décrire les transformations appliquées aux données ?",
        reponse: "La programmation fonctionnelle"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Quel type de programmation utilise particulièrement les fonctions map, filter et reduce ?",
        reponse: "La programmation fonctionnelle"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Pourquoi peut-on considérer map comme une fonction d'ordre supérieur ?",
        reponse: "Parce qu'elle reçoit une fonction en argument"
    },

    {
        theme: "Paradigmes de programmation",
        question: "Quelle est la principale différence entre une classe et un objet ?",
        reponse: "La classe définit un modèle tandis que l'objet est une instance de cette classe"
    },


    /* =====================================================
       ARCHITECTURE
       ===================================================== */

    {
        theme: "Architecture",
        question: "Quels sont les deux grands types de mémoire dans l'architecture de von Neumann ?",
        reponse: "La mémoire contenant les données et les instructions"
    },

    {
        theme: "Architecture",
        question: "Quel composant réalise les calculs et exécute les instructions ?",
        reponse: "Le processeur"
    },

    {
        theme: "Architecture",
        question: "Que signifie CPU ?",
        reponse: "Central Processing Unit"
    },

    {
        theme: "Architecture",
        question: "Quel composant permet de conserver les données même lorsque l'ordinateur est éteint ?",
        reponse: "Une mémoire non volatile, comme un SSD"
    },

    {
        theme: "Architecture",
        question: "La RAM est-elle une mémoire volatile ?",
        reponse: "Oui"
    },

    {
        theme: "Architecture",
        question: "Le processeur contient-il une mémoire appelée registres ?",
        reponse: "Oui"
    },

    {
        theme: "Architecture",
        question: "À quoi sert la mémoire RAM ?",
        reponse: "À stocker temporairement les programmes et données utilisés"
    },

    {
        theme: "Architecture",
        question: "Le processeur exécute-t-il directement un programme Python ?",
        reponse: "Non, Python doit notamment être interprété ou traduit en instructions exécutables"
    },

    {
        theme: "Architecture",
        question: "Quel est le rôle de l'unité de contrôle du processeur ?",
        reponse: "Elle contrôle et coordonne l'exécution des instructions"
    },

    {
        theme: "Architecture",
        question: "Un SSD est-il une mémoire volatile ?",
        reponse: "Non"
    },


    /* =====================================================
       DONNÉES
       ===================================================== */

    {
        theme: "Données",
        question: "Quel format est couramment utilisé pour représenter des données structurées sous forme texte ?",
        reponse: "JSON"
    },

    {
        theme: "Données",
        question: "Que signifie CSV ?",
        reponse: "Comma-Separated Values"
    },

    {
        theme: "Données",
        question: "Dans un fichier CSV, les colonnes sont-elles nécessairement séparées par une virgule ?",
        reponse: "Non, le séparateur peut être différent, par exemple un point-virgule"
    },

    {
        theme: "Données",
        question: "JSON représente-t-il naturellement des données sous forme de paires clé-valeur ?",
        reponse: "Oui"
    },

    {
        theme: "Données",
        question: "Dans un tableau de données, que représente généralement une ligne ?",
        reponse: "Un enregistrement ou une observation"
    },

    {
        theme: "Données",
        question: "Qu'est-ce qu'une donnée structurée ?",
        reponse: "Une donnée organisée selon une structure définie"
    },

    {
        theme: "Données",
        question: "Un fichier CSV peut-il contenir plusieurs types de données dans une même ligne ?",
        reponse: "Oui"
    },

    {
        theme: "Données",
        question: "Quel type Python est particulièrement adapté pour représenter une association clé-valeur ?",
        reponse: "Un dictionnaire"
    },

    {
        theme: "Données",
        question: "Une donnée peut-elle être considérée comme une information sans contexte ?",
        reponse: "Pas nécessairement, le contexte est important pour interpréter une donnée"
    },

    {
        theme: "Données",
        question: "Quel est l'intérêt principal de structurer des données ?",
        reponse: "Faciliter leur stockage, leur traitement et leur exploitation"
    },


    /* =====================================================
       RECHERCHE
       ===================================================== */

    {
        theme: "Recherche",
        question: "Quelle est la complexité d'une recherche dichotomique dans un tableau trié ?",
        reponse: "O(log n)"
    },

    {
        theme: "Recherche",
        question: "La recherche dichotomique nécessite-t-elle que les données soient triées ?",
        reponse: "Oui"
    },

    {
        theme: "Recherche",
        question: "Quelle est la complexité d'une recherche séquentielle dans le pire des cas ?",
        reponse: "O(n)"
    },

    {
        theme: "Recherche",
        question: "Une recherche dichotomique peut-elle fonctionner sur un tableau non trié ?",
        reponse: "Non"
    },

    {
        theme: "Recherche",
        question: "Quel élément examine-t-on généralement en premier lors d'une recherche dichotomique ?",
        reponse: "L'élément du milieu"
    },

    {
        theme: "Recherche",
        question: "Lors d'une recherche dichotomique, que fait-on après avoir comparé la valeur recherchée à la valeur centrale ?",
        reponse: "On élimine la moitié du tableau"
    },

    {
        theme: "Recherche",
        question: "Une recherche séquentielle nécessite-t-elle que les données soient triées ?",
        reponse: "Non"
    },

    {
        theme: "Recherche",
        question: "Pour n = 1 000 000, une recherche dichotomique examine-t-elle environ un million d'éléments ?",
        reponse: "Non, environ log₂(1 000 000), soit environ 20"
    },

    {
        theme: "Recherche",
        question: "La recherche dichotomique est-elle généralement plus rapide que la recherche séquentielle sur de grandes données triées ?",
        reponse: "Oui"
    },

    {
        theme: "Recherche",
        question: "Peut-on utiliser directement une recherche dichotomique sur une liste Python non triée ?",
        reponse: "Non"
    },


    /* =====================================================
       SYSTÈMES
       ===================================================== */

    {
        theme: "Systèmes",
        question: "Quel logiciel permet de gérer les ressources matérielles d'un ordinateur ?",
        reponse: "Le système d'exploitation"
    },

    {
        theme: "Systèmes",
        question: "Donnez un exemple de système d'exploitation.",
        reponse: "Windows, macOS ou Linux"
    },

    {
        theme: "Systèmes",
        question: "Quel est le rôle principal d'un système d'exploitation ?",
        reponse: "Gérer les ressources matérielles et fournir des services aux programmes"
    },

    {
        theme: "Systèmes",
        question: "Linux est-il un système d'exploitation ?",
        reponse: "Oui"
    },

    {
        theme: "Systèmes",
        question: "Un programme peut-il utiliser directement le matériel sans passer par le système d'exploitation ?",
        reponse: "En général, non"
    },

    {
        theme: "Systèmes",
        question: "Qu'est-ce qu'un processus ?",
        reponse: "Un programme en cours d'exécution"
    },

    {
        theme: "Systèmes",
        question: "Deux processus peuvent-ils s'exécuter en même temps sur un ordinateur multicœur ?",
        reponse: "Oui"
    },

    {
        theme: "Systèmes",
        question: "À quoi sert un système de fichiers ?",
        reponse: "À organiser et gérer les fichiers sur un support de stockage"
    },

    {
        theme: "Systèmes",
        question: "Un fichier supprimé est-il nécessairement immédiatement détruit physiquement du disque ?",
        reponse: "Non"
    },

    {
        theme: "Systèmes",
        question: "Le système d'exploitation est-il un matériel informatique ?",
        reponse: "Non, c'est un logiciel"
    },


    /* =====================================================
       WEB
       ===================================================== */

    {
        theme: "Web",
        question: "Que signifie HTML ?",
        reponse: "HyperText Markup Language"
    },

    {
        theme: "Web",
        question: "Quel protocole sécurisé est utilisé pour accéder à un site Web ?",
        reponse: "HTTPS"
    },

    {
        theme: "Web",
        question: "Que signifie CSS ?",
        reponse: "Cascading Style Sheets"
    },

    {
        theme: "Web",
        question: "Quel langage permet principalement de programmer le comportement dynamique d'une page Web côté navigateur ?",
        reponse: "JavaScript"
    },

    {
        theme: "Web",
        question: "HTML est-il un langage de programmation ?",
        reponse: "Non, c'est un langage de balisage"
    },

    {
        theme: "Web",
        question: "Quel protocole permet à un navigateur de demander une ressource à un serveur Web ?",
        reponse: "HTTP"
    },

    {
        theme: "Web",
        question: "HTTPS chiffre-t-il les échanges entre le navigateur et le serveur ?",
        reponse: "Oui"
    },

    {
        theme: "Web",
        question: "Un cookie est-il nécessairement un virus ?",
        reponse: "Non"
    },

    {
        theme: "Web",
        question: "Le navigateur est-il le serveur qui héberge une page Web ?",
        reponse: "Non"
    },

    {
        theme: "Web",
        question: "Quel langage est principalement utilisé pour décrire la structure d'une page Web ?",
        reponse: "HTML"
    },


    /* =====================================================
       GRAPHES
       ===================================================== */

    {
        theme: "Graphes",
        question: "Comment appelle-t-on les éléments d'un graphe reliés entre eux ?",
        reponse: "Des sommets"
    },

    {
        theme: "Graphes",
        question: "Comment appelle-t-on les relations entre les sommets d'un graphe ?",
        reponse: "Des arêtes"
    },

    {
        theme: "Graphes",
        question: "Comment appelle-t-on une arête possédant une direction ?",
        reponse: "Un arc"
    },

    {
        theme: "Graphes",
        question: "Dans un graphe non orienté, une arête possède-t-elle une direction ?",
        reponse: "Non"
    },

    {
        theme: "Graphes",
        question: "Comment appelle-t-on le nombre d'arêtes reliées à un sommet dans un graphe non orienté ?",
        reponse: "Le degré du sommet"
    },

    {
        theme: "Graphes",
        question: "Un graphe peut-il contenir plusieurs arêtes entre deux mêmes sommets ?",
        reponse: "Oui, selon le modèle de graphe utilisé"
    },

    {
        theme: "Graphes",
        question: "Qu'est-ce qu'un graphe pondéré ?",
        reponse: "Un graphe dont les arêtes ou arcs possèdent des poids"
    },

    {
        theme: "Graphes",
        question: "Une matrice d'adjacence permet-elle de représenter un graphe ?",
        reponse: "Oui"
    },

    {
        theme: "Graphes",
        question: "Une liste d'adjacence permet-elle également de représenter un graphe ?",
        reponse: "Oui"
    },

    {
        theme: "Graphes",
        question: "Dans un graphe orienté, le chemin A → B implique-t-il nécessairement B → A ?",
        reponse: "Non"
    },


    /* =====================================================
       RÉCURSIVITÉ
       ===================================================== */

    {
        theme: "Récursivité",
        question: "Qu'est-ce qu'une fonction récursive ?",
        reponse: "Une fonction qui s'appelle elle-même"
    },

    {
        theme: "Récursivité",
        question: "Que doit généralement contenir une fonction récursive pour éviter une récursion infinie ?",
        reponse: "Un cas de base"
    },

    {
        theme: "Récursivité",
        question: "Une fonction récursive peut-elle avoir plusieurs cas de base ?",
        reponse: "Oui"
    },

    {
        theme: "Récursivité",
        question: "La récursivité utilise-t-elle une pile d'appels ?",
        reponse: "Oui"
    },

    {
        theme: "Récursivité",
        question: "Que se passe-t-il si une fonction récursive n'atteint jamais son cas de base ?",
        reponse: "La récursion continue jusqu'à une erreur ou un dépassement de pile"
    },

    {
        theme: "Récursivité",
        question: "Une boucle peut-elle parfois remplacer une fonction récursive ?",
        reponse: "Oui"
    },

    {
        theme: "Récursivité",
        question: "Une fonction récursive doit-elle obligatoirement s'appeler directement elle-même ?",
        reponse: "Non, elle peut aussi être indirectement récursive"
    },

    {
        theme: "Récursivité",
        question: "La fonction factorielle peut-elle être définie récursivement ?",
        reponse: "Oui"
    },

    {
        theme: "Récursivité",
        question: "Quel est le cas de base classique de la factorielle récursive ?",
        reponse: "0! = 1"
    },

    {
        theme: "Récursivité",
        question: "Une récursion est-elle toujours plus efficace qu'une boucle ?",
        reponse: "Non"
    },


    /* =====================================================
       RÉCURSIVITÉ — QUESTIONS COMPLÉMENTAIRES
       ===================================================== */

    {
        theme: "Récursivité",
        question: "Dans une fonction récursive, à quoi sert le cas récursif ?",
        reponse: "À réduire le problème en un ou plusieurs problèmes plus petits du même type"
    },

    {
        theme: "Récursivité",
        question: "À quoi sert le cas de base dans une fonction récursive ?",
        reponse: "À arrêter les appels récursifs et fournir directement un résultat"
    },

    {
        theme: "Récursivité",
        question: "Dans une récursion correcte, que doit-il arriver à chaque appel récursif pour garantir l'arrêt ?",
        reponse: "Le problème doit se rapprocher d'un cas de base"
    },

    {
        theme: "Récursivité",
        question: "Que renvoie cette fonction : def f(n): return 1 if n == 0 else n * f(n-1) ; f(4) ?",
        reponse: "24"
    },

    {
        theme: "Récursivité",
        question: "Que renvoie une fonction récursive qui calcule la somme de 1 à n pour n = 4 ?",
        reponse: "10"
    },

    {
        theme: "Récursivité",
        question: "Combien d'appels à f sont effectués, cas de base compris, par f(3) si f(n) appelle f(n-1) jusqu'à 0 ?",
        reponse: "4 appels : f(3), f(2), f(1) et f(0)"
    },

    {
        theme: "Récursivité",
        question: "Dans quel ordre les résultats sont-ils généralement renvoyés lors du dépilement des appels récursifs ?",
        reponse: "Du dernier appel effectué vers le premier appel"
    },

    {
        theme: "Récursivité",
        question: "Que contient la pile d'appels pendant l'exécution d'une fonction récursive ?",
        reponse: "Les informations nécessaires pour reprendre chaque appel, notamment ses paramètres et variables locales"
    },

    {
        theme: "Récursivité",
        question: "Qu'appelle-t-on la profondeur de récursion ?",
        reponse: "Le nombre maximal d'appels récursifs simultanément présents dans la pile"
    },

    {
        theme: "Récursivité",
        question: "Quelle erreur Python peut apparaître lorsque la profondeur maximale de récursion est dépassée ?",
        reponse: "RecursionError"
    },

    {
        theme: "Récursivité",
        question: "Une fonction récursive terminale effectue-t-elle encore un calcul après le retour de son appel récursif ?",
        reponse: "Non, l'appel récursif constitue sa dernière opération"
    },

    {
        theme: "Récursivité",
        question: "La récursivité terminale est-elle automatiquement optimisée par Python ?",
        reponse: "Non"
    },

    {
        theme: "Récursivité",
        question: "Quel est le principal risque d'une fonction récursive qui ne modifie pas son paramètre vers le cas de base ?",
        reponse: "Elle peut provoquer une récursion infinie"
    },

    {
        theme: "Récursivité",
        question: "La suite de Fibonacci peut-elle être définie par récurrence ?",
        reponse: "Oui, avec deux cas initiaux et une relation faisant intervenir les deux termes précédents"
    },

    {
        theme: "Récursivité",
        question: "Quels sont les deux premiers termes usuels de la suite de Fibonacci avec F(0) = 0 ?",
        reponse: "F(0) = 0 et F(1) = 1"
    },

    {
        theme: "Récursivité",
        question: "Avec F(0) = 0 et F(1) = 1, que vaut F(6) ?",
        reponse: "8"
    },

    {
        theme: "Récursivité",
        question: "Pourquoi l'implémentation récursive naïve de Fibonacci est-elle peu efficace ?",
        reponse: "Parce qu'elle recalcule plusieurs fois les mêmes termes"
    },

    {
        theme: "Récursivité",
        question: "Comment peut-on éviter les recalculs dans une fonction récursive de Fibonacci ?",
        reponse: "En mémorisant les résultats déjà calculés, par exemple avec la mémoïsation"
    },

    {
        theme: "Récursivité",
        question: "Qu'est-ce que la mémoïsation ?",
        reponse: "Une technique qui mémorise les résultats d'appels pour éviter de refaire les mêmes calculs"
    },

    {
        theme: "Récursivité",
        question: "Une fonction récursive peut-elle résoudre un problème en divisant les données en deux sous-problèmes ?",
        reponse: "Oui, c'est notamment le principe de certains algorithmes diviser pour régner"
    },

    {
        theme: "Récursivité",
        question: "Quelle différence y a-t-il entre récursivité directe et récursivité indirecte ?",
        reponse: "En récursivité directe, une fonction s'appelle elle-même ; en récursivité indirecte, plusieurs fonctions s'appellent en cycle"
    },

    {
        theme: "Récursivité",
        question: "Pour parcourir récursivement une liste, quel cas de base peut-on utiliser ?",
        reponse: "Le cas où la liste est vide"
    },

    {
        theme: "Récursivité",
        question: "Dans une fonction récursive qui traite une liste, pourquoi peut-on utiliser la liste privée de son premier élément ?",
        reponse: "Pour traiter un sous-problème plus petit"
    },

    {
        theme: "Récursivité",
        question: "Une fonction récursive peut-elle renvoyer le résultat d'un appel récursif ?",
        reponse: "Oui"
    },

    {
        theme: "Récursivité",
        question: "Pourquoi faut-il vérifier les cas limites lors de l'écriture d'une fonction récursive ?",
        reponse: "Pour garantir un résultat correct et éviter les appels qui ne terminent pas"
    },


    /* =====================================================
       ARBRES — QUESTIONS COMPLÉMENTAIRES
       ===================================================== */

    {
        theme: "Arbres",
        question: "Qu'est-ce qu'un arbre en informatique ?",
        reponse: "Une structure de données hiérarchique composée de nœuds reliés par des arêtes"
    },

    {
        theme: "Arbres",
        question: "Comment appelle-t-on le premier nœud d'un arbre ?",
        reponse: "La racine"
    },

    {
        theme: "Arbres",
        question: "Comment appelle-t-on un nœud qui n'a pas de parent ?",
        reponse: "La racine"
    },

    {
        theme: "Arbres",
        question: "Comment appelle-t-on les nœuds directement issus d'un même nœud ?",
        reponse: "Ses fils, ou ses enfants"
    },

    {
        theme: "Arbres",
        question: "Comment appelle-t-on le nœud dont provient un autre nœud ?",
        reponse: "Son parent"
    },

    {
        theme: "Arbres",
        question: "Comment appelle-t-on un nœud qui ne possède aucun enfant ?",
        reponse: "Une feuille"
    },

    {
        theme: "Arbres",
        question: "Qu'est-ce que la profondeur d'un nœud dans un arbre ?",
        reponse: "Le nombre d'arêtes entre la racine et ce nœud"
    },

    {
        theme: "Arbres",
        question: "Quelle est la profondeur de la racine ?",
        reponse: "0"
    },

    {
        theme: "Arbres",
        question: "Qu'appelle-t-on la hauteur d'un arbre, si la hauteur est comptée en nombre d'arêtes ?",
        reponse: "La profondeur maximale de ses feuilles"
    },

    {
        theme: "Arbres",
        question: "Combien de parents possède chaque nœud d'un arbre, à l'exception de la racine ?",
        reponse: "Un seul"
    },

    {
        theme: "Arbres",
        question: "Un arbre non vide possède-t-il nécessairement une racine ?",
        reponse: "Oui"
    },

    {
        theme: "Arbres",
        question: "Dans un arbre, peut-il exister un cycle ?",
        reponse: "Non"
    },

    {
        theme: "Arbres",
        question: "Combien d'arêtes possède un arbre comportant n sommets ?",
        reponse: "n - 1 arêtes"
    },

    {
        theme: "Arbres",
        question: "Qu'est-ce qu'un arbre binaire ?",
        reponse: "Un arbre dans lequel chaque nœud possède au plus deux enfants"
    },

    {
        theme: "Arbres",
        question: "Comment nomme-t-on les deux enfants possibles d'un nœud dans un arbre binaire ?",
        reponse: "Le fils gauche et le fils droit"
    },

    {
        theme: "Arbres",
        question: "Un nœud d'un arbre binaire peut-il n'avoir qu'un seul enfant ?",
        reponse: "Oui"
    },

    {
        theme: "Arbres",
        question: "Qu'est-ce qu'un arbre binaire de recherche ?",
        reponse: "Un arbre binaire organisé pour faciliter la recherche : les valeurs du sous-arbre gauche sont inférieures à la valeur du nœud et celles du sous-arbre droit sont supérieures, selon la convention choisie"
    },

    {
        theme: "Arbres",
        question: "Dans un arbre binaire de recherche, où cherche-t-on une valeur inférieure à celle de la racine ?",
        reponse: "Dans le sous-arbre gauche"
    },

    {
        theme: "Arbres",
        question: "Dans un arbre binaire de recherche, où cherche-t-on une valeur supérieure à celle de la racine ?",
        reponse: "Dans le sous-arbre droit"
    },

    {
        theme: "Arbres",
        question: "Quel est le parcours d'un arbre binaire qui visite le nœud, puis le sous-arbre gauche, puis le sous-arbre droit ?",
        reponse: "Le parcours préfixe"
    },

    {
        theme: "Arbres",
        question: "Quel est le parcours d'un arbre binaire qui visite le sous-arbre gauche, puis le nœud, puis le sous-arbre droit ?",
        reponse: "Le parcours infixe"
    },

    {
        theme: "Arbres",
        question: "Quel est le parcours d'un arbre binaire qui visite le sous-arbre gauche, puis le sous-arbre droit, puis le nœud ?",
        reponse: "Le parcours postfixe"
    },

    {
        theme: "Arbres",
        question: "Quel ordre de visite donne les valeurs triées dans un arbre binaire de recherche ?",
        reponse: "Le parcours infixe"
    },

    {
        theme: "Arbres",
        question: "Quel type de parcours visite les nœuds niveau par niveau ?",
        reponse: "Le parcours en largeur"
    },

    {
        theme: "Arbres",
        question: "Quelle structure de données utilise-t-on généralement pour parcourir un arbre en largeur ?",
        reponse: "Une file"
    },

    {
        theme: "Arbres",
        question: "Quelle structure de données est utilisée implicitement par un parcours récursif en profondeur ?",
        reponse: "La pile d'appels"
    },

    {
        theme: "Arbres",
        question: "Quel est le nombre maximal de nœuds au niveau d'indice k dans un arbre binaire, avec la racine au niveau 0 ?",
        reponse: "2^k"
    },

    {
        theme: "Arbres",
        question: "Quelle est la hauteur minimale possible d'un arbre binaire contenant n nœuds ?",
        reponse: "Elle est de l'ordre de log₂(n) lorsque l'arbre est équilibré"
    },

    {
        theme: "Arbres",
        question: "Pourquoi un arbre binaire de recherche déséquilibré peut-il être moins efficace ?",
        reponse: "Parce que sa hauteur peut devenir proche de n et les recherches peuvent alors prendre un temps linéaire"
    },

    {
        theme: "Arbres",
        question: "Quelle est la complexité moyenne d'une recherche dans un arbre binaire de recherche équilibré ?",
        reponse: "O(log n)"
    },

    {
        theme: "Arbres",
        question: "Quelle est la complexité dans le pire des cas d'une recherche dans un arbre binaire de recherche dégénéré ?",
        reponse: "O(n)"
    },

    {
        theme: "Arbres",
        question: "Comment peut-on représenter simplement un arbre binaire en Python ?",
        reponse: "Avec des objets ou des dictionnaires contenant une valeur et des références vers les sous-arbres gauche et droit"
    },

    {
        theme: "Arbres",
        question: "Un sous-arbre possède-t-il lui-même une structure d'arbre ?",
        reponse: "Oui"
    },

    {
        theme: "Arbres",
        question: "Pourquoi les arbres se prêtent-ils bien à la récursivité ?",
        reponse: "Parce que chaque sous-arbre est lui-même un arbre"
    },

    {
        theme: "Arbres",
        question: "Dans un arbre, comment appelle-t-on le chemin entre la racine et un nœud ?",
        reponse: "Le chemin de la racine à ce nœud"
    },

    {
        theme: "Arbres",
        question: "Un arbre comportant un seul nœud a-t-il une hauteur de 0 si l'on compte les arêtes ?",
        reponse: "Oui"
    },


    /* =====================================================
       GRAPHES — QUESTIONS COMPLÉMENTAIRES
       ===================================================== */

    {
        theme: "Graphes",
        question: "Qu'est-ce qu'un graphe connexe ?",
        reponse: "Un graphe non orienté dans lequel il existe un chemin entre chaque paire de sommets"
    },

    {
        theme: "Graphes",
        question: "Qu'est-ce qu'un chemin dans un graphe ?",
        reponse: "Une succession de sommets reliés par des arêtes ou des arcs"
    },

    {
        theme: "Graphes",
        question: "Comment appelle-t-on un chemin qui commence et se termine au même sommet ?",
        reponse: "Un cycle"
    },

    {
        theme: "Graphes",
        question: "Dans un graphe orienté, comment appelle-t-on le nombre d'arcs qui partent d'un sommet ?",
        reponse: "Le degré sortant"
    },

    {
        theme: "Graphes",
        question: "Dans un graphe orienté, comment appelle-t-on le nombre d'arcs qui arrivent à un sommet ?",
        reponse: "Le degré entrant"
    },

    {
        theme: "Graphes",
        question: "Dans un graphe non orienté, combien de fois chaque arête est-elle comptée dans la somme des degrés ?",
        reponse: "Deux fois"
    },

    {
        theme: "Graphes",
        question: "Quelle relation relie la somme des degrés et le nombre d'arêtes d'un graphe non orienté ?",
        reponse: "La somme des degrés vaut deux fois le nombre d'arêtes"
    },

    {
        theme: "Graphes",
        question: "Qu'est-ce qu'un graphe complet non orienté ?",
        reponse: "Un graphe dans lequel chaque paire de sommets distincts est reliée par une arête"
    },

    {
        theme: "Graphes",
        question: "Combien d'arêtes possède un graphe complet non orienté à n sommets ?",
        reponse: "n(n - 1) / 2"
    },

    {
        theme: "Graphes",
        question: "Qu'est-ce qu'un graphe connexe orienté au sens fort ?",
        reponse: "Un graphe dans lequel chaque sommet est accessible depuis chaque autre sommet en suivant le sens des arcs"
    },

    {
        theme: "Graphes",
        question: "Qu'est-ce qu'un graphe pondéré ?",
        reponse: "Un graphe dont les arêtes ou les arcs portent une valeur appelée poids"
    },

    {
        theme: "Graphes",
        question: "Dans un graphe pondéré, que peut représenter le poids d'une arête ?",
        reponse: "Une distance, une durée, un coût ou une capacité"
    },

    {
        theme: "Graphes",
        question: "Qu'est-ce qu'un graphe non pondéré ?",
        reponse: "Un graphe dont les arêtes ne portent pas de poids"
    },

    {
        theme: "Graphes",
        question: "Dans une matrice d'adjacence, que représente généralement la valeur située à la ligne i et à la colonne j ?",
        reponse: "La présence ou le poids d'une liaison allant du sommet i au sommet j"
    },

    {
        theme: "Graphes",
        question: "Quelle propriété possède la matrice d'adjacence d'un graphe non orienté simple ?",
        reponse: "Elle est symétrique"
    },

    {
        theme: "Graphes",
        question: "Dans une liste d'adjacence, que contient l'entrée associée à un sommet ?",
        reponse: "La liste de ses voisins"
    },

    {
        theme: "Graphes",
        question: "Quelle représentation est souvent plus économe en mémoire pour un graphe peu dense ?",
        reponse: "La liste d'adjacence"
    },

    {
        theme: "Graphes",
        question: "Quelle est la taille d'une matrice d'adjacence pour un graphe à n sommets ?",
        reponse: "n × n, soit O(n²) cases"
    },

    {
        theme: "Graphes",
        question: "Quelle structure de données utilise-t-on pour un parcours en largeur (BFS) ?",
        reponse: "Une file"
    },

    {
        theme: "Graphes",
        question: "Quelle structure de données utilise-t-on pour un parcours en profondeur (DFS) ?",
        reponse: "Une pile, explicite ou la pile d'appels récursifs"
    },

    {
        theme: "Graphes",
        question: "Que signifie l'abréviation BFS ?",
        reponse: "Breadth-First Search, ou parcours en largeur"
    },

    {
        theme: "Graphes",
        question: "Que signifie l'abréviation DFS ?",
        reponse: "Depth-First Search, ou parcours en profondeur"
    },

    {
        theme: "Graphes",
        question: "Dans un graphe non pondéré, quel parcours permet de trouver un plus court chemin en nombre d'arêtes depuis un sommet de départ ?",
        reponse: "Le parcours en largeur (BFS)"
    },

    {
        theme: "Graphes",
        question: "Pourquoi marque-t-on les sommets déjà visités lors d'un parcours de graphe ?",
        reponse: "Pour éviter de les traiter plusieurs fois et de boucler indéfiniment en présence de cycles"
    },

    {
        theme: "Graphes",
        question: "Lors d'un parcours en largeur, quand ajoute-t-on généralement un voisin à la file ?",
        reponse: "Lorsqu'on le découvre pour la première fois"
    },

    {
        theme: "Graphes",
        question: "Un parcours en profondeur peut-il être écrit de manière récursive ?",
        reponse: "Oui"
    },

    {
        theme: "Graphes",
        question: "Quelle est la complexité d'un parcours en largeur avec une liste d'adjacence ?",
        reponse: "O(S + A), où S est le nombre de sommets et A le nombre d'arêtes ou d'arcs"
    },

    {
        theme: "Graphes",
        question: "Quelle est la complexité d'un parcours en profondeur avec une liste d'adjacence ?",
        reponse: "O(S + A), où S est le nombre de sommets et A le nombre d'arêtes ou d'arcs"
    },

    {
        theme: "Graphes",
        question: "Que recherche l'algorithme de Dijkstra ?",
        reponse: "Les plus courts chemins depuis un sommet de départ dans un graphe à poids non négatifs"
    },

    {
        theme: "Graphes",
        question: "L'algorithme de Dijkstra fonctionne-t-il correctement avec des poids négatifs ?",
        reponse: "Non, il nécessite des poids non négatifs"
    },

    {
        theme: "Graphes",
        question: "Dans Dijkstra, quelle valeur attribue-t-on initialement aux sommets autres que le départ ?",
        reponse: "L'infini"
    },

    {
        theme: "Graphes",
        question: "Dans Dijkstra, que fait-on lorsqu'on trouve un chemin moins coûteux vers un voisin ?",
        reponse: "On met à jour sa distance et son prédécesseur"
    },

    {
        theme: "Graphes",
        question: "Dans un graphe non pondéré, quel est le poids de chaque arête si l'on compte le nombre de liens parcourus ?",
        reponse: "1"
    },

    {
        theme: "Graphes",
        question: "Un graphe peut-il être utilisé pour représenter un réseau routier ?",
        reponse: "Oui, les intersections peuvent être des sommets et les routes des arêtes ou des arcs"
    },

    {
        theme: "Graphes",
        question: "Dans un réseau routier orienté, que peut représenter le sens d'un arc ?",
        reponse: "Le sens autorisé de circulation"
    },

    {
        theme: "Graphes",
        question: "Un arbre est-il un cas particulier de graphe ?",
        reponse: "Oui, c'est un graphe connexe et sans cycle"
    },

    {
        theme: "Graphes",
        question: "Un graphe non connexe peut-il être composé de plusieurs composantes connexes ?",
        reponse: "Oui"
    },

    {
        theme: "Graphes",
        question: "Comment appelle-t-on une partie connexe maximale d'un graphe non orienté ?",
        reponse: "Une composante connexe"
    },

    {
        theme: "Graphes",
        question: "Qu'est-ce qu'un graphe acyclique ?",
        reponse: "Un graphe qui ne contient aucun cycle"
    },

    {
        theme: "Graphes",
        question: "Qu'est-ce qu'un graphe orienté acyclique, souvent abrégé DAG ?",
        reponse: "Un graphe orienté qui ne contient aucun cycle"
    },

    {
        theme: "Graphes",
        question: "À quoi peut servir un graphe orienté acyclique ?",
        reponse: "À représenter des dépendances ou un ordre de réalisation de tâches"
    },

    {
        theme: "Graphes",
        question: "Dans un graphe, deux sommets adjacents sont-ils directement reliés ?",
        reponse: "Oui"
    },

    {
        theme: "Graphes",
        question: "Un sommet isolé possède-t-il des voisins ?",
        reponse: "Non, son degré est nul dans un graphe non orienté"
    },

    {
        theme: "Graphes",
        question: "Quelle différence essentielle existe entre un chemin et un plus court chemin ?",
        reponse: "Un plus court chemin minimise le nombre d'arêtes ou le coût total selon le critère choisi"
    }


];