import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "nativewind";
import { FlatList, RefreshControl, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import "../global.css";
import { appThemeColors, appThemes } from "../theme/app-theme";

const data = [
  {
    id: 1,
    title: "Chest",
  },
  {
    id: 2,
    title: "Pull Day",
  },
  {
    id: 3,
    title: "Leg Day",
  },
  {
    id: 4,
    title: "Push Day",
  },
  {
    id: 5,
    title: "Chest",
  },
  {
    id: 6,
    title: "Pull Day",
  },
  {
    id: 7,
    title: "Leg Day",
  },
  {
    id: 8,
    title: "Push Day",
  },
];

const navigationThemes = {
  light: {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: appThemeColors.light.background,
    },
  },
  dark: {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: appThemeColors.dark.background,
    },
  },
};

export default function RootLayout() {
  const { colorScheme } = useColorScheme();
  const scheme = colorScheme ?? "light";
  const backgroundColor = appThemeColors[scheme].background;

  return (
    <ThemeProvider value={navigationThemes[scheme]}>
      <View
        style={[
          appThemes[scheme],
          {
            backgroundColor,
            flex: 1,
          },
        ]}
      >
        <StatusBar
          key={scheme}
          animated
          style={scheme === "dark" ? "light" : "dark"}
        />

        <SafeAreaView>
          <View className="items-center justify-center bg-red-500">
            <Text className="text-xl font-bold text-blue-500">
              Welcome to Nativewind!
            </Text>
          </View>

          <FlatList
            data={data}
            ItemSeparatorComponent={() => (
              <View style={{ height: 1, backgroundColor: "#333" }} />
            )}
            ListHeaderComponent={<Text>Header</Text>}
            ListFooterComponent={<Text>Footer</Text>}
            renderItem={({ item }) => (
              <View>
                <Text>{item.title}</Text>
              </View>
            )}
            refreshControl={<RefreshControl refreshing={true} />}
          />
        </SafeAreaView>
      </View>
    </ThemeProvider>
  );
}
