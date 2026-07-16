import React from "react";

import PostCard from "../../../components/PostCard";

const posts = [
    {
        "id": 1,
        "autor": {
            "id": 1,
            "name": "Lucas Nhimi",
            "username": "lucasnhimi",
            "avatar": "/images/avatars/images.jpg"
        },
        "title": "Criando um App do zero utilizando React.js",
        "date": "April 7, 2020",
        "description": "Fala pessoal! Qual o framework favorito de vcs?",
        "hashtags": "#dotnet, #javascript, #reactjs, #developer",
        "image": "/images/posts/post2.png"
    },
    {
        "id": 2,
        "autor": {
            "id": 1,
            "name": "Lucas Nhimi",
            "username": "lucasnhimi",
            "avatar": "/images/avatars/images.jpg"
        },
        "title": "Comparativo entre React.js e Vue.js - Performance",
        "date": "April 1, 2020",
        "description": "Quero criar um bootcamp gratuito para passar um pouco da minha experiência pra vcs! Quem topa?",
        "hashtags": "#framework, #javascript, #reactjs, #vue",
        "image": "/images/posts/post2.png"
    }
]

function Feed() {
    return (
        <div>
            {
                posts.map(item => <PostCard key={item.id} post={item} />)
            }
        </div>
    )
}

export default Feed