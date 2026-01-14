import { useMyUserStore } from "../../store/useMyUserStore.ts";
// Assure-toi d'importer le nouveau composant (ajuste le chemin selon où tu l'as créé)
import { UserAvatar } from "../UserAvatar/UserAvatar.tsx";

export type UserListProps = {
    users: {
        id: string;
        username: string;
        avatar: string;
    }[]
}

export function UserList({ users }: UserListProps){
    const drawingUsers = useMyUserStore((state) => state.drawingUsers);

    return (
        <div className="flex flex-col gap-3">
            <span className="font-bold">
                Liste des utilisateurs: <div className="badge badge-soft badge-info">{users.length}</div>
            </span>

            <ul className="list bg-base-100 rounded-box shadow-md">
                {users.length > 0 ?
                    users.map((user) => {
                        const isDrawing = drawingUsers.has(user.id);

                        return (
                            <li className="list-row items-center" key={user.id}>
                                <div>
                                    {/* --- MODIFICATION ICI --- */}
                                    {/* On remplace <img> par <UserAvatar /> */}
                                    <UserAvatar
                                        username={user.username}
                                        avatar={user.avatar}
                                        className="size-8"
                                    />
                                    {/* ------------------------- */}
                                </div>

                                <div className="flex flex-1 items-center justify-between">
                                    <div className="text-xs uppercase font-semibold">{user.username}</div>

                                    {isDrawing && (
                                        <div className="flex items-center">
                                            <span className="p-2 bg-gray-100 text-blue-500 rounded-2xl">Dessine ...</span>
                                        </div>
                                    )}
                                </div>
                            </li>
                        )
                    })
                    :
                    <li className="list-row opacity-50">
                        Pas d'utilisateur connecté actuellement.<br /> Rejoignez la partie pour pouvoir dessiner.
                    </li>
                }
            </ul>
        </div>
    )
}
