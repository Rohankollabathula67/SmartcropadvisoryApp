import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context"

//from components
import SideMenu from "./components/SideMenu";

//from screens
import ProfileScreen from "./Screens/ProfileScreen";
import VoiceScreen from "./Screens/VoiceScreen";
import HomeScreen from "./Screens/HomeScreen";
import CapturePhotoScreen from "./Screens/capturePhotoScreen";
import SoilScreen from "./Screens/SoilScreen";
import LearnScreen from "./Screens/LearnScreen";

const App = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [menuVisible, setMenuVisible] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['left', 'right']}>
        {/* Header */}
        {showProfile ? (<ProfileScreen onBack={() => setShowProfile(false)} />
        ) : (
          <>
            <View style={styles.header}>
              <TouchableOpacity onPress={() => setMenuVisible(true)}>
                <Icon name="menu" size={28} color="#333" />
              </TouchableOpacity>

              <TouchableOpacity style={styles.langBox}>
                <Text style={styles.langText}>ENG ▼</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => setShowProfile(true)}>
                <Icon name="person-circle-outline" size={30} color="#333" />
              </TouchableOpacity>
            </View>

            {/* Main Content Area */}
            <View style={{ flex: 1 }}>
              {activeTab === 'voice' ? (
                <VoiceScreen onBack={() => setActiveTab('home')} />
              ) : activeTab === 'photo' ? (
                <CapturePhotoScreen onBack={() => setActiveTab('home')} />
              ) : activeTab === 'soil' ? (
                <SoilScreen onBack={() => setActiveTab('home')} />
              ) : activeTab === 'settings' ? (
                <LearnScreen onBack={() => setActiveTab('home')} />
              ) : (
                <HomeScreen />
              )}
            </View>

            {/* Bottom Navigation */}
            <View style={styles.bottomNav}>
              <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab("home")}>
                <Icon
                  name={activeTab === "home" ? "home" : "home-outline"}
                  size={26}
                  color={activeTab === "home" ? "#1B5E20" : "#9E9E9E"}
                />
                <Text style={[styles.navText, activeTab === "home" && { color: "#1B5E20", fontWeight: "bold" }]}>
                  Home
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab("voice")}>
                <Icon
                  name={activeTab === "voice" ? "mic" : "mic-outline"}
                  size={26}
                  color={activeTab === "voice" ? "#1B5E20" : "#9E9E9E"}
                />
                <Text style={[styles.navText, activeTab === "voice" && { color: "#1B5E20", fontWeight: "bold" }]}>
                  Voice
                </Text>

              </TouchableOpacity>

              <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab("photo")}>
                <Icon
                  name={activeTab === "photo" ? "camera" : "camera-outline"}
                  size={26}
                  color={activeTab === "photo" ? "#1B5E20" : "#9E9E9E"}
                />
                <Text style={[styles.navText, activeTab === "photo" && { color: "#1B5E20", fontWeight: "bold" }]}>
                  Photo
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab("soil")}>
                <Icon
                  name={activeTab === "soil" ? "analytics" : "analytics-outline"}
                  size={26}
                  color={activeTab === "soil" ? "#1B5E20" : "#9E9E9E"}
                />
                <Text style={[styles.navText, activeTab === "soil" && { color: "#1B5E20", fontWeight: "bold" }]}>
                  Soil
                </Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.navItem} onPress={() => setActiveTab("settings")}>
                <Icon
                  name={activeTab === "settings" ? "book" : "book-outline"}
                  size={26}
                  color={activeTab === "settings" ? "#1B5E20" : "#9E9E9E"}
                />
                <Text style={[styles.navText, activeTab === "settings" && { color: "#1B5E20", fontWeight: "bold" }]}>
                  Learn
                </Text>
              </TouchableOpacity>
            </View>
          </>
        )}
        <SideMenu visible={menuVisible} onClose={() => setMenuVisible(false)} />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#def1deff",
    paddingVertical: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  langBox: {
    backgroundColor: "#E0E0E0",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginHorizontal: 8,
  },
  langText: {
    fontWeight: "600",
    color: "#333",
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#fff",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
  },
  navItem: {
    alignItems: "center",
  },
  navText: {
    fontSize: 12,
    color: "#2E7D32",
  },
});

export default App;
