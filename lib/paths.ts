export type T = {
    label: string;
    route: string;
    routes?: T[];
}

export const paths: T[] = [
    {
        label: "Home",
        route: "/"
    },
    {
        label: "Organisation",
        route: "/organisation",
        routes: [
            {
                label: "organization chart",
                route: "/organisation/chart"
            },
            {
                label: "programs",
                route: "/organisation/programs",
                routes: [
                    {
                        label: "advanced medium combat aircraft",
                        route: "/organisation/programs/amca"
                    }
                ]
            },
            {
                label: "Technical Directorates",
                route: "/organisation/technical-directorates",
                routes: [
                    {
                        label: "Air Frame",
                        route: "/organisation/technical-directorates/air-frame"
                    }
                ]
            },
        ]
    },
    {
        label: "Facilities",
        route: "/facilities",
        routes: [
            {
                label: "Lightning Test",
                route: "/facilities/lightning-test"
            }
        ]
    },
    {
        label: "About Us",
        route: "/about-us",
        routes: [
            {
                label: "Vision",
                route: "/about-us"
            },
            {
                label: "Recuirement",
                route: "/about-us/recuirement"
            }
        ]
    },
] as const;