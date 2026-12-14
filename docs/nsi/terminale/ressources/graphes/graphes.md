# Thème 6 : Graphes { #graphes }

<a id="haut"></a>


!!! abstract "Objectif"

    À l’issue de ce chapitre, vous serez capables de :

    - Comprendre ce qu’est un graphe et identifier ses différents éléments (sommets, arêtes, arcs, chemins, cycles, etc.) ;
    - Distinguer les graphes orientés et non orientés, étiquetés et pondérés ;
    - Représenter un graphe à l’aide d’un dessin, d’une matrice d’adjacence ou d’une liste d’adjacence ;
    - Passer d’une représentation à une autre ;
    - Parcourir un graphe en profondeur ou en largeur ;
    - Implémenter en Python des algorithmes de parcours de graphes et de détection de cycles.

---

[📥 Support élève du thème 6 (PDF)](06_Graphes_fiche_activite.pdf){ .md-button }


!!! question "Exercice 1 — Labyrinthe"


    ![Mon super GIF animé](img/laby.png){ width="600" }

    **1.** On retrouve notre labyrinthe vu dans la partie sur les Arbres, cependant cette fois-ci, des passages secrets ont été découverts. Il est donc possible d’accéder à certaines pièces de plusieurs façons. Réaliser un schéma, le plus lisible possible. (On représente tous les chemins, pas uniquement ceux qui permettent de sortir du labyrinthe).

    **2.** Est-ce que le schéma obtenu correspond toujours à un arbre ? Pourquoi ?

    ![graphe vide](img/graphe_vide.png){ width="55%" }

    **3.** Imaginer une situation qui puisse se représenter à l'aide de la structure ci-dessus. Vous pouvez la modifier légèrement, mais uniquement ajouter/retirer des cercles et des liens. Réfléchir à d'autres situations.


## 1. Généralités sur les graphes { #definition }

!!! note "Cours 1 — Vocabulaire"

    Un graphe est une **structure de données** constituée d’objets, appelés **sommets**, et de relations entre ces sommets. On nomme différemment ces relations selon que le graphe est orienté ou non. On parle d'**arêtes dans un graphe non orienté** et d'**arcs dans un graphe orienté**. Dans un graphe non orienté, deux sommets sont **voisins** ou **adjacents** s'ils sont reliés par une arête. Dans un graphe orienté, un arc relie un sommet de départ à un sommet d'arrivée. Dans un graphe non orienté, le **degré** d'un sommet est le nombre d'arêtes qui lui sont incidentes. Dans un graphe orienté, on distingue le **degré entrant** (nombre d'arcs arrivant au sommet) et le **degré sortant** (nombre d'arcs partant du sommet). Enfin, un **chemin** entre deux sommets est une suite d'arcs ou d'arêtes permettant de relier ces deux sommets.

    ![oriente vs](img/oriente_vs.png){ width="55%" }

    Cette structure est particulièrement utile pour représenter et traiter de nombreuses situations : un labyrinthe comme vu précédemment, la recherche d'un itinéraire dans un réseau routier, les liens entre personnes sur les réseaux sociaux, l'ordonnancement de tâches, ...

    Lorsque l'on représente une situation avec des graphes, on peut avoir besoin, en plus des sommets et de leurs relations, d'informations supplémentaires sur ces relations.

    On appelle graphe étiqueté tout graphe où chaque relation est affectée d’un symbole (par exemple une lettre, un mot …).

    ![graphe etiquette](img/graphe_etiquette.png){ width="65%" }

    Le graphe ci-dessus permet, par exemple, de vérifier que des mots respectent bien certaines conditions. Par exemple ici, commencer par la lettre 'e', puis être suivi d'un ou plusieurs 'm', ensuite soit d'un 'p' soit d'un 'o', etc.

    Lorsqu'un nombre est associé à chaque relation, le graphe est appelé **graphe pondéré**. Ce type de graphe peut représenter, par exemple, une carte routière où les poids indiquent les distances en kilomètres, les durées de trajet ou le prix des péages en euros.

    ![graphe ponde](img/graphe_ponde.png){ width="65%" }

    Dans un graphe pondéré, le **poids** d'une relation est le nombre qui lui est associé. Le poids d'une chaîne (respectivement d'un chemin) est la somme des poids des arêtes (respectivement des arcs) qui la (le) composent.


!!! question "Exercice 2 — Fais graphe à toi"

    **1.** On souhaite organiser un tournoi de football avec 4 équipes (numérotées de 1 à 4). Chaque équipe rencontre une seule fois toutes les autres.

    **a.** Représenter la situation sous la forme d’un graphe orienté ou non orienté (et justifier son choix).

    **b.** Combien d’arêtes possède-t-il ? En déduire le nombre de matchs au total pour ce tournoi ?

    **2.** Un club de tennis doit sélectionner deux joueurs parmi quatre pour représenter le club à un tournoi national. Les quatre joueurs sont notés A, B, C et D. Pour réaliser la sélection le club organise des matchs : chaque joueur rencontre les trois autres. Les joueurs sélectionnés sont les joueurs ayant gagné le plus de points, sachant qu'une victoire donne un point et une  défaite en enlève un. On donne le résultat sous la forme d’un graphe orienté, où un arc X -> Y représente la victoire d'un joueur X sur le joueur Y.

    ![match tennis](img/match_tennis.png){ width="30%" }

    **a.** Donner le nombre de points de chaque joueur.

    **b.** En déduire les joueurs sélectionnés.

    **3.** Pour accéder à sa messagerie, Antoine a choisi un code qui doit être reconnu par le graphe étiqueté suivant les sommets 1-2-3-4. Une succession des lettres constitue un code possible si ces lettres se succèdent sur un chemin du graphe orienté ci-dessous en partant du sommet 1 et en sortant au sommet 4.

    ![automate messagerie](img/automate_messagerie.png){ width="65%" }

    **a.** Parmi les codes suivants, quel(s) est (sont) le(s) code(s) reconnu(s) par le graphe ? SUCCES, SCENES, SUSPENS

    **b.** Quelle est la taille du plus petit code possible, ce code est-il unique ?

    **c.** Les codes ont-ils une taille maximale ?



!!! question "Exercice 3 — 4 mariages pour un peu de miel"
    **1.** On imagine que dans un mariage (celui de Sophie et Dylan), un groupe de personnes est venu sans y être invité pour dévaliser le buffet. On souhaite donc identifier ce groupe d'inconnus, pour cela, représenter la situation à l'aide d'un graphe. 
        
    On sait que :

    - Sophie connaît Damien et Orlane;
    - Andrew connaît Sam, Jake et Harry;
    - Jake connaît Andrew et Harry;
    - Orlane connaît Damien, Sophie et Marie;
    - Dylan connaît Harry;
    - Michel connaît Jean et Henri;
    - Sam connaît Marie et Andrew;
    - Jean connaît Michel;
    - Harry connaît Jake et Andrew;
    - Henri connaît Michel;
    - Marie connaît Orlane et Sam.

    **2.** S'agit-il d'un graphe orienté ou non orienté ? Justifier.

    **3.** Désormais, on imagine que Dylan connaît Henri. Quelle conséquence cela peut-t-il avoir sur notre graphe ?


!!! question "Exercice 4 — Un bulbi-graphe sauvage apparaît"

    On se propose de s'intéresser au jeu Pokémon, et plus particulièrement aux relations entre les types. Pour simplifier la situation, on ne considérera que les relations "très efficaces".

    ![avantages types](img/avantages_types.png){ width="75%" }

    À partir du graphe ci-dessus :

    **1.** Que représentent les sommets et les arcs ?

    **2.** Certains types paraissent-ils plus intéressants que d'autres ? Justifier.

    **3.** Pour permettre un équilibrage du jeu, les Pokémon proposés au début du jeu sont de type eau, plante, et feu. Pourquoi, et comment peut-on le vérifier sur le graphe ?

    **4.** Pourrait-on proposer d'autres triplets sur le même principe ?

    **5.** Y a-t-il des combinaisons qui permettent d'avoir un quadruplet ? Un quintuplet ?


!!! note "Cours 2 — Vocabulaire"
    Dans l'exercice 3, nous avons remarqué qu'un groupe de personnes n'avait pas de liens avec les autres invités. Dans un graphe non orienté, on dit que le graphe est **connexe** s'il existe un chemin entre chaque paire de sommets. Dans notre exemple, cela signifie que chaque personne peut être reliée à n'importe quelle autre en passant éventuellement par plusieurs personnes.

    Ensuite, dans l'exercice 4, les types des Pokémon permettaient d'étudier la situation des "boucles", c'est à dire trouver un chemin commençant et terminant au même endroit.

    Un **cycle** est un chemin fermé, c'est-à-dire un chemin dont le sommet de départ est également le sommet d'arrivée, et dans lequel aucun autre sommet n'est répété. Dans un graphe orienté, les arcs doivent être parcourus dans leur sens. Dans un graphe non orienté, les arêtes peuvent être parcourues dans les deux sens.


!!! question "Exercice 5 — A-graphe"

    **1.** Un archipel est composé de plusieurs îles (nommées A à F) reliées entre elles par des ponts. On vous donne une liste des connexions entre ces îles sous forme de paires (ex : (A, B) signifie qu'il existe un pont entre l'île A et l'île B). Les ponts existants sont : (A,B), (D, C) (E, A), (D, E)

    **a.** Représenter l'archipel sous forme d'un graphe non orienté.

    **b.** Peut-on dire que l'archipel est connexe ? Si non, donnez les graphes connexes que l'on peut trouver à l'intérieur de l'archipel.

    **2.** Un réseau d’espions communique entre eux par messages codés. On vous donne la liste des communications sous forme de graphe orienté (ex : A -> B signifie que A envoie un message à B). Les communications sont : D -> F, A -> B, H -> G, A -> E, F -> G, D -> H, C -> B, B -> D, G -> D

    **a.** Représenter ce réseau sous forme d'un graphe orienté.

    **b.** Un des espions est un traître. Les agents ne sont censés pouvoir recevoir d'informations de leurs descendants ( si A -> B et B -> C, alors il ne doit pas y avoir C -> A). Ainsi, si une telle situation se produit, c'est qu'un traître est parmi les espions impliqués. Sachant qu'il n'y a qu'un seul traître, qui est (sont) le(s) potentiel(s) traître(s) ?

    **3.** Un nouveau réseau social vient d’être lancé ! Chaque influenceur peut suivre d’autres influenceurs, ce qui est représenté par un graphe orienté où un arc de A -> B signifie que A suit B. Le réseau se compose des connexions suivantes : Alex suit Barbara et Chloé, Barbara suit Chloé et Daniel, Chloé suit Alex, Daniel suit Élodie, Élodie suit Fred, Fred ne suit personne.

    **a.** Représenter le réseau social sous forme d'un graphe orienté.

    **b.** Quels sont les degrés entrant et sortant de chaque influenceur ?

    **c.** Y a-t-il un cycle dans ce graphe ? Si oui, quels influenceurs en font partie ?



!!! question "Exercice 6 — L'affaire est graphe"

    Le duc de Densmore est retrouvé mort dans l'explosion d'une pièce de son château de l'île de White. Le meurtre a été commis à l'aide d'une bombe placée avec précaution dans le labyrinthe du château, ce qui a nécessité une longue préparation en cachette dans le labyrinthe.

    Or, avant son assassinat, le duc avait invité 8 femmes sur l'île. Celles-ci se rappellent quelles autres femmes elles y ont vues, mais ont oublié à quelle date précise elles y étaient :

    - Ann a vu Betty, Cynthia, Emily, Felicia et Georgia ;
    - Betty a vu Ann, Cynthia et Helen ;
    - Cynthia a vu Ann, Betty, Diana, Emily et Helen ;
    - Diana a vu Cynthia et Emily ;
    - Emily a vu Ann, Cynthia, Diana et Felicia ;
    - Felicia a vu Ann et Emily ;
    - Georgia a vu Ann et Helen ;
    - Helen a vu Betty, Cynthia et Georgia.

    Le marin qui faisait la navette vers l'île a aussi oublié les dates, mais il se souvient n'avoir transporté chacune que pour un seul aller-retour.

    La mission est simple : trouver la coupable.

    **1.** Réfléchir 5 minutes en individuel au problème, et noter les premières idées (représentation, stratégie, ...).

    **2.** Par 2 ou 3, confronter les idées, puis tenter de résoudre le mystère.


!!! question "Exercice 7 — Dessine-moi un graphe"

    ![graphe exemple](img/graphe_exemple.png){ width="60%" }

    **1.** On possède le graphe ci-dessus. Réfléchir à une autre façon de présenter les mêmes informations, sans passer par le dessin.


## 2. Représenter un graphe { #representation }

!!! note "Cours 3 — Matrices d'adjacence"

    On appelle **matrice d'adjacence** d'un graphe non orienté une matrice où chaque case représente le nombre d'arêtes reliant deux sommets. La valeur d'une case correspond donc au nombre d'arêtes entre le sommet de la ligne et celui de la colonne.

    Exemple, le graphe suivant :

    ![graphe matrice](img/graphe_matrice.png){ width="40%" }

    A pour matrice d'adjacence (après avoir rangé les sommets dans l'ordre A, B, C et D) :

    ![matrice exemple](img/matrice_exemple.png){ width="30%" }

    Plus formellement, on appelle matrice d'adjacence d'un graphe non étiqueté à \(n\) sommets notés \(S_1, S_2, \ldots, S_n\) la matrice carrée constituée des coefficients \(a_{i,j}\), à l'intersection de la \(i\)-ème ligne et de la \(j\)-ème colonne.

    - Pour un graphe non orienté, \(a_{i,j}\) représente le nombre d'arêtes reliant \(S_i\) et \(S_j\).
    - Pour un graphe orienté, \(a_{i,j}\) représente le nombre d'arcs allant de \(S_i\) vers \(S_j\).

    Prenons le graphe orienté suivant :

    ![graphe orienté](img/graphe_oriente.png){ width="40%" }

    Sa matrice d'adjacence (après avoir ordonné les sommets dans l'ordre alphabétique) est la suivante :

    ![matrice orientée](img/matrice_orientee.png){ width="30%" }

    Cette matrice est obtenue en remplissant ligne par ligne un tableau où chaque ligne correspond au sommet de départ et chaque colonne correspond au sommet d'arrivée.


!!! note "Cours 4 — Listes d'adjacence"

    On appelle **liste d'adjacence** d'un graphe non orienté une structure qui associe à chaque sommet la liste de ses voisins.

    Par exemple, ci-dessous un graphe non orienté ainsi que sa liste d'adjacence :

    ![liste adjacence](img/liste_adjacence.png){ width="75%" }

    Pour les graphes orientés, on peut utiliser deux représentations : la **liste des successeurs** et la **liste des prédécesseurs**.

    Dans le cas de la liste des successeurs, on associe chaque sommet aux sommets vers lesquels on peut aller. Pour la liste des prédécesseurs, on associe chaque sommet aux sommets qui permettent d'y arriver. Le plus régulièrement, on utilise la liste des successeurs.

    Exemple d'un graphe orienté avec ses listes de prédécesseurs et successeurs :

    ![liste successeur](img/liste_successeur.png){ width="75%" }


!!! question "Exercice 8 — Graph-iti"

    On donne le graphe suivant :

    ![exercice graphe 1](img/exo_graphe1.png){ width="50%" }

    **1.** Donner une représentation de ce graphe au moyen d'une liste d'adjacence (successeurs).

    **2.** Donner une représentation de ce graphe au moyen d'une matrice d'adjacence.


!!! question "Exercice 9 — Para-graphe"

    **1.** Donner le graphe associé à la matrice d'adjacence suivante (on notera les sommets A, B, C, D, E et F) :

    ![exercice matrice A](img/exo_matrice_A.png){ width="25%" }

    **2.** Donner le graphe et la liste d'adjacence associés à la matrice d'adjacence suivante (on notera les sommets A, B, C et D) :

    ![exercice matrice B](img/exo_matrice_B.png){ width="20%" }


!!! question "Exercice 10 — Photo-graphe"

    **1.** Donner le graphe associé à la liste des prédécesseurs suivante :

    ![exercice liste A](img/exo_liste_A.png){ width="75%" }

    **2.** Donner la matrice d'adjacence et la liste des successeurs associés à la liste des prédécesseurs suivante :

    ![exercice liste B](img/exo_liste_B.png){ width="75%" }


!!! activity "Activité 1 — Bio-graph-ie"

    Il est possible de visualiser les graphes en Python grâce à la bibliothèque **NetworkX**. Ci-dessous, deux exemples de code permettant de créer des graphes à partir des listes et matrices d'adjacence d'un graphe.

    ```python
    import networkx as nx
    import matplotlib.pyplot as plt
    import numpy as np

    M = np.array([[0, 1, 0], [1, 1, 0], [0, 0, 0]])
    G = nx.Graph(M)

    nx.draw(G, with_labels=True)
    plt.show()
    ```

    ```python
    import networkx as nx
    import matplotlib.pyplot as plt

    L = {"0": ["1", "2"], "1": ["0", "2"], "2": ["0", "1"]}
    G = nx.Graph(L)

    nx.draw(G, with_labels=True)
    plt.show()
    ```

    <a href="../fichiers/activite1.py" download>📥 Télécharger le fichier élève de l'activité</a>

   

    Pour avoir un graphe orienté, il suffit de remplacer `nx.Graph` par `nx.DiGraph`.

    **1.** Créer un graphe connexe au choix à 5 sommets.

    **2.** Écrire un code Python permettant de créer et d'afficher ce graphe avec une matrice d'adjacence, puis avec une liste d'adjacence.

    **3.** Écrire une fonction `est_voisin_liste` prenant en paramètre une liste d'adjacence et deux sommets, renvoyant `True` si les deux sommets sont voisins, `False` sinon. Donner la complexité de cette fonction.

    **4.** Écrire une fonction `est_voisin_matrice` prenant en paramètre une matrice d'adjacence et deux sommets, renvoyant `True` si les deux sommets sont voisins, `False` sinon. Donner la complexité de cette fonction.

    **5.** Écrire une fonction `tous_voisins_liste` prenant en paramètre une liste d'adjacence et un sommet, renvoyant la liste de tous ses voisins. Donner la complexité de cette fonction.

    **6.** Écrire une fonction `tous_voisins_matrice` prenant en paramètre une matrice d'adjacence et un sommet, renvoyant la liste de tous ses voisins. Donner la complexité de cette fonction.

    **7.** À partir des complexités précédentes, que peut-on conclure ?


## 3. Parcours d'un graphe { #parcours }

!!! note "Cours 5 — Parcours en profondeur (DFS)"

    Nous avons déjà vu comment parcourir un arbre en profondeur ainsi qu'en largeur. Un arbre étant un graphe particulier (structure hiérarchique), il existe également une façon de parcourir un graphe de façon générale en profondeur et en largeur.

    Le parcours en profondeur explore un voisin non encore visité aussi loin que possible avant de revenir en arrière pour explorer les autres voisins. Il peut être implémenté de manière récursive ou itérative. Dans la version itérative étudiée ici, on utilise la SDA **Pile**.

    ![Mon super GIF animé](img/encore.gif){ width="300" }

    Le principe du parcours en profondeur va être le suivant :

    1. **Initialisation** : On commence par choisir un sommet de départ (le sommet initial) et on marque ce sommet comme visité.
    2. **Exploration** : À partir du sommet courant, on choisit un voisin non visité, on le marque comme visité, puis on poursuit l'exploration en profondeur à partir de ce voisin.
    3. **Retour** : Si tous les voisins d'un sommet ont été visités, l'algorithme revient à son prédécesseur pour explorer les autres voisins non explorés.
    4. **Répétition** : Ce processus continue jusqu'à ce que tous les sommets accessibles depuis le sommet initial aient été visités.


!!! question "Exercice 11 — Application parcours en profondeur"

    Voici un graphe non orienté où chaque sommet est relié par des arêtes.

    ![parcours profondeur](img/prof.PNG){ width="60%" }

    Nous partons du sommet A.

    **1.** En utilisant une pile, réaliser un parcours en profondeur de ce graphe et noter l'ordre des sommets visités.

    Aide pour l'utilisation de la pile :

    - Lorsqu'un sommet est visité, ajoutez-le à la pile ;
    - Ensuite, vous explorez les voisins du sommet actuel, en choisissant le premier voisin non visité selon l'ordre alphabétique ;
    - Une fois que vous n'avez plus de voisins à explorer pour un sommet, retournez en arrière et explorez les voisins du sommet précédent (celui qui se trouve dans la pile) ;
    - Lorsque tous les voisins d'un sommet sont explorés, vous retirez ce sommet de la pile.

    Compléter le tableau suivant pour suivre votre progression. Noter dans le tableau l'ordre dans lequel vous traitez les sommets.

    | Étape | Pile | Sommet visité |
    |---:|---|---|
    | 1 | A | A |
    | 2 | A, B | B |
    | 3 | | |
    | 4 | | |
    | 5 | | |
    | 6 | | |
    | 7 | | |
    | 8 | | |
    | 9 | | |
    | 10 | | |
    | 11 | | |
    | 12 | | |


!!! note "Cours 6 — Parcours en largeur (BFS)"

    Contrairement au DFS (parcours en profondeur), qui explore aussi profondément que possible avant de revenir en arrière, le BFS explore tous les voisins d'un sommet avant de passer aux voisins de ces voisins.

    Le parcours en largeur est un algorithme non récursif qui explore un graphe de manière itérative en partant d'un sommet initial et en explorant d'abord tous les sommets voisins avant de passer aux voisins des voisins, et ainsi de suite. Cela se fait généralement en utilisant une **file**, ce qui permet de traiter les sommets dans l'ordre de leur découverte.

    Le principe du parcours en largeur va être le suivant :

    1. **Initialisation** : On choisit un sommet de départ, on le marque comme découvert et on l'ajoute dans une file d'attente.
    2. **Exploration** : Tant que la file n'est pas vide :
        1. On extrait le premier élément de la file : c'est le sommet que l'on va explorer.
        2. On explore ses voisins. Pour chaque voisin non encore découvert, on le marque comme découvert et on l'ajoute à la fin de la file.
    3. **Répétition** : Ce processus continue jusqu'à ce que tous les sommets accessibles aient été visités et que la file soit vide.


!!! question "Exercice 12 — Application parcours en largeur"

    On reprend le graphe de l'exercice précédent (parcours en profondeur).

    Nous partons du sommet A.

    **1.** En utilisant une file, réaliser un parcours en largeur de ce graphe et noter l'ordre des sommets visités.

    Aide pour l'utilisation de la file :

    - Lorsqu'un sommet est découvert, ajoutez-le à la file ;
    - Ensuite, vous explorez tous les voisins non visités du sommet actuel, en les ajoutant à la file dans l'ordre alphabétique ;
    - Une fois qu'un sommet a exploré tous ses voisins, vous retirez ce sommet de la file et passez au sommet suivant.

    Compléter le tableau suivant pour suivre votre progression. Noter dans le tableau l'ordre dans lequel vous traitez les sommets.

    | Étape | File | Sommet visité |
    |---:|---|---|
    | 1 | A | A |
    | 2 | B, C | B |
    | 3 | | |
    | 4 | | |
    | 5 | | |
    | 6 | | |
    | 7 | | |


## 4. Implémentation Python { #implementation }

!!! activity "Activité 2 — Implémentation Python : parcours (POO)"

    L'objectif de cet exercice est de comprendre les algorithmes de parcours en profondeur et en largeur dans un graphe en utilisant la programmation orientée objet. Vous devrez créer une classe pour représenter un graphe, puis implémenter les méthodes nécessaires pour effectuer les parcours DFS et BFS.

    <a href="../fichiers/activite2.py" download>📥 Télécharger le fichier élève de l'activité</a>

    **1. Représentation d'un graphe**

    Vous devez d'abord implémenter une classe `Graphe`, qui permettra de stocker un graphe sous forme de liste d'adjacence. Cette classe devra contenir :

    - Un attribut `liste_adjacence` qui est un dictionnaire représentant la liste d'adjacence du graphe ;
    - Une méthode `ajouter_arete(sommet1, sommet2)` pour ajouter une arête entre deux sommets (le graphe est non orienté, donc l'arête est bidirectionnelle) ;
    - Une méthode `afficher()` pour afficher le graphe sous forme de liste d'adjacence.

    **2. Implémentation des parcours en profondeur (DFS) et en largeur (BFS)**

    Ensuite, vous devez ajouter deux méthodes à la classe `Graphe` pour effectuer les parcours :

    **a. Méthode DFS (parcours en profondeur)**

    - La méthode `dfs(sommet_depart)` effectue un parcours en profondeur à partir du sommet `sommet_depart` ;
    - Cette méthode doit utiliser une pile pour gérer les sommets à visiter ;
    - Elle doit renvoyer l'ordre dans lequel les sommets sont visités.

    **b. Méthode BFS (parcours en largeur)**

    - La méthode `bfs(sommet_depart)` effectue un parcours en largeur à partir du sommet `sommet_depart` ;
    - Cette méthode doit utiliser une file pour gérer les sommets à visiter ;
    - Elle doit renvoyer l'ordre dans lequel les sommets sont visités.

    ??? success "Correction"
        <a href="../fichiers/corrige_activite2.py" download>📥 Télécharger la correction de l'activité</a>


!!! activity "Activité 3 — Implémentation Python : détection de cycles (POO)"

    L'objectif de cette partie de l'exercice est d'ajouter une méthode à la classe `Graphe` qui permet de détecter la présence d'un cycle dans un graphe. Nous allons implémenter une méthode qui utilise les parcours en profondeur (DFS) pour détecter un cycle.

    <a href="../fichiers/activite3.py" download>📥 Télécharger le fichier élève de l'activité</a>

    **Détection d'un cycle dans un graphe**

    Un cycle dans un graphe est un chemin qui commence et se termine par le même sommet, sans répéter aucun autre sommet du chemin.

    La détection de cycles dans un graphe non orienté peut se faire efficacement en utilisant une variante du parcours en profondeur (DFS). Lors du parcours DFS, nous devons suivre l'exploration de chaque sommet et de ses voisins. Si nous rencontrons un sommet déjà visité qui n'est pas le parent du sommet actuel, cela signifie qu'un cycle a été détecté. Cette règle s'applique ici aux graphes non orientés.

    **Méthode `detecter_cycle(sommet_depart)` :**

    Cette méthode doit renvoyer `True` si un cycle est détecté dans la composante connexe contenant `sommet_depart`, et `False` sinon. L'idée est de faire un DFS tout en gardant une trace du sommet parent de chaque sommet. Si l'on rencontre un voisin déjà visité qui n'est pas le parent du sommet actuel, un cycle a été détecté. Cette méthode concerne ici les graphes non orientés.
