
# ---------------------------------------------------------------------
# SDA : PILE (fournie – ne pas modifier)
# ---------------------------------------------------------------------

class Pile:
    def __init__(self):
        self.elements = []

    def est_vide(self):
        return len(self.elements) == 0

    def empiler(self, element):
        self.elements.append(element)

    def depiler(self):
        if self.est_vide():
            raise IndexError("La pile est vide")
        return self.elements.pop()

    def sommet(self):
        if self.est_vide():
            raise IndexError("La pile est vide")
        return self.elements[-1]


# ---------------------------------------------------------------------
# SDA : FILE (fournie – ne pas modifier)
# ---------------------------------------------------------------------

class File:
    def __init__(self):
        self.elements = []

    def est_vide(self):
        return len(self.elements) == 0

    def enfiler(self, element):
        self.elements.append(element)

    def defiler(self):
        if self.est_vide():
            raise IndexError("La file est vide")
        return self.elements.pop(0)


# ---------------------------------------------------------------------
# Classe Graphe
# ---------------------------------------------------------------------

class Graphe:
    def __init__(self):
        # Dictionnaire : chaque sommet est associé à la liste de ses voisins.
        self.liste_adjacence = {}

    def ajouter_sommet(self, sommet):
        """Ajoute un sommet s'il n'existe pas déjà."""

        if sommet not in self.liste_adjacence:
            self.liste_adjacence[sommet] = []

    def ajouter_arete(self, sommet1, sommet2):
        """
        Ajoute une arête non orientée entre sommet1 et sommet2.
        L'arête est présente dans les deux listes d'adjacence.
        """

        self.ajouter_sommet(sommet1)
        self.ajouter_sommet(sommet2)

        if sommet2 not in self.liste_adjacence[sommet1]:
            self.liste_adjacence[sommet1].append(sommet2)

        if sommet1 not in self.liste_adjacence[sommet2]:
            self.liste_adjacence[sommet2].append(sommet1)

    def afficher(self):
        """Affiche la liste d'adjacence du graphe."""

        for sommet in self.liste_adjacence:
            print(sommet, ":", self.liste_adjacence[sommet])

    def dfs(self, sommet_depart):
        """
        Effectue un parcours en profondeur à l'aide de la classe Pile.
        Renvoie la liste des sommets dans l'ordre de leur visite.
        """

        if sommet_depart not in self.liste_adjacence:
            return []

        pile = Pile()
        visites = []
        decouverts = []

        # Empiler le sommet de départ et le marquer comme découvert.
        pile.empiler(sommet_depart)
        decouverts.append(sommet_depart)

        # Tant que la pile n'est pas vide.
        while not pile.est_vide():

            sommet = pile.depiler()
            visites.append(sommet)

            # Parcourir les voisins dans l'ordre inverse
            # pour les visiter dans l'ordre alphabétique.
            voisins = sorted(self.liste_adjacence[sommet], reverse=True)

            for voisin in voisins:

                if voisin not in decouverts:
                    pile.empiler(voisin)
                    decouverts.append(voisin)

        return visites

    def bfs(self, sommet_depart):
        """
        Effectue un parcours en largeur à l'aide de la classe File.
        Renvoie la liste des sommets dans l'ordre de leur visite.
        """

        if sommet_depart not in self.liste_adjacence:
            return []

        file = File()
        visites = []
        decouverts = []

        # Enfiler le sommet de départ et le marquer comme découvert.
        file.enfiler(sommet_depart)
        decouverts.append(sommet_depart)

        # Tant que la file n'est pas vide.
        while not file.est_vide():

            sommet = file.defiler()
            visites.append(sommet)

            # Parcourir les voisins dans l'ordre alphabétique.
            voisins = sorted(self.liste_adjacence[sommet])

            for voisin in voisins:

                if voisin not in decouverts:
                    file.enfiler(voisin)
                    decouverts.append(voisin)

        return visites


# ---------------------------------------------------------------------
# Jeu d'essai
# ---------------------------------------------------------------------

if __name__ == "__main__":

    g = Graphe()

    # Graphe de test non orienté
    aretes = [
        ("A", "B"), ("A", "C"), ("B", "D"),
        ("B", "E"), ("C", "F"), ("E", "F")
    ]

    for s1, s2 in aretes:
        g.ajouter_arete(s1, s2)

    g.afficher()

    print("Parcours en profondeur depuis A :", g.dfs("A"))
    print("Parcours en largeur depuis A :", g.bfs("A"))
