"""
THÈME 6 – GRAPHES
ACTIVITÉ 1 – Bio-graph-ie

Objectif : représenter et manipuler un graphe avec Python.
Compléter les parties indiquées par TODO.

Bibliothèques nécessaires pour les affichages :
    pip install networkx matplotlib numpy
"""

import networkx as nx
import matplotlib.pyplot as plt
import numpy as np


# ---------------------------------------------------------------------
# Données du graphe choisi
# ---------------------------------------------------------------------

# TODO 1 : choisir 5 sommets et compléter la matrice d'adjacence.
# La matrice doit être symétrique car le graphe est non orienté.
# Exemple de format :
# matrice = np.array([
#     [0, 1, 0, 0, 1],
#     [1, 0, 1, 0, 0],
#     ...
# ])

matrice = np.array([
    # À COMPLÉTER
])


# TODO 2 : compléter la liste d'adjacence correspondant au même graphe.
# Exemple de format :
# liste = {
#     "A": ["B", "E"],
#     "B": ["A", "C"],
#     ...
# }

liste = {
    # À COMPLÉTER
}


# ---------------------------------------------------------------------
# Affichage du graphe à partir de la matrice d'adjacence
# ---------------------------------------------------------------------

def afficher_depuis_matrice(matrice):
    """Construit et affiche un graphe à partir d'une matrice d'adjacence."""
    # TODO 3 : construire le graphe NetworkX à partir de la matrice.
    G = None
    # TODO 4 : afficher le graphe avec les étiquettes des sommets.
    pass


# ---------------------------------------------------------------------
# Affichage du graphe à partir de la liste d'adjacence
# ---------------------------------------------------------------------

def afficher_depuis_liste(liste):
    """Construit et affiche un graphe à partir d'une liste d'adjacence."""
    # TODO 5 : construire le graphe NetworkX à partir de la liste.
    G = None
    # TODO 6 : afficher le graphe avec les étiquettes des sommets.
    pass


# ---------------------------------------------------------------------
# Fonctions à programmer
# ---------------------------------------------------------------------

def est_voisin_liste(liste, sommet1, sommet2):
    """
    Renvoie True si sommet2 est dans la liste des voisins de sommet1,
    False sinon.
    """
    # TODO 7
    pass


def est_voisin_matrice(matrice, indice1, indice2):
    """
    Renvoie True si les sommets d'indices indice1 et indice2 sont voisins.
    """
    # TODO 8
    pass


def tous_voisins_liste(liste, sommet):
    """Renvoie la liste des voisins du sommet donné."""
    # TODO 9
    pass


def tous_voisins_matrice(matrice, indice):
    """Renvoie la liste des indices des voisins du sommet donné."""
    # TODO 10
    pass


# ---------------------------------------------------------------------
# Tests – à lancer lorsque les fonctions sont complétées
# ---------------------------------------------------------------------

if __name__ == "__main__":
    # Décommenter les lignes suivantes lorsque les données sont prêtes.
    # afficher_depuis_matrice(matrice)
    # afficher_depuis_liste(liste)

    # TODO 11 : tester chacune des quatre fonctions avec plusieurs exemples.
    pass

    # TODO 12 : noter dans les commentaires la complexité de chaque fonction
    # et comparer les représentations par matrice et liste d'adjacence.
