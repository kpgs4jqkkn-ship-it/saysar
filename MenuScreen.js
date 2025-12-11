
import { StyleSheet, 
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Text,
  View,
  Button,
  Image,
  tabBarOptions} from 'react-native'
import React from 'react'
import { SvgXml } from 'react-native-svg'
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs"
import SearchScreen from './SearchScreen'
import CartScreen from './CartScreen'
import ProfileScreen from './ProfileScreen'
import Sakura from './Sakura'
import HomeTab from './HomeTab'
import SearchTab from './SearchTab'
import MainNavigation from "./Navigation/MainNavigation"

const svgXmlData = `<svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M32.5875 4.99585C33.4414 4.1591 34.5909 3.69312 35.7864 3.69915C36.9818 3.70519 38.1266 4.18277 38.9719 5.0281C39.8173 5.87343 40.2949 7.01821 40.3009 8.21368C40.3069 9.40914 39.8409 10.5587 39.0042 11.4125L11.4125 39.0042C10.5587 39.8409 9.40915 40.3069 8.21368 40.3009C7.01821 40.2948 5.87343 39.8173 5.0281 38.9719C4.18277 38.1266 3.70519 36.9818 3.69915 35.7864C3.69312 34.5909 4.1591 33.4413 4.99585 32.5875L32.5875 4.99585Z" stroke="#F6F6F6" stroke-width="2.5125" stroke-miterlimit="10"/>
<path d="M32.0836 5.50001L31.2815 4.69793C30.6652 4.07986 29.933 3.58947 29.1268 3.25488C28.3207 2.92028 27.4564 2.74805 26.5836 2.74805C25.7108 2.74805 24.8465 2.92028 24.0403 3.25488C23.2342 3.58947 22.502 4.07986 21.8857 4.69793L4.69817 21.8854C4.0801 22.5017 3.58972 23.2339 3.25512 24.0401C2.92052 24.8463 2.74829 25.7105 2.74829 26.5833C2.74829 27.4562 2.92052 28.3204 3.25512 29.1266C3.58972 29.9327 4.0801 30.665 4.69817 31.2813L5.50025 32.0833" stroke="#F6F6F6" stroke-width="2.5125" stroke-miterlimit="10"/>
<path d="M38.5001 11.9167L39.3022 12.7188C39.9185 13.3349 40.4075 14.0664 40.741 14.8715C41.0746 15.6766 41.2463 16.5395 41.2463 17.411C41.2463 18.2825 41.0746 19.1454 40.741 19.9505C40.4075 20.7556 39.9185 21.4871 39.3022 22.1032L22.1147 39.3022C21.4986 39.9185 20.7671 40.4074 19.962 40.741C19.1569 41.0746 18.294 41.2463 17.4225 41.2463C16.551 41.2463 15.6881 41.0746 14.883 40.741C14.0779 40.4074 13.3464 39.9185 12.7303 39.3022L11.9282 38.5001" stroke="#F6F6F6" stroke-width="2.5125" stroke-miterlimit="10"/>
<path d="M31.1668 12.8334C30.1944 12.8334 29.2617 13.2197 28.5741 13.9073C27.8865 14.5949 27.5002 15.5276 27.5002 16.5C27.5002 17.4725 27.1139 18.4051 26.4262 19.0928C25.7386 19.7804 24.806 20.1667 23.8335 20.1667C22.861 20.1667 21.9284 20.553 21.2408 21.2406C20.5531 21.9283 20.1668 22.8609 20.1668 23.8334C20.1668 24.8058 19.7805 25.7385 19.0929 26.4261C18.4053 27.1137 17.4726 27.5 16.5002 27.5C15.5277 27.5 14.5951 27.8863 13.9074 28.574C13.2198 29.2616 12.8335 30.1942 12.8335 31.1667" stroke="#F6F6F6" stroke-width="2.5125" stroke-miterlimit="10"/>`;
const Tab = createBottomTabNavigator();
const MenuScreen = ({navigation}) => {
  return (
  <>
  <SafeAreaView>
    <View style={styles.headerWrapper}>
        <Text style={styles.text1}>ручное изделие</Text>
        <Text style={styles.text}>САЙСАРЫ</Text>
    </View>
    <View style={styles.rectangularElement}>
      <View>
    <Image
            source={require('../../assets/images/Hotdog.png')} // путь к вашему изображению
            style={styles.elementImage}/>
    <Image
            source={require('../../assets/images/Takeout.png')} // путь к вашему изображению
            style={styles.elementImage2}/>
    <Image
            source={require('../../assets/images/Coffee.png')} // путь к вашему изображению
            style={styles.elementImage3}/>
      </View>
        <Text style={styles.elementText}>Заказать </Text>
        <Text style={styles.elementText}>изделия ручной работы</Text>
        <Text style={styles.elementText1}>Изделия прямиком с северного края</Text>
        <Text style={styles.elementText1}></Text>
        <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.detailButton} onPress={() => console.log('Подробнее')}>
      <Text style={styles.buttonText}>Подробнее</Text>
    </TouchableOpacity>
            </View>
            
    </View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.buttonContainer}>
    <TouchableOpacity style={[styles.categoryButton, { backgroundColor: '#5e5e5eff' }]}>
      <Text style={styles.buttonText}>Нож</Text>
    </TouchableOpacity>
    <TouchableOpacity style={[styles.categoryButton, { backgroundColor: '#222222ff' }]}>
      <Text style={styles.buttonText}>Украшения</Text>
    </TouchableOpacity>
    <TouchableOpacity style={[styles.categoryButton, { backgroundColor: '#252525ff' }]}>
      <Text style={styles.buttonText}>Одежда</Text>
    </TouchableOpacity>
    <TouchableOpacity style={[styles.categoryButton, { backgroundColor: '#2c2c2cff' }]}>
      <Text style={styles.buttonText}>Прочее</Text>
    </TouchableOpacity>
  </ScrollView> 
  </SafeAreaView>

  <SafeAreaView>
        <TouchableOpacity onPress={() => navigation.navigate("Sakura")}>
          
          <ScrollView showsVerticalScrollIndicator={false}>
  <View style={{ alignItems: "center", justifyContent: "center", position: "relative", }}>
              <Image
                source={require("../../assets/sakura/coda.jpg")}
                resizeMode="contain"
                style={{
                  marginTop: 10,
                  width: 335,
                  height: 181,}}/>
                  <Image
                source={require("../../assets/sakura/image.png")}
                resizeMode="contain"
                style={{
                  position: "absolute",
      top: "50%",
      left: "50%",
      width: 100, // Замените на размеры вашего изображения
      height: 100, // Замените на размеры вашего изображения
      transform: [
        { translateY: -(100 / 2) }, // Замените "100" на высоту вашего изображения
        { translateX: -(100 / 2) }, // Замените "100" на ширину вашего изображения
      ],}}/>
                <Text
                style={{
                  position: "absolute", // Добавить это свойство
                  top: "100%",
                  left: "50%",
                  transform: [{ translateY: -(70 / 2) }, { translateX: -(300 / 2) }],
                  fontSize: 24,
                  fontWeight: "bold",
                  color: "#1e0044ff",
                }}
              >
                Чемчеев Айхал
                </Text>
            </View>
            <View style={{ alignItems: "center", justifyContent: "center", position: "relative", }}>
              <Image
                source={require("../../assets/pizza/pap.png")}
                resizeMode="contain"
                style={{
                  marginTop: 10,
                  width: 350,
                  height: 200,}}/>
                  
                <Text
                style={{
                  position: "absolute", // Добавить это свойство
                  top: "75%",
                  left: "75%",
                  transform: [{ translateY: -(70 / 2) }, { translateX: -(300 / 2) }],
                  fontSize: 24,
                  fontWeight: "bold",
                  color: "#130047ff",
                }}
              >
                Яковлев Сарыал
                </Text>
            </View>
          </ScrollView>
        </TouchableOpacity>
      </SafeAreaView>
      </>
  )
}
export default function HomeScreen({ navigation }) {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          elevation: 0,
          backgroundColor: "#ffffff",
          height: 100,
        },
      }}
    >
      <Tab.Screen
        name="MenuScreen"
        component={MenuScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: "center", justifyContent: "center" }}>
              <Image
                source={require("../../assets/icon/menu.png")}
                resizeMode="contain"
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? "#000" : "#ffffffff",
                }}
              />
              <Text
                style={{
                  color: focused ? "#000" : "#ffffffff",
                  fontSize: 12,
                  fontWeight: 'bold'
                }}
              >
                Главная
              </Text>
            </View>
          ),
          // Ваши настройки
        }}
      />
      <Tab.Screen
        name="SearchScreen"
        component={SearchScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: "center", justifyContent: "center" }}>
              <Image
                source={require("../../assets/icon/search.png")}
                resizeMode="contain"
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? "#000" : "#F5D4B7",
                }}
              />
              <Text
                style={{
                  color: focused ? "#000" : "#F5D4B7",
                  fontSize: 12,
                  fontWeight: 'bold'
                }}
              >
                Поиск
              </Text>
            </View>
          ),
          // Ваши настройки
        }}
      />
      <Tab.Screen
        name="CartScreen"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: "center", justifyContent: "center" }}>
              <Image
                source={require("../../assets/icon/cart.png")}
                resizeMode="contain"
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? "#000" : "#F5D4B7",
                }}
              />
              <Text
                style={{
                  color: focused ? "#000" : "#F5D4B7",
                  fontSize: 12,
                  fontWeight: 'bold'
                }}
              >
                Заказы
              </Text>
            </View>
          ),
          // Ваши настройки
        }}
      />
      <Tab.Screen
        name="ProfileScreen"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <View style={{ alignItems: "center", justifyContent: "center" }}>
              <Image
                source={require("../../assets/icon/profile-circle.png")}
                resizeMode="contain"
                style={{
                  width: 24,
                  height: 24,
                  tintColor: focused ? "#000" : "#F5D4B7",
                }}
              />
              <Text
                style={{
                  color: focused ? "#000" : "#F5D4B7",
                  fontSize: 12,
                  fontWeight: 'bold'
                }}
              >
                Профиль
              </Text>
            </View>
          ),
          // Ваши настройки profile-circle.png
        }}
        
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: "#7F5DF0",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,
    elevation: 5,
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#8d7476ff',
  },
  text: {
    
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  text1: {
    marginTop: 20,
    color: '#000',
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerWrapper: {
    flexDirection: 'column', // Изменение на 'column' для создания вертикального стека
    justifyContent: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 10,
    paddingTop: 10,
    alignItems: 'flex-start', // Изменение на 'flex-start' для выравнивания текста слева
    backgroundColor: '#6e6cfaff',
},
rectangularElement: {
  backgroundColor: '#425fb1ff', // цвет фона элемента
  borderRadius: 10, // закругление углов
  padding: 10, // внутренний отступ для текста и изображений
  marginTop: 20, // верхний отступ для создания промежутка между Header и элементом
  marginHorizontal: 20, // горизонтальные отступы для создания промежутка между краями экрана и элементом
},
elementText: {
  color: '#fff',
  fontSize: 20, // размер шрифта
  marginBottom: 0, // нижний отступ для текста
},
elementText1: {
  color: '#fff',
  fontSize: 14, // размер шрифта
  marginBottom: 0, // нижний отступ для текста
},
elementImage: {
  position: 'absolute',
  top: 10, // отступ сверху
  right: 10, // отступ справа
},
elementImage2: {
  position: 'absolute',
  top: 80, // отступ сверху
  right: 80, // отступ справа
},
elementImage3: {
  position: 'absolute',
  top: 100, // отступ сверху
  right: 10, // отступ справа
},
elementSvg2: {
  position: 'absolute', // или другие значения, в зависимости от желаемого расположения
  top: 80, // значение сверху, измените для нужного расположения
  right: 80, // значение справа, измените для нужного расположения
},
elementSvg3: {
  position: 'absolute', // или другие значения, в зависимости от желаемого расположения
  top: 100, // значение сверху, измените для нужного расположения
  right: 10, // значение справа, измените для нужного расположения
},
detailButton: {
  backgroundColor: '#fff',
  width: 120,
  paddingHorizontal: 10,
  paddingVertical: 8,
  borderRadius: 4,
  marginTop: 8, // если вы хотите добавить отступ сверху
},

buttonText: {
  color: 'black',
  fontWeight: 'bold',
  fontSize: 16,
},
buttonContainer: {
  flexDirection: 'row', // размещение кнопок горизонтально
  marginTop: 10, // отступ сверху, измените на нужное значение
},

categoryButton: {
  width: 150,
  paddingHorizontal: 16,
  paddingVertical: 8,
  borderRadius: 100, // закругление углов кнопки
  marginLeft: 10, // отступ между кнопками, измените на нужное значение
},
tabBarOptions: {
  activeTintColor: '#000000',
  inactiveTintColor: '#d4dbfcff',
  style: { backgroundColor: 'white' }, // устанавливает белый фон для Footer
},
});