import matplotlib.pyplot as plt


class File:
    """File FIFO : premier entré, premier sorti."""
    def __init__(self):
        self.elements = []

    def est_vide(self):
        return len(self.elements) == 0

    def enfiler(self, valeur):
        self.elements.append(valeur)

    def defiler(self):
        if self.est_vide():
            raise IndexError("File vide")
        return self.elements.pop(0)


class Noeud:
    def __init__(self, valeur):
        self.valeur = valeur
        self.enfant_gauche = None
        self.enfant_droit = None

    def est_feuille(self):
        return self.enfant_gauche is None and self.enfant_droit is None

    def recherche_rec(self, valeur):
        if valeur == self.valeur:
            return True
        if valeur < self.valeur:
            return False if self.enfant_gauche is None else self.enfant_gauche.recherche_rec(valeur)
        return False if self.enfant_droit is None else self.enfant_droit.recherche_rec(valeur)

    def inserer_rec(self, valeur):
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

    def taille_rec(self):
        gauche = 0 if self.enfant_gauche is None else self.enfant_gauche.taille_rec()
        droite = 0 if self.enfant_droit is None else self.enfant_droit.taille_rec()
        return 1 + gauche + droite

    def profondeur_rec(self, valeur, profondeur=0):
        if valeur == self.valeur:
            return profondeur
        if valeur < self.valeur:
            if self.enfant_gauche is None:
                return None
            return self.enfant_gauche.profondeur_rec(valeur, profondeur + 1)
        if self.enfant_droit is None:
            return None
        return self.enfant_droit.profondeur_rec(valeur, profondeur + 1)

    def hauteur_rec(self):
        gauche = -1 if self.enfant_gauche is None else self.enfant_gauche.hauteur_rec()
        droite = -1 if self.enfant_droit is None else self.enfant_droit.hauteur_rec()
        return 1 + max(gauche, droite)

    def parcours_prefixe_rec(self):
        gauche = [] if self.enfant_gauche is None else self.enfant_gauche.parcours_prefixe_rec()
        droite = [] if self.enfant_droit is None else self.enfant_droit.parcours_prefixe_rec()
        return [self.valeur] + gauche + droite

    def parcours_infixe_rec(self):
        gauche = [] if self.enfant_gauche is None else self.enfant_gauche.parcours_infixe_rec()
        droite = [] if self.enfant_droit is None else self.enfant_droit.parcours_infixe_rec()
        return gauche + [self.valeur] + droite

    def parcours_suffixe_rec(self):
        gauche = [] if self.enfant_gauche is None else self.enfant_gauche.parcours_suffixe_rec()
        droite = [] if self.enfant_droit is None else self.enfant_droit.parcours_suffixe_rec()
        return gauche + droite + [self.valeur]


class ABR:
    def __init__(self):
        self.racine = None

    def est_vide(self):
        return self.racine is None

    def rechercher(self, valeur):
        return False if self.racine is None else self.racine.recherche_rec(valeur)

    def inserer(self, valeur):
        if self.racine is None:
            self.racine = Noeud(valeur)
        else:
            self.racine.inserer_rec(valeur)

    def taille(self):
        return 0 if self.racine is None else self.racine.taille_rec()

    def profondeur(self, valeur):
        """Renvoie la profondeur d'une valeur présente dans l'arbre."""
        if not self.rechercher(valeur):
            print("Erreur : l'arbre est vide ou la valeur est absente.")
            return None
        return self.racine.profondeur_rec(valeur)

    def hauteur(self):
        return -1 if self.racine is None else self.racine.hauteur_rec()

    def parcours_largeur(self):
        """Renvoie les valeurs des nœuds dans l'ordre du parcours en largeur."""
        ordre = []
        file = File()
        if self.est_vide():
            print("Erreur : l'arbre est vide.")
            return ordre
        file.enfiler(self.racine)
        while not file.est_vide():
            val = file.defiler()
            ordre.append(val.valeur)
            if val.enfant_gauche is not None:
                file.enfiler(val.enfant_gauche)
            if val.enfant_droit is not None:
                file.enfiler(val.enfant_droit)
        return ordre

    def parcours_prefixe(self):
        """Renvoie les valeurs des nœuds dans l'ordre du parcours préfixe (Racine - Gauche - Droite)."""
        if self.est_vide():
            print("Erreur : l'arbre est vide.")
            return []
        return self.racine.parcours_prefixe_rec()

    def parcours_infixe(self):
        """Renvoie les valeurs des nœuds dans l'ordre du parcours infixe (Gauche - Racine - Droite)."""
        if self.est_vide():
            print("Erreur : l'arbre est vide.")
            return []
        return self.racine.parcours_infixe_rec()

    def parcours_suffixe(self):
        """Renvoie les valeurs des nœuds dans l'ordre du parcours suffixe (Gauche - Droite - Racine)."""
        if self.est_vide():
            print("Erreur : l'arbre est vide.")
            return []
        return self.racine.parcours_suffixe_rec()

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
    arbre = ABR()
    for valeur in [45, 25, 65, 15, 35, 55, 75]:
        arbre.inserer(valeur)
    print("Parcours en largeur :", arbre.parcours_largeur())
    print("Parcours préfixe    :", arbre.parcours_prefixe())
    print("Parcours infixe     :", arbre.parcours_infixe())
    print("Parcours suffixe    :", arbre.parcours_suffixe())
