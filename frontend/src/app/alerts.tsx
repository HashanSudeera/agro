import React, { useState } from "react";
import { Alert, View } from "react-native";

import {
  AgroBottomNav,
  AgroHeader,
  AgroThreadRow,
  ScreenWrapper,
} from "@/components";

interface AlertItem {
  id: string;
  sender: string;
  message: string;
  timestamp: string;
  unread?: boolean;
}

const INITIAL_ALERTS: AlertItem[] = [
  {
    id: "alert-1",
    sender: "Admin",
    message: "How to create your Advertisement Page using voice commands",
    timestamp: "10:30 AM",
    unread: true,
  },
  {
    id: "alert-2",
    sender: "Admin",
    message:
      "Your Advertisement No. 2598 requires clearer harvest photos before approval.",
    timestamp: "9:15 AM",
  },
  {
    id: "alert-3",
    sender: "Admin",
    message:
      "Your Jaffna Red Onions listing No. 2541 has been approved and is now live.",
    timestamp: "Yesterday",
  },
  {
    id: "alert-4",
    sender: "Admin",
    message:
      "Weekly market report: Highland carrot demand is up 14% across Colombo buyers.",
    timestamp: "2 days ago",
  },
];

/**
 * Alerts & System Notifications Screen displaying Admin announcements and listing updates.
 */
export default function AlertsScreen() {
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);

  const handleAlertPress = (item: AlertItem) => {
    setAlerts((prev) =>
      prev.map((entry) =>
        entry.id === item.id ? { ...entry, unread: false } : entry
      )
    );
    Alert.alert(item.sender, item.message);
  };

  return (
    <ScreenWrapper
      header={<AgroHeader showProfileAction />}
      scrollable
      contentClassName="pb-4"
      flushFooter
      footer={<AgroBottomNav activeTab="alerts" />}
    >
      <View className="w-full">
        {alerts.map((item) => (
          <AgroThreadRow
            key={item.id}
            title={item.sender}
            preview={item.message}
            timestamp={item.timestamp}
            highlighted={Boolean(item.unread)}
            onPress={() => handleAlertPress(item)}
          />
        ))}
      </View>
    </ScreenWrapper>
  );
}
