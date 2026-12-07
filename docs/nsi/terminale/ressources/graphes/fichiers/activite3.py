"""
THÈME 6 – GRAPHES
ACTIVITÉ 3 – Implémentation Python : détection de cycles (POO)

Objectif : ajouter à la classe Graphe une méthode detecter_cycle.
Le graphe est non orienté.
La structure de données Pile est fournie.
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
# Classe Graphe
# ---------------------------------------------------------------------

class Graphe:
    def __init__(self):
        self.liste_adjacence = {}

    def ajouter_sommet(self, sommet):
        """Ajoute un sommet s'il n'existe pas déjà."""
        # TODO 1
        pass

    def ajouter_arete(self, sommet1, sommet2):
        """Ajoute une arête non orientée entre deux sommets."""
        # TODO 2
        pass

    def afficher(self):
        """Affiche la liste d'adjacence du graphe."""
        # TODO 3
        pass

    def detecter_cycle(self, sommet_depart):
        """
        Renvoie True si un cycle est présent dans la composante connexe
        contenant sommet_depart, False sinon.

        Principe :
        - effectuer un parcours en profondeur avec une pile ;
        - mémoriser le parent de chaque sommet dans un dictionnaire ;
        - mémoriser les sommets visités dans une liste ;
        - si un voisin est déjà visité et n'est pas le parent du sommet
          courant, un cycle a été détecté.

        Attention : le graphe est non orienté.
        """
        pile = Pile()
        visites = []
        parents = {}

        # TODO 4 : initialiser le parcours à partir de sommet_depart.
        # Le sommet de départ n'a pas de parent.
        pass

        # TODO 5 : tant que la pile n'est pas vide :
        # - dépiler un sommet et l'ajouter à la liste des visites ;
        # - parcourir ses voisins ;
        # - si un voisin n'a pas encore été découvert :
        #       mémoriser son parent et l'empiler ;
        # - sinon, si ce voisin n'est pas le parent du sommet courant :
        #       renvoyer True.
        pass

        return False


# ---------------------------------------------------------------------
# Jeux d'essai
# ---------------------------------------------------------------------

if __name__ == "__main__":
    # Graphe sans cycle : une chaîne A-B-C-D
    graphe_sans_cycle = Graphe()
    graphe_sans_cycle.ajouter_arete("A", "B")
    graphe_sans_cycle.ajouter_arete("B", "C")
    graphe_sans_cycle.ajouter_arete("C", "D")

    # Graphe avec cycle : A-B-C-A
    graphe_avec_cycle = Graphe()
    graphe_avec_cycle.ajouter_arete("A", "B")
    graphe_avec_cycle.ajouter_arete("B", "C")
    graphe_avec_cycle.ajouter_arete("C", "A")
    graphe_avec_cycle.ajouter_arete("C", "D")

    print("Le premier graphe contient un cycle :",
          graphe_sans_cycle.detecter_cycle("A"))
    print("Le second graphe contient un cycle :",
          graphe_avec_cycle.detecter_cycle("A"))

