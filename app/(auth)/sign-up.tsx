import { getApiErrorMessage } from '@/src/api/axios';
import AppButton from '@/src/components/ui/AppButton';
import AppInput from '@/src/components/ui/AppInput';
import { useLoader } from '@/src/context/LoadingContext';
import authApi from '@/src/feature/auth/auth.api';
import { Link, router } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";

function SingUp() {
    const {showLoader, hideLoader} = useLoader()
    const headerHeight = useHeaderHeight();
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [checked, setChecked] = useState(false);

    const [message, setMessage] = useState("");

    function createAnAccount() {
        router.push('/(auth)/check-email')
    }

    async function registerUser() {
        const body = {
            fullName,
            phone,
            email,
            password,
        }
        showLoader()
        setMessage("")
        try {
            await authApi.createUser(body);
            router.push('/(auth)/check-email');
            alert("User created Successfully. please create to continue")
        } catch (error: unknown) {
            alert(getApiErrorMessage(error, "Unable to create your account. Please try again."))
        } finally {
            hideLoader()
        }
    }
    return (
        <View style={{ flex: 1 }}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior='padding'
                enabled={Platform.OS === 'android'}
                keyboardVerticalOffset={headerHeight}
            >
                <ScrollView
                    automaticallyAdjustKeyboardInsets
                    contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
                    keyboardShouldPersistTaps='handled'
                >
                    <View className='gap-1'>
                        <Text className='text1'>START YOUR JOURNEY </Text>
                        <Text className='text2'>Create your Account</Text>
                        <Text className='text3'>Build strength. Build habits. Become unstoppable.</Text>
                    </View>

                    <View className='gap-4 mt-2'>
                        <AppInput label="Full Name" placeholder='Your full name' value={fullName} setValue={setFullName} />
                        <AppInput label="Email Address" placeholder='you@example.com' value={email} setValue={setEmail} />
                        <AppInput label="Phone Number" placeholder='Enter Phone Number' value={phone} setValue={setPhone} />
                        <AppInput label="Create Password" placeholder='password' value={password} setValue={setPassword} />
                        <AppInput label="Confirm Password" placeholder='Repeat password' value={confirmPassword} setValue={setConfirmPassword} />
                        {message ? <Text className='text-error'>{message}</Text> : null}
                        <AppButton title='Create Account' color='lime' onClick={registerUser} />
                    </View>

                    <View className='flex-row justify-center gap-2 mt-3'>
                        <Text className='text-[#617363] text-[12px] tracking-[0.05em]'>
                            Already have an account?
                        </Text>
                        <Link href={{ pathname: '/(auth)/sign-in' }} className='text-[12px] font-inter-extrabold tracking-[0.05em]'>Log In</Link>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    )
}

export default SingUp;
