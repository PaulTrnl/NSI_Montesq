# Thème 7 : Sécurisation des communications { #securisation }

<a id="haut"></a>

!!! abstract "Objectif"

    À l’issue de ce chapitre, vous serez capables de :

    - Comprendre les principes du chiffrement et de la cryptographie ;
    - Distinguer le chiffrement et le déchiffrement ;
    - Découvrir les principales méthodes de chiffrement historiques (César, Vigenère, Enigma) ;
    - Implémenter des algorithmes de chiffrement et de déchiffrement en Python ;
    - Comprendre le principe du chiffrement XOR ;
    - Distinguer le chiffrement symétrique et asymétrique ;
    - Comprendre les principes des algorithmes AES et RSA ;
    - Expliquer le principe de l'échange de clés avec Diffie-Hellman ;
    - Comprendre le rôle des empreintes, des signatures numériques et des certificats ;
    - Expliquer comment HTTPS sécurise les communications.

---


[📥 Support élève du thème 7 (PDF)](07_Securisation_fiche_activite.pdf){ .md-button }

## 1. Histoire et premiers chiffrements { #histoire }

!!! note "Cours 1 — Vocabulaire"

    - **Chiffrement** : Opération qui transforme un message en clair en un message chiffré, illisible pour une personne ne possédant pas la clé nécessaire à son déchiffrement.
    - **Déchiffrement** : Opération inverse du chiffrement, qui permet de retrouver le message en clair à partir du message chiffré et de la clé appropriée.
    - **Cryptographie** : Ensemble des techniques permettant de protéger des informations, notamment pour assurer leur confidentialité, leur intégrité et l'authentification des interlocuteurs.
    - **Clé de chiffrement** : Information utilisée par un algorithme pour chiffrer ou déchiffrer un message.
    - **Espace de clés** : Ensemble des clés possibles pour un algorithme de chiffrement. Plus cet ensemble est grand, plus une recherche exhaustive des clés peut être coûteuse.
    - **Cryptanalyse** : Étude des méthodes permettant de retrouver un message en clair ou une clé sans disposer des informations secrètes nécessaires.

    On distingue trois objectifs importants dans la sécurisation des communications :

    - **Confidentialité** : Seules les personnes autorisées peuvent lire les informations.
    - **Intégrité** : Les informations ne doivent pas être modifiées sans que cela soit détecté.
    - **Authentification** : Il doit être possible de vérifier l'identité d'un interlocuteur.

!!! note "Cours 2 — Historique"

    La question de la sécurisation des communications ne date pas de la Seconde Guerre mondiale. En effet, la cryptographie était déjà utilisée dans l'Antiquité pour chiffrer des messages confidentiels.

    La technique de chiffrement la plus célèbre de cette époque est le Code de César. Il consiste à remplacer chaque lettre par une autre située plus loin dans l'alphabet.

    Au cours de la Seconde Guerre mondiale, la machine Enigma est utilisée par l'armée allemande pour chiffrer ses communications.

    Le Code de César et la machine Enigma reposent tous deux sur des techniques de chiffrement, mais leur fonctionnement est très différent. Le premier utilise un simple décalage des lettres de l'alphabet, tandis qu'Enigma est une machine électromécanique réalisant des substitutions complexes et évolutives.

    ![Mon super GIF animé](img/enigma.gif){ width="500" }

!!! note "Cours 3 — La machine Enigma"

    La machine **Enigma** est une machine électromécanique de chiffrement utilisée notamment par l'armée allemande pendant la Seconde Guerre mondiale.

    Elle permettait de chiffrer et de déchiffrer des messages grâce à un système complexe de substitutions de lettres.

    **Le fonctionnement général**

    La machine Enigma comporte plusieurs éléments :

    - **Un clavier** : permet de saisir les lettres du message en clair.
    - **Un tableau de connexions** : permet d'échanger certaines lettres entre elles avant et après leur passage dans les rotors.
    - **Des rotors** : chacun réalise une substitution des lettres. Ils tournent au fur et à mesure de la frappe, ce qui modifie les substitutions utilisées.
    - **Un réflecteur** : renvoie le signal à travers les rotors selon un autre chemin.
    - **Un panneau lumineux** : affiche la lettre chiffrée.

    À chaque frappe, les rotors avancent. Ainsi, une même lettre peut être chiffrée différemment selon sa position dans le message.

    Contrairement au Code de César, Enigma ne réalise donc pas un simple décalage fixe : elle utilise un système de substitutions qui évolue au cours du chiffrement.

    **La clé de chiffrement**

    Pour communiquer, les utilisateurs devaient disposer de réglages compatibles de leur machine : choix et ordre des rotors, positions initiales et connexions du tableau.

    Ces réglages constituaient une partie essentielle de la clé de chiffrement. Pour déchiffrer un message, le destinataire devait utiliser les mêmes réglages que l'expéditeur.

    **La cryptanalyse d'Enigma**

    Pendant la Seconde Guerre mondiale, des spécialistes ont travaillé à la découverte des réglages permettant de déchiffrer les messages allemands.

    Les travaux de mathématiciens polonais, puis ceux menés notamment à Bletchley Park au Royaume-Uni, ont joué un rôle important dans cette cryptanalyse. Alan Turing a notamment contribué au développement de méthodes et de machines permettant d'accélérer la recherche des réglages.

    La cryptanalyse d'Enigma a montré qu'un système de chiffrement peut être très complexe, mais que ses propriétés et certaines erreurs dans son utilisation peuvent permettre de le fragiliser.

!!! question "Exercice 1 — Comprendre Enigma"

    **1.** Pourquoi une même lettre peut-elle être chiffrée de différentes manières avec Enigma ?

    **2.** Quel est le rôle des rotors dans le chiffrement ?

    **3.** Pourquoi les utilisateurs doivent-ils disposer des mêmes réglages pour communiquer ?

    **4.** Quelle différence fondamentale existe-t-il entre le Code de César et Enigma ?

    **5.** Pourquoi la complexité d'un système de chiffrement ne suffit-elle pas à garantir sa sécurité ?

!!! question "Exercice 2 — Principe du code César"

    On parle de Code de César, car l'empereur romain utilisait ce procédé pour chiffrer ses lettres, ces dernières pouvant contenir des informations sensibles.

    Le principe est très simple : chaque lettre du message d'origine est remplacée par la lettre qui vient 3 positions plus loin dans l'alphabet (A devient D, B devient E, etc.). On appelle cette valeur de décalage la **clé de chiffrement**.

    ![Code César](img/cesarChif.png){ width="55%" }

    **1.** **Chiffrer** le message : « LE LION NE S'ASSOCIE PAS AVEC LE CAFARD » en utilisant le codage de César.

    **2.** **Déchiffrer** le message : « OH OLRQ Q'D MDPDLV HX GH SODFDUG » en utilisant le codage de César.

!!! activity "Activité 1 — Cesar.py"

    <a href="../cesar.py" download>📥 Télécharger le fichier élève de l'activité</a>

    Récupérer le fichier `Cesar.py`.

    - Compléter une fonction permettant de chiffrer un message avec le Code de César, à partir d'une clé donnée.
    - Compléter une fonction permettant de déchiffrer un message connaissant la clé.
    - Retrouver la clé utilisée sans la connaître, en testant toutes les valeurs possibles (attaque par force brute).
    - Retrouver le message d'origine en exploitant la fréquence d'apparition des lettres (attaque par analyse de fréquence).

!!! note "Cours 4 — Chiffrement monoalphabétique et polyalphabétique"

    Le Code de César est facilement déchiffrable, car il réalise un chiffrement **monoalphabétique** : une même lettre du message en clair est toujours remplacée par la même lettre dans le message chiffré.

    Les chiffrements **polyalphabétiques**, comme le chiffre de Vigenère, utilisent plusieurs substitutions. Une même lettre du message en clair peut donc être remplacée par des lettres différentes selon sa position dans le message.

    Le chiffre de Vigenère est apparu au XVIe siècle. Il rend les attaques par simple analyse des fréquences plus difficiles, mais ne garantit pas une sécurité suffisante face aux méthodes de cryptanalyse modernes.

!!! question "Exercice 3 — Chiffre de Vigenère"

    Le décalage à effectuer pour chaque caractère du message en clair est déterminé à partir d'un autre mot : la clé.

    Si la clé est NSI, les décalages à effectuer correspondant aux positions des lettres qui composent la clé dans l'alphabet seront, en partant de zéro : 13, 18 et 8.

    La clé est répétée autant de fois que nécessaire pour obtenir une séquence de même longueur que le message.

    ![Chiffre de Vigenère](img/lettres.png){ width="100%" }

    Exemple :

    Message en clair : VIGENERE

    Clé : NSI

    ```text
    VIGENERE
    NSINSINS
    -------------
    IAORFMEW
    ```

    **1.** **Chiffrer** le message : « SECURITE » en utilisant le chiffre de Vigenère et la clé « INFO ».

    **2.** **Déchiffrer** le message : « UPGWCMVP » en utilisant le chiffre de Vigenère et la clé « CLE ».

## 2. Le chiffrement symétrique { #symetrique }

!!! activity "Activité débranchée 1 — Quête du message exclusif"

    Règles du jeu :

    - Former des groupes de trois.
    - Dans chaque groupe, désigner un « attaquant ».
    - Les deux autres forment le groupe des « utilisateurs ».
    - Les utilisateurs décident secrètement d'une clé de chiffrement (un mot), l'attaquant ne doit pas la connaître.
    - Un des deux utilisateurs doit ensuite envoyer un message au deuxième, en passant par l'attaquant.
    - L'attaquant doit retrouver le message d'origine.
    - Le deuxième utilisateur doit lui aussi retrouver le message d'origine.

    Le message sera chiffré/déchiffré en utilisant un XOR entre le message et la clé.

    Pour cela, chaque caractère du message et de la clé est représenté par son code ASCII en binaire. Si la clé est plus courte que le message, elle est répétée autant de fois que nécessaire pour obtenir une séquence de même longueur que le message.

    Le chiffrement consiste à appliquer l'opération XOR (OU exclusif) entre chaque bit du message et le bit correspondant de la clé. Pour déchiffrer, on effectue exactement la même opération avec la même clé.

    Pour rappel, la table de vérité du XOR est la suivante :

    ![Table de vérité XOR](img/xor.PNG){ width="30%" }

    Cette activité permet d'illustrer le principe du chiffrement XOR. Cependant, une clé courte et répétée ne constitue pas une méthode de chiffrement suffisamment sécurisée en pratique.

!!! note "Cours 5 — AES"

    Le chiffrement AES (*Advanced Encryption Standard*) est une méthode de sécurisation des données largement utilisée dans le domaine de l'informatique.

    Il repose sur l'utilisation d'une clé secrète, partagée entre les parties communicantes, qui permet de chiffrer et de déchiffrer les données. AES est donc un algorithme de chiffrement **symétrique**.

    Les informations à protéger sont divisées en blocs de 128 bits, puis soumises à une série de transformations complexes appelées « rounds ». Ces rounds, basés sur des substitutions, des permutations et des mélanges successifs, rendent le déchiffrement sans la clé correspondante extrêmement difficile.

    L'AES offre une flexibilité en permettant le choix entre trois longueurs de clé : 128, 192 ou 256 bits.

    En résumé, AES est un algorithme de chiffrement largement utilisé pour assurer la confidentialité des données. Associé à un mode de fonctionnement authentifié, comme AES-GCM, il permet également de vérifier l'intégrité et l'authenticité des données.

## 3. Le chiffrement asymétrique et l'échange de clés { #asymetrique }

!!! activity "Activité débranchée 2 — Potion magique"

    Panoramix souhaite envoyer un message à Astérix, contenant la quantité de fleurs des bois nécessaire à la préparation de la potion magique. Le secret devant être bien gardé, Panoramix fait appel à différents conseils de druides pour l'aider à chiffrer la quantité de fleurs. Il ne faudrait pas que César puisse lire le contenu du message en cas d'interception...

    - Constituer des conseils de druides (groupes de 4 à 5 élèves).
    - La clé publique d'Astérix est connue de tous.
    - Chaque conseil décide d'une quantité de fleurs des bois et la chiffre en utilisant la clé publique d'Astérix.
    - Pour chiffrer la valeur, attribuer un nombre à chaque nœud de manière à ce que la somme totale des nœuds corresponde au nombre de fleurs. Ensuite, pour chaque nœud, calculer la somme des valeurs des voisins et du nœud en question, puis noter le résultat entre parenthèses sous la valeur du nœud.
    - Garder uniquement les valeurs entre parenthèses pour chaque nœud. Le message est chiffré.
    - Le message est transmis aux autres conseils pour vérifier qu'il est bien chiffré. Ils essaient de retrouver le nombre de fleurs transmis.
    - La clé privée d'Astérix est distribuée.
    - Les conseils essaient à nouveau de déchiffrer le message en utilisant la clé privée.

    ![Clé publique d'Astérix](img/public.png){ width="40%" }

    Cette activité illustre le principe d'un chiffrement à clé publique : la clé publique peut être diffusée et utilisée pour chiffrer un message, tandis que seule la clé privée correspondante permet de le déchiffrer.

    Le mécanisme utilisé ici est une modélisation pédagogique simplifiée. Il ne constitue pas un véritable système de chiffrement utilisable pour sécuriser des communications réelles.

    Dans un véritable système cryptographique, la clé privée doit rester secrète et ne doit jamais être diffusée. Sa distribution aux conseils intervient uniquement dans le cadre de cette activité pédagogique.

!!! note "Cours 6 — Chiffrement symétrique et asymétrique"

    On distingue deux grandes familles de chiffrement :

    - **Chiffrement symétrique** : l'expéditeur et le destinataire utilisent une même clé secrète pour chiffrer et déchiffrer les données. Ils doivent donc avoir préalablement partagé cette clé de manière sécurisée.
    - **Chiffrement asymétrique** : chaque utilisateur possède une paire de clés composée d'une clé publique, qui peut être diffusée, et d'une clé privée, qui doit rester secrète.

    Dans le cas d'un chiffrement asymétrique, un expéditeur peut utiliser la clé publique du destinataire pour chiffrer un message. Seul le destinataire, qui possède la clé privée correspondante, peut alors le déchiffrer.

    ![Chiffrement asymétrique](img/Chiffrement_asymétrique.png){ width="75%" }

    Le chiffrement symétrique est généralement beaucoup plus rapide que le chiffrement asymétrique. En pratique, les deux approches sont souvent associées : la cryptographie asymétrique permet notamment d'établir une clé de session, ensuite utilisée avec un algorithme symétrique pour chiffrer les données.

    La cryptographie asymétrique nécessite toutefois de pouvoir vérifier l'authenticité des clés publiques. Sans cette vérification, un attaquant pourrait se faire passer pour un interlocuteur en fournissant sa propre clé publique. Les certificats numériques permettent notamment de limiter ce risque.

!!! note "Cours 7 — RSA"

    Le chiffrement asymétrique a été développé dans les années 1970.

    L'algorithme RSA, acronyme des noms de ses inventeurs Ron **R**ivest, Adi **S**hamir et Leonard **A**dleman, est l'un des algorithmes asymétriques les plus connus.

    Son fonctionnement repose sur deux nombres premiers suffisamment grands, notés p et q. Leur multiplication permet de calculer un nombre n = p × q, utilisé dans la construction des clés publique et privée.

    La sécurité de RSA repose notamment sur la difficulté de factoriser le produit de deux nombres premiers suffisamment grands : retrouver p et q à partir de leur produit n est une opération très difficile lorsque les nombres sont adaptés.

    RSA peut être utilisé pour chiffrer des informations ou réaliser des signatures numériques. Dans les communications modernes, il est notamment utilisé pour certaines opérations de signature et d'authentification. Le chiffrement des données est généralement réalisé avec un algorithme symétrique.

!!! question "Exercice 4 — Échange de clés avec Diffie-Hellman"

    Le protocole de Diffie-Hellman permet à deux utilisateurs de construire une clé secrète commune en échangeant des informations publiques, sans transmettre directement cette clé sur le réseau.

    Il s'agit d'un protocole d'échange de clés fondé sur des opérations cryptographiques à clé publique et privée. Contrairement à RSA, il ne sert pas directement à chiffrer un message.

    ![Échange de clés](img/rsa.PNG){ width="65%" }

    **1.** Que représente K dans cet échange ?

    **2.** Calculer les valeurs publiques échangées par Alice et Bob en supposant que \(p=23\), \(g=5\), \(a=6\) et \(b=15\).

    **3.** En déduire la clé secrète commune K.

    **4.** Expliquer pourquoi un observateur qui intercepte les valeurs échangées ne connaît pas directement la clé secrète commune.

## 4. Intégrité et authentification { #integrite }

!!! note "Cours 8 — Empreintes, signatures numériques et certificats"

    Le chiffrement permet de protéger la confidentialité d'un message, mais il ne suffit pas toujours à garantir son intégrité ou à vérifier l'identité de son expéditeur.

    **L'empreinte numérique**

    Une fonction de hachage permet de transformer un message de taille quelconque en une empreinte numérique de taille fixe.

    Par exemple, l'algorithme SHA-256 produit une empreinte de 256 bits, soit 64 caractères hexadécimaux, quelle que soit la taille du message initial.

    - Une même donnée produit toujours la même empreinte avec une fonction de hachage donnée.
    - Une modification, même minime, du message entraîne généralement une empreinte très différente.
    - Il est extrêmement difficile de retrouver le message d'origine à partir de son empreinte.

    Les fonctions de hachage cryptographiques, comme SHA-256, sont notamment utilisées pour vérifier l'intégrité des données.

    Deux messages différents peuvent théoriquement produire la même empreinte : on parle alors de **collision**. Une fonction de hachage cryptographique doit rendre la recherche de telles collisions extrêmement difficile.

    Une empreinte numérique n'est pas un chiffrement : elle ne permet pas de retrouver le message d'origine.

    Une empreinte seule ne suffit pas à garantir l'intégrité face à un attaquant : celui-ci pourrait remplacer à la fois le message et son empreinte. Pour assurer cette protection, l'empreinte doit être authentifiée, par exemple grâce à une signature numérique.

    **La signature numérique**

    Une signature numérique permet de vérifier l'identité de l'expéditeur et de détecter une modification du message.

    Son principe général est le suivant :

    - L'expéditeur calcule l'empreinte du message.
    - Il utilise sa clé privée pour produire une signature numérique associée à cette empreinte.
    - Le destinataire utilise la clé publique de l'expéditeur pour vérifier la signature.
    - Il recalcule également l'empreinte du message et vérifie qu'elle correspond à celle associée à la signature.

    Si la vérification réussit, le destinataire dispose d'une garantie sur l'origine du message et sur son intégrité, sous réserve que la clé publique soit bien associée à l'identité annoncée.

    La signature numérique contribue également à la **non-répudiation** : le signataire ne peut pas facilement nier avoir signé le message, à condition que sa clé privée soit restée sous son contrôle.

    **Le certificat numérique**

    Un certificat numérique est un document électronique qui associe une identité à une clé publique.

    Il est généralement délivré et signé par une autorité de certification, qui atteste de cette association.

    Le certificat permet notamment de vérifier qu'une clé publique appartient bien au serveur auquel on souhaite se connecter.

!!! question "Exercice 5 — Comprendre les mécanismes de sécurité"

    **1.** Quelle est la différence entre le chiffrement et le hachage ?

    **2.** Pourquoi une empreinte numérique permet-elle de détecter une modification d'un message ?

    **3.** Quel est le rôle de la clé privée dans une signature numérique ?

    **4.** À quoi sert un certificat numérique lors de la connexion à un site web ?

## 5. Sécuriser les communications avec HTTPS { #https }

!!! note "Cours 9 — HTTPS"

    Le protocole HTTPS, ou **H**yper**t**ext **T**ransfer **P**rotocol **S**ecure, est une version sécurisée du protocole HTTP. Il utilise le protocole TLS pour protéger les échanges entre un client et un serveur.

    Lors de l'accès à un site utilisant HTTPS :

    - Le serveur présente un certificat numérique permettant notamment de vérifier son identité.
    - Le client vérifie le certificat et l'identité du serveur.
    - Le client et le serveur réalisent un échange cryptographique permettant d'établir une clé secrète commune, appelée **clé de session**.
    - Les échanges de données sont ensuite chiffrés avec cette clé grâce à un algorithme de chiffrement symétrique.

    ![Fonctionnement HTTPS](img/https.PNG){ width="35%" }

    **Le rôle des deux types de chiffrement**

    Le mécanisme de cryptographie à clé publique intervient notamment dans l'établissement d'une clé secrète commune, sans avoir à transmettre directement cette clé sur le réseau.

    Le chiffrement symétrique utilise ensuite cette clé de session pour protéger les données échangées. Il est beaucoup plus rapide et adapté au chiffrement de grandes quantités d'informations.

    Ainsi, les deux méthodes sont complémentaires :

    - La cryptographie à clé publique permet notamment d'établir une clé de session.
    - Le chiffrement symétrique permet de chiffrer les données échangées avec cette clé.

    Les protocoles modernes utilisent généralement un échange de clés de type Diffie-Hellman éphémère. Le protocole TLS ne repose donc pas nécessairement sur RSA pour établir la clé de session.

    HTTPS permet ainsi de protéger :

    - La **confidentialité** des échanges, grâce au chiffrement ;
    - L'**intégrité** des données, grâce aux mécanismes de vérification associés au chiffrement ;
    - L'**authentification** du serveur, grâce au certificat numérique.

!!! question "Exercice 6 — Synthèse : comment HTTPS sécurise-t-il une communication ?"

    Un utilisateur souhaite consulter son compte bancaire depuis son navigateur. Il se connecte au site de sa banque en utilisant le protocole HTTPS.

    **1.** Quel est le rôle du certificat numérique présenté par le serveur ?

    **2.** Pourquoi le navigateur et le serveur doivent-ils établir une clé secrète commune ?

    **3.** Quel est le rôle de la cryptographie à clé publique dans l'établissement de cette clé ?

    **4.** Pourquoi utilise-t-on ensuite un chiffrement symétrique pour protéger les données échangées ?

    **5.** Expliquer comment HTTPS permet de garantir la confidentialité, l'intégrité et l'authentification lors de cette communication.

---

!!! abstract "À retenir"

    Les différentes méthodes étudiées dans ce chapitre répondent à des besoins complémentaires :

    | Algorithme ou mécanisme | Type | Principe |
    |---|---|---|
    | César | Symétrique | Décalage des lettres |
    | Vigenère | Symétrique | Substitutions dépendant d'une clé |
    | Enigma | Symétrique | Substitutions évolutives réalisées par des rotors |
    | XOR | Symétrique | Opération logique entre bits |
    | AES | Symétrique | Chiffrement par blocs |
    | RSA | Asymétrique | Paire de clés publique / privée |
    | Diffie-Hellman | Échange de clés | Construction d'un secret commun |
    | SHA-256 | Hachage | Calcul d'une empreinte numérique |
    | Signature numérique | Asymétrique | Vérification de l'origine et de l'intégrité |

    **Les trois objectifs de la sécurité des communications :**

    - Confidentialité : empêcher les personnes non autorisées de lire les données.
    - Intégrité : détecter toute modification des données.
    - Authentification : vérifier l'identité d'un interlocuteur.

    **Le principe à retenir pour HTTPS :**

    - Un certificat permet notamment de vérifier l'identité du serveur.
    - Un mécanisme de cryptographie à clé publique permet au client et au serveur d'établir une clé secrète commune.
    - Cette clé est utilisée par un algorithme symétrique pour chiffrer les données échangées.

    Le chiffrement asymétrique et le chiffrement symétrique sont donc complémentaires dans la sécurisation des communications.

![Table ASCII](img/ascii.png){ width="100%" }