import { create } from 'zustand'
import type { User } from '../../../shared/types/user.type';

type UserState = {
  myUser: User | null;
  //mon nouveau type
  drawingUsers : Set<string>;
}

type UserAction = {
  setMyUser: (user: User | null) => void
  resetMyUser: () => void
  addUserDrawing: (userId: string) => void //pour ajouter mon utilisateur dans userDrawing
  removeUserDrawing: (userId: string) => void //pour enlever mon utilisateur de mon userDrawing
};

export const useMyUserStore = create<UserState & UserAction>((set) => ({
    myUser: null,
    //j'utilise new Set car un objet Set permet de stocker un ensemble de valeurs uniques de n'importe quel type, qu'il s'agisse de valeurs primitives ou d'objets
    drawingUsers: new Set(),

    setMyUser: (user) => set({ myUser: user }),
    resetMyUser: () => set({ myUser: null }),

    //je crée un addUserDrawing qui prend en entrée mon userId, je lui set un state et je crée un newSet avec mon state de DrawingUser, puis ce newSet je lui rajoute mon userId et je retourne la valeur de mon newSet dans mon drawingUser
    addUserDrawing: (userId) => set((state) => {
        const newSet = new Set(state.drawingUsers);
        newSet.add(userId);
        return { drawingUsers: newSet };
    }),
    //pareil ici
    removeUserDrawing: (userId) => set((state) => {
        const newSet = new Set(state.drawingUsers);
        newSet.delete(userId);
        return { drawingUsers: newSet };
    }),
}));
