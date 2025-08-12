import React, { useState, useRef, useEffect } from 'react';
import { View, Text, Pressable, TextInput, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { Ionicons } from '@expo/vector-icons';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'OTP'>;
type RouteProps = RouteProp<RootStackParamList, 'OTP'>;

export default function OTPScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { phone } = route.params;
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setResendTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (index: number, key: string) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      Alert.alert('שגיאה', 'אנא הזינו קוד אימות בן 6 ספרות');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      // Simulate successful verification
      if (otpString === '123456' || otpString.length === 6) {
        navigation.navigate('Success');
      } else {
        Alert.alert('שגיאה', 'קוד אימות שגוי, נסו שנית');
      }
    }, 1500);
  };

  const handleResendCode = () => {
    setResendTimer(60);
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
    Alert.alert('נשלח מחדש', 'קוד אימות חדש נשלח למספר הטלפון שלכם');
  };

  const formatPhone = (phoneNum: string) => {
    if (phoneNum.length === 10) {
      return phoneNum.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    }
    return phoneNum;
  };

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="flex-row items-center px-4 py-3 bg-blue-600">
        <Pressable onPress={() => navigation.goBack()} className="mr-4">
          <Ionicons name="arrow-back" size={24} color="white" />
        </Pressable>
        <Text className="text-white text-lg font-semibold flex-1 text-center">
          אימות זהות
        </Text>
        <View className="w-8" />
      </View>

      <View className="flex-1 px-6 py-8">
        {/* Icon and Title */}
        <View className="items-center mb-8">
          <View className="bg-blue-100 rounded-full p-4 mb-4">
            <Ionicons name="chatbubble-outline" size={40} color="#2563EB" />
          </View>
          <Text className="text-2xl font-bold text-gray-800 text-center mb-2">
            קוד אימות נשלח
          </Text>
          <Text className="text-base text-gray-600 text-center leading-6">
            שלחנו קוד אימות בן 6 ספרות למספר הטלפון{'\n'}
            <Text className="font-semibold">{formatPhone(phone)}</Text>
          </Text>
        </View>

        {/* OTP Input */}
        <View className="mb-8">
          <Text className="text-base font-semibold text-gray-700 mb-4 text-center">
            הזינו את קוד האימות
          </Text>
          
          <View className="flex-row justify-center space-x-2" style={{ direction: 'ltr' }}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => { inputRefs.current[index] = ref; }}
                className="w-12 h-12 border-2 border-gray-300 rounded-lg text-center text-lg font-semibold bg-white mx-1"
                value={digit}
                onChangeText={(value) => handleOtpChange(index, value)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(index, nativeEvent.key)}
                keyboardType="numeric"
                maxLength={1}
                selectTextOnFocus
                style={{
                  borderColor: digit ? '#2563EB' : '#D1D5DB',
                }}
              />
            ))}
          </View>
        </View>

        {/* Resend Code */}
        <View className="items-center mb-8">
          {resendTimer > 0 ? (
            <Text className="text-sm text-gray-500 text-center">
              לא קיבלתם קוד? תוכלו לבקש שנית בעוד {resendTimer} שניות
            </Text>
          ) : (
            <Pressable onPress={handleResendCode}>
              <Text className="text-blue-600 font-semibold underline">
                שלחו קוד אימות מחדש
              </Text>
            </Pressable>
          )}
        </View>

        {/* Verify Button */}
        <Pressable
          onPress={handleVerify}
          disabled={loading}
          className={`rounded-lg py-4 px-6 ${loading ? 'bg-gray-400' : 'bg-blue-600 active:bg-blue-700'}`}
        >
          <Text className="text-white text-center text-lg font-semibold">
            {loading ? 'מאמת...' : 'אמת קוד'}
          </Text>
        </Pressable>

        {/* Help Text */}
        <Text className="text-center text-xs text-gray-500 mt-6 leading-5">
          אם אינכם מקבלים את הקוד, בדקו את תיבת ההודעות הזבל או פנו לשירות הלקוחות
        </Text>
      </View>
    </View>
  );
}