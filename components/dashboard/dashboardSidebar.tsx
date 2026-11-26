'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutGrid,
    Calendar,
    CalendarPlus,
    ClipboardList,
    ClipboardPen,
    FileHeart,
    ListChecks,
    Receipt,
    ReceiptText,
    Settings,
    Stethoscope,
    UserCog,
    UserPlus,
    Users,
    type LucideIcon,
} from "lucide-react";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useSession } from "@/lib/auth-client"

interface MenuItem {
    id: string;
    name: string;
    url: string;
    icon: LucideIcon;
}

const menuItemByRoles: Record<'patient' | 'doctor' | 'receptionist', MenuItem[]> = {
    patient: [
        {
            id: "dashboard",
            name: "Dashboard",
            url: "/dashboard/patient",
            icon: LayoutGrid,
        },
        {
            id: "book-appointment",
            name: "Book Appointment",
            url: "/dashboard/patient/book-appointment",
            icon: CalendarPlus,
        },
        {
            id: "prescriptions",
            name: "Prescriptions",
            url: "/dashboard/patient/prescriptions",
            icon: ClipboardList,
        },
        {
            id: "medical-history",
            name: "Medical History",
            url: "/dashboard/patient/medical-history",
            icon: FileHeart,
        },
        {
            id: "profile-settings",
            name: "Profile & Settings",
            url: "/dashboard/patient/settings",
            icon: UserCog,
        },
    ],
    doctor: [
        {
            id: "dashboard",
            name: "Dashboard",
            url: "/dashboard/doctor",
            icon: LayoutGrid,
        },
        {
            id: "manage-appointments",
            name: "Manage Appointments",
            url: "/dashboard/doctor/appointments",
            icon: Calendar,
        },
        {
            id: "all-patients",
            name: "All Patients",
            url: "/dashboard/doctor/patients",
            icon: Users,
        },
        {
            id: "consultation",
            name: "Consultation",
            url: "/dashboard/doctor/consultation",
            icon: Stethoscope,
        },
        {
            id: "manage-prescriptions",
            name: "Manage Prescriptions",
            url: "/dashboard/doctor/prescriptions",
            icon: ClipboardPen,
        },
        {
            id: "payments-reports",
            name: "Payments & Reports",
            url: "/dashboard/doctor/payments-reports",
            icon: ReceiptText,
        },
        {
            id: "settings",
            name: "Settings",
            url: "/dashboard/doctor/settings",
            icon: Settings,
        },
    ],
    receptionist: [
        {
            id: "dashboard",
            name: "Dashboard",
            url: "/dashboard/receptionist",
            icon: LayoutGrid,
        },
        {
            id: "patient-registration",
            name: "Patient Registration",
            url: "/dashboard/receptionist/patient-registration",
            icon: UserPlus,
        },
        {
            id: "appointment-booking",
            name: "Appointment Booking",
            url: "/dashboard/receptionist/appointment-booking",
            icon: CalendarPlus,
        },
        {
            id: "check-in-queue",
            name: "Check-in & Queue",
            url: "/dashboard/receptionist/check-in-queue",
            icon: ListChecks,
        },
        {
            id: "billing-invoice",
            name: "Billing & Invoice",
            url: "/dashboard/receptionist/billing-invoice",
            icon: Receipt,
        },
    ],
}

export function DashboardSidebar() {

    const pathname = usePathname();
    const { data: session } = useSession();
    const role = (session?.user?.role as 'patient' | 'doctor' | 'receptionist') || 'patient';
    const menuItems = menuItemByRoles[role] || menuItemByRoles.patient;

    return (
        <Sidebar
            className="border-r border-slate-200/80 bg-white text-slate-800"
            style={{
                "--sidebar": "#ffffff",
                "--sidebar-foreground": "#1e293b",
                "--sidebar-accent": "#f1f5f9",
                "--sidebar-accent-foreground": "#005c8a",
                "--sidebar-border": "#e2e8f0",
            } as React.CSSProperties}
        >
            <SidebarHeader />
            <SidebarContent className="px-2 py-3">
                <SidebarGroup>
                    <SidebarMenu className="gap-1">
                        {menuItems.map((item) => {
                            const active = pathname === item.url;
                            return (
                                <SidebarMenuItem key={item.id}>
                                    <SidebarMenuButton
                                        isActive={active}
                                        className={cn(
                                            "h-10 cursor-pointer rounded-lg px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#005c8a]",
                                            active && "bg-[#005c8a] font-semibold text-white hover:bg-[#004a70] hover:text-white"
                                        )}
                                        render={<Link href={item.url} />}
                                    >
                                        <item.icon />
                                        <span>{item.name}</span>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            );
                        })}
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}
