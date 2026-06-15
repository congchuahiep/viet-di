import { useQuery } from "@tanstack/react-query";
import { load } from "@tauri-apps/plugin-store";
import { api } from "@/configs";
import type { Page } from "@/types";

export function usePageSync() {
	const { data: serverUnsyncPages } = useQuery<Page[]>({
		queryKey: ["page-synchronization"],
		queryFn: () => fetchUnsyncPage(),
	});

	return;
}

export async function fetchUnsyncPage(): Promise<Page[]> {
	const runtimeData = await load("runtime-data.json");
	const lastSyncTime = await runtimeData.get<Date>("lastSyncTime");

	// CREATE ENDPOINT
	api.get("/pages", {
		params: {
			since: lastSyncTime?.toISOString(),
		},
	});

	return [];
}
