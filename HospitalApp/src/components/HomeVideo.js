import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import Video from "react-native-video";
import Icon from "./Icon";
import { getHomeVideo } from "../lib/api";

const { width } = Dimensions.get("window");

const HomeVideo = () => {
  // ✅ ALL HOOKS AT THE TOP
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paused, setPaused] = useState(false); // ← CHANGE: false = autoplay
  const [buffering, setBuffering] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    fetchVideo();
  }, []);

  const fetchVideo = async () => {
    try {
      const response = await getHomeVideo();
      console.log("Video data:", response.data);
      setVideo(response.data.video);
    } catch (error) {
      console.error("Error fetching video:", error);
    } finally {
      setLoading(false);
    }
  };

  const togglePlay = () => {
    setPaused(!paused);
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#4A90E2" />
      </View>
    );
  }

  if (!video || !video.video_url) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No video available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{video.title || "Our Hospital Video"}</Text>
      <View style={styles.videoContainer}>
        <Video
          ref={videoRef}
          source={{ uri: video.video_url }}
          style={styles.video}
          paused={paused}
          resizeMode="cover"
          repeat={true} // ← ADD: Loop the video
          muted={false} // ← Make sure sound is on
          volume={1.0} // ← Full volume
          onBuffer={() => setBuffering(true)}
          onLoad={() => {
            setBuffering(false);
            setLoading(false);
          }}
          onError={(e) => {
            console.error("Video error:", e);
            setBuffering(false);
          }}
          controls={true} // Keep controls so user can pause
        />
        
        {buffering && (
          <View style={styles.bufferingOverlay}>
            <ActivityIndicator size="large" color="#fff" />
          </View>
        )}
        
       
        
        {video.description && (
          <View style={styles.descriptionContainer}>
            <Text style={styles.description}>{video.description}</Text>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  videoContainer: {
    width: width,
    height: 220,
    backgroundColor: "#000",
    position: "relative",
  },
  video: {
    width: width,
    height: 220,
  },
  bufferingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: [{ translateX: -30 }, { translateY: -30 }],
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  descriptionContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 10,
  },
  description: {
    color: "#fff",
    fontSize: 12,
    textAlign: "center",
  },
  errorText: {
    textAlign: "center",
    color: "#E74C3C",
    padding: 20,
  },
});

export default HomeVideo;