import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, StatusBar, Modal, Button, Dimensions, ScrollView, FlatList, SafeAreaView } from 'react-native';

import Splash from '../components/Splash';

const SplashScreen = () => {
    return (
        <View style={{ flex: 1 }}>
            <StatusBar backgroundColor="black" barStyle="light-content" />
            <SafeAreaView style={{ flex: 1 }}>
                <Splash />
            </SafeAreaView>
        </View>
    )
}


export default SplashScreen