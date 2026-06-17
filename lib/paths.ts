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
                    },
                    {
                        label: "LCA AirForce Mark - I",
                        route: "/organisation/programs/lca-airforce-mark-i"
                    },
                    {
                        label: "LCA AirForce Mark - II",
                        route: "/organisation/programs/lca-airforce-mark-ii"
                    },
                    {
                        label: "Navy (Mark I & Mark II)",
                        route: "/organisation/programs/navy-mark-i-mark-ii"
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
                    },
                    {
                        label: "Aerodynamics & performance",
                        route: "/organisation/technical-directorates/aerodynamics-performance"
                    },
                    {
                        label: "General System",
                        route: "/organisation/technical-directorates/general-system"
                    },
                    {
                        label: "Integrated Flight Control Systems",
                        route: "/organisation/technical-directorates/integrated-flight-control-systems"
                    },
                    {
                        label: "Information & Computing Technology",
                        route: "/organisation/technical-directorates/information-computing-technology"
                    },
                    {
                        label: "Independent Verification & Validation",
                        route: "/organisation/technical-directorates/independent-verification-validation"
                    },
                    {
                        label: "National FLight Test Centre",
                        route: "/organisation/technical-directorates/national-flight-test-centre"
                    },
                    {
                        label: "Protoype Vehicle & Production",
                        route: "/organisation/technical-directorates/prototype-vehicle-production"
                    },
                    {
                        label: "Propulsion System",
                        route: "/organisation/technical-directorates/propulsion-system"
                    },
                    {
                        label: "Product Support",
                        route: "/organisation/technical-directorates/product-support"
                    }, 
                    {
                        label: "Quality Assurance & System Effectiveness Group",
                        route: "/organisation/technical-directorates/quality-assurance-system-effectiveness-group"
                    },
                    {
                        label: "Avionics & Weapons Systems",
                        route: "/organisation/technical-directorates/avionics-weapons-systems"
                    }
                ]
            },
            {
                label: "Administration",
                route: "/organisation/administration",
                routes: [
                    {
                        label: "Admin & HR",
                        route: "/organisation/administration/admin-hr"
                    },
                    {
                        label: "Finance",
                        route: "/organisation/administration/finance"
                    },
                    {
                        label: "Material Management",
                        route: "/organisation/administration/material-management"
                    },
                    {
                        label: "IT (Library)",
                        route: "/organisation/administration/it-library"
                    }
                ]
            }
        ]
    },
    {
        label: "Facilities",
        route: "/facilities",
        routes: [
            {
                label: "Lightning Test",
                route: "/facilities/lightning-test"
            },
            {
                label: "Aircraft Systems Maintenence Simulator",
                route: "/facilities/aircraft-systems-maintenence-simulator"
            }, 
            {
                label: "Cockpit Evaluation Facility",
                route: "/facilities/cockpit-evaluation-facility"
            },
            {
                label: "Virtual Reality",
                route: "/facilities/virtual-reality"
            },
            {
                label: "GS Test Facilities",
                route: "/facilities/gs-test-facilities"
            }, 
            {
                label: "PS Test Facilities",
                route: "/facilities/ps-test-facilities"
            },
            {
                label: "Avionics Test Facilities",
                route: "/facilities/avionics-test-facilities"
            },
            {
                label: "IFCS & Flight Test Facilities",
                route: "/facilities/ifcs-flight-test-facilities"
            },
            {
                label: "High Performance Computing",
                route: "/facilities/high-performance-computing"
            }
        ]
    },
    {
        label: "Achivements",
        route: "/achievements",
        routes: [
            {
                label: "Flight News Current Year",
                route: "/achievements/flight-news-current-year"
            },
            {
                label: "Major Milestones",
                route: "/achievements/major-milestones"
            },
            {
                label: "Organisational Awards",
                route: "/achievements/organisational-awards"
            },
            {
                label: "Individual Awards",
                route: "/achievements/individual-awards"
            }
        ]
    },
    {
        label: "Archives",
        route: "/archives",
        routes: [
            {
                label: "Flight News",
                route: "/archives/flight-news"
            },
            {
                label: "Photo Gallery",
                route: "/archives/photo-gallery"
            },
            {
                label: "IOC-2",
                route: "/archives/ioc-2"
            }
        ]
    },
    {
        label: "Tenders & EOI",
        route: "/tenders-eoi",
        routes: [
            {
                label: "Details of GeM Tenders",
                route: "/tenders-eoi/details-of-gem-tenders"
            },
            {
                label: "Provision of Temporary Guard Rest Rooms at Ibbaluru and Maduru Campus",
                route: "/tenders-eoi/provision-of-temporary-guard-rest-rooms-at-ibbaluru-and-maduru-campus"
            },
            {
                label: "Provision of Architectural & Structureal Services for Proposed Upgradation of Canteen at ADA Campus - II",
                route: "/tenders-eoi/provision-of-architectural-structureal-services-for-proposed-upgradation-of-canteen-at-ada-campus-ii"
            },
            {
                label: "Rennovation of IAF PMT MT section at ADA HQ bangalore",
                route: "/tenders-eoi/rennovation-of-iaf-pmt-mt-section-at-ada-hq-bangalore"
            },
            {
                label: "Published Corrigendum",
                route: "/tenders-eoi/published-corrigendum"
            },
            {
                label: "e-Procurement",
                route: "/tenders-eoi/e-procurement"
            }
        ]
    },
    {
        label: "About Us",
        route: "/about-us",
        routes: [
            {
                label: "Vision",
                route: "/about-us/vision"
            },
            {
                label: "Recuirement",
                route: "/about-us/recuirement"
            }
        ]
    },
    {
        label: "Misc",
        route: "/misc",
        routes: [
            {
                label: "ADA mail",
                route: "/misc/ada-mail"
            },
            {
                label: "Retired Officals",
                route: "/misc/retired-officals"
            },
            {
                label: "LRU Indigestion",
                route: "/misc/lru-indigestion"
            },
            {
                label: "Tejas - 25",
                route: "/misc/tejas-25"
            }
        ]
    }
] as const;