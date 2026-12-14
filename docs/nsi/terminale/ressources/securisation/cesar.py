
# Activité 1 

ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"


def chiffrer(message, cle):
    """Chiffre un message de César en conservant la casse."""

    resultat = ""

    for caractere in message:

        if caractere.upper() in ALPHABET:

            if caractere.isupper():
                alphabet = ALPHABET
            else:
                alphabet = ALPHABET.lower()

            # TODO 1 : trouver la position du caractère
            # dans l'alphabet.

            indice = ...

            # TODO 2 : calculer la nouvelle position
            # en tenant compte du retour au début de l'alphabet.

            nouvel_indice = ...

            resultat += alphabet[nouvel_indice]

        else:
            resultat += caractere

    return resultat


def dechiffrer(message, cle):
    """Déchiffre un message de César lorsque la clé est connue."""

    # TODO 3 : utiliser la fonction chiffrer
    # avec le décalage inverse.

    return ...


def force_brute(message):
    """Affiche les 26 déchiffrements possibles."""

    # TODO 4 : tester toutes les clés de 0 à 25.

    for cle in ...:
        texte = dechiffrer(message, cle)
        print(f"Clé {cle:2} : {texte}")


def analyse_frequence(message):
    """
    Estime la clé en comparant les fréquences des lettres
    avec celles du français.
    """

    # Fréquences approximatives des lettres en français (en %).
    frequences_francais = {
        "A": 7.6, "B": 0.9, "C": 3.2, "D": 3.7,
        "E": 14.7, "F": 1.1, "G": 1.0, "H": 0.7,
        "I": 7.5, "J": 0.6, "K": 0.1, "L": 5.5,
        "M": 3.0, "N": 7.1, "O": 5.4, "P": 3.0,
        "Q": 1.4, "R": 6.6, "S": 7.9, "T": 7.2,
        "U": 6.3, "V": 1.6, "W": 0.1, "X": 0.4,
        "Y": 0.3, "Z": 0.1
    }

    # Étape 1 : compter les occurrences de chaque lettre.

    frequences_message = {}

    for lettre in ALPHABET:
        frequences_message[lettre] = 0

    nombre_lettres = 0

    for caractere in message.upper():

        if caractere in ALPHABET:

            # TODO 5 : augmenter le compteur de cette lettre.
            frequences_message[...] += ...

            nombre_lettres += 1

    if nombre_lettres == 0:
        return None, message

    # Étape 2 : rechercher le décalage qui donne
    # une distribution de fréquences proche du français.

    meilleure_cle = 0
    meilleure_distance = float("inf")

    for cle in range(26):

        distance = 0

        for lettre in ALPHABET:

            # TODO 6 : retrouver la lettre chiffrée
            # qui correspondrait à la lettre en clair.
            #
            # Exemple : si la clé vaut 3, A a été remplacé par D.

            indice = ALPHABET.index(...)
            lettre_chiffree = ALPHABET[...]

            # TODO 7 : calculer la fréquence observée
            # de cette lettre dans le message.

            frequence_observee = ...

            # TODO 8 : ajouter à la distance l'écart
            # entre la fréquence observée et celle du français.

            distance += ...

        # TODO 9 : mémoriser la clé si la distance
        # obtenue est plus petite que la meilleure distance.

        if ...:
            meilleure_distance = ...
            meilleure_cle = ...

    # Étape 3 : déchiffrer avec la clé estimée.

    texte = dechiffrer(message, meilleure_cle)

    return meilleure_cle, texte


if __name__ == "__main__":

    message = "Le lion n'a jamais eu de placard."
    cle = 3

    print("Message :", message)
    print("Clé :", cle)

    chiffre = chiffrer(message, cle)

    print("\nMessage chiffré :")
    print(chiffre)

    print("\nTest du déchiffrement :")
    print(dechiffrer(chiffre, cle))

    print("\nTest de la force brute :")
    force_brute(chiffre)

    print("\nTest de l'analyse de fréquence :")

    cle_trouvee, texte = analyse_frequence(chiffre)

    print("Clé estimée :", cle_trouvee)
    print("Texte proposé :", texte)
