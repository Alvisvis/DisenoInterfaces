import React, { useEffect, useState } from "react";
import { Text, View } from 'react-native';

export default function SystemTime() {
    const [time, setTime] = useState(new Date().toLocaleTimeString());

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <View>
            <Text>{time}</Text>
        </View>
    );
}