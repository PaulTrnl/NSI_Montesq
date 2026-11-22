import matplotlib.pyplot as plt


class Noeud:
    """Un nœud d'un arbre binaire."""

    def __init__(self, valeur):
        self.valeur = valeur
        self.enfant_gauche = None
        self.enfant_droit = None

    def est_feuille(self):
        """Renvoie True si le nœud est une feuille, False sinon."""
        return self.enfant_gauche is None and self.enfant_droit is None

    def recherche_rec(self, valeur):
        """Recherche récursivement une valeur à partir de ce nœud."""
        if valeur == self.valeur:
            return True
        if valeur < self.valeur:
            if self.enfant_gauche is None:
                return False
            return self.enfant_gauche.recherche_rec(valeur)
        else:
            if self.enfant_droit is None:
                return False
            return self.enfant_droit.recherche_rec(valeur)

    def inserer_rec(self, valeur):
        """Insère récursivement une valeur en respectant les règles d'un ABR."""
        if valeur < self.valeur:
            if self.enfant_gauche is None:
                self.enfant_gauche = Noeud(valeur)
            else:
                self.enfant_gauche.inserer_rec(valeur)
        elif valeur > self.valeur:
            if self.enfant_droit is None:
                self.enfant_droit = Noeud(valeur)
            else:
                self.enfant_droit.inserer_rec(valeur)
        # Si la valeur existe déjà, on ne l'insère pas une seconde fois.

    def taille_rec(self):
        """Renvoie le nombre de nœuds du sous-arbre."""
        taille_gauche = 0
        taille_droit = 0
        if self.enfant_gauche is not None:
            taille_gauche = self.enfant_gauche.taille_rec()
        if self.enfant_droit is not None:
            taille_droit = self.enfant_droit.taille_rec()
        return 1 + taille_gauche + taille_droit

    def profondeur_rec(self, valeur, profondeur=0):
        """Renvoie la profondeur de la valeur, ou None si elle est absente."""
        if valeur == self.valeur:
            return profondeur
        if valeur < self.valeur:
            if self.enfant_gauche is None:
                return None
            return self.enfant_gauche.profondeur_rec(valeur, profondeur + 1)
        else:
            if self.enfant_droit is None:
                return None
            return self.enfant_droit.profondeur_rec(valeur, profondeur + 1)

    def hauteur_rec(self):
        """Renvoie la hauteur du sous-arbre (en nombre d'arêtes)."""
        hauteur_gauche = -1
        hauteur_droit = -1
        if self.enfant_gauche is not None:
            hauteur_gauche = self.enfant_gauche.hauteur_rec()
        if self.enfant_droit is not None:
            hauteur_droit = self.enfant_droit.hauteur_rec()
        return 1 + max(hauteur_gauche, hauteur_droit)


class ABR:
    """Un arbre binaire de recherche."""

    def __init__(self):
        self.racine = None

    def est_vide(self):
        """Indique si l'arbre est vide."""
        return self.racine is None

    def rechercher(self, valeur):
        """Renvoie True si la valeur est présente dans l'arbre."""
        if self.racine is None:
            return False
        return self.racine.recherche_rec(valeur)

    def inserer(self, valeur):
        """Insère une valeur dans l'arbre si elle n'est pas déjà présente."""
        if self.racine is None:
            self.racine = Noeud(valeur)
        else:
            self.racine.inserer_rec(valeur)

    def taille(self):
        """Renvoie le nombre total de nœuds de l'arbre."""
        if self.racine is None:
            return 0
        return self.racine.taille_rec()

    def profondeur(self, valeur):
        """Renvoie la profondeur d'une valeur présente dans l'arbre."""
        if self.racine is None:
            print("Erreur : l'arbre est vide ou la valeur est absente.")
            return None
        resultat = self.racine.profondeur_rec(valeur)
        if resultat is None:
            print("Erreur : cette valeur est absente de l'arbre.")
        return resultat

    def hauteur(self):
        """Renvoie la hauteur de l'arbre (en nombre d'arêtes)."""
        if self.racine is None:
            return -1
        return self.racine.hauteur_rec()

    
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

    for valeur in [10, 76, 44, 1, 45, 25, 65, 15, 35, 55, 75]:
        arbre.inserer(valeur)

    arbre.afficher()
    print("Taille :", arbre.taille())
    print("Hauteur :", arbre.hauteur())
    print("Profondeur de 55 :", arbre.profondeur(55))
    print("Recherche de 35 :", arbre.rechercher(35))
