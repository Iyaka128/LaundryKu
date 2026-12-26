
import { useState } from "react";
import {
    View,
    Text,
    Pressable,
    StyleSheet,
} from "react-native";

import {
    CameraView,
    useCameraPermissions,
} from "expo-camera";


export default function CameraScreen() {

    const [permission, requestPermission] =
        useCameraPermissions();

    const [cameraFacing, setCameraFacing] =
        useState<"front" | "back">("back");

    function toggleCameraFacing() {
        setCameraFacing((current) =>
            current === "back" ? "front" : "back"
        );
    }


    if (!permission) {
        return (
            <View style={styles.container}>
                <Text>Memeriksa permission kamera...</Text>
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <Text style={styles.title}>
                    Aplikasi membutuhkan akses kamera
                </Text>

                <Pressable
                    style={styles.button}
                    onPress={requestPermission}
                >
                    <Text style={styles.buttonText}>
                        Izinkan Kamera
                    </Text>
                </Pressable>
            </View>
        );
    }


    return (
        <View style={styles.container}>
            <CameraView
                style={styles.camera}
                facing={cameraFacing}
            />

            <View style={styles.controls}>
                <Pressable
                    style={styles.button}
                    onPress={toggleCameraFacing}
                >
                    <Text style={styles.buttonText}>
                        Ganti Kamera
                    </Text>
                </Pressable>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FFFFFF",
    },

    title: {
        fontSize: 18,
        fontWeight: "bold",
        textAlign: "center",
        margin: 20,
        color: "#17324D",
    },

    camera: {
        flex: 1,
    },

    controls: {
        padding: 20,
        backgroundColor: "#FFFFFF",
    },

    button: {
        backgroundColor: "#2563EB",
        padding: 14,
        borderRadius: 10,
        alignItems: "center",
    },

    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "bold",
    },
});
