import { Ionicons } from "@expo/vector-icons";
import { useThemeColor } from "heroui-native";
import { Text, View } from "react-native";
import type { RoutePin } from "@/lib/itinerary-days";

const MIN_HEIGHT = 240; // keeps its size inside a ScrollView

type Props = {
	pins: readonly RoutePin[];
	bottomInset: number;
};

// Shown where the real map cannot run: browsers, and Android builds without a Google Maps key.
export default function RouteMapFallback({ pins, bottomInset }: Props) {
	const mutedColor = useThemeColor("muted");
	const stopLabel = pins.length === 1 ? "1 stop" : `${pins.length} stops`;

	return (
		<View
			className="flex-1 items-center justify-center gap-2 bg-background px-6"
			style={{ minHeight: MIN_HEIGHT, paddingBottom: bottomInset }}
		>
			<Ionicons name="map-outline" size={32} color={mutedColor} />
			<Text className="font-semibold text-foreground text-sm">
				{stopLabel} on this route
			</Text>
			<Text className="text-center text-muted text-sm">
				The map is not available in this version
			</Text>
		</View>
	);
}
