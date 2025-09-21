import { View, Text } from "react-native"

type Items ={
    titre: string,
    subtitle?: string,
    image?: string,
    description?: string
}

const books: Items[] = [
    {"titre":"Moi",
        "description":"Toi"
    },
    {
        "titre":"Lui",
        "subtitle":"Nous"
    }
]

export default function CardView(objItem: Items){
    return(
        <View>
            <Text>{}</Text>
        </View>
    )
}
