"use client";

import * as React from "react";
import {
	IconCamera,
	IconDashboard,
	IconDatabase,
	IconFileAi,
	IconFileDescription,
	IconFileWord,
	IconFolder,
	IconHelp,
	IconListDetails,
	IconPhone,
	IconReport,
	IconSearch,
	IconSettings,
	IconTool,
} from "@tabler/icons-react";

import { usePathname } from "next/navigation";
import { AppSidebar } from "./app-sidebar";
import { SiteHeader } from "./site-header";
import { SidebarInset, SidebarProvider } from "./ui/sidebar";

import { navMain } from "@/lib/config";

export default function DynamicSidebar({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {

	const data = {
		navMain,
	};

	const pathName = usePathname();
	const sidebarTitle = navMain.find((item) => item.url === pathName)?.title || "";

	return (
		<div>
			<SidebarProvider
				style={
					{
						"--sidebar-width": "calc(var(--spacing) * 50)",
						"--header-height": "calc(var(--spacing) * 12)",
					} as React.CSSProperties
				}
			>
				<AppSidebar data={data} variant="inset" />
				<SidebarInset>
					<SiteHeader />
					<div className="flex flex-1 flex-col">
						<div className="@container/main flex flex-1 flex-col gap-2">
							<div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
								{children}
							</div>
						</div>
					</div>
				</SidebarInset>
			</SidebarProvider>
		</div>
	);
}
