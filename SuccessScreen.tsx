import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { Ionicons } from '@expo/vector-icons';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Success'>;

export default function SuccessScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  const handleDone = () => {
    // Navigate back to the welcome screen or home
    navigation.navigate('Welcome');
  };

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="px-4 py-3 bg-green-600">
        <Text className="text-white text-lg font-semibold text-center">
          הרשמה הושלמה בהצלחה!
        </Text>
      </View>

      <View className="flex-1 px-6 py-12 justify-center items-center">
        {/* Success Icon */}
        <View className="bg-green-100 rounded-full p-6 mb-8">
          <Ionicons name="checkmark-circle" size={80} color="#16A34A" />
        </View>

        {/* Success Message */}
        <View className="items-center mb-12">
          <Text className="text-3xl font-bold text-gray-800 text-center mb-4">
            תודה!
          </Text>
          <Text className="text-xl font-semibold text-green-600 text-center mb-6">
            ההרשמה להטבה הושלמה בהצלחה
          </Text>
          <Text className="text-base text-gray-600 text-center leading-7 px-4">
            ההטבה של 20% החזר כספי תופעל בחשבונכם תוך{'\n'}
            <Text className="font-bold text-blue-600">2 ימי עסקים</Text>
          </Text>
        </View>

        {/* Additional Info */}
        <View className="bg-blue-50 rounded-lg p-4 mb-12 w-full">
          <View className="flex-row items-start mb-3">
            <Ionicons name="information-circle-outline" size={20} color="#2563EB" className="mr-2 mt-0.5" />
            <View className="flex-1 mr-2">
              <Text className="text-sm text-blue-800 text-right leading-6">
                תקבלו הודעת SMS כאשר ההטבה תופעל בחשבונכם
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-start mb-3">
            <Ionicons name="card-outline" size={20} color="#2563EB" className="mr-2 mt-0.5" />
            <View className="flex-1 mr-2">
              <Text className="text-sm text-blue-800 text-right leading-6">
                ההטבה תחול על כל הרכישות החל מיום הפעלתה
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-start">
            <Ionicons name="calendar-outline" size={20} color="#2563EB" className="mr-2 mt-0.5" />
            <View className="flex-1 mr-2">
              <Text className="text-sm text-blue-800 text-right leading-6">
                ההטבה תהיה בתוקף עד ליום 01.12.2025
              </Text>
            </View>
          </View>
        </View>

        {/* Contact Support */}
        <View className="w-full mb-8">
          <Text className="text-sm text-gray-500 text-center mb-2">
            יש לכם שאלות?
          </Text>
          <Pressable className="bg-gray-100 rounded-lg py-3 px-6">
            <Text className="text-center text-blue-600 font-semibold">
              פנו לשירות הלקוחות של ישראכרט
            </Text>
          </Pressable>
        </View>

        {/* Done Button */}
        <View className="w-full">
          <Pressable
            onPress={handleDone}
            className="bg-green-600 rounded-lg py-4 px-6 active:bg-green-700"
          >
            <Text className="text-white text-center text-lg font-semibold">
              סיום
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}