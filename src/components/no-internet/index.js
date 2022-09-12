import React, { useState, useEffect } from 'react';
import { SafeAreaView, Text, View, ScrollView, ImageBackground, Dimensions } from 'react-native';
import { Button } from 'react-native-paper';
import NetInfo from "@react-native-community/netinfo";
import { useNetInfo } from "@react-native-community/netinfo";

import { ActivityIndicator } from 'react-native-paper';
import { GLOBAL_ICON } from '../../assets/images/global-images';
import { COLORS } from '../../assets/styles/imports/variables';


const NoInternet = () => {
    const [showLoader, setShowLoader] = useState(true);
    const netInfo = useNetInfo();
    const checkInternet = () => {
        alert("Please check your internet connection");
    }
    setTimeout(() => {
        setShowLoader(false);
    }, 5000);

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.primaryColor }}>
            {
                showLoader ? (
                    <View style={{ height: Dimensions.get('window').height, justifyContent: 'center' }}>
                        <ActivityIndicator size={30} color={COLORS.secondaryColor} />
                    </View>
                ) : (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <ImageBackground source={GLOBAL_ICON.noInternet} style={{ width: 100, height: 100, color: '#000' }} />
                        <Text style={{ fontSize: 20, color: COLORS.whiteColor, marginTop: 50 }}>No Internet Connection</Text>
                        <Button color="#91191E" mode="contained" style={{ marginTop: 50, }} onPress={checkInternet}> Retry </Button>
                    </View>
                )
            }

        </SafeAreaView>
    )
}

export default NoInternet;