import MailCheck from "@/assets/icons/mail-check.svg";
import AppButton from "@/src/components/ui/AppButton";
import { Link, router } from "expo-router";
import { styled } from 'nativewind';
import { Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView)
function VerifyEmail() {

    function redirectToLogin() {
        router.push('/(auth)/sign-in');
    }

    function resendVerificationLink() {
        router.push('/(auth)/sign-in')
    }

    return (
        <SafeAreaView edges={['left', 'right', 'bottom']} style={{ flex: 1, paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24, gap: 16 }}>
            <View className='gap-1 mt-2'>
                <Text className='text1'>SECURE YOUR ACCOUNT</Text>
                <Text className='text2'>Verify Your Email</Text>
                <Text className='text3'>We have sent a verification link to your email address.</Text>
            </View>
            <View className="bg-lime rounded-2xl self-start p-5">
                <MailCheck />
            </View>
            <View className="gap-5">
                <View>
                    <Text className="text-[#465C48] font-inter-bold tracking-[0.05em] text-[10px]">VERIFICATION EMAIL SENT TO</Text>
                    <Text className=" mt-2 p-4 bg-[#F3F8F0] border-[1.5px] border-[#D7E3D8] rounded-2xl">you@example.com</Text>
                </View>
                <View className="p-4 bg-[#F3F8F0] border-[1.5px] border-[#D7E3D8] rounded-2xl">
                    <Text className="font-inter-extrabold text-[12px] tracking-[0.05em]">You are almost there.</Text>
                    <Text className="mt-2 text-[#566B5A] text-[12px] tracking-[0.03em]">Open the email and tap its secure button to confirm ownership. One-time links expire automatically.</Text>
                </View>
                <View>
                    <AppButton title="RESEND VERIFICATION LINK" color="lime" onClick={resendVerificationLink} />
                    <AppButton title="BACK TO LOGIN" style=" mt-3 border-[1.5px] border-[#D7E3D8]" color="#FFFFFF" onClick={redirectToLogin}/>
                </View>
            </View>

            <Link href={{ pathname: '/(auth)/sign-up' }} className=" mt-auto font-inter-extrabold text-center text-[#466416] tracking-[0.05em]">Change email address</Link>

        </SafeAreaView>
    )
}

export default VerifyEmail;
