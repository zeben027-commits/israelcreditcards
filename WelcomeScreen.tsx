import React from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<NavigationProp>();

  return (
    <View className="flex-1 bg-white" style={{ paddingTop: insets.top }}>
      {/* Header */}
      <View className="bg-blue-600 px-6 py-8">
        <Text className="text-white text-2xl font-bold text-center">ישראכרט</Text>
        <Text className="text-white text-lg text-center mt-2">קבלו 20% החזר כספי</Text>
        <Text className="text-white text-base text-center mt-1">לחודש שלם!</Text>
      </View>

      <ScrollView className="flex-1 px-6">
        {/* Offer Details */}
        <View className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
          <Text className="text-center text-xl font-bold text-yellow-800 mb-2">
            🎉 הטבה מיוחדת! 🎉
          </Text>
          <Text className="text-center text-lg font-semibold text-yellow-700">
            20% החזר כספי על כל הרכישות
          </Text>
          <Text className="text-center text-base text-yellow-600 mt-1">
            במשך חודש שלם!
          </Text>
        </View>

        {/* Terms and Conditions */}
        <View className="mt-8">
          <Text className="text-lg font-bold text-gray-800 mb-4 text-right">
            תנאי ההטבה:
          </Text>
          
          <View className="bg-gray-50 rounded-lg p-4">
            <Text className="text-sm text-gray-700 leading-6 text-right">
              ההטבה מיועדת ללקוחות ישראכרט בעלי כרטיס אשראי, שנרשמו לקבלתה דרך מודעה זו. לא כולל כרטיסי דיירקט/דביט. ההטבה בתוקף עד ליום 01.12.2025. ישראכרט בע"מ שומרת לעצמה את הזכות לשנות את תנאי המבצע בכל עת. בכפוף לתקנון.
            </Text>
          </View>
        </View>

        {/* Registration Steps */}
        <View className="mt-8">
          <Text className="text-lg font-bold text-gray-800 mb-4 text-right">
            שלבי ההרשמה:
          </Text>
          
          <View className="space-y-3">
            <View className="flex-row items-center">
              <View className="bg-blue-600 rounded-full w-6 h-6 items-center justify-center ml-3">
                <Text className="text-white text-sm font-bold">1</Text>
              </View>
              <Text className="text-gray-700 flex-1 text-right">הזינו פרטי תעודת זהות וכרטיס אשראי</Text>
            </View>
            
            <View className="flex-row items-center">
              <View className="bg-blue-600 rounded-full w-6 h-6 items-center justify-center ml-3">
                <Text className="text-white text-sm font-bold">2</Text>
              </View>
              <Text className="text-gray-700 flex-1 text-right">אימות זהות באמצעות SMS</Text>
            </View>
            
            <View className="flex-row items-center">
              <View className="bg-blue-600 rounded-full w-6 h-6 items-center justify-center ml-3">
                <Text className="text-white text-sm font-bold">3</Text>
              </View>
              <Text className="text-gray-700 flex-1 text-right">ההטבה תופעל תוך יומי עסקים</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Continue Button */}
      <View className="p-6">
        <Pressable
          onPress={() => navigation.navigate('Registration')}
          className="bg-blue-600 rounded-lg py-4 px-6 active:bg-blue-700"
        >
          <Text className="text-white text-center text-lg font-semibold">
            התחל הרשמה
          </Text>
        </Pressable>
        
        <Text className="text-center text-xs text-gray-500 mt-3">
          בלחיצה על "התחל הרשמה" אני מסכים/ה לתנאי השימוש
        </Text>
      </View>
    </View>
  );
}