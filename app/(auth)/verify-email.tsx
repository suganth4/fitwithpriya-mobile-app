import Check from "@/assets/icons/check.svg";
import MailCheck from "@/assets/icons/mail-check.svg";
import { getApiErrorMessage } from "@/src/api/axios";
import AppButton from "@/src/components/ui/AppButton";
import authApi from "@/src/feature/auth/auth.api";
import { router, useLocalSearchParams } from "expo-router";
import { styled } from 'nativewind';
import { useEffect, useState } from "react";
import { ActivityIndicator, Text, View } from "react-native";

import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView)

function redirectToLogin() {
    router.push('/(auth)/sign-in');
}
function VerifyEmail() {

    const { token } = useLocalSearchParams<{ token: string }>();
    const [status, setStatus] = useState('loading');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {

        async function verifyEmail() {
            const body = {
                token
            }
            if (token) {
                try {
                    const data = await authApi.verifyEmail(body);
                    alert(data.message)
                    setTimeout(() => {
                        setStatus('success')
                    }, 2000)
                } catch (error: unknown) {
                    setTimeout(() => {
                        setStatus('failed')
                    }, 2000)
                    alert(getApiErrorMessage(error, 'verify failed'))
                }
            }
        }

        verifyEmail()


    }, [token])


    function resendVerificatioEmail() {

    }

    return (
        <SafeAreaView edges={['left', 'right', 'bottom']} style={{ flex: 1, paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24, gap: 16 }}>
            {
                status === 'loading' && (
                    <View>
                        <View className="bg-lime rounded-[60px] self-center p-10 m-10">
                            <MailCheck width="50px" height="50px" />
                        </View>
                        <Text className="text-[20px] font-inter-bold tracking-[0.06em] text-center">Verifying your email</Text>
                        <Text className="text-[16px] text-[#56695C] text-center mt-5">Please wait while we verify your email address.</Text>
                        <View className="flex-row mx-auto mt-3"><ActivityIndicator size="small" color="#659222" className="mr-3" /><Text className="text-[14px] text-[#659222] font-inter-extrabold">Verifying</Text>
</View>

                    </View>
                )
            }

            {
                status === 'success' && (
                    <View>
                        <View className='gap-1 mt-2'>
                            <Text className='text1'>MISSION ACCOMPLISHED</Text>
                            <Text className='text2'>You are All Set!</Text>
                            <Text className='text3'>{errorMessage}</Text>
                        </View>
                        <View className="bg-lime rounded-[60px] self-center p-10 m-10">
                            <Check width="50px" height="50px" />
                        </View>
                        <View className="border-1 border-[#2E6556] rounded-2xl bg-[#EAF8E9] p-5 gap-2 mb-6">
                            <Text className="text-success text-[11px] font-inter-extrabold tracking-[0.09em] text-center">EMAIL VERIFIED</Text>
                            <Text className="text-[11px] text-center">you@example.com</Text>
                        </View>
                        <View className="gap-2 mb-6">
                            <Text className="font-inter-extrabold text-center text-[18px]">“Every champion starts with one step.”</Text>
                            <Text className="text-[#56695C] text-center text-[12px]">You are building something bigger than a workout. Let us make every step count.</Text>
                        </View>
                        <AppButton color="lime" title="Let's Get Started" onClick={redirectToLogin} />
                        <Text className="text-[#56695C] text-center text-[12px] mt-10">Next: sign in to your verified account.</Text>
                    </View>
                )
            }

            {
                status === 'failed' && (
                    <View>
                        <View
                            className="rounded-[60px] self-center p-10 m-10"
                            style={{ backgroundColor: '#B93652' }}
                        >
                            <MailCheck width="50px" height="50px" stroke="#FFFFFF" />
                        </View>
                        <Text
                            className="text-[20px] font-inter-bold tracking-[0.06em] text-center"
                            style={{ color: '#B93652' }}
                        >
                            Failed verifying your email
                        </Text>
                        <Text className="text-[16px] font-extrabold text-center mt-5">Please try resending verification email.</Text>
                        <AppButton title="Resend Verification Email" color="error" style="w-fit mx-auto px-6 mt-5" onClick={resendVerificatioEmail} />
                    </View>
                )
            }
        </SafeAreaView>
    )
}

export default VerifyEmail;
