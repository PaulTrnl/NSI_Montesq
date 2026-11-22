import matplotlib.pyplot as plt

class Noeud:
    """Un nœud d'un arbre binaire."""

    def __init__(self, valeur):
        # À compléter : initialiser la valeur et les deux enfants.
        pass

    def est_feuille(self):
        """Renvoie True si le nœud est une feuille, False sinon."""
        # À compléter.
        pass

    def recherche_rec(self, valeur):
        """Recherche récursivement une valeur à partir de ce nœud."""
        # À compléter.
        pass

    def inserer_rec(self, valeur):
        """Insère récursivement une valeur en respectant les règles d'un ABR."""
        # À compléter.
        pass

    def taille_rec(self):
        """Renvoie le nombre de nœuds du sous-arbre."""
        # À compléter.
        pass

    def profondeur_rec(self, valeur, profondeur=0):
        """Renvoie la profondeur de la valeur, ou None si elle est absente."""
        # À compléter.
        pass

    def hauteur_rec(self):
        """Renvoie la hauteur du sous-arbre."""
        # À compléter.
        pass


class ABR:
    """Un arbre binaire de recherche."""

    def __init__(self):
        # À compléter : initialiser la racine à None.
        pass

    def est_vide(self):
        """Indique si l'arbre est vide."""
        # À compléter.
        pass

    def rechercher(self, valeur):
        """Renvoie True si la valeur est présente dans l'arbre."""
        # À compléter.
        pass

    def inserer(self, valeur):
        """Insère une valeur dans l'arbre si elle n'est pas déjà présente."""
        # À compléter.
        pass

    def taille(self):
        """Renvoie le nombre total de nœuds de l'arbre."""
        # À compléter.
        pass

    def profondeur(self, valeur):
        """Renvoie la profondeur d'une valeur présente dans l'arbre."""
        # À compléter : si la valeur est absente, afficher un message d'erreur.
        pass

    def hauteur(self):
        """Renvoie la hauteur de l'arbre."""
        # À compléter.
        pass

    def afficher(self):
        """Affiche graphiquement l'arbre binaire de recherche."""

        if self.racine is None:
            print("Arbre vide")
            return

        positions = {}
        compteur = 0
        hauteur = self.hauteur()

        def calculer_positions(noeud, profondeur=0):
            """Attribue une position à chaque nœud."""
            nonlocal compteur

            if noeud is None:
                return

            calculer_positions(noeud.enfant_gauche, profondeur + 1)

            positions[noeud] = (compteur, -profondeur)
            compteur += 1

            calculer_positions(noeud.enfant_droit, profondeur + 1)

        calculer_positions(self.racine)

        fig, ax = plt.subplots(
            figsize=(max(7, len(positions) * 1.2),
                     max(3, (hauteur + 1) * 1.3))
        )

        # Dessiner les branches
        for noeud, (x, y) in positions.items():

            if noeud.enfant_gauche is not None:
                x2, y2 = positions[noeud.enfant_gauche]
                ax.plot([x, x2], [y, y2], color="#777777", linewidth=1.5)

            if noeud.enfant_droit is not None:
                x2, y2 = positions[noeud.enfant_droit]
                ax.plot([x, x2], [y, y2], color="#777777", linewidth=1.5)

        # Dessiner les nœuds
        for noeud, (x, y) in positions.items():
            ax.text(
                x, y, str(noeud.valeur),
                ha="center",
                va="center",
                fontsize=12,
                fontweight="bold",
                bbox=dict(
                    boxstyle="round,pad=0.5",
                    facecolor="#DCEAFE",
                    edgecolor="#5688C7",
                    linewidth=1.5
                )
            )

        ax.set_title("Arbre binaire de recherche", fontsize=14, pad=20)
        ax.axis("off")
        ax.set_ylim(-hauteur - 0.7, 0.7)
        ax.set_xlim(-1, len(positions))
        plt.tight_layout()
        plt.show()


if __name__ == "__main__":
    # Exemple de construction de l'arbre de l'exercice 6.
    arbre = ABR()

    # Décommenter ces lignes lorsque la méthode inserer sera complétée.
    # for valeur in [45, 25, 65, 15, 35, 55, 75]:
    #     arbre.inserer(valeur)
    # arbre.afficher()
