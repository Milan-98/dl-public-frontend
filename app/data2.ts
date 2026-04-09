export const data = {
  meta: {
    surfaceTemplateId: "boost-registration-invitation-success",
    title: "Boost Registration Invitation Success",
    description: "Personalized invitation page for boost registration event flow.",
    surfaceId: "boost-registration-invitation-success",
  },
  data: {
    activeScreenId: "success-screen-2",
    screens: [
      {
        id: "success-screen",
        enabled: true,
        order: 1,
        theme: {
          primary: "#6941C6",
          secondary: "#414651",
          bodyBlock: "body1",
          titleText: "A personal invitation, just for you namma",
        },
        blocks: [
          {
            id: "header-secondary",
            type: "header2",
            enabled: true,
            order: 1,
            props: {
              title: "Thank You",
              description:
                "Aarav, your seat has been reserved for Product Leaders Forum Bangalore 2026.",
            },
          },
          {
            id: "divider-1",
            type: "divider1",
            enabled: true,
            order: 2,
            props: {},
          },
          {
            id: "add-event-to-calendar-1",
            type: "addEventToCalendar1",
            enabled: true,
            order: 3,
            props: {
              sectionTitle: "Add this event to your calendar",
              mainIcon: "CalendarIcon",
              title: "Product Leaders Forum Bangalore 2026",
              time: "June 14–15, 2026",
              location: "The Leela Palace, Bangalore",
              buttonText1: "Google Calendar",
              buttonText2: "Outlook",
              buttonText3: "Apple Calendar",
            },
          },
          {
            id: "divider-2",
            type: "divider1",
            enabled: true,
            order: 4,
            props: {},
          },
          {
            id: "event-detail-primary",
            type: "eventDetails1",
            enabled: true,
            order: 5,
            props: {
              title: "Event details at a glance",
              items: [
                {
                  icon: "Building2",
                  title: "Event",
                  subtitle: "Product Leaders Forum Bangalore 2026",
                  link: "https://www.productleadersforum.com/bangalore-2026",
                },
                {
                  icon: "CalendarCheck2",
                  title: "Dates",
                  subtitle: "June 14 - 15, 2026",
                },
                {
                  icon: "MapPin",
                  title: "Venue",
                  subtitle: "The Leela Palace, Bangalore",
                  link: "https://www.google.com/maps/place/The+Leela+Palace+Bangalore/@12.9715987,77.5637109,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae1670c9b44e6d:0x5d8473686623f517!8m2!3d12.9715987!4d77.5658996!16s%2Fg%2F11c4022jzn?entry=ttu&g_ep=EgoyMDI2MDIyMi4wIKXMDSoASAFQAw%3D%3D",
                },
                {
                  icon: "Clock4",
                  title: "Duration",
                  subtitle: "6:00 PM - 7:00 PM",
                },
              ],
            },
          },
          {
            id: "divider-3",
            type: "divider1",
            enabled: true,
            order: 6,
            props: {},
          },
          {
            id: "resources-primary",
            type: "resourceSection1",
            enabled: true,
            order: 7,
            props: {
              title: "Your free resource",
              description: "A guide many product leaders use to prepare for this event.",
              resource: {
                mainIcon: "FileHeart",
                actionIcon: "Download",
                title: "The Product Leadership Playbook 2026",
                subtitle:
                  "A curated guide covering emerging product leadership trends, AI transformation strategies, and modern product frameworks.",
                buttonText: "Download the playbook",
              },
            },
          },
          {
            id: "divider-4",
            type: "divider1",
            enabled: true,
            order: 8,
            props: {},
          },
          {
            id: "footer-secondary",
            type: "footer2",
            enabled: true,
            order: 9,
            props: {
              title: "It's always better with friends",
              description: "Invite colleagues or friends who might benefit from this event.",
              buttonText1: "Recommend a friend",
              buttonText2: "Share that you’re attending",
              buttonIcon1: "UserPlus",
              buttonIcon2: "Share2",
              footertext: "For every successful referral, we plant a tree. 🌱",
            },
          },
        ],
      },
      {
        id: "success-screen-2",
        enabled: true,
        order: 2,
        theme: {
          primary: "#6941C6",
          secondary: "#414651",
          bodyBlock: "body2",
        },
        blocks: [
            {
                id: "invitation-section",
                type: "invitationSection1",
                enabled: true,
                order: 1,
                props: {
                  avatarSrc: "https://dl-public-main-av0.pages.dev/surface/boost-registration/visitor-avatar.jpg",
                  headlineText: "Venkatesh!",
                  title: "A personal invitation, just for you thamma",
                  description:
                    "Aarav, your seat has been reserved for Product Leaders Forum Bangalore 2026.",
                },
              }
        ],
      },
    ],
  },
};
