import { useEffect } from "react";
import { useRouter } from "expo-router";
import { useUserStore } from "../store/userStore";
import { useLanguageStore } from "../store/languageStore";
import { LoadingSpinner } from "../components/shared/LoadingSpinner";

export default function Index() {
  const router = useRouter();
  const { isOnboarded, loadUser } = useUserStore();
  const { loadLanguage } = useLanguageStore();

  useEffect(() => {
    const init = async () => {
      await loadLanguage();
      await loadUser();
    };
    init();
  }, []);

  const { isLoaded } = useUserStore();

  useEffect(() => {
    if (!isLoaded) return;
    if (isOnboarded) {
      router.replace("/(tabs)/home");
    } else {
      router.replace("/onboarding");
    }
  }, [isLoaded, isOnboarded]);

  return <LoadingSpinner fullScreen message="ज्योतिष..." />;
}
