# Thème 5 : Arbres { #arbres }

<a id="haut"></a>




!!! abstract "Objectif"

    Dans ce chapitre, nous allons étudier les arbres, une structure de données permettant d'organiser des informations de manière hiérarchique. Nous apprendrons à représenter, manipuler et parcourir ces structures, en nous intéressant notamment aux arbres binaires et aux arbres binaires de recherche.

    Nous chercherons notamment à comprendre :

    - ce qu'est un arbre et à maîtriser le vocabulaire associé (racine, nœud, arête, feuille, sous-arbre) ;
    - comment représenter une structure hiérarchique à l'aide d'un arbre ;
    - ce qu'est un arbre binaire et comment déterminer sa taille, sa hauteur et la profondeur de ses nœuds ;
    - les propriétés d'un arbre binaire de recherche (ABR) et son intérêt pour rechercher efficacement une valeur ;
    - comment représenter et manipuler des arbres en Python à l'aide de classes ;
    - comment parcourir un arbre en largeur ou en profondeur ;
    - les différents ordres de parcours en profondeur : préfixe, infixe et suffixe.

    À la fin de ce chapitre, vous devrez être capables de représenter un arbre, d'en déterminer les principales caractéristiques, de construire et manipuler un arbre binaire de recherche en Python et de mettre en œuvre différents parcours pour accéder à l'ensemble de ses nœuds.

---

[📥 Support élève du thème 5 (PDF)](05_Arbres_fiche_activite.pdf){ .md-button }



!!! question "Exercice 1 — Labyrinthe"

    ![Mon super GIF animé](img/laby.png){ width="600" }

    **1.** On souhaite trouver une façon de représenter tous les chemins possibles du labyrinthe à partir de son entrée. Réaliser un schéma le plus lisible possible. (On représentera tous les chemins, et pas uniquement ceux qui permettent de sortir du labyrinthe.)

## 1. Généralités sur les arbres { #definition }

!!! note "Arbre"

    La structure utilisée pour représenter tous les chemins dans l'exercice 1 s'appelle un **arbre**.

    En informatique, un arbre est une **structure de données hiérarchique** permettant d'organiser et de manipuler des informations de manière efficace.

    Contrairement aux structures linéaires comme les tableaux ou les listes, les arbres permettent de représenter des relations hiérarchiques. Ils sont notamment utilisés pour organiser les fichiers et les dossiers dans un système de fichiers.

!!! note "Vocabulaire"

    - **Nœud :** un nœud est un élément de l'arbre. Il peut contenir une valeur (aussi appelée étiquette) et être relié à d'autres nœuds.

    - **Racine :** la racine est le nœud de départ de l'arbre. Elle est unique et ne possède pas de parent.

    - **Arête :** une arête est une liaison entre deux nœuds. Elle représente une relation parent/enfant.

    - **Feuille :** un nœud qui ne possède aucun enfant est appelé une feuille.

!!! question "Exercice 2 — Vocarbre"

    Dans l'arbre réalisé à l'exercice 1 sur le labyrinthe, entourer les éléments suivants en respectant le code couleur :

    - En noir : la racine ;
    - En rouge : les nœuds ;
    - En bleu : les arêtes ;
    - En vert : les feuilles.

!!! note "Une structure récursive"

    Un arbre est une **structure de données récursive** : chaque nœud d'un arbre peut être considéré comme la racine d'un sous-arbre.

    On peut définir récursivement un arbre de la manière suivante :

    - Un arbre vide est un arbre ;
    - Un arbre non vide est composé d'un nœud racine et de sous-arbres qui sont eux-mêmes des arbres.

    ![Arborescence UNIX](img/unix.png){ width="50%" }

    <center>Arborescence UNIX</center>


!!! question "Exercice 3 — Pas d'inspi"

    **1.** Dans l'arbre présenté dans le cours 3 ci-dessus, entourer les éléments suivants en respectant le code couleur :

    - En rouge : le sous-arbre de racine `elsa` ;
    - En vert : le sous-arbre de racine `photos_vac` ;
    - En bleu : le sous-arbre de racine `images`.

    **2.** Ajouter à l'arbre du cours 3 un sous-arbre dont la racine est le dossier `usb0` et dont les enfants sont les fichiers `random.png` et `format.jpg`.

## 2. Arbres binaires { #arbres-binaires }

!!! note "Arbre binaire"

    Jusqu'ici, les arbres que nous avons étudiés pouvaient contenir des nœuds ayant un nombre quelconque d'enfants.

    Dans un **arbre binaire**, chaque nœud possède **au plus deux enfants**, habituellement appelés enfant gauche et enfant droit. Le nœud dont ils sont issus est appelé leur **parent**.

    Au niveau le plus élevé se trouve la racine. Au niveau suivant, il peut y avoir au plus deux nœuds. En descendant dans l'arbre, le nombre maximal de nœuds à chaque niveau double : 1, 2, 4, 8, 16, etc. Il s'agit des puissances de deux.

    ![Arbre binaire](img/arbre_bin.PNG){ width="55%" }

    <center>Arbre binaire</center>

!!! note "Hauteur et profondeur"

    - **Profondeur d'un nœud :** la profondeur d'un nœud est le nombre d'arêtes du chemin qui relie la racine à ce nœud. La racine est à une profondeur de 0. La profondeur d'un nœud est égale à celle de son parent augmentée de 1.

        Exemples : profondeur de B = 1 ; profondeur de I = 3 ; profondeur de P = 4.

    - **Hauteur d'un arbre :** la hauteur d'un arbre est la profondeur maximale de ses nœuds. Dans l'exemple, le nœud P est l'un des nœuds les plus profonds : la hauteur de l'arbre est donc de 4.

    - **Taille d'un arbre :** la taille d'un arbre correspond au nombre total de nœuds qu'il contient. Dans l'exemple, la taille de l'arbre est de 17.


!!! question "Exercice 4 — Arbre à cames"

    À partir de l'arbre présenté dans le cours 3, donner :

    - La profondeur du nœud `ski` ;
    - La profondeur du nœud `grub` ;
    - La profondeur du nœud `format.jpg` ;
    - La hauteur de l'arbre.


!!! question "Exercice 5 — Construction"

    **1.** À partir des informations suivantes, construire un arbre binaire sur la feuille.

    - Le nœud M est la racine de l'arbre.
    - M a deux enfants : N (à gauche) et O (à droite).
    - N a un enfant gauche P et un enfant droit Q.
    - O n'a qu'un enfant droit R.
    - P n'a pas d'enfant, mais Q a deux enfants : S (à gauche) et T (à droite).

    **2.** Donner la taille de cet arbre (nombre total de nœuds).

    **3.** Quelle est la hauteur de cet arbre (profondeur du nœud le plus profond) ?



## 3. Arbres binaires de recherche { #abr }


![Mon super GIF animé](img/split.gif){ width="300" }

!!! note "Arbre binaire de recherche (ABR)"

    Un **arbre binaire de recherche (ABR)** est un arbre binaire qui respecte une propriété particulière permettant de rechercher efficacement une valeur.

    Pour chaque nœud de l'arbre :

    - Toutes les valeurs de son **sous-arbre gauche** sont strictement inférieures à sa valeur ;
    - Toutes les valeurs de son **sous-arbre droit** sont strictement supérieures à sa valeur.

    Cette propriété doit être respectée pour chacun des nœuds de l'arbre.

    **Exemple :**

    ![Exemple d'arbre binaire de recherche](img/abr.png){ width="50%" }

    **Rechercher une valeur dans un ABR :**

    Pour rechercher une valeur, on commence à la racine :

    - Si la valeur recherchée est égale à celle du nœud courant, la recherche est terminée ;
    - Si elle est inférieure, on poursuit la recherche dans le sous-arbre gauche ;
    - Si elle est supérieure, on poursuit la recherche dans le sous-arbre droit.

    On répète ces étapes jusqu'à trouver la valeur ou atteindre un arbre vide.

    **Insérer une valeur dans un ABR :**

    Pour insérer une nouvelle valeur, on applique le même principe que pour la recherche. On descend dans l'arbre en choisissant le sous-arbre gauche ou droit selon la valeur, jusqu'à trouver une place libre. La nouvelle valeur est alors ajoutée à cet emplacement, sous forme d'un nouveau nœud.


!!! question "Exercice 6 — Arbre binaire de recherche"

    On souhaite construire un arbre binaire de recherche (*Binary Search Tree*, BST) en ajoutant les valeurs suivantes dans l'ordre donné : `45, 25, 65, 15, 35, 55, 75`.

    **1.** Construire le BST sur la feuille en ajoutant chaque valeur dans l'ordre donné et en suivant les règles suivantes :

    - Les valeurs inférieures au nœud courant vont dans le sous-arbre gauche.
    - Les valeurs supérieures au nœud courant vont dans le sous-arbre droit.

    **2.** Quelles sont les valeurs présentes dans le sous-arbre gauche de la racine ? Quelles sont celles présentes dans le sous-arbre droit de la racine ?

    **3.** Ajouter le nombre `60` au BST.

## 4. Implémentation des arbres en Python { #implementation }

!!! activity "Activité 1 — Implémentation Python"

    Nous allons utiliser la **programmation orientée objet** pour représenter les arbres en Python. Pour cela, nous allons créer les classes permettant de représenter un arbre binaire et ses nœuds.

    Récupérer le fichier `implementation_abr.py`.

    <a href="../implementation_abr.py" download>📥 Télécharger implementation_abr.py</a>

    **1.** Compléter la classe `Noeud` avec trois attributs :

    - `valeur` : stocke la valeur du nœud ;
    - `enfant_gauche` : désigne le nœud enfant gauche (`None` par défaut) ;
    - `enfant_droit` : désigne le nœud enfant droit (`None` par défaut).

    **2.** Compléter la classe `ABR` avec un attribut `racine`, défini par défaut à `None`.

    **3.** En utilisant les classes `Noeud` et `ABR`, construire l'arbre réalisé dans l'exercice 6. Donner les instructions Python nécessaires.

    **4.** On souhaite pouvoir savoir si un arbre est vide. Compléter la méthode `est_vide` de la classe `ABR`, qui renvoie un booléen.

    **5.** Compléter la méthode `est_feuille` de la classe `Noeud`, qui renvoie `True` si le nœud concerné est une feuille et `False` sinon.

    **6.** Vous pouvez désormais afficher l'arbre et obtenir un affichage similaire à celui-ci :

    ![Affichage d'un ABR](img/rendu.png){ width="55%" }

    **7.** On souhaite désormais pouvoir rechercher une valeur dans un ABR. On définit une méthode `rechercher` dans la classe `ABR`, prenant en paramètre la valeur recherchée et renvoyant un booléen indiquant si cette valeur est présente ou non.

    Compléter cette méthode, qui effectuera une recherche récursive dans l'arbre en appelant la méthode `recherche_rec` de la classe `Noeud`.

    **8.** Compléter la méthode `recherche_rec` de la classe `Noeud`. Elle prend en paramètre la valeur à rechercher et renvoie un booléen indiquant si cette valeur est présente ou non. La recherche se fera récursivement en utilisant les propriétés d'un ABR.

    **9.** Toujours en respectant le principe d'un ABR, on souhaite pouvoir ajouter des valeurs à un arbre.

    On parcourt l'ABR comme pour une recherche. Si la branche que l'on doit parcourir est vide, on a atteint l'emplacement où insérer la nouvelle valeur. Si la valeur est déjà présente dans l'arbre, elle ne sera pas ajoutée.

    Compléter les méthodes `inserer` de la classe `ABR` et `inserer_rec` de la classe `Noeud`.

    **10.** Compléter la méthode `taille` de la classe `ABR`, qui appelle la méthode `taille_rec` de la classe `Noeud`. Elle doit renvoyer le nombre total de nœuds de l'arbre.

    **11.** Compléter la méthode `profondeur` de la classe `ABR`, qui appelle la méthode `profondeur_rec` de la classe `Noeud`. Elle prend en paramètre une valeur recherchée et renvoie sa profondeur dans l'arbre si elle est présente. Dans le cas contraire, elle renvoie un message d'erreur.

    **12.** Compléter la méthode `hauteur` de la classe `ABR`, qui appelle la méthode `hauteur_rec` de la classe `Noeud`.

## 5. Parcours des arbres { #parcours }

!!! note "Parcours d'un arbre"

    Les parcours d'un arbre consistent à visiter chacun de ses nœuds selon un ordre précis.

    Il existe deux principales stratégies de parcours :

    - Le **parcours en largeur** (*Breadth-First Search*, BFS) ;
    - Le **parcours en profondeur** (*Depth-First Search*, DFS).

!!! note "Parcours en largeur"

    **Principe :** le parcours en largeur consiste à explorer les nœuds niveau par niveau. On visite tous les nœuds d'un même niveau avant de passer au niveau suivant.

    **Algorithme :** l'approche classique utilise une **file** pour gérer les nœuds à explorer.

    **1.** On commence par placer la racine dans la file.
    **2.** On retire le premier nœud de la file et on le visite.
    **3.** On ajoute ses enfants (gauche puis droit) à la fin de la file, s'ils existent.
    **4.** On répète les étapes précédentes jusqu'à ce que la file soit vide.


!!! question "Exercice 7 — En large et en travers"

    ![Arbre à parcourir en largeur](img/arbre_large.png){ width="55%" }

    **1.** Préciser l'ordre dans lequel les nœuds de l'arbre ci-dessus seront parcourus en effectuant un parcours en largeur.

    **2.** En reprenant l'arbre ci-dessus, expliquer pas à pas le fonctionnement de la file (FIFO) utilisée pour ce parcours en largeur. Indiquer l'état de la file après chaque étape.


!!! activity "Activité 2 — Implémentation du parcours en largeur"

    **1.** Récupérer le fichier `implementation_parcours.py`, qui reprend les corrections des programmes réalisés précédemment (file et ABR).

    

    <a href="../implementation_parcours.py" download>📥 Télécharger implementation_parcours.py</a>

    **2.** Ajouter une méthode `parcours_largeur` à la classe `ABR`, qui réalise un parcours en largeur de l'arbre. Pour cela, elle utilisera la structure de données abstraite **File** et renverra une liste contenant les valeurs de tous les nœuds visités, dans l'ordre du parcours.

!!! note "Parcours en profondeur"

    Le **parcours en profondeur** consiste à explorer complètement le sous-arbre gauche avant de commencer l'exploration du sous-arbre droit.

    Il existe trois façons de réaliser ce parcours :

    - **Parcours préfixe :** on visite d'abord le <span style="color:red">nœud</span>, puis le <span style="color:blue">sous-arbre gauche</span>, puis le <span style="color:orange">sous-arbre droit</span>.
    - **Parcours infixe :** on visite d'abord le <span style="color:blue">sous-arbre gauche</span>, puis le <span style="color:red">nœud</span>, puis le <span style="color:orange">sous-arbre droit</span>.
    - **Parcours suffixe :** on visite d'abord le <span style="color:blue">sous-arbre gauche</span>, puis le <span style="color:orange">sous-arbre droit</span>, et enfin le <span style="color:red">nœud</span>.





!!! question "Exercice 8 — Descente dans les abysses"

    ![Arbre à parcourir en profondeur](img/profond.png){ width="55%" }

    **1.** Préciser l'ordre dans lequel les nœuds de l'arbre ci-dessus seront parcourus en effectuant un parcours en profondeur selon l'ordre **préfixe**.

    **2.** Même question selon l'ordre **infixe**.

    **3.** Même question selon l'ordre **suffixe**.

!!! question "Exercice 9 — Avengers, assemble"

    Précédemment, nous avons vu comment passer d'un arbre binaire aux écritures préfixe, infixe et suffixe. Il est possible de faire le travail inverse. Cependant, un seul parcours ne suffit pas.

    **Exemple :** le parcours infixe `1 2 3` peut représenter plusieurs arbres différents.

    ![Arbres binaires correspondant au parcours infixe 1 2 3](img/ab_123.png){ width="70%" }

    Il est possible d'identifier de manière unique l'arbre d'origine en utilisant deux parcours en profondeur.

    **1.** Rappeler dans quel ordre sont affichées les valeurs d'un arbre binaire avec le parcours **préfixe**.

    **2.** En déduire la racine de l'arbre binaire dont le parcours préfixe est :

        `8 20 6 2 1 3 12 10 11 7 5 4`

    **3.** Rappeler dans quel ordre sont affichées les valeurs d'un arbre binaire avec le parcours **infixe**.

    **4.** Retrouver la racine précédente dans l'écriture infixe :

        `6 2 3 1 20 8 10 11 12 5 7 4`

    Que peut-on en déduire sur les valeurs situées à gauche de cette racine ?

    **5.** Retrouver l'arbre binaire dont les écritures infixe et préfixe sont celles données précédemment.

!!! activity "Activité 3 — Implémentation du parcours en profondeur (BONUS)"

    **1.** Compléter la méthode `parcours_prefixe` de la classe `ABR`. Elle appellera une méthode récursive `prefixe_rec` de la classe `Noeud` et renverra la liste des valeurs des nœuds parcourus, dans l'ordre préfixe.

    **2.** Compléter la méthode `parcours_infixe` de la classe `ABR`. Elle appellera une méthode récursive `infixe_rec` de la classe `Noeud` et renverra la liste des valeurs des nœuds parcourus, dans l'ordre infixe.

    **3.** Compléter la méthode `parcours_suffixe` de la classe `ABR`. Elle appellera une méthode récursive `suffixe_rec` de la classe `Noeud` et renverra la liste des valeurs des nœuds parcourus, dans l'ordre suffixe.


    ??? success "Correction"
        [📥 Télécharger la correction de l'activité](parcours_profondeur.py)




