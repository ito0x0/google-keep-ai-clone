import { Text, View, ScrollView, Pressable, Switch } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function SettingsScreen() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const [autoSave, setAutoSave] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(colorScheme === "dark");

  const SettingItem = ({
    label,
    description,
    onPress,
  }: {
    label: string;
    description?: string;
    onPress?: () => void;
  }) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      className="py-4 border-b border-border"
    >
      <Text className="text-base font-medium text-foreground mb-1">
        {label}
      </Text>
      {description && (
        <Text className="text-sm text-muted">{description}</Text>
      )}
    </Pressable>
  );

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {/* Header */}
        <Text className="text-2xl font-bold text-foreground mb-6">
          設定
        </Text>

        {/* Google Drive Section */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted uppercase mb-3">
            クラウド
          </Text>
          <View className="bg-surface rounded-lg overflow-hidden">
            <SettingItem
              label="Google Drive"
              description="接続されていません"
              onPress={() => {}}
            />
            <SettingItem
              label="データをインポート"
              description="Google Keepからエクスポートしたデータを復元"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* Display Section */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted uppercase mb-3">
            表示
          </Text>
          <View className="bg-surface rounded-lg overflow-hidden">
            <View className="py-4 px-4 border-b border-border flex-row items-center justify-between">
              <Text className="text-base font-medium text-foreground">
                ダークモード
              </Text>
              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                trackColor={{ false: colors.border, true: colors.primary }}
              />
            </View>
            <SettingItem
              label="メモの表示形式"
              description="グリッド / リスト"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* Sync Section */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted uppercase mb-3">
            同期
          </Text>
          <View className="bg-surface rounded-lg overflow-hidden">
            <View className="py-4 px-4 border-b border-border flex-row items-center justify-between">
              <Text className="text-base font-medium text-foreground">
                自動保存
              </Text>
              <Switch
                value={autoSave}
                onValueChange={setAutoSave}
                trackColor={{ false: colors.border, true: colors.primary }}
              />
            </View>
            <SettingItem
              label="手動同期"
              description="今すぐGoogle Driveと同期"
              onPress={() => {}}
            />
            <SettingItem
              label="同期間隔"
              description="30秒"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* Storage Section */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted uppercase mb-3">
            ストレージ
          </Text>
          <View className="bg-surface rounded-lg overflow-hidden">
            <SettingItem
              label="キャッシュをクリア"
              description="ローカルキャッシュを削除"
              onPress={() => {}}
            />
            <SettingItem
              label="ストレージ使用量"
              description="約 2.3 MB"
              onPress={() => {}}
            />
          </View>
        </View>

        {/* About Section */}
        <View className="mb-6">
          <Text className="text-sm font-semibold text-muted uppercase mb-3">
            アプリについて
          </Text>
          <View className="bg-surface rounded-lg overflow-hidden">
            <SettingItem
              label="バージョン"
              description="1.0.0"
              onPress={() => {}}
            />
            <SettingItem
              label="ヘルプ"
              description="よくある質問とサポート"
              onPress={() => {}}
            />
            <SettingItem
              label="プライバシーポリシー"
              onPress={() => {}}
            />
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
