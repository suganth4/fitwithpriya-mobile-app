import { getApiErrorMessage } from '@/src/api/axios';
import AppButton from '@/src/components/ui/AppButton';
import AppInput from '@/src/components/ui/AppInput';
import { useLoader } from '@/src/context/LoadingContext';
import authApi from '@/src/feature/auth/auth.api';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

function SignIn() {
    const { showLoader, hideLoader } = useLoader()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    async function login() {
        const body = {
            email,
            password
        }
        try {
            await authApi.loginUser(body)
            alert('logged in successfully')
            showLoader()
        } catch(error) {
            alert(getApiErrorMessage(error, "Unable to create your account. Please try again."))
        } finally {
            hideLoader()
        }
    }

    return (
        <View className='gap-2 px-6'>
            <View className='gap-1'>
                <Text className='text1'>WELCOME BACK</Text>
                <Text className='text2'>Keep your momentum.</Text>
                <Text className='text3'>Your stronger self starts here.</Text>
            </View>

            <View className='gap-4'>
                <AppInput label="Email Address" placeholder='you@example.com' value={email} setValue={setEmail} />
                <AppInput label="Password" placeholder='Enter your password' value={password} setValue={setPassword} />
                <Link className='font-inter-bold self-end' href={{ pathname: '/forgot-password' }}> Forgot password?</Link>
                <AppButton title='Log In' color='lime' onClick={login} />
            </View>

            <View className='flex-row w-full gap-1'>
                <View className="h-0.5 flex-1 bg-border self-center" />
                <Text className='text-[#96A597] text-[10px] font-inter-bold'>OR</Text>
                <View className="h-0.5 flex-1 bg-border self-center" />
            </View>

            <AppButton title='Continue with Google' color='#FFFFFF' style="border-[1.5px] border-[#D7E3D8]"/>

            <View className='flex-row justify-center gap-2 mt-2'>
                <Text className='text-[#617363] text-[12px] tracking-[0.05em]'>
                    New to the journey?
                </Text>
                <Link href={{ pathname: '/(auth)/sign-up' }} className='text-[#4F752A] text-[12px] font-inter-extrabold tracking-[0.05em]'>Create Account</Link>
            </View>

</View>
    )
}

export default SignIn;
