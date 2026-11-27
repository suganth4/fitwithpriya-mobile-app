import { Pressable, Text } from "react-native";

function AppButton({ title, color, onClick, style = '' }: { title: string, color: string, onClick?: () => void, style?: string}) {
    const backgroundClassName =
        color === 'lime' ? 'bg-lime' :
        color === 'error' ? 'bg-error' :
        '';

    return (
        <Pressable
            className={`h-13 ${backgroundClassName} justify-center rounded-2xl ${style}`}
            onPress={() => onClick?.()}
        >
            <Text className="self-center font-inter-extrabold text-[13px]">{title}</Text>
        </Pressable>
    )
}

export default AppButton