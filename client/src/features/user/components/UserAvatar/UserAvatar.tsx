import { useMemo } from "react";

type UserAvatarProps = {
    username: string;
    avatar?: string;
    className?: string;
};

export function UserAvatar({ username, avatar, className = "size-8" }: UserAvatarProps) {
   //dans un premier temps je vais récupérer l'initial
    //pour ce faire je vais utiliser useMemo c'est un Hook React qui permet de mettre en cache le résultat d’un calcul d’un rendu à l’autre., je lui demande de me retourner username ou string vide récupérer la premier lettre et la passer en majuscule. Pour ce faire j'utilise slice, je lui dis de prendre le premier et de couper à partir du deuxième (donc j'ai bien ma première lettre. J'ai utilisé Trim car ça permet de retirer les blancs en début et fin de chaîne.
    const initial = useMemo(() => {
        return (username || "").trim().slice(0,1).toUpperCase() || "?";
    }, [username]);

    //ensuite je crée un containerClasses pour lui mettre class dedans
    const containerClasses = `${className} rounded-box flex items-center justify-center overflow-hidden bg-neutral text-white relative`;

    return (
        //j'appelle mon container Classes et je lui passe son titre
        //L’image s’affiche uniquement si avatar existe et avatar n’est pas une chaîne vide (même avec des espaces)
        <div className={containerClasses} title={username}>
            {avatar && avatar.trim() !== "" && (
                <img
                    src={avatar}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
            )}
            {/*je lui met un zindex pour que l'initial passe au dessus de l'image*/}
            <span className="relative z-10 font-bold text-sm select-none uppercase shadow-sm">
                {initial}
            </span>
        </div>
    );
}
