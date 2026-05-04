import { ActivityIndicator, Pressable, Text, StyleSheet } from "react-native";

export default function CustomButton({
  label,
  onPress,
  color,
  textColor,
  isLoading,
}: {
  label: string;
  onPress: () => void;
  color: string;
  textColor: string;
  isLoading?: boolean;
}) {
    
  // function to check of activity indicator is loading
  const checkLoading = () => {
    if (isLoading) {
      return <ActivityIndicator size="small" color="lightgreen" />;
    } else {
      return <Text style={[{ color: textColor }, styles.text]}>{label}</Text>;
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        {
          opacity: pressed ? 0.5 : 1,
          backgroundColor: color,
        }, styles.button
      ]}
      onPress={onPress}
      disabled={isLoading}
    >
      {checkLoading()}
    </Pressable>
  );
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 8,
        height: 50,
        width: 200,
        justifyContent: "center",
        alignItems: "center",
    },
  text: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
