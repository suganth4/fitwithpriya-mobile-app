import type { Dispatch, SetStateAction } from "react";
import { Text, TextInput, View } from "react-native";

function AppInput({ label, placeholder,  value, setValue }: { label: string, placeholder: string, value: string, setValue: Dispatch<SetStateAction<string>> }) {

    return (
        <View className="gap-1">
            <Text className="text-[#465C48] font-inter-bold tracking-[0.05em] text-[10px]">{label}</Text>
            <TextInput
                placeholder={placeholder}
                className="border-[1.5px] border-[#D7E3D8] h-14 text-ink rounded-2xl p-4"
                value={value}
                onChangeText={setValue}
            />
        </View>

    );

}

export default AppInput;