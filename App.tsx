import React, { useState, useEffect, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from "react-native";

export default function App() {
  const [elapsedMs, setElapsedMs] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [laps, setLaps] = useState<number[]>([]);

  const lastTickRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) {
      lastTickRef.current = null;
      return;
    }

    lastTickRef.current = Date.now();

    const intervalId = setInterval(() => {
      const now = Date.now();
      const delta = lastTickRef.current ? now - lastTickRef.current : 10;
      lastTickRef.current = now;
      setElapsedMs((prev) => prev + delta);
    }, 10);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  const formatTime = (ms: number): string => {
    const totalCentiseconds = Math.floor(ms / 10);
    const centiseconds = totalCentiseconds % 100;
    const totalSeconds = Math.floor(totalCentiseconds / 100);
    const seconds = totalSeconds % 60;
    const minutes = Math.floor(totalSeconds / 60);

    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");
    const cs = String(centiseconds).padStart(2, "0");

    return `${mm}:${ss}.${cs}`;
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedMs(0);
    setLaps([]);
  };

  const handleLap = () => {
    if (elapsedMs > 0) {
      setLaps((prev) => [elapsedMs, ...prev]);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.title}>Stopwatch</Text>

        <Text style={styles.timerText}>{formatTime(elapsedMs)}</Text>

        <View style={styles.buttonsRow}>
          <TouchableOpacity
            style={[styles.button, styles.startButton]}
            onPress={handleStart}
          >
            <Text style={styles.buttonText}>Start</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.pauseButton]}
            onPress={handlePause}
          >
            <Text style={styles.buttonText}>Pause</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.resetButton]}
            onPress={handleReset}
          >
            <Text style={styles.buttonText}>Reset</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.lapButton} onPress={handleLap}>
          <Text style={styles.lapButtonText}>Lap</Text>
        </TouchableOpacity>

        {laps.length > 0 && (
          <View style={styles.lapsContainer}>
            <FlatList
              data={laps}
              keyExtractor={(_, index) => index.toString()}
              renderItem={({ item, index }) => (
                <View style={styles.lapRow}>
                  <Text style={styles.lapLabel}>Lap {laps.length - index}</Text>
                  <Text style={styles.lapValue}>{formatTime(item)}</Text>
                </View>
              )}
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#eef2ff",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: "#1b2654",
    borderRadius: 24,
    paddingVertical: 32,
    paddingHorizontal: 22,
    alignItems: "center",
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#cbd5e1",
    marginBottom: 16,
  },
  timerText: {
    fontSize: 44,
    fontWeight: "bold",
    color: "#ffffff",
    fontVariant: ["tabular-nums"],
    marginBottom: 28,
  },
  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  startButton: {
    backgroundColor: "#22c55e",
  },
  pauseButton: {
    backgroundColor: "#3b82f6",
  },
  resetButton: {
    backgroundColor: "#64748b",
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 15,
  },
  lapButton: {
    marginTop: 14,
    width: "100%",
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#60a5fa",
    alignItems: "center",
  },
  lapButtonText: {
    color: "#93c5fd",
    fontWeight: "bold",
    fontSize: 14,
  },
  lapsContainer: {
    width: "100%",
    maxHeight: 160,
    marginTop: 18,
    borderTopWidth: 1,
    borderTopColor: "#334155",
    paddingTop: 10,
  },
  lapRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
  },
  lapLabel: {
    color: "#94a3b8",
    fontSize: 14,
  },
  lapValue: {
    color: "#f8fafc",
    fontWeight: "bold",
    fontSize: 14,
  },
});