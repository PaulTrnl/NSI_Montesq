"""
THÈME 6 – GRAPHES
ACTIVITÉ 2 – Implémentation Python : parcours (POO)

Objectif : compléter la classe Graphe et programmer les parcours DFS et BFS.
La structure de données Pile et la structure de données File sont fournies.
"""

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
        # TODO 1
        pass

    def ajouter_arete(self, sommet1, sommet2):
        """
        Ajoute une arête non orientée entre sommet1 et sommet2.
        L'arête doit donc être présente dans les deux listes d'adjacence.
        """
        # TODO 2
        pass

    def afficher(self):
        """Affiche la liste d'adjacence du graphe."""
        # TODO 3
        pass

    def dfs(self, sommet_depart):
        """
        Effectue un parcours en profondeur à l'aide de la classe Pile.
        Renvoie la liste des sommets dans l'ordre de leur visite.

        Un sommet est considéré comme découvert dès qu'il est empilé.
        Chaque sommet ne doit être empilé qu'une seule fois.

        Conseil : pour visiter les voisins dans l'ordre alphabétique avec
        une pile, réfléchir à l'ordre dans lequel les empiler.
        """
        pile = Pile()
        visites = []
        decouverts = []

        # TODO 4 : empiler le sommet de départ et le marquer comme découvert.
        pass

        # TODO 5 : tant que la pile n'est pas vide :
        # - dépiler un sommet et l'ajouter à la liste des visites ;
        # - parcourir ses voisins ;
        # - empiler les voisins qui n'ont pas encore été découverts ;
        # - marquer chaque voisin comme découvert dès son empilement.
        pass

        return visites

    def bfs(self, sommet_depart):
        """
        Effectue un parcours en largeur à l'aide de la classe File.
        Renvoie la liste des sommets dans l'ordre de leur visite.

        Un sommet est considéré comme découvert dès qu'il est enfilé.
        Chaque sommet ne doit être enfilé qu'une seule fois.
        """
        file = File()
        visites = []
        decouverts = []

        # TODO 6 : enfiler le sommet de départ et le marquer comme découvert.
        pass

        # TODO 7 : tant que la file n'est pas vide :
        # - défiler un sommet et l'ajouter à la liste des visites ;
        # - parcourir ses voisins ;
        # - enfiler les voisins qui n'ont pas encore été découverts ;
        # - marquer chaque voisin comme découvert dès son enfilage.
        pass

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

    # Résultats à vérifier après avoir complété les méthodes.
    print("Parcours en profondeur depuis A :", g.dfs("A"))
    print("Parcours en largeur depuis A :", g.bfs("A"))
